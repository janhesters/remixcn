import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe } from 'remix/test'
import type { TestContext } from 'remix/test'
import type { BrowserContext, BrowserContextOptions, Page as BrowserPage } from 'playwright'

import { contrastRatio } from '../scripts/color.ts'
import { findAccessibilityViolations } from './accessibility.ts'
import { createInputGroupExamples } from './fixtures/input-group/server.tsx'
import { createHold } from './held-entry.ts'
import type { Hold } from './held-entry.ts'
import { tags } from './html.ts'
import { paintColors, toRgba } from './paint.ts'
import { phase, probe, traceOnFailure, watchPage } from './phases.ts'

// Each test records its phases, so one that fails or never finishes says where it was.
const it = probe('input-group')

/** How long the teardown test's request may stay held once it arrived: its context's close ends it at once. */
const heldLimitMs = 10_000

interface OpenOptions {
  // off: the browser runs no script. never: scripting is on, but the page's scripts never load.
  javaScript?: 'on' | 'off' | 'never'
  // Holds the page's entry module, and with it hydration, until its release().
  hold?: Hold
  // Answers the requests it takes, before the examples do.
  answer?: (request: Request) => Promise<Response> | undefined
  // Labels the trace of the one context beside the page that the test exercises.
  contextTrace?: string
  // Runs in the page before its own scripts.
  init?: () => void
  // Installs Playwright's clock before the page loads, so runFor drives its timers.
  clock?: boolean
}

// Pages open with reduced motion, so transitions take 0s and every read sees the final style.
async function open(t: TestContext, { javaScript = 'on', hold, answer, contextTrace, init, clock }: OpenOptions = {}) {
  phase(t, 'open: start')
  // First, so its teardown keeps a failed test's trace before the page closes.
  let trace = traceOnFailure(t)
  let examples = await createInputGroupExamples()
  t.after(() => examples.close())

  let server = await createTestServer((request) => answer?.(request) ?? examples.fetch(request))
  // The runner runs cleanups in the order they were added, and t.serve() adds the
  // close of its page and server. So the contexts a test opens beside that page
  // close first: a connection one keeps open would hold the server's close (#93).
  let contexts: BrowserContext[] = []
  // Before the contexts' close, so its teardown keeps a failed test's trace of that context too.
  let other = contextTrace ? traceOnFailure(t, { label: contextTrace }) : undefined
  t.after(() => Promise.all(contexts.map((context) => context.close())))
  let page = await t.serve(server)
  let browser = page.context().browser()!
  async function newContext(options: BrowserContextOptions = {}) {
    let context = await browser.newContext({ baseURL: server.baseUrl, ...options })
    contexts.push(context)
    return context
  }
  if (javaScript === 'off') page = await (await newContext({ javaScriptEnabled: false })).newPage()
  // A page without JavaScript never answers the watchdog's checks.
  page = watchPage(t, page, { watchdog: javaScript !== 'off' })
  await trace.start(page)

  let errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
  if (javaScript === 'never') {
    await page.route('**/*', (route) =>
      route.request().resourceType() === 'script' ? route.abort() : route.continue(),
    )
  }
  if (hold) await hold.attach(page, '**/entry.ts*')
  if (init) await page.addInitScript(init)
  if (clock) await page.clock.install()
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  // A held entry module also holds the load event, so such a page is read once it commits.
  await page.goto('/', { waitUntil: hold ? 'commit' : 'load' })
  phase(t, 'open: navigated')
  if (javaScript === 'on' && !hold) {
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    phase(t, 'open: hydrated')
  }
  let traceContext = async (otherPage: BrowserPage) => other?.start(otherPage)
  return { page, server, errors, newContext, traceContext }
}

type Page = Awaited<ReturnType<typeof open>>['page']

/**
 * Makes every timer a compositionend listener starts wait a second, as on a
 * busy machine, so a read right after the composition comes first.
 */
function holdCommitTimers() {
  let ending = false
  window.addEventListener('compositionend', () => (ending = true), true)
  window.addEventListener('compositionend', () => (ending = false))
  let setTimeout_ = window.setTimeout.bind(window)
  window.setTimeout = ((handler: TimerHandler, timeout?: number, ...rest: unknown[]) =>
    setTimeout_(handler, ending ? 1000 : timeout, ...rest)) as typeof window.setTimeout
}

function example(page: Page, id: string) {
  return page.locator(`[data-example="${id}"]`)
}

function engine(page: Page) {
  return page.context().browser()?.browserType().name()
}

/** What each slot of a code shows. */
function slots(page: Page, input: string) {
  return page
    .locator(`[data-slot="input-otp"]:has(> input#${input}) [data-slot="input-otp-slot"]`)
    .evaluateAll((elements) => elements.map((slot) => slot.getAttribute('data-char') ?? '').join('|'))
}

/** Which slots of a code are active, and which draws the caret. */
function marks(page: Page, input: string) {
  return page
    .locator(`[data-slot="input-otp"]:has(> input#${input}) [data-slot="input-otp-slot"]`)
    .evaluateAll((elements) =>
      elements
        .map((slot) =>
          slot.hasAttribute('data-caret') ? 'caret' : slot.getAttribute('data-active') === 'true' ? 'on' : '-',
        )
        .join(' '),
    )
}

function selection(page: Page, input: string) {
  return page
    .locator(`#${input}`)
    .evaluate((element: HTMLInputElement) => [element.selectionStart, element.selectionEnd])
}

function computed(page: Page, selector: string, property: string, pseudo?: string) {
  return page
    .locator(selector)
    .first()
    .evaluate((element, [name, pseudoElement]) => getComputedStyle(element, pseudoElement).getPropertyValue(name), [
      property,
      pseudo ?? null,
    ] as const)
}

/** Lists duplicate ids and references to missing ids on the page. */
function checkReferences(page: Page) {
  return page.evaluate(() => {
    let problems: string[] = []
    let ids = [...document.querySelectorAll('[id]')].map((element) => element.id)
    for (let id of ids.filter((id, index) => ids.indexOf(id) !== index)) problems.push(`duplicate id ${id}`)
    for (let element of document.querySelectorAll('[aria-describedby], [aria-labelledby], label[for], [form]')) {
      for (let attribute of ['aria-describedby', 'aria-labelledby', 'for', 'form']) {
        for (let id of (element.getAttribute(attribute) ?? '').split(/\s+/).filter(Boolean)) {
          if (!document.getElementById(id)) problems.push(`${attribute} names missing ${id}`)
        }
      }
    }
    return problems
  })
}

/** The names and values a form sent, as the echo page lists them. */
async function received(page: Page) {
  await page.locator('[data-echo="fields"]').waitFor()
  return page
    .locator('[data-echo="fields"] > div')
    .evaluateAll((rows) =>
      rows.map((row) => `${row.querySelector('dt')!.textContent}=${row.querySelector('dd')!.textContent}`),
    )
}

/**
 * Pastes text into the focused input through the browser's own clipboard,
 * with the keyboard: it copies the text from a scratch textarea first, which
 * works in every engine without clipboard permissions. Focus returns to the
 * input, which selects as it does on any focus.
 */
async function paste(page: Page, text: string) {
  let target = await page.evaluate(() => document.activeElement?.id)
  assert.ok(target, 'paste into a focused element with an id')
  await page.evaluate((value) => {
    let scratch = document.createElement('textarea')
    scratch.id = 'clipboard-scratch'
    scratch.value = value
    document.body.append(scratch)
  }, text)
  await page.locator('#clipboard-scratch').focus()
  await page.keyboard.press('ControlOrMeta+A')
  await page.keyboard.press('ControlOrMeta+C')
  await page.evaluate(() => document.getElementById('clipboard-scratch')?.remove())
  await page.locator(`#${target}`).focus()
  await page.keyboard.press('ControlOrMeta+V')
}

// WCAG 1.4.3 exempts the text of an inactive component, such as the addons a
// disabled control dims with it, but axe can't tell they belong to it. The
// contrast test below measures them at full strength.
const disabledGroup =
  '[data-slot="input-group"]:is([data-disabled="true"], :has([data-slot="input-group-control"]:disabled))'
const dimmedAddons = {
  rule: 'color-contrast',
  selector: `${disabledGroup} [data-slot="input-group-addon"], ${disabledGroup} [data-slot="input-group-addon"] *`,
}

describe('Input Group and Input OTP examples', () => {
  it('render one native control per part with literal states, and hydrate without errors', async (t) => {
    let { page, server, errors } = await open(t)
    let html = await (await fetch(server.baseUrl)).text()
    let all = tags(html)

    assert.deepEqual(
      [
        ...new Set(
          all.filter((tag) => tag.attributes.has('aria-invalid')).map((tag) => tag.attributes.get('aria-invalid')),
        ),
      ].sort(),
      ['false', 'true'],
      'aria-invalid is always "true" or "false", never empty',
    )
    let codes = all.filter((tag) => tag.attributes.get('data-slot') === 'input-otp-input')
    assert.ok(codes.length >= 10)
    for (let code of codes) {
      assert.equal(code.name, 'input')
      assert.equal(code.attributes.get('autocomplete') ?? 'off', code.attributes.get('autocomplete'))
    }
    assert.equal(
      all.filter((tag) => tag.name === 'input' && tag.attributes.get('autocomplete') === 'one-time-code').length,
      codes.length - 1,
      'every code but the masked PIN is an autofill target for one-time codes',
    )
    assert.equal(
      await page
        .locator('[data-slot="input-otp"]')
        .evaluateAll((boxes) => boxes.filter((box) => box.querySelectorAll('input').length !== 1).length),
      0,
      'each code is one input',
    )
    assert.deepEqual(await checkReferences(page), [])
    assert.deepEqual(errors, [])
  })

  it("pass axe-core's WCAG 2.2 A and AA rules, in both color schemes", async (t) => {
    let { page } = await open(t)

    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
      assert.deepEqual(await findAccessibilityViolations(page, { except: [dimmedAddons] }), [], colorScheme)
    }
  })

  it('pass them before the scripts run too', async (t) => {
    // axe runs as a script, so the server HTML is checked with the page's own modules held back.
    let { newContext, traceContext } = await open(t, { contextTrace: 'before' })
    let before = watchPage(t, await (await newContext()).newPage(), { label: 'before' })
    await traceContext(before)
    await before.route('**/assets/**', (route) =>
      route.request().resourceType() === 'stylesheet' ? route.continue() : route.abort(),
    )
    await before.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
    await before.goto('/')

    assert.deepEqual(await findAccessibilityViolations(before, { except: [dimmedAddons] }), [])
  })

  // Node 24's server.close() waits for every connection that hasn't finished a request.
  // In CI, the test above stalled in that close while its own context was still open (#93).
  it('close the contexts their tests open before the server, also with a request unanswered', async (t) => {
    let arrived = Promise.withResolvers<void>()
    let expired = false
    let { newContext } = await open(t, {
      answer(request) {
        if (new URL(request.url).pathname !== '/unanswered') return undefined
        arrived.resolve()
        return new Promise((resolve) => {
          // A server close that waits for requests in progress, as in #93, waits on this response when the
          // contexts close after it, so it's answered at the deadline and the check below names the order (#104).
          let deadline = setTimeout(() => {
            expired = true
            phase(t, `unanswered request: still held ${heldLimitMs / 1000} s after it arrived, so it is answered`)
            resolve(new Response(null, { status: 503 }))
          }, heldLimitMs)
          request.signal.addEventListener('abort', () => {
            clearTimeout(deadline)
            resolve(new Response(null, { status: 499 }))
          })
        })
      },
    })
    // Registered after open(), so it runs after t.serve()'s close of its page and server.
    t.after(function checkCleanupOrder() {
      assert.equal(
        expired,
        false,
        `the unanswered request was still held ${heldLimitMs / 1000} s after it arrived: ` +
          "the contexts a test opens must close before t.serve()'s server, whose close waits on it",
      )
    })
    let other = await (await newContext()).newPage()
    await other.goto('/echo')
    let late = setTimeout(() => arrived.reject(new Error('the request never reached the server')), 10_000)
    await other.evaluate(() => void fetch('/unanswered').catch(() => {}))

    await arrived.promise.finally(() => clearTimeout(late))
  })
})

describe('Input Group', () => {
  it('focuses the control on a press of an addon, and keeps a press of its button on the button', async (t) => {
    let { page } = await open(t)
    let addons = example(page, 'input-group-addons')

    await addons.getByText('incl. VAT').click()
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'input-group-demo-amount')

    let textarea = example(page, 'input-group-textareas')
    await textarea.getByText('Replies go to the customer').click()
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'input-group-demo-reply')

    let send = textarea.getByRole('button', { name: 'Send' })
    await send.click()
    assert.equal(
      await send.evaluate((button) => button === document.activeElement || !document.activeElement?.id),
      true,
    )
    assert.notEqual(await page.evaluate(() => document.activeElement?.id), 'input-group-demo-reply')
  })

  it('moves focus in the order the parts are written, from the input to its buttons', async (t) => {
    let { page } = await open(t)
    let form = example(page, 'input-group-search')

    await form.getByRole('searchbox', { name: 'Search invoices' }).focus()
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Clear')
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), 'Search')
  })

  it('draws the ring and the border on the group while the control has keyboard focus, also in forced colors', async (t) => {
    let { page } = await open(t)
    let group = '[data-panel="light"] [data-slot="input-group"]:has(#light-website)'

    for (let forcedColors of ['none', 'active'] as const) {
      await page.emulateMedia({ colorScheme: 'light', forcedColors, reducedMotion: 'reduce' })
      await page.locator('#light-website').focus()
      assert.equal(await computed(page, group, 'outline-style'), 'solid', forcedColors)
      assert.notEqual(await computed(page, group, 'outline-color'), 'rgba(0, 0, 0, 0)', forcedColors)
      assert.equal(await computed(page, '#light-website', 'outline-style'), 'none', 'the ring moves to the group')
      await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
      assert.equal(await computed(page, group, 'outline-style'), 'none')
      assert.equal(await computed(page, group, 'border-top-style'), 'solid')
    }
  })

  // Hydration reads each rule back as text, where Chromium loses one side of a padding
  // that a shorthand with var() and a longhand set together.
  it('keeps an input above or below its addon as tall once the page hydrates', async (t) => {
    let read = (page: BrowserPage) =>
      page.locator('[data-slot="input-group"]:has(> [data-align^="block-"]) > input').evaluateAll((inputs) =>
        inputs.map((input) => {
          let { paddingTop, paddingBottom } = getComputedStyle(input)
          return [input.getBoundingClientRect().height, paddingTop, paddingBottom].join(' ')
        }),
      )
    let { page: served } = await open(t, { javaScript: 'off' })
    let { page: hydrated } = await open(t)
    let before = await read(served)

    assert.ok(before.length > 0, 'the page shows a stacked input')
    assert.ok(
      before.every((input) => / (4px 12px|12px 4px)$/.test(input)),
      before.join(', '),
    )
    assert.deepEqual(await read(hydrated), before)
  })

  it('sends its search, keeps the button types, and resets with Clear', async (t) => {
    let { page } = await open(t)
    let form = example(page, 'input-group-search')
    let search = form.getByRole('searchbox', { name: 'Search invoices' })

    await search.fill('INV-0042')
    await form.getByRole('button', { name: 'Clear' }).click()
    assert.equal(await search.inputValue(), '')
    assert.equal(new URL(page.url()).pathname, '/', 'Clear submits nothing')

    // Enter presses the form's default button, its first submit button, which sends its own name and value.
    await search.fill('0042')
    await search.press('Enter')
    assert.deepEqual(await received(page), ['q=0042', 'scope=invoices'])

    await page.goto('/')
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    let again = example(page, 'input-group-search')
    assert.equal(await again.getByRole('button', { name: 'Clear' }).getAttribute('type'), 'reset')
    await again.getByRole('searchbox', { name: 'Search invoices' }).fill('Acme')
    await again.getByRole('button', { name: 'Search', exact: true }).click()
    assert.deepEqual(await received(page), ['q=Acme', 'scope=invoices'])
  })

  it('sends the fields of a card form, with the textarea in a group', async (t) => {
    let { page } = await open(t)
    let card = example(page, 'input-group-card')

    await card.getByLabel('Email address').fill('ap@acme.example')
    await card.getByLabel('Website').fill('acme.example')
    await card.getByLabel('Notes for accounts payable').fill('PO-118')
    await card.getByRole('button', { name: 'Save contact' }).click()

    assert.deepEqual(await received(page), ['email=ap@acme.example', 'website=acme.example', 'notes=PO-118'])
  })

  it('keeps focus and its description links while the count and the error change', async (t) => {
    let { page } = await open(t)
    let counter = example(page, 'input-group-counter')
    let message = counter.getByLabel('Message to the customer')

    await message.fill('Thanks!')
    assert.equal(await counter.getByText('7/280 characters').count(), 1)
    assert.equal(await message.getAttribute('aria-invalid'), 'false')
    assert.equal(await message.getAttribute('aria-describedby'), 'input-group-demo-counter-count')

    await message.fill('x'.repeat(285))
    assert.equal(await message.getAttribute('aria-invalid'), 'true')
    assert.equal(
      await message.getAttribute('aria-describedby'),
      'input-group-demo-counter-count input-group-demo-counter-error',
    )
    assert.equal(await counter.getByText('Shorten the message by 5 characters.').count(), 1)

    await message.press('Backspace')
    await message.press('Backspace')
    await message.press('Backspace')
    await message.press('Backspace')
    await message.press('Backspace')
    assert.equal(await message.evaluate((element) => element === document.activeElement), true)
    assert.equal(await message.getAttribute('aria-invalid'), 'false')
    assert.deepEqual(await checkReferences(page), [])
  })

  it('copies a link and says whether it worked', async (t) => {
    let { page } = await open(t)
    let copy = example(page, 'input-group-copy')
    if (engine(page) === 'chromium') await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])

    await copy.getByRole('button', { name: 'Copy link' }).click()
    let status = copy.getByRole('status')
    await page.waitForFunction(
      () => !document.querySelector('#input-group-demo-link-status')?.textContent?.startsWith('Anyone'),
    )

    if (engine(page) === 'chromium') {
      assert.equal(await status.textContent(), 'Copied to the clipboard.')
      assert.equal(await copy.getByRole('button', { name: 'Copied' }).count(), 1)
      assert.equal(await page.evaluate(() => navigator.clipboard.readText()), 'https://pay.example/inv/0042')
    } else {
      assert.ok(
        [
          'Copied to the clipboard.',
          'The browser refused the clipboard. Select the link and copy it yourself.',
        ].includes((await status.textContent()) ?? ''),
      )
    }
  })

  it("keeps the mixins' roles, slots, names and box in the server's HTML without JavaScript", async (t) => {
    let { page } = await open(t, { javaScript: 'off' })
    let amount = page.getByRole('textbox', { name: 'Amount', exact: true }).and(page.locator('#server-amount'))

    let parts = await amount.evaluate((control) => {
      let group = control.parentElement!
      let addon = group.querySelector('[data-slot="input-group-addon"]')!
      let text = addon.querySelector('[data-slot="input-group-text"]')!
      return {
        group: [group.getAttribute('role'), group.getAttribute('data-slot')],
        control: [control.tagName, control.getAttribute('data-slot')],
        addon: [addon.getAttribute('role'), addon.getAttribute('data-align')],
        text: text.textContent,
        borders: [getComputedStyle(group).borderTopWidth, getComputedStyle(control).borderTopWidth],
      }
    })

    assert.deepEqual(parts, {
      group: ['group', 'input-group'],
      control: ['INPUT', 'input-group-control'],
      addon: ['group', 'inline-start'],
      text: 'CHF',
      borders: ['1px', '0px'],
    })
  })

  it('works without JavaScript: the form sends its fields', async (t) => {
    let { page } = await open(t, { javaScript: 'off' })
    let form = example(page, 'input-group-search')

    await form.getByRole('searchbox', { name: 'Search invoices' }).fill('0042')
    await form.getByRole('button', { name: 'Search', exact: true }).click()

    assert.deepEqual(await received(page), ['q=0042', 'scope=invoices'])
  })
})

describe('Input OTP', () => {
  it('fills the slots as the user types, skips refused characters, and moves the active slot', async (t) => {
    let { page } = await open(t)
    let input = page.locator('#input-otp-demo-digits')

    await input.click()
    assert.equal(await marks(page, 'input-otp-demo-digits'), 'caret - - - - -')
    await page.keyboard.type('1a2-３')
    // Firefox types the full-width digit through an input method's composition, which the input cleans up in the
    // next task. A loaded machine can run that task after the next read, so wait for it.
    await page.waitForFunction(
      (element) => !(element as HTMLInputElement).value.includes('３'),
      await input.elementHandle(),
      { timeout: 5000 },
    )
    assert.equal(await input.inputValue(), '123', 'refused characters stay out, and a full-width digit becomes a digit')
    assert.equal(await input.evaluate((element: HTMLInputElement) => element.validity.patternMismatch), false)
    assert.equal(await slots(page, 'input-otp-demo-digits'), '1|2|3|○|○|○'.replace(/○/g, ''))
    assert.equal(await marks(page, 'input-otp-demo-digits'), '- - - caret - -')

    await page.keyboard.type('456')
    assert.equal(await input.inputValue(), '123456')
    assert.equal(await marks(page, 'input-otp-demo-digits'), '- - - - - on', 'a full code selects its last character')

    await page.keyboard.type('7')
    assert.equal(await input.inputValue(), '123457', 'typing replaces it, so the length caps the code')
  })

  it('filters a character an input method commits before the next read, also when timers run late', async (t) => {
    // In Firefox, Playwright types a character a US keyboard lacks, such as ３,
    // as an input method's commit. The code used to clean it up only in a timer,
    // which the read right after typing could beat on a busy machine (PR #72).
    let { page } = await open(t, { init: holdCommitTimers })
    let input = page.locator('#input-otp-demo-digits')

    await input.click()
    await page.keyboard.type('1a2-３')
    let typed = await input.inputValue()
    assert.equal(typed, '123', `the commit is clean once typing returns, not ${typed}`)
  })

  it('steps through the slots with the arrow keys, replaces the selected character and deletes with Backspace', async (t) => {
    let { page } = await open(t)
    let input = page.locator('#input-otp-filled-pairs')

    await input.focus()
    assert.deepEqual(await selection(page, 'input-otp-filled-pairs'), [5, 6])

    await page.keyboard.press('ArrowLeft')
    await page.keyboard.press('ArrowLeft')
    assert.deepEqual(await selection(page, 'input-otp-filled-pairs'), [3, 4])
    assert.equal(await marks(page, 'input-otp-filled-pairs'), '- - - on - -')

    await page.keyboard.type('9')
    assert.equal(await input.inputValue(), '123956')
    assert.deepEqual(await selection(page, 'input-otp-filled-pairs'), [4, 5])

    await page.keyboard.press('Backspace')
    assert.equal(await input.inputValue(), '12396')
    assert.equal(await slots(page, 'input-otp-filled-pairs'), '1|2|3|9|6|')

    await page.keyboard.press('End')
    assert.equal(await marks(page, 'input-otp-filled-pairs'), '- - - - - caret')
    await page.keyboard.press('Backspace')
    assert.equal(await input.inputValue(), '1239')

    await page.keyboard.press('ControlOrMeta+A')
    assert.equal(await marks(page, 'input-otp-filled-pairs'), 'on on on on - -')
    await page.keyboard.type('0')
    assert.equal(await input.inputValue(), '0')
  })

  it('selects the character of a pressed slot', async (t) => {
    let { page } = await open(t)
    let slot = page.locator('[data-slot="input-otp"]:has(> #input-otp-filled-pairs) [data-slot="input-otp-slot"]')

    // The clear input lies over the slots and takes the press, as it does for a user.
    await slot.nth(2).scrollIntoViewIfNeeded()
    let box = (await slot.nth(2).boundingBox())!
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
    // WebKit places the caret by the pointer after the click listeners run, and the input selects the slot again in
    // the next task. A loaded machine can run that task after the next read, so wait for it.
    await page.waitForFunction(
      (element) => {
        let input = element as HTMLInputElement
        return input.selectionStart === 2 && input.selectionEnd === 3
      },
      await page.locator('#input-otp-filled-pairs').elementHandle(),
      { timeout: 5000 },
    )
    assert.deepEqual(await selection(page, 'input-otp-filled-pairs'), [2, 3])
    await page.keyboard.type('0')
    assert.equal(await page.locator('#input-otp-filled-pairs').inputValue(), '120456')
  })

  it('pastes a code without the characters its pattern refuses, capped at the length', async (t) => {
    let { page } = await open(t)
    let input = page.locator('#input-otp-demo-digits')

    await input.focus()
    await paste(page, ' 123-456-789 ')
    assert.equal(await input.inputValue(), '123456')
    assert.equal(await slots(page, 'input-otp-demo-digits'), '1|2|3|4|5|6')

    let key = page.locator('#input-otp-demo-alphanumeric')
    await key.focus()
    await paste(page, 'ab-12-CD')
    assert.equal(await key.inputValue(), 'ab12CD')

    await key.focus()
    await page.keyboard.press('ControlOrMeta+Z')
    assert.equal(await key.inputValue(), '', 'the paste is one step to undo')
  })

  it('keeps a short paste from passing the minimum length, filtered or not', async (t) => {
    let { page } = await open(t)
    let code = page.locator('#input-otp-demo-form-code')
    let verify = example(page, 'input-otp-form').getByRole('button', { name: 'Verify' })
    let blocked = () =>
      code.evaluate((input: HTMLInputElement) => ({ value: input.value, valid: input.form!.checkValidity() }))

    await code.focus()
    await paste(page, '12')
    assert.deepEqual(await blocked(), { value: '12', valid: false })
    await verify.click()
    assert.equal(new URL(page.url()).pathname, '/', 'Verify sends nothing')

    await code.evaluate((input: HTMLInputElement) => input.form!.reset())
    await code.focus()
    await paste(page, '1-2')
    assert.deepEqual(await blocked(), { value: '12', valid: false })
    await verify.click()
    assert.equal(new URL(page.url()).pathname, '/')
  })

  it('fires the native change once the user leaves after a paste, and none after an unchanged paste or a reset', async (t) => {
    let { page } = await open(t)
    await page.evaluate(() => {
      let changes: string[] = []
      Object.assign(window, { changes })
      for (let id of ['input-otp-demo-digits', 'input-otp-demo-form-code']) {
        document.getElementById(id)!.addEventListener('change', (event) => {
          changes.push(`${id}=${(event.target as HTMLInputElement).value}`)
        })
      }
    })
    let changes = () => page.evaluate(() => (window as unknown as { changes: string[] }).changes)
    let leave = () => page.locator('#input-group-demo-search').focus()

    await page.locator('#input-otp-demo-digits').focus()
    await paste(page, '12-34-56')
    await leave()
    assert.deepEqual(await changes(), ['input-otp-demo-digits=123456'])

    await page.locator('#input-otp-demo-digits').focus()
    await paste(page, '12 34 56')
    await leave()
    assert.deepEqual(await changes(), ['input-otp-demo-digits=123456'], 'the same code changes nothing')

    await page.locator('#input-otp-demo-form-code').focus()
    await paste(page, '1-2')
    await leave()
    await page.locator('#input-otp-demo-form-code').evaluate((input: HTMLInputElement) => input.form!.reset())
    await page.locator('#input-otp-demo-form-code').focus()
    await leave()
    assert.equal(await page.locator('#input-otp-demo-form-code').inputValue(), '')
    assert.deepEqual(
      await changes(),
      ['input-otp-demo-digits=123456', 'input-otp-demo-form-code=12'],
      'a reset fires no change',
    )
  })

  it('sends the code with its leading zeroes once it is complete', async (t) => {
    let { page } = await open(t)
    let code = page.locator('#input-otp-auto-code')

    await code.click()
    await page.keyboard.type('007123')

    assert.deepEqual(await received(page), ['code=007123'])
  })

  it("sends the Form example's code only with Verify, where the reference's Verify sits outside any form and sends nothing", async (t) => {
    let { page } = await open(t)
    await page.evaluate(() => {
      let submits = { count: 0 }
      Object.assign(window, { submits })
      document.addEventListener('submit', () => submits.count++, true)
    })

    await page.locator('#input-otp-demo-form-code').click()
    await page.keyboard.type('007123')
    assert.equal(await page.evaluate(() => (window as unknown as { submits: { count: number } }).submits.count), 0)
    assert.equal(new URL(page.url()).pathname, '/')

    await example(page, 'input-otp-form').getByRole('button', { name: 'Verify' }).click()
    assert.deepEqual(await received(page), ['code=007123'])
  })

  it('lets the browser refuse an incomplete code', async (t) => {
    let { page } = await open(t)
    let form = example(page, 'input-otp-form')

    await page.locator('#input-otp-demo-form-code').click()
    await page.keyboard.type('12')
    await form.getByRole('button', { name: 'Verify' }).click()

    assert.equal(new URL(page.url()).pathname, '/')
    assert.equal(
      await page.locator('#input-otp-demo-form-code').evaluate((input: HTMLInputElement) => input.validity.tooShort),
      true,
    )
  })

  it('follows a controlled value and clears it from outside', async (t) => {
    let { page } = await open(t)
    let controlled = example(page, 'input-otp-controlled')

    await page.locator('#input-otp-demo-controlled').click()
    await page.keyboard.type('042')
    assert.equal(await controlled.getByText('You entered: 042').count(), 1)

    let clearable = example(page, 'input-otp-clearable')
    await page.locator('#input-otp-clearable').click()
    await page.keyboard.type('042')
    assert.equal(await clearable.getByText('You entered: 042').count(), 1)
    await clearable.getByRole('button', { name: 'Clear' }).click()
    assert.equal(await page.locator('#input-otp-clearable').inputValue(), '')
    assert.equal(await slots(page, 'input-otp-clearable'), '|||||')
    assert.equal(await clearable.getByText('Enter your one-time password.').count(), 1)
  })

  it('keeps codes apart, masks a PIN, and leaves a disabled code alone', async (t) => {
    let { page } = await open(t)

    await page.locator('#input-otp-demo-masked').click()
    await page.keyboard.type('4821')
    assert.equal(await slots(page, 'input-otp-demo-masked'), '•|•|•|•')
    assert.equal(await page.locator('#input-otp-demo-masked').getAttribute('type'), 'password')
    assert.equal(await slots(page, 'input-otp-demo-pin'), '|||')

    let disabled = page.locator('#input-otp-demo-disabled')
    assert.equal(await disabled.isDisabled(), true)
    assert.equal(await computed(page, '[data-slot="input-otp"]:has(> #input-otp-demo-disabled)', 'opacity'), '0.5')
  })

  it('keeps a code typed before the page hydrates', async (t) => {
    // Created before anything awaits, so its teardown settles the held entry even if the test fails first.
    let hold = createHold(t, { record: (step) => phase(t, step) })
    let { page, errors } = await open(t, { hold })

    await page.locator('#input-otp-demo-digits').click()
    await page.keyboard.type('1234')
    phase(t, 'typed before hydration')
    assert.equal(await page.locator('html[data-ready]').count(), 0, 'the page has not hydrated yet')
    hold.release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    phase(t, 'hydrated')
    await page.waitForFunction(() => !document.querySelector('#input-otp-demo-digits')?.hasAttribute('data-pending'))
    phase(t, 'pending input adopted')

    assert.equal(await page.locator('#input-otp-demo-digits').inputValue(), '1234')
    assert.equal(await slots(page, 'input-otp-demo-digits'), '1|2|3|4||')
    assert.deepEqual(errors, [])
  })

  it('works without JavaScript as a plain text box that validates and submits', async (t) => {
    let { page } = await open(t, { javaScript: 'off' })
    let code = page.locator('#input-otp-demo-form-code')

    assert.notEqual(await computed(page, '#input-otp-demo-form-code', 'color'), 'rgba(0, 0, 0, 0)')
    await code.fill('12345a')
    await example(page, 'input-otp-form').getByRole('button', { name: 'Verify' }).click()
    assert.equal(new URL(page.url()).pathname, '/', 'the native pattern refuses the letter')

    await code.fill('007123')
    await example(page, 'input-otp-form').getByRole('button', { name: 'Verify' }).click()
    assert.deepEqual(await received(page), ['code=007123'])
  })

  it('keeps a code without inputOTP.root() a plain text box in the flow, whose form Verify sends without JavaScript', async (t) => {
    let { page } = await open(t, { javaScript: 'off' })
    let form = page.locator('[data-without-root]')
    let verify = form.getByRole('button', { name: 'Verify' })

    assert.equal(await computed(page, '#rootless-code', 'position'), 'static')
    assert.notEqual(await computed(page, '#rootless-code', 'color'), 'rgba(0, 0, 0, 0)')
    assert.equal(await computed(page, '[data-without-root] [data-slot="input-otp-group"]', 'display'), 'none')
    assert.ok((await page.locator('#rootless-code').boundingBox())!.height < 60, 'the input keeps a text box height')
    await verify.scrollIntoViewIfNeeded()
    assert.equal(
      await verify.evaluate((button) => {
        let { left, top, width, height } = button.getBoundingClientRect()
        let hit = document.elementFromPoint(left + width / 2, top + height / 2)
        return hit !== null && button.contains(hit)
      }),
      true,
      'nothing covers Verify',
    )

    await page.locator('#rootless-code').fill('482915')
    await verify.click()
    assert.deepEqual(await received(page), ['code=482915'])
  })

  it('keeps a code without inputOTP.root() a plain text box once it hydrates, and Verify sends what was typed', async (t) => {
    let { page, errors } = await open(t)
    let code = page.locator('#rootless-code')

    await code.click()
    await page.keyboard.type('007123')
    assert.equal(await code.inputValue(), '007123')
    assert.equal(await computed(page, '#rootless-code', 'position'), 'static')
    assert.notEqual(await computed(page, '#rootless-code', 'color'), 'rgba(0, 0, 0, 0)')
    assert.equal(await computed(page, '[data-without-root] [data-slot="input-otp-slot"]', 'display'), 'none')

    await page.locator('[data-without-root]').getByRole('button', { name: 'Verify' }).click()
    assert.deepEqual(await received(page), ['code=007123'])
    assert.deepEqual(errors, [])
  })

  it("shows a plain text box two seconds after the page's scripts failed to load", async (t) => {
    let { page } = await open(t, { javaScript: 'never' })
    let color = () => computed(page, '#server-code', 'color')

    assert.equal(await color(), 'rgba(0, 0, 0, 0)', 'the slots show at first')
    await page.waitForFunction(
      () => getComputedStyle(document.querySelector('#server-code')!).color !== 'rgba(0, 0, 0, 0)',
      undefined,
      { timeout: 5000 },
    )
    await page.locator('#server-code').fill('482915')
    assert.equal(await page.locator('#server-code').inputValue(), '482915')
  })

  it('draws the ring on the active slot, and the caret only with motion', async (t) => {
    let { page } = await open(t)
    let slot = (index: number) =>
      `[data-panel="light"] [data-slot="input-otp"]:has(> #light-code) [data-slot="input-otp-slot"]:nth-child(${index})`

    await page.locator('#light-code').focus()
    assert.equal(await computed(page, '#light-code', 'outline-style'), 'none')
    assert.equal(await marks(page, 'light-code'), '- - - - caret -')
    assert.equal(await computed(page, '[data-panel="light"] [data-caret]', 'animation-name', '::after'), 'none')

    await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' })
    assert.notEqual(await computed(page, '[data-panel="light"] [data-caret]', 'animation-name', '::after'), 'none')
    assert.equal(await computed(page, `${slot(1)}`, 'outline-style'), 'none')
    let active = '[data-panel="light"] [data-slot="input-otp"]:has(> #light-code) [data-active="true"]'
    assert.equal(await computed(page, active, 'outline-style'), 'solid')
  })

  it('keep slots, separators and the ring visible in forced colors, and hide the running input there', async (t) => {
    let { page } = await open(t)
    await page.emulateMedia({ colorScheme: 'light', forcedColors: 'active', reducedMotion: 'reduce' })
    // WebKit has no forced colors mode, so there is nothing to keep visible.
    if (!(await page.evaluate(() => matchMedia('(forced-colors: active)').matches))) return
    let box = '[data-panel="light"] [data-slot="input-otp"]:has(> #light-code)'

    await page.locator('#light-code').focus()
    assert.equal(await computed(page, '#light-code', 'opacity'), '0')
    assert.equal(await computed(page, `${box} [data-slot="input-otp-slot"]`, 'border-top-style'), 'solid')
    assert.equal(await computed(page, `${box} [data-active="true"]`, 'outline-style'), 'solid')
    assert.equal(await computed(page, `${box} [data-caret]`, 'border-inline-start-style', '::after'), 'solid')
    assert.equal(
      await computed(page, `${box} [data-slot="input-otp-separator"]`, 'border-top-style', '::after'),
      'solid',
    )
    assert.notEqual(
      await computed(page, `${box} [data-slot="input-otp-separator"]`, 'border-top-color', '::after'),
      'rgba(0, 0, 0, 0)',
    )
  })
})

/** Where a code's box, input, last slot and simulated badge are, and whether the input makes room for the badge. */
function badgeLayout(page: Page, id: string) {
  return page.evaluate((id) => {
    let input = document.getElementById(id) as HTMLInputElement
    let box = input.parentElement!
    let slots = box.querySelectorAll('[data-slot="input-otp-slot"]')
    let last = slots[slots.length - 1]!.getBoundingClientRect()
    let badge = document.querySelector(`[data-simulated-badge="${id}"]`)?.getBoundingClientRect()
    let hit = document.elementFromPoint(last.left + last.width / 2, last.top + last.height / 2)
    let rect = box.getBoundingClientRect()
    let beyond = document.elementFromPoint(rect.right + 4, rect.top + rect.height / 2)
    return {
      spaced: input.hasAttribute('data-badge-space'),
      box: box.getBoundingClientRect().toJSON() as DOMRect,
      input: input.getBoundingClientRect().toJSON() as DOMRect,
      last: last.toJSON() as DOMRect,
      badge: badge?.toJSON() as DOMRect | undefined,
      // What a press on the last slot's middle reaches.
      lastSlotTakes: hit === input ? 'input' : hit?.hasAttribute('data-simulated-badge') ? 'badge' : 'other',
      // Whether the input takes presses just past the slots, where it reaches but clips itself.
      beyondTakes: beyond === input ? 'input' : 'other',
      pageOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    }
  }, id)
}

function overlaps(a: DOMRect, b: DOMRect) {
  return a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom
}

/** Waits until the simulated badge of a code sits beside its last slot. */
function badgeBesideLastSlot(page: Page, id: string) {
  return page.waitForFunction(
    (id) => {
      let input = document.getElementById(id)!
      let slots = input.parentElement!.querySelectorAll('[data-slot="input-otp-slot"]')
      let badge = document.querySelector(`[data-simulated-badge="${id}"]`)
      return (
        input.hasAttribute('data-badge-space') &&
        badge !== null &&
        badge.getBoundingClientRect().left >= slots[slots.length - 1]!.getBoundingClientRect().right
      )
    },
    id,
    { timeout: 5000 },
  )
}

// A focus looks for a badge at once, again after 2 and 5 seconds, and makes room within a task of finding it.
const firstBadgeSearch = 300
// Past the last search, 5 seconds after the focus, and the end of the search a second later.
const wholeBadgeSearch = 6100

/**
 * Adds a badge over a code's last slot, 8px inside its input's right edge,
 * that follows the input as a manager's does. A LastPass badge sits beside
 * its field in the field's parent, which names that field; any other badge
 * sits on the page's body and names none.
 */
function addBadge(page: Page, id: string, { besideField = false } = {}) {
  return page.evaluate(
    ({ id, besideField }) => {
      let input = document.getElementById(id)!
      let badge = document.createElement('div')
      badge.dataset.simulatedBadge = id
      if (besideField) badge.setAttribute('data-lastpass-icon-root', 'true')
      Object.assign(badge.style, {
        position: 'fixed',
        zIndex: '2147483646',
        width: '24px',
        height: '24px',
        background: '#c8102e',
      })
      let place = () => {
        let rect = input.getBoundingClientRect()
        badge.style.left = `${rect.right - 32}px`
        badge.style.top = `${rect.top + (rect.height - 24) / 2}px`
      }
      new ResizeObserver(place).observe(input)
      if (besideField) input.after(badge)
      else document.body.append(badge)
      place()
    },
    { id, besideField },
  )
}

describe('Input OTP beside a password manager badge', () => {
  it('moves the badge beside the last slot when there is room, and keeps typing, paste and the form', async (t) => {
    let { page, errors } = await open(t)
    let input = page.locator('#badge-room')
    // In view first, so the press scrolls nothing and the row's place compares.
    await input.scrollIntoViewIfNeeded()
    let before = await badgeLayout(page, 'badge-room')
    assert.equal(before.spaced, false, 'no room is taken before a badge shows')
    assert.equal(before.input.width, before.box.width)

    await input.click()
    await badgeBesideLastSlot(page, 'badge-room')
    let after = await badgeLayout(page, 'badge-room')
    assert.ok(after.badge && !overlaps(after.badge, after.last), 'the badge stays clear of the last slot')
    assert.deepEqual(after.box, before.box, 'the slot row keeps its place and size')
    assert.equal(after.input.width, after.box.width + 40, 'the input reaches 40px past the slots')
    assert.equal(after.lastSlotTakes, 'input', 'a press on the last slot reaches the input')
    assert.equal(after.pageOverflow, 0, 'the page does not scroll sideways')
    assert.equal(after.beyondTakes, 'other', 'the room the input adds is clipped, so it takes no presses')

    await page.keyboard.type('12')
    await paste(page, '34-56')
    assert.equal(await input.inputValue(), '123456')
    assert.equal(await slots(page, 'badge-room'), '1|2|3|4|5|6')
    assert.equal(await marks(page, 'badge-room'), '- - - - - on', 'the last slot shows its ring')
    await page.locator('#badge-tight').fill('987654')
    await page.locator('#badge-off').fill('000111')
    await page.getByRole('button', { name: 'Send codes' }).click()
    assert.deepEqual(await received(page), ['room=123456', 'tight=987654', 'off=000111'])
    assert.deepEqual(errors, [])
  })

  it('leaves the badge over the last slot in a tight container, then makes room once the container has it', async (t) => {
    let { page } = await open(t)

    await page.locator('#badge-tight').click()
    await page.waitForTimeout(firstBadgeSearch)
    let tight = await badgeLayout(page, 'badge-tight')
    assert.equal(tight.spaced, false, 'the input keeps the slots size')
    assert.equal(tight.input.width, tight.box.width)
    assert.ok(tight.badge && overlaps(tight.badge, tight.last), 'the badge stays where its manager put it')
    assert.equal(tight.pageOverflow, 0)
    assert.equal(
      await page.locator('[data-tight]').evaluate((element) => element.scrollWidth - element.clientWidth),
      0,
      'the tight container does not scroll sideways',
    )

    // Its badge stays found: once the container stops clipping, the next room check makes room.
    await page.locator('[data-tight]').evaluate((element) => {
      ;(element as HTMLElement).style.overflowX = 'visible'
    })
    await badgeBesideLastSlot(page, 'badge-tight')
  })

  it('makes room only while the window has it', async (t) => {
    let { page } = await open(t)
    await page.locator('#badge-room').click()
    await badgeBesideLastSlot(page, 'badge-room')

    // At 280px, the window ends less than 40px past the slots.
    await page.setViewportSize({ width: 280, height: 720 })
    await page.waitForFunction(() => !document.getElementById('badge-room')!.hasAttribute('data-badge-space'))
    let narrow = await badgeLayout(page, 'badge-room')
    let room = await page.evaluate((right) => document.documentElement.clientWidth - right, narrow.box.right)
    assert.ok(room < 40, `the window leaves ${room}px beside the slots`)
    assert.equal(narrow.pageOverflow, 0, 'the page does not scroll sideways')
    assert.ok(narrow.badge && overlaps(narrow.badge, narrow.last), 'the badge falls back over the last slot')

    await page.setViewportSize({ width: 1280, height: 720 })
    await badgeBesideLastSlot(page, 'badge-room')
  })

  it('gives the room back before the next paint when the layout tightens without a resize', async (t) => {
    // Regression: at 320px, text back at 100% after a push left a 1px sideways scroll until the next second's
    // check, and a scroll in that time counted the input's own overflow as room; https://github.com/janhesters/remixcn/pull/463
    let { page } = await open(t)
    await page.setViewportSize({ width: 280, height: 720 })
    await page.evaluate(() => (document.documentElement.style.fontSize = '32px'))
    await page.locator('#badge-room').click()
    await badgeBesideLastSlot(page, 'badge-room')

    let next = await page.evaluate(async () => {
      let root = document.documentElement
      root.style.fontSize = ''
      // The scroll the reviewer made before the room check, in the same task.
      window.scrollBy(1, 0)
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
      return {
        spaced: document.getElementById('badge-room')!.hasAttribute('data-badge-space'),
        overflow: root.scrollWidth - root.clientWidth,
        scrolled: window.scrollX,
      }
    })
    assert.deepEqual(next, { spaced: false, overflow: 0, scrolled: 0 })
    let layout = await badgeLayout(page, 'badge-room')
    assert.ok(layout.badge && overlaps(layout.badge, layout.last), 'the badge falls back over the last slot')
    await page.evaluate(() => window.scrollBy(40, 0))
    assert.equal(await page.evaluate(() => window.scrollX), 0, 'the page still does not scroll sideways')
  })

  it('keeps the input at the slots size with the strategy off', async (t) => {
    let { page } = await open(t, { clock: true })

    await page.locator('#badge-off').click()
    await page.clock.runFor(wholeBadgeSearch)
    let off = await badgeLayout(page, 'badge-off')
    assert.equal(off.spaced, false)
    assert.equal(off.input.width, off.box.width)
    assert.ok(off.badge && overlaps(off.badge, off.last), 'the badge stays over the last slot, as in input-otp')
  })

  it('takes no room for a code without a badge', async (t) => {
    let { page } = await open(t, { clock: true })
    let input = page.locator('#input-otp-demo-digits')

    await input.click()
    await page.clock.runFor(wholeBadgeSearch)
    let plain = await badgeLayout(page, 'input-otp-demo-digits')
    assert.equal(plain.spaced, false)
    assert.equal(plain.badge, undefined)
    assert.equal(plain.input.width, plain.box.width)
    await page.keyboard.type('123')
    assert.equal(await input.inputValue(), '123')
  })

  it('takes no room for a known badge that names another field', async (t) => {
    let { page } = await open(t, { clock: true })
    let input = page.locator('#input-otp-demo-digits')
    // In view first, so the press scrolls nothing and the badge stays on the probe point.
    await input.scrollIntoViewIfNeeded()
    // A LastPass badge beside a field of another form, which names that field. It covers
    // the point where the code looks for a badge that names no field: 18px inside the
    // slots' right edge, halfway down.
    let probe = await page.evaluate(() => {
      let box = document.getElementById('input-otp-demo-digits')!.parentElement!
      let rect = box.getBoundingClientRect()
      let point = { x: rect.right - 18, y: rect.top + rect.height / 2 }
      let row = document.createElement('div')
      let field = Object.assign(document.createElement('input'), { id: 'other-field' })
      field.setAttribute('aria-label', 'Another field')
      let badge = document.createElement('div')
      badge.setAttribute('data-lastpass-icon-root', 'true')
      Object.assign(badge.style, {
        position: 'fixed',
        zIndex: '2147483646',
        width: '24px',
        height: '24px',
        left: `${point.x - 12}px`,
        top: `${point.y - 12}px`,
      })
      row.append(field, badge)
      document.body.append(row)
      return point
    })

    await input.click()
    await page.clock.runFor(wholeBadgeSearch)
    assert.equal(
      await page.evaluate(
        ({ x, y }) => document.elementFromPoint(x, y)?.hasAttribute('data-lastpass-icon-root'),
        probe,
      ),
      true,
      "the other field's badge covers the probe point",
    )
    let layout = await badgeLayout(page, 'input-otp-demo-digits')
    assert.equal(layout.spaced, false)
    assert.equal(layout.input.width, layout.box.width)
    await page.keyboard.type('123')
    assert.equal(await input.inputValue(), '123')
  })

  for (let { name, besideField, after } of [
    { name: 'a LastPass badge beside the code, two seconds after the focus', besideField: true, after: 1000 },
    { name: 'a badge on the page over the code, five seconds after the focus', besideField: false, after: 4000 },
  ]) {
    it(`makes room for ${name}`, async (t) => {
      let { page } = await open(t, { clock: true })
      let input = page.locator('#input-otp-demo-digits')
      // Paused after hydration, so only runFor moves the search, however slow the machine.
      await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1000)

      await input.click()
      await page.keyboard.type('12')
      await page.clock.runFor(after)
      await addBadge(page, 'input-otp-demo-digits', { besideField })
      assert.equal((await badgeLayout(page, 'input-otp-demo-digits')).spaced, false, 'no search ran since it came')

      await page.clock.runFor(1100)
      assert.equal((await badgeLayout(page, 'input-otp-demo-digits')).spaced, true, 'the next search found it')
      // The page's animation frames run again, which the wait polls with.
      await page.clock.resume()
      await badgeBesideLastSlot(page, 'input-otp-demo-digits')
      let layout = await badgeLayout(page, 'input-otp-demo-digits')
      assert.equal(layout.input.width, layout.box.width + 40)
      assert.equal(layout.pageOverflow, 0)
      assert.ok(layout.badge && !overlaps(layout.badge, layout.last), 'the badge stays clear of the last slot')
      assert.equal(await page.evaluate(() => document.activeElement?.id), 'input-otp-demo-digits', 'focus stays')
      await page.keyboard.type('34')
      assert.equal(await input.inputValue(), '1234')
      assert.equal(await slots(page, 'input-otp-demo-digits'), '1|2|3|4||')
    })
  }

  it('follows room that leaves and comes back within one task, and never overflows', async (t) => {
    // Regression: two room checks in one task removed the room and left it out once it came back;
    // https://github.com/janhesters/remixcn/issues/638
    let { page } = await open(t)
    await page.locator('#badge-room').click()
    await page.keyboard.type('12')
    await badgeBesideLastSlot(page, 'badge-room')

    let states = await page.evaluate(async () => {
      let input = document.getElementById('badge-room')!
      let box = input.parentElement!
      let holder = box.parentElement!
      let root = document.documentElement
      let read = () => ({
        spaced: input.hasAttribute('data-badge-space'),
        overflow: root.scrollWidth - root.clientWidth,
      })
      let frame = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
      let tighten = () => {
        holder.style.overflowX = 'hidden'
        holder.style.maxWidth = `${box.getBoundingClientRect().width}px`
      }
      let loosen = () => {
        holder.style.overflowX = ''
        holder.style.maxWidth = ''
      }
      let notify = () => window.dispatchEvent(new Event('resize'))

      let seen: Array<ReturnType<typeof read>> = []
      tighten()
      notify()
      seen.push(read())
      loosen()
      notify()
      seen.push(read())
      await frame()
      seen.push(read())
      tighten()
      notify()
      notify()
      seen.push(read())
      await frame()
      seen.push(read())
      loosen()
      notify()
      await frame()
      seen.push(read())
      return seen
    })
    assert.deepEqual(states, [
      { spaced: false, overflow: 0 },
      { spaced: true, overflow: 0 },
      { spaced: true, overflow: 0 },
      { spaced: false, overflow: 0 },
      { spaced: false, overflow: 0 },
      { spaced: true, overflow: 0 },
    ])
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'badge-room', 'focus stays')
    assert.equal(await page.locator('#badge-room').inputValue(), '12')
    assert.equal(await slots(page, 'badge-room'), '1|2||||')
  })
})

describe('Input Group and Input OTP styles', () => {
  it('keep text, addons, slots and placeholders at 4.5:1 or more, in both themes', async (t) => {
    let { page } = await open(t)
    let failures: string[] = []

    for (let theme of ['light', 'dark']) {
      let selector = [
        '[data-slot="input-group-control"]',
        '[data-slot="input-group-addon"]:not(:has(> *))',
        '[data-slot="input-group-text"]',
        '[data-slot="input-otp-slot"][data-char]',
      ]
        .map((part) => `[data-theme="${theme}"] ${part}:not([data-slot="field"][data-disabled] *)`)
        .join(', ')
      for (let { label, background, text } of await paintColors(page, selector)) {
        let ratio = contrastRatio(toRgba(text), toRgba(background))
        if (ratio < 4.5) failures.push(`${theme} ${label}: ${ratio.toFixed(2)}`)
      }
    }

    assert.deepEqual(failures, [], failures.join('\n'))
  })

  it('mirror addons and slots in right-to-left text', async (t) => {
    let { page } = await open(t)
    let input = (await page.locator('#rtl-search').boundingBox())!
    let start = (await page.getByText('الفواتير').boundingBox())!
    let end = (await page.getByText('١٢ نتيجة').boundingBox())!

    assert.ok(start.x >= input.x + input.width - 1, 'the start addon sits on the right')
    assert.ok(end.x + end.width <= input.x + 1, 'the end addon sits on the left')

    let slot = page.locator('[data-slot="input-otp"]:has(> #rtl-code) [data-slot="input-otp-slot"]')
    let first = (await slot.nth(0).boundingBox())!
    let last = (await slot.nth(5).boundingBox())!
    assert.ok(first.x > last.x, 'the first slot sits on the right')
    assert.equal(await slots(page, 'rtl-code'), '1|2|3|||')
  })

  it('take no time to change colors with reduced motion', async (t) => {
    let { page } = await open(t)

    assert.equal((await computed(page, '[data-slot="input-group"]', 'transition-duration')).trim(), '0s')
    assert.equal((await computed(page, '[data-slot="input-otp-slot"]', 'transition-duration')).trim(), '0s')
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    assert.notEqual((await computed(page, '[data-slot="input-group"]', 'transition-duration')).trim(), '0s')
  })

  it('fit 320px without scrolling sideways, also with text at 200%', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 800 })
    let overflow = () =>
      page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    let spilled = () =>
      page.evaluate(() =>
        [...document.querySelectorAll('[data-slot="input-group"], [data-slot="input-otp"]')]
          .filter((box) => box.getBoundingClientRect().right > document.documentElement.clientWidth + 1)
          .map((box) => box.querySelector('input, textarea')?.id),
      )

    // Every slot stays inside its code's input, where a press reaches the input. A code without a root shows no slots.
    let escaped = () =>
      page.evaluate(() =>
        [
          ...document.querySelectorAll<HTMLInputElement>(
            '[data-slot="input-otp"] > input[data-slot="input-otp-input"]',
          ),
        ].flatMap((input) =>
          [...input.parentElement!.querySelectorAll('[data-slot="input-otp-slot"]')]
            .filter((slot) => {
              slot.scrollIntoView({ block: 'center' })
              let inner = slot.getBoundingClientRect()
              let outer = input.getBoundingClientRect()
              let hit = document.elementFromPoint(inner.left + inner.width / 2, inner.top + inner.height / 2)
              return (
                inner.left < outer.left - 0.5 ||
                inner.right > outer.right + 0.5 ||
                inner.top < outer.top - 0.5 ||
                inner.bottom > outer.bottom + 0.5 ||
                hit !== input
              )
            })
            .map((slot) => `${input.id}[${slot.getAttribute('data-index')}]`),
        ),
      )

    assert.equal(await overflow(), 0)
    assert.deepEqual(await spilled(), [])
    assert.deepEqual(await escaped(), [])
    await page.evaluate(() => (document.documentElement.style.fontSize = '32px'))
    assert.equal(await overflow(), 0)
    assert.deepEqual(await spilled(), [])
    assert.deepEqual(await escaped(), [])
  })
})
