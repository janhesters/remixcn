// Drives the Login blocks on the fixture's pages, as an app would serve them:
// every block on wide and narrow windows in both themes with axe-core, its
// labeled fields, a keyboard submit, the browser's validation, 320px with
// text at 200%, provider buttons that lead nowhere, the demo that sends
// nothing with or without JavaScript, and a form given an app's route, which
// posts there with or without JavaScript.
import type { BrowserContext } from 'playwright'
import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { afterAll, describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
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
 * Opens the fixture at a path and waits until it hydrated, and records every
 * request that could carry what the reader typed: any but a GET, and any to
 * another host.
 */
async function open(t: TestContext, path: string, { javaScript = true, width = 1280 }: OpenOptions = {}) {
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
  await visit(page, path, javaScript)
  t.after(() => assert.deepEqual(errors, []))
  return { page, sent }
}

type Page = Awaited<ReturnType<typeof open>>['page']

async function visit(page: Page, path: string, javaScript = true) {
  await page.goto(path, { waitUntil: javaScript ? 'domcontentloaded' : 'load' })
  if (javaScript) await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
}

const blocks = catalogBlocks.filter((block) => block.category === 'login')
/** Login 05 asks only for an email address, to send a sign-in link. */
const withPassword = blocks.filter((block) => block.name !== 'login-05')

/** The provider buttons each block shows, by their names. */
const providers: Record<string, string[]> = {
  'login-01': ['Login with Google'],
  'login-02': ['Login with GitHub'],
  'login-03': ['Login with Apple', 'Login with Google'],
  'login-04': ['Login with Apple', 'Login with Google', 'Login with Meta'],
  'login-05': ['Continue with Apple', 'Continue with Google'],
}

/** The color the browser painted at a point of the window, as sRGB bytes, read from a screenshot in the page itself. */
async function paintedPixel(page: Page, x: number, y: number) {
  let png = await page.screenshot({ clip: { x, y, width: 1, height: 1 }, scale: 'css', animations: 'disabled' })
  return page.evaluate(async (data) => {
    let bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob())
    let canvas = new OffscreenCanvas(1, 1)
    let context = canvas.getContext('2d')!
    context.drawImage(bitmap, 0, 0)
    return Array.from(context.getImageData(0, 0, 1, 1).data).slice(0, 3)
  }, png.toString('base64'))
}

function status(page: Page) {
  return page.getByRole('status')
}

describe('the Login blocks', () => {
  afterAll(async () => {
    await (await shared)?.close()
  })

  it('lists five blocks, each with its provider buttons', () => {
    assert.deepEqual(
      blocks.map((block) => block.name),
      Object.keys(providers),
    )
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
        if (block.name === 'login-05') {
          assert.equal(await password.count(), 0)
          assert.equal(await email.getAttribute('autocomplete'), 'email')
        } else {
          assert.equal(await password.getAttribute('type'), 'password')
          assert.equal(await password.getAttribute('autocomplete'), 'current-password')
          assert.equal(await email.getAttribute('autocomplete'), 'username')
          assert.ok(await page.getByRole('link', { name: 'Forgot your password?' }).isVisible())
        }
        for (let name of providers[block.name]!) {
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

  it('shows the cover of Login 02 from 64rem and of Login 04 from 48rem, and hides it from assistive technology', async (t) => {
    let { page } = await open(t, '/login-02')
    let image = page.locator('img')
    assert.equal(await image.getAttribute('alt'), '')
    assert.ok(await image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth === 1200))
    assert.ok(await image.isVisible())
    await page.setViewportSize({ width: 1000, height: 720 })
    await image.waitFor({ state: 'hidden' })

    // Dimmed and gray in the dark theme, as upstream, by the nearest theme: the system's, the app's data-theme, or a
    // section's that differs from its page's. The placeholder's plain area paints 234 undimmed and 47 dimmed.
    await page.setViewportSize({ width: 1280, height: 720 })
    await image.waitFor({ state: 'visible' })
    let box = (await image.boundingBox())!
    let painted = () => paintedPixel(page, box.x + 20, box.y + 20)
    let setThemes = (root: string | null, section: string | null) =>
      page.evaluate(
        ([root, section]) => {
          for (let [element, value] of [
            [document.documentElement, root],
            [document.body, section],
          ] as const) {
            if (value) element.setAttribute('data-theme', value)
            else element.removeAttribute('data-theme')
          }
        },
        [root, section],
      )
    let found: string[] = []
    for (let [scheme, root, section, expected] of [
      ['light', null, null, 234],
      ['light', 'dark', null, 47],
      ['dark', null, null, 47],
      ['dark', 'light', null, 234],
      ['light', 'dark', 'light', 234],
      ['dark', null, 'light', 234],
      ['light', 'light', 'dark', 47],
    ] as const) {
      await page.emulateMedia({ colorScheme: scheme })
      await setThemes(root, section)
      let pixel = await painted()
      if (pixel.some((channel) => Math.abs(channel - expected) > 2)) {
        found.push(`${scheme} system, root ${root}, section ${section}: [${pixel}], expected ${expected}`)
      }
    }
    assert.deepEqual(found, [])
    await setThemes(null, null)
    await page.emulateMedia({ colorScheme: 'light' })
    await page.setViewportSize({ width: 1000, height: 720 })

    await visit(page, '/login-04')
    let cover = page.locator('[aria-hidden="true"]:has(svg)').last()
    assert.ok(await cover.isVisible())
    await page.setViewportSize({ width: 700, height: 720 })
    await cover.waitFor({ state: 'hidden' })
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
      if (block.name !== 'login-05') {
        // From the email to the password: the recovery link sits between them in the reading order.
        await page.getByLabel('Password', { exact: true }).focus()
        await page.keyboard.type('a secret')
      }
      await page.keyboard.press('Enter')
      let expected =
        block.name === 'login-05'
          ? 'Demo: nothing was sent. Your app would email a sign-in link to reader@example.com here.'
          : 'Demo: nothing was sent. Your app would sign in reader@example.com here.'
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
        block.name === 'login-05' ? ['email', 'email'] : ['email', 'password', 'email', 'password'],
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
      for (let name of providers[block.name]!) {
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
      if (block.name !== 'login-05') await page.getByLabel('Password', { exact: true }).fill('a secret')
      await email.press('Enter')
      await login.click({ force: true })
    }
    // A submission would have started its request by now; the next visit shows none came before it.
    await visit(page, '/', false)
    assert.deepEqual(sent, [])
  })

  it("posts to the app's own route once it's given one, with and without JavaScript", async (t) => {
    for (let javaScript of [false, true]) {
      for (let block of [withPassword[0]!, blocks.at(-1)!]) {
        let { page } = await open(t, `/${block.name}?action=/echo`, { javaScript })
        let email = page.getByLabel('Email', { exact: true })
        await email.fill('reader@example.com')
        let expected = ['email: reader@example.com']
        if (block.name !== 'login-05') {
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
})
