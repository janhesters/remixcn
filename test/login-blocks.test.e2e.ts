// Drives the Login blocks on the fixture's pages, as an app would serve them:
// every block on wide and narrow windows in both themes with axe-core, its
// labeled fields, a keyboard submit, the browser's validation, 320px with
// text at 200%, provider buttons that lead nowhere, the demo that sends
// nothing with or without JavaScript, also with what the reader typed before
// the script ran, and a form given an app's route, which posts there with or
// without JavaScript. Each block's parameters and own
// cases, such as its cover, are in its module in test/blocks/.
import type { BrowserContext } from 'playwright'
import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { afterAll, describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createHold } from './held-entry.ts'
import { loadBlockTests, registerBlockCases } from './block-tests.ts'
import type { FormKit, LoginBlockTests, LoginParams } from './block-tests.ts'
import { blocks as catalogBlocks } from './fixtures/blocks/page.tsx'
import { createBlockExamples } from './fixtures/blocks/server.tsx'
import { suppressValidationMessages } from './validation.ts'

interface OpenOptions {
  javaScript?: boolean
  width?: number
}

/** The file's one fixture server, made on its first use, so each block's modules compile once. */
let shared: ReturnType<typeof createBlockExamples> | undefined

/**
 * Gives a test a page of its own on the fixture, before its first navigation,
 * and records every request that could carry what the reader typed: any but a
 * GET, and any to another host.
 */
async function start(t: TestContext, { javaScript = true, width = 1280 }: OpenOptions = {}) {
  let examples = await (shared ??= createBlockExamples())

  let server = await createTestServer(examples.fetch)
  // Cleanups run in the order they're registered, and the server's close waits for every request a context still
  // holds, so close the context first. In CI, a test without JavaScript stalled in that close (#93, #198).
  let context: BrowserContext | undefined
  t.after(() => context?.close())
  let page = await t.serve(server)
  if (!javaScript) {
    context = await page.context().browser()!.newContext({ javaScriptEnabled: false, baseURL: server.baseUrl })
    page = await context.newPage()
  }
  let errors: string[] = []
  let sent: string[] = []
  let origin = new URL(server.baseUrl).origin
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('request', (request) => {
    if (request.method() !== 'GET' || new URL(request.url()).origin !== origin) {
      sent.push(`${request.method()} ${request.url()}`)
    }
  })
  await page.setViewportSize({ width, height: 720 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  t.after(() => assert.deepEqual(errors, []))
  return { page, sent }
}

/** Opens the fixture at a path on a page of its own and waits until it hydrated. */
async function open(t: TestContext, path: string, options: OpenOptions = {}) {
  let opened = await start(t, options)
  await visit(opened.page, path, options.javaScript ?? true)
  return opened
}

type Page = Awaited<ReturnType<typeof open>>['page']

async function visit(page: Page, path: string, javaScript = true) {
  await page.goto(path, { waitUntil: javaScript ? 'domcontentloaded' : 'load' })
  if (javaScript) await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
}

const blocks = catalogBlocks.filter((block) => block.category === 'login')
const modules = await loadBlockTests<LoginBlockTests>(blocks.map((block) => block.name))
const params = new Map<string, LoginParams>(modules.map(({ name, tests }) => [name, tests.params]))
/** The parameters of a block, from its module. */
const of = (block: { name: string }) => params.get(block.name)!
const kit: FormKit = { open, visit }

function status(page: Page) {
  return page.getByRole('status')
}

describe('the Login blocks', () => {
  afterAll(async () => {
    await (await shared)?.close()
  })

  it('lists five blocks, each with its provider buttons', () => {
    assert.equal(blocks.length, 5)
    for (let block of blocks) assert.ok(of(block).providers.length > 0, block.name)
  })

  for (let block of blocks) {
    it(`renders ${block.title} at 1280px and 390px in both themes with labeled fields, without an accessibility violation`, async (t) => {
      let { page } = await open(t, `/${block.name}`)
      let found: string[] = []
      for (let width of [1280, 390]) {
        if (width !== 1280) {
          await page.setViewportSize({ width, height: 720 })
          await visit(page, `/${block.name}`)
        }
        assert.equal(await page.getByRole('heading', { level: 1 }).count(), 1, `${block.name} has one page heading`)
        let email = page.getByLabel('Email', { exact: true })
        assert.equal(await email.getAttribute('type'), 'email')
        assert.equal(await email.getAttribute('name'), 'email')
        assert.ok(await email.isVisible())
        let password = page.getByLabel('Password', { exact: true })
        if (!of(block).password) {
          assert.equal(await password.count(), 0)
          assert.equal(await email.getAttribute('autocomplete'), 'email')
        } else {
          assert.equal(await password.getAttribute('type'), 'password')
          assert.equal(await password.getAttribute('autocomplete'), 'current-password')
          assert.equal(await email.getAttribute('autocomplete'), 'username')
          assert.ok(await page.getByRole('link', { name: 'Forgot your password?' }).isVisible())
        }
        for (let name of of(block).providers) {
          assert.ok(await page.getByRole('button', { name, exact: true }).isVisible(), `${block.name} shows ${name}`)
        }
        // The sign-up line and the terms center their text, as upstream, whichever rule rendered first.
        let alignments = await page
          .locator('[data-slot="field-description"]')
          .evaluateAll((lines) => lines.map((line) => getComputedStyle(line).textAlign))
        assert.ok(alignments.length > 0)
        assert.deepEqual(
          alignments,
          alignments.map(() => 'center'),
          block.name,
        )
        for (let theme of ['light', 'dark']) {
          await page.evaluate((value) => document.documentElement.setAttribute('data-theme', value), theme)
          for (let violation of await findAccessibilityViolations(page)) found.push(`${width}px ${theme}: ${violation}`)
        }
      }
      assert.deepEqual(found, [])
    })
  }

  it('reads each text divider as a separator and then its text, with and without JavaScript', async (t) => {
    let found: string[] = []
    let dividers = 0
    for (let javaScript of [false, true]) {
      let { page } = await open(t, `/${blocks[0]!.name}`, { javaScript })
      for (let block of blocks) {
        await visit(page, `/${block.name}`, javaScript)
        for (let divider of await page.locator('div[data-slot="field-separator"]').all()) {
          dividers++
          let text = (await divider.textContent())!.trim()
          let snapshot = await divider.ariaSnapshot()
          if (snapshot !== `- separator\n- text: ${text}`) {
            found.push(`${block.name} ${javaScript ? 'with' : 'without'} JavaScript: ${snapshot}`)
          }
        }
      }
    }
    assert.ok(dividers > 0, 'some blocks divide their providers from the form')
    assert.deepEqual(found, [])
  })

  it('fits every block in a 320px window without scrolling sideways, also with text at 200%', async (t) => {
    let { page } = await open(t, `/${blocks[0]!.name}`, { width: 320 })
    let found: string[] = []
    for (let block of blocks) {
      await visit(page, `/${block.name}`)
      for (let fontSize of ['', '32px']) {
        await page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize)
        let { width, overflowing } = await page.evaluate(() => ({
          width: document.documentElement.scrollWidth,
          overflowing: [...document.body.querySelectorAll('*')]
            .filter((element) => element.getBoundingClientRect().right > innerWidth)
            .map((element) => `${element.localName}: ${element.textContent?.trim().slice(0, 40)}`)
            .at(-1),
        }))
        if (width !== 320) found.push(`${block.name} at ${fontSize || 'the default size'}: ${width}px, ${overflowing}`)
      }
    }
    assert.deepEqual(found, [])
  })

  it('submits every block from the keyboard, says what it would send, and sends nothing', async (t) => {
    let { page, sent } = await open(t, `/${blocks[0]!.name}`)
    for (let block of blocks) {
      await visit(page, `/${block.name}`)
      let url = page.url()
      await page.getByLabel('Email', { exact: true }).focus()
      await page.keyboard.type('reader@example.com')
      if (of(block).password) {
        // From the email to the password: the recovery link sits between them in the reading order.
        await page.getByLabel('Password', { exact: true }).focus()
        await page.keyboard.type('a secret')
      }
      await page.keyboard.press('Enter')
      let expected = of(block).password
        ? 'Demo: nothing was sent. Your app would sign in reader@example.com here.'
        : 'Demo: nothing was sent. Your app would email a sign-in link to reader@example.com here.'
      await status(page).getByText(expected).waitFor()
      assert.equal(page.url(), url, `${block.name} stays on its page`)
      assert.doesNotMatch(await status(page).innerText(), /a secret/)
    }
    assert.deepEqual(sent, [])
  })

  it('refuses an empty form and an address without a domain, as the browser validates them', async (t) => {
    let { page, sent } = await open(t, `/${blocks[0]!.name}`)
    for (let block of blocks) {
      await visit(page, `/${block.name}`)
      let failed = await suppressValidationMessages(page)
      let login = page.getByRole('button', { name: 'Login', exact: true })
      await login.click()
      let email = page.getByLabel('Email', { exact: true })
      await email.fill('reader')
      await email.press('Enter')
      assert.deepEqual(
        await failed(),
        of(block).password ? ['email', 'password', 'email', 'password'] : ['email', 'email'],
        block.name,
      )
      assert.equal(await status(page).innerText(), '', `${block.name} said nothing`)
    }
    assert.deepEqual(sent, [])
  })

  it('leads nowhere from the provider buttons: each says so on the page, without a request or a navigation', async (t) => {
    let { page, sent } = await open(t, `/${blocks[0]!.name}`)
    for (let block of blocks) {
      await visit(page, `/${block.name}`)
      let url = page.url()
      for (let name of of(block).providers) {
        let provider = name.replace(/^(Login|Continue) with /, '')
        await page.getByRole('button', { name, exact: true }).click()
        await status(page).getByText(`Demo: nothing was sent. Your app would continue with ${provider} here.`).waitFor()
      }
      assert.equal(page.url(), url, `${block.name} stays on its page`)
    }
    assert.deepEqual(sent, [])
  })

  it('sends nothing without JavaScript: its Login button waits for the script, and Enter submits nothing', async (t) => {
    let { page, sent } = await open(t, `/${blocks[0]!.name}`, { javaScript: false })
    for (let block of blocks) {
      await visit(page, `/${block.name}`, false)
      let login = page.getByRole('button', { name: 'Login', exact: true })
      assert.ok(await login.isDisabled(), `${block.name}'s Login waits for the script`)
      let email = page.getByLabel('Email', { exact: true })
      await email.fill('reader@example.com')
      if (of(block).password) await page.getByLabel('Password', { exact: true }).fill('a secret')
      await email.press('Enter')
      await login.click({ force: true })
    }
    // A submission would have started its request by now; the next visit shows none came before it.
    await visit(page, '/', false)
    assert.deepEqual(sent, [])
  })

  it('keeps what the reader typed before the script ran, and its demo then says it and sends nothing', async (t) => {
    let pages: Array<{ name: string; sent: string[] }> = []
    for (let block of blocks) {
      // WebKit loads a page's module scripts again without page.route once that page ran them, so each block
      // gets a new page whose hold is set before its first navigation. The hold's teardown is registered before
      // the page's, so a request still held settles before its page and server close.
      let steps: string[] = []
      let hold = createHold(t, { record: (step) => steps.push(step) })
      let { page, sent } = await start(t)
      pages.push({ name: block.name, sent })
      await hold.attach(page, /entry\.ts/)
      // A module script holds DOMContentLoaded, so wait for the server's HTML instead.
      await page.goto(`/${block.name}`, { waitUntil: 'commit' })
      let email = page.getByLabel('Email', { exact: true })
      await email.waitFor()
      for (let waited = 0; !steps.some((step) => step.endsWith('entry.ts held')); waited += 10) {
        assert.ok(waited < 5_000, `${block.name}'s entry reached the hold: ${JSON.stringify(steps)}`)
        await page.waitForTimeout(10)
      }
      assert.equal(await page.locator('html[data-ready]').count(), 0, `${block.name} waits for its entry`)
      let login = page.getByRole('button', { name: 'Login', exact: true })
      assert.ok(await login.isDisabled(), `${block.name}'s Login waits for the script`)
      await email.fill('early@example.com')
      if (of(block).password) await page.getByLabel('Password', { exact: true }).fill('a secret')

      hold.release()
      await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
      assert.equal(hold.outcome, 'released', block.name)
      assert.equal(await email.inputValue(), 'early@example.com', `${block.name} kept the email`)
      await login.and(page.locator(':enabled')).waitFor({ timeout: 5_000 })
      await email.press('Enter')
      let verb = of(block).password ? 'sign in' : 'email a sign-in link to'
      await status(page).getByText(`Demo: nothing was sent. Your app would ${verb} early@example.com here.`).waitFor()
    }
    assert.equal(pages.length, 5)
    assert.deepEqual(
      pages.flatMap(({ name, sent }) => sent.map((request) => `${name}: ${request}`)),
      [],
    )
  })

  it("posts to the app's own route once it's given one, with and without JavaScript", async (t) => {
    for (let javaScript of [false, true]) {
      for (let block of blocks) {
        let { page } = await open(t, `/${block.name}?action=/echo`, { javaScript })
        let email = page.getByLabel('Email', { exact: true })
        await email.fill('reader@example.com')
        let expected = ['email: reader@example.com']
        if (of(block).password) {
          await page.getByLabel('Password', { exact: true }).fill('a secret')
          expected.push('password: 8 characters')
        }
        await email.press('Enter')
        await page.getByRole('heading', { level: 1, name: 'Posted' }).waitFor()
        assert.equal(new URL(page.url()).pathname, '/echo')
        assert.deepEqual(
          await page.getByRole('listitem').allInnerTexts(),
          expected,
          `${block.name}, JavaScript ${javaScript}`,
        )
      }
    }
  })

  registerBlockCases(modules, kit)
})
