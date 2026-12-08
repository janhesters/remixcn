// Runs test/serve-examples.ts with a request held open from each kind of context a test opens beside
// the runner's page, touch and without JavaScript, and with an exit before t.serve() took its server,
// also when a close rejects (#807), where the test server's close settles before the examples' close
// starts (#821). test/serve-examples.test.e2e.ts runs it through remix test with a diagnostics folder
// for the phase records and checks that every cleanup ends, so the file reports (#655).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import * as assert from 'remix/assert'
import { describe } from 'remix/test'
import type { TestContext } from 'remix/test'

import { holdRequest, listens } from '../../held-request.ts'
import { probe, shareRecorder } from '../../phases.ts'
import { serveExamples } from '../../serve-examples.ts'

const it = probe('fixture')

const html = `<!doctype html><html lang="en"><head><title>Cleanup</title></head><body><p>Examples</p></body></html>`

/** This file's phase records of the test `name`, in the order they happened, each without its time. */
function recordsOf(name: string) {
  let folder = process.env.REMIXCN_DIAGNOSTICS
  assert.ok(folder, 'test/cleanup-fixture.ts gives the fixture a diagnostics folder')
  let prefix = `fixture > ${name}: `
  return readFileSync(join(folder, 'phases-fixture.log'), 'utf8')
    .split('\n')
    .map((line) => line.slice(line.indexOf(' ') + 1))
    .filter((record) => record.startsWith(prefix))
    .map((record) => record.slice(prefix.length))
}

/**
 * A page small enough that a loaded browser opens it at once, and the close the cases check. A post
 * waits for its body, as a form's handler does, so a request whose body never comes stays in progress.
 */
function createExamples(onClose = () => {}) {
  return async () => ({
    async fetch(request: Request) {
      if (request.method === 'POST') await request.text()
      return new Response(html, { headers: { 'Content-Type': 'text/html' } })
    },
    close: onClose,
  })
}

describe('Examples cleanup fixture', () => {
  for (let [label, options] of [
    ['touch', { hasTouch: true }],
    ['static', { javaScriptEnabled: false }],
  ] as const) {
    it(`holds a request open from a ${label} context beside the runner's page`, async (t) => {
      let { server, newPage } = await serveExamples(t, 'cleanup', createExamples())
      let page = await newPage(label, options, { watchdog: false })
      await page.goto('/')
      await holdRequest(server.baseUrl, page.context())
    })
  }

  it('ends before t.serve() took its server, and leaves nothing listening', async (t) => {
    let closed = new Error('browser.newPage: Target page, context or browser has been closed')
    let baseUrl: string | undefined
    let examplesClosed = false
    let failingServe = new Proxy(t, {
      get: (target, key) =>
        key === 'serve'
          ? (server: { baseUrl: string }) => {
              baseUrl = server.baseUrl
              return Promise.reject(closed)
            }
          : Reflect.get(target, key, target),
    }) as TestContext
    let create = createExamples(() => void (examplesClosed = true))
    await assert.rejects(serveExamples(failingServe, 'cleanup', create), (error: unknown) => error === closed)
    assert.ok(baseUrl, 't.serve() got the server')
    assert.equal(await listens(baseUrl), true, 'the server listens until the teardown')

    // Cleanups run in the order they were added, so this one runs after the setup's own.
    t.after(async function checkNothingListens() {
      assert.equal(await listens(baseUrl!), false, 'the server stopped listening')
      assert.equal(examplesClosed, true, 'the examples closed')
    })
  })

  for (let [label, fails] of [
    ["the test server's close rejects", { server: true, examples: false }],
    ['both closes reject', { server: true, examples: true }],
    ["the examples' close rejects", { server: false, examples: true }],
  ] as const) {
    let name = `tries both closes in order and reports the first error when ${label} before t.serve() took its server`
    it(name, async (t) => {
      let serverFailure = new Error('the test server failed to close')
      let examplesFailure = new Error('the examples failed to close')
      let failures: unknown[] = []
      let baseUrl: string | undefined
      let failingServe = new Proxy(t, {
        get: (target, key) => {
          // Each cleanup's error is kept here rather than failing this test, so the check below can read it.
          if (key === 'after') {
            return (fn: () => unknown) =>
              target.after(async () => {
                try {
                  await fn()
                } catch (error) {
                  failures.push(error)
                }
              })
          }
          if (key !== 'serve') return Reflect.get(target, key, target)
          return (server: { baseUrl: string; close(): Promise<void> }) => {
            baseUrl = server.baseUrl
            let close = server.close
            // The real close still runs first, so the server stops listening while its close rejects.
            server.close = async () => {
              await close()
              if (fails.server) throw serverFailure
            }
            return Promise.reject(new Error('t.serve() failed'))
          }
        },
      }) as TestContext
      // Its steps go to this test's records, so the check below can read when each close started and settled.
      shareRecorder(t, failingServe)
      let create = createExamples(() => {
        if (fails.examples) throw examplesFailure
      })
      await assert.rejects(serveExamples(failingServe, 'cleanup', create))
      assert.ok(baseUrl, 't.serve() got the server')

      t.after(async function checkBothClosed() {
        assert.equal(await listens(baseUrl!), false, 'the server stopped listening')
        let server = 'step: close the test server t.serve() never took'
        let examples = 'step: close the cleanup examples'
        let steps = [
          `${server} start`,
          fails.server ? `${server} failed: ${serverFailure.message}` : `${server} done`,
          `${examples} start`,
          fails.examples ? `${examples} failed: ${examplesFailure.message}` : `${examples} done`,
        ]
        assert.deepEqual(
          recordsOf(name).filter((record) => steps.includes(record)),
          steps,
          "the test server's close settled before the examples' close started",
        )
        assert.equal(failures.length, 1, 'the cleanup reported one error')
        assert.equal(
          failures[0],
          fails.server ? serverFailure : examplesFailure,
          'the cleanup reported the first error',
        )
      })
    })
  }
})
