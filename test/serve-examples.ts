// Serves a fixture's examples to the runner's page for an end-to-end test, opens pages beside it, and
// closes all of them in a fixed order, each a recorded step of test/phases.ts (#655).
import type { BrowserContext, BrowserContextOptions } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'
import type { TestServer } from 'remix/node-fetch-server/test'
import type { TestContext } from 'remix/test'

import { phase, step, traceContext, traceOnFailure, watchPage } from './phases.ts'

/** A fixture's examples: its request handler and the close of its asset server. */
export interface Examples {
  fetch(request: Request): Response | Promise<Response>
  close(): Promise<void> | void
}

interface Beside {
  label: string
  context: BrowserContext
  stopTrace: () => Promise<void>
}

/**
 * Creates the examples with `create`, serves them to the runner's page, traced
 * and recorded, and returns that page, the server, and `newPage`, which opens a
 * page in a browser context of its own on the same server.
 *
 * The runner runs cleanups in the order they were added, and t.serve() adds the
 * close of its page and server once it opened its page. So the cleanups run in
 * this order: the runner's page's trace, the contexts beside it, each trace
 * kept before its context closes, t.serve()'s page and server, then the
 * examples. On Node 24.3.0 a connection a context keeps open, even one that
 * never sent a request, holds the server's close, so those contexts close
 * first (#327, #421, #655). A test that ends before t.serve() took the server,
 * such as when the browser closed, closes the server and the examples itself,
 * so no server stays listening: it tries both closes, in that order, and
 * throws the first one's error.
 */
export async function serveExamples(t: TestContext, name: string, create: () => Promise<Examples>) {
  phase(t, 'open: start')
  // First, so its teardown keeps a failed test's trace before the page closes.
  let trace = traceOnFailure(t)
  let examples = await step(t, `create the ${name} examples`, create)
  let closeExamples = () => step(t, `close the ${name} examples`, async () => examples.close())
  let server: TestServer | undefined
  let served = false
  t.after(async function closeUnserved() {
    if (served) return
    let failure: { error: unknown } | undefined
    if (server) {
      try {
        await step(t, 'close the test server t.serve() never took', () => server!.close())
      } catch (error) {
        failure = { error }
      }
    }
    try {
      await closeExamples()
    } catch (error) {
      failure ??= { error }
    }
    if (failure) throw failure.error
  })

  server = await step(t, 'start the test server', () => createTestServer(examples.fetch))
  let beside: Beside[] = []
  t.after(async function closeContextsBeside() {
    let closed = await Promise.allSettled(
      beside.map(async ({ label, context, stopTrace }) => {
        await stopTrace()
        await step(t, `${label}: context.close()`, () => context.close())
      }),
    )
    let failed = closed.find((result) => result.status === 'rejected')
    if (failed) throw failed.reason
  })
  let runnerPage = await step(t, "t.serve(): open the runner's page", () => t.serve(server!))
  served = true
  t.after(function closeExamplesAfterServer() {
    return closeExamples()
  })
  let page = watchPage(t, runnerPage)
  await step(t, 'start the trace', () => trace.start(page))
  let browser = page.context().browser()!
  let baseURL = server.baseUrl

  /**
   * Opens a page in a context of its own beside the runner's, recorded and
   * traced as `label`. Leave the watchdog off for a page without JavaScript,
   * which never answers its checks.
   */
  let newPage = async (label: string, options: BrowserContextOptions = {}, { watchdog = true } = {}) => {
    let context = await step(t, `${label}: browser.newContext(${JSON.stringify(options)})`, () =>
      browser.newContext({ baseURL, ...options }),
    )
    let entry: Beside = { label, context, stopTrace: async () => {} }
    beside.push(entry)
    entry.stopTrace = await step(t, `${label}: start the trace`, () => traceContext(t, context, label))
    return watchPage(t, await step(t, `${label}: context.newPage()`, () => context.newPage()), { label, watchdog })
  }

  return { page, server, newPage }
}
