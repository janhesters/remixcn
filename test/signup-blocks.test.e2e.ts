// Drives the Signup blocks on the fixture's pages, as an app would serve them:
// every block on wide and narrow windows in both themes with axe-core, its
// labeled fields and their help text, a keyboard submit, the browser's
// validation with a password that's too short or doesn't match, 320px with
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

const blocks = catalogBlocks.filter((block) => block.category === 'signup')

/** A field each block may ask for: its label, name, type and autocomplete value, and what the tests type. */
interface SignupField {
  label: string
  name: string
  type: string
  autocomplete: string
  value: string
}

const name: SignupField = {
  label: 'Full Name',
  name: 'name',
  type: 'text',
  autocomplete: 'name',
  value: 'Robin Reader',
}
const email: SignupField = {
  label: 'Email',
  name: 'email',
  type: 'email',
  autocomplete: 'email',
  value: 'reader@example.com',
}
const password: SignupField = {
  label: 'Password',
  name: 'password',
  type: 'password',
  autocomplete: 'new-password',
  value: 'a long secret',
}
const confirmation: SignupField = { ...password, label: 'Confirm Password', name: 'confirm-password' }

/** The fields each block asks for, in their order. */
const fields: Record<string, SignupField[]> = {
  'signup-01': [name, email, password, confirmation],
  'signup-02': [name, email, password, confirmation],
  'signup-03': [name, email, password, confirmation],
  'signup-04': [email, password, confirmation],
  'signup-05': [email],
}

/** The provider buttons each block shows, by their names. */
const providers: Record<string, string[]> = {
  'signup-01': ['Sign up with Google'],
  'signup-02': ['Sign up with GitHub'],
  'signup-03': [],
  'signup-04': ['Sign up with Apple', 'Sign up with Google', 'Sign up with Meta'],
  'signup-05': ['Continue with Apple', 'Continue with Google'],
}

const withPasswords = blocks.filter((block) => fields[block.name]!.includes(password))

function status(page: Page) {
  return page.getByRole('status')
}

function createAccount(page: Page) {
  return page.getByRole('button', { name: 'Create Account', exact: true })
}

/** Fills every field a block asks for with the values the tests use. */
async function fillAll(page: Page, block: string) {
  for (let field of fields[block]!) await page.getByLabel(field.label, { exact: true }).fill(field.value)
}

describe('the Signup blocks', () => {
  afterAll(async () => {
    await (await shared)?.close()
  })

  it('lists five blocks, each with its fields and provider buttons', () => {
    assert.deepEqual(
      blocks.map((block) => block.name),
      Object.keys(fields),
    )
    assert.deepEqual(Object.keys(providers), Object.keys(fields))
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
        let names = await page
          .locator('form input')
          .evaluateAll((inputs) => inputs.map((input) => input.getAttribute('name')))
        assert.deepEqual(
          names,
          fields[block.name]!.map((field) => field.name),
          `${block.name} asks for its fields, in order`,
        )
        for (let field of fields[block.name]!) {
          let input = page.getByLabel(field.label, { exact: true })
          assert.ok(await input.isVisible(), `${block.name} shows ${field.label}`)
          assert.equal(await input.getAttribute('type'), field.type)
          assert.equal(await input.getAttribute('autocomplete'), field.autocomplete, `${block.name}: ${field.label}`)
          assert.equal(await input.getAttribute('required'), '')
          if (field.type === 'password') assert.equal(await input.getAttribute('minlength'), '8')
        }
        // Every help text a field names is on the page.
        let described = await page.locator('form input[aria-describedby]').evaluateAll((inputs) =>
          inputs.flatMap((input) =>
            input
              .getAttribute('aria-describedby')!
              .split(' ')
              .map((id) => document.getElementById(id)?.textContent?.trim() ?? `missing #${id}`),
          ),
        )
        assert.ok(!described.some((text) => text.startsWith('missing')), `${block.name}: ${described.join(', ')}`)
        if (fields[block.name]!.includes(password)) {
          assert.ok(described.includes('Must be at least 8 characters long.'), `${block.name} explains the password`)
        }
        for (let provider of providers[block.name]!) {
          let button = page.getByRole('button', { name: provider, exact: true })
          assert.ok(await button.isVisible(), `${block.name} shows ${provider}`)
        }
        assert.ok(await page.getByRole('link', { name: 'Sign in' }).isVisible(), `${block.name} links its sign-in`)
        // The sign-in line and the terms center their text, as upstream, whichever rule rendered first.
        let alignments = await page
          .locator('[data-slot="field-description"]')
          .filter({ hasText: /Already have an account\?|By clicking continue/ })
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

  it('shows the cover of Signup 02 from 64rem and of Signup 04 from 48rem, and hides it from assistive technology', async (t) => {
    let { page } = await open(t, '/signup-02')
    let cover = page.locator('[aria-hidden="true"]:has(svg)').last()
    assert.ok(await cover.isVisible())
    await page.setViewportSize({ width: 1000, height: 720 })
    await cover.waitFor({ state: 'hidden' })

    await visit(page, '/signup-04')
    let image = page.locator('img')
    assert.equal(await image.getAttribute('alt'), '')
    assert.ok(await image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth === 1200))
    assert.ok(await image.isVisible())

    // Grayed and dimmed in the dark theme, as upstream, by the nearest theme: the system's, the page's or a section's.
    let layers = () =>
      image.evaluate((img) => {
        let cover = img.parentElement!
        return [getComputedStyle(cover, '::before').backgroundColor, getComputedStyle(cover, '::after').backgroundColor]
      })
    let setThemes = (root: string | null, section: string | null) =>
      page.evaluate(
        ([html, body]) => {
          for (let [element, value] of [
            [document.documentElement, html],
            [document.body, body],
          ] as const) {
            if (value) element.setAttribute('data-theme', value)
            else element.removeAttribute('data-theme')
          }
        },
        [root, section],
      )
    let plain = ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0)']
    let dimmed = ['rgb(0, 0, 0)', 'rgb(51, 51, 51)']
    assert.deepEqual(await layers(), plain)
    await setThemes('dark', null)
    assert.deepEqual(await layers(), dimmed)
    await setThemes('dark', 'light')
    assert.deepEqual(await layers(), plain)
    await setThemes('light', 'dark')
    assert.deepEqual(await layers(), dimmed)
    await setThemes(null, null)
    await page.emulateMedia({ colorScheme: 'dark' })
    assert.deepEqual(await layers(), dimmed)
    await setThemes('light', null)
    assert.deepEqual(await layers(), plain)
    await setThemes(null, null)
    await page.emulateMedia({ colorScheme: 'light' })

    await page.setViewportSize({ width: 700, height: 720 })
    await image.waitFor({ state: 'hidden' })
  })

  it("fills Signup 02's cover with shadcn's placeholder, dimmed in the nearest dark theme", async (t) => {
    let { page } = await open(t, '/signup-02')
    let cover = page.locator('[aria-hidden="true"]:has(svg)').last()
    let picture = cover.locator('svg')
    let [coverBox, pictureBox] = await Promise.all([cover.boundingBox(), picture.boundingBox()])
    assert.deepEqual(pictureBox, coverBox)

    // shadcn's dark:brightness-[0.2] paints #eaeaea as #2f2f2f.
    let base = () =>
      picture
        .locator('rect')
        .first()
        .evaluate((rect) => getComputedStyle(rect).fill)
    let setTheme = (selector: string, theme: string | null) =>
      page.evaluate(
        ([selector, value]) => {
          let element = document.querySelector(selector!)!
          if (value) element.setAttribute('data-theme', value)
          else element.removeAttribute('data-theme')
        },
        [selector, theme],
      )
    let light = 'rgb(234, 234, 234)'
    let dimmed = 'rgb(47, 47, 47)'
    assert.equal(await base(), light)
    await setTheme('html', 'dark')
    assert.equal(await base(), dimmed)
    await setTheme('body', 'light')
    assert.equal(await base(), light)
    await setTheme('body', null)
    await setTheme('html', null)
    await page.emulateMedia({ colorScheme: 'dark' })
    assert.equal(await base(), dimmed)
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
      for (let field of fields[block.name]!) {
        await page.getByLabel(field.label, { exact: true }).focus()
        await page.keyboard.type(field.value)
      }
      await page.keyboard.press('Enter')
      await status(page)
        .getByText('Demo: nothing was sent. Your app would create an account for reader@example.com here.')
        .waitFor()
      assert.equal(page.url(), url, `${block.name} stays on its page`)
      assert.doesNotMatch(await status(page).innerText(), /a long secret|Robin/)
    }
    assert.deepEqual(sent, [])
  })

  it('refuses an empty form and an address without a domain, as the browser validates them', async (t) => {
    let { page, sent } = await open(t, `/${blocks[0]!.name}`)
    for (let block of blocks) {
      await visit(page, `/${block.name}`)
      let failed = await suppressValidationMessages(page)
      await createAccount(page).click()
      let names = fields[block.name]!.map((field) => field.name)
      assert.deepEqual(await failed(), names, `${block.name} refuses every empty field`)

      await fillAll(page, block.name)
      let address = page.getByLabel('Email', { exact: true })
      await address.fill('reader')
      await address.press('Enter')
      assert.deepEqual(await failed(), [...names, 'email'], `${block.name} refuses an address without a domain`)
      assert.equal(await status(page).innerText(), '', `${block.name} said nothing`)
    }
    assert.deepEqual(sent, [])
  })

  it('refuses a password under 8 characters and a confirmation that differs, and takes them once they match', async (t) => {
    let { page, sent } = await open(t, `/${withPasswords[0]!.name}`)
    for (let block of withPasswords) {
      await visit(page, `/${block.name}`)
      let failed = await suppressValidationMessages(page)
      await fillAll(page, block.name)
      let first = page.getByLabel('Password', { exact: true })
      let second = page.getByLabel('Confirm Password', { exact: true })

      // Typed, as a reader would: the browser checks a minimum length only on what the user typed.
      for (let input of [first, second]) {
        await input.clear()
        await input.pressSequentially('short')
      }
      await second.press('Enter')
      assert.deepEqual(await failed(), ['password', 'confirm-password'], `${block.name} wants 8 characters`)

      await first.fill('a long secret')
      await second.fill('a long secrex')
      await second.press('Enter')
      assert.deepEqual(await failed(), ['password', 'confirm-password', 'confirm-password'], block.name)
      assert.equal(
        await second.evaluate((input: HTMLInputElement) => input.validationMessage),
        "Passwords don't match.",
      )
      assert.equal(await status(page).innerText(), '', `${block.name} said nothing`)

      // Changing the password instead of the confirmation makes them match too.
      await first.fill('a long secrex')
      await second.press('Enter')
      await status(page).getByText('Your app would create an account for reader@example.com here.').waitFor()
      assert.equal((await failed()).length, 3, `${block.name} took the matching passwords`)
    }
    assert.deepEqual(sent, [])
  })

  it('leads nowhere from the provider buttons: each says so on the page, without a request or a navigation', async (t) => {
    let { page, sent } = await open(t, `/${blocks[0]!.name}`)
    for (let block of blocks) {
      await visit(page, `/${block.name}`)
      let url = page.url()
      for (let name of providers[block.name]!) {
        let provider = name.replace(/^(Sign up|Continue) with /, '')
        await page.getByRole('button', { name, exact: true }).click()
        await status(page).getByText(`Demo: nothing was sent. Your app would continue with ${provider} here.`).waitFor()
      }
      assert.equal(page.url(), url, `${block.name} stays on its page`)
    }
    assert.deepEqual(sent, [])
  })

  it('sends nothing without JavaScript: its Create Account button waits for the script, and Enter submits nothing', async (t) => {
    let { page, sent } = await open(t, `/${blocks[0]!.name}`, { javaScript: false })
    for (let block of blocks) {
      await visit(page, `/${block.name}`, false)
      let button = createAccount(page)
      assert.ok(await button.isDisabled(), `${block.name}'s Create Account waits for the script`)
      await fillAll(page, block.name)
      await page.getByLabel('Email', { exact: true }).press('Enter')
      await button.click({ force: true })
    }
    // A submission would have started its request by now; the next visit shows none came before it.
    await visit(page, '/', false)
    assert.deepEqual(sent, [])
  })

  it("posts to the app's own route once it's given one, with and without JavaScript", async (t) => {
    for (let javaScript of [false, true]) {
      for (let block of [blocks[0]!, blocks.at(-1)!]) {
        let { page } = await open(t, `/${block.name}?action=/echo`, { javaScript })
        await fillAll(page, block.name)
        await page.getByLabel('Email', { exact: true }).press('Enter')
        await page.getByRole('heading', { level: 1, name: 'Posted' }).waitFor()
        assert.equal(new URL(page.url()).pathname, '/echo')
        assert.deepEqual(
          await page.getByRole('listitem').allInnerTexts(),
          fields[block.name]!.map((field) =>
            field.type === 'password' ? `${field.name}: 13 characters` : `${field.name}: ${field.value}`,
          ),
          `${block.name}, JavaScript ${javaScript}`,
        )
      }
    }
  })
})
