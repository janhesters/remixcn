import * as assert from 'remix/assert'
import type { Browser, BrowserContext, Locator, Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { addDays, formatCivilDate, formatWrittenDate, todayIn } from '#remixcn/lib/civil-date.ts'
import type { CivilDate } from '#remixcn/lib/civil-date.ts'
import { contrastRatio } from '../scripts/color.ts'
import { findAccessibilityViolations, withMoreContrast } from './accessibility.ts'
import { createCalendarExamples, fixtureToday } from './fixtures/calendar/server.tsx'
import { paintColors, toRgba } from './paint.ts'
import { suppressValidationMessages } from './validation.ts'

interface OpenOptions {
  colorScheme?: 'light' | 'dark'
  reducedMotion?: 'reduce' | 'no-preference'
  javaScriptEnabled?: boolean
  /** The browser's time zone, such as 'Pacific/Kiritimati'. */
  timezoneId?: string
  /** Whether to wait for hydration; false keeps the module scripts from loading at all. */
  hydrate?: boolean
  /** The page to open (defaults to `/`). */
  path?: string
  /** Sets the page up before it loads. */
  prepare?: (page: Page) => Promise<unknown>
  /** What a reader does once the server's HTML shows and before the script runs. */
  typed?: (page: Page) => Promise<unknown>
}

/** Keeps the module scripts from loading, so the page stays as the server rendered it. */
async function keepScriptsOut(page: Page) {
  await page.route('**/assets/**', (route) =>
    route.request().url().endsWith('.css') ? route.continue() : route.abort(),
  )
}

// Pages open with reduced motion, so transitions take 0s and every read sees the final style.
async function open(t: TestContext, options: OpenOptions = {}) {
  let {
    colorScheme = 'light',
    reducedMotion = 'reduce',
    javaScriptEnabled = true,
    timezoneId,
    hydrate = true,
    path = '/',
    prepare,
    typed,
  } = options
  let examples = await createCalendarExamples()
  t.after(() => void examples.close())

  let server = await createTestServer(examples.fetch)
  // Cleanups run in the order they're registered, and the server's close waits for every request a context still
  // holds, so close the context first. In CI, a test without JavaScript stalled in that close (#93, #198).
  let context: BrowserContext | undefined
  t.after(() => context?.close())
  let page = await t.serve(server)
  if (!javaScriptEnabled || timezoneId || !hydrate) {
    context = await page.context().browser()!.newContext({ javaScriptEnabled, timezoneId, baseURL: server.baseUrl })
    page = await context.newPage()
  }
  if (!hydrate) await keepScriptsOut(page)

  let errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
  await page.emulateMedia({ colorScheme, reducedMotion })
  await prepare?.(page)
  await page.goto(path, typed && { waitUntil: 'commit' })
  await typed?.(page)
  if (javaScriptEnabled && hydrate) await page.locator('html[data-ready]').waitFor({ state: 'attached' })
  return { page, server, errors }
}

function example(page: Page, name: string) {
  return page.locator(`[data-example="${name}"]`)
}

/** The selector of a date picker's popover, which renders in the body once its client entry runs (#824). */
async function pickerOf(page: Page, name: string) {
  let id = await example(page, name)
    .locator('[aria-haspopup="dialog"][aria-controls]')
    .first()
    .getAttribute('aria-controls')
  assert.ok(id, `${name} names no popover`)
  return `[id="${id}"]`
}

function dayIn(page: Page, scope: string, date: string) {
  return page.locator(`${scope} [data-slot="calendar-day"][data-day="${date}"]:not([data-outside]) > button`)
}

/** Waits until the day button of `date` has focus: focus moves a frame after a popover opens. */
async function waitFocusedDay(page: Page, date: string) {
  await page.waitForFunction((date) => document.activeElement?.getAttribute('data-day') === date, date, {
    timeout: 5000,
  })
}

function focusedDay(page: Page) {
  return page.evaluate(() => document.activeElement?.getAttribute('data-day') ?? document.activeElement?.tagName)
}

async function waitFocused(page: Page, selector: string) {
  await page.waitForFunction((selector) => document.activeElement === document.querySelector(selector), selector)
}

function isOpen(page: Page, selector: string) {
  return page.locator(selector).evaluate((element) => element.matches(':popover-open'))
}

async function echoed(page: Page) {
  await page.locator('[data-echo="fields"]').waitFor()
  return page
    .locator('[data-echo="fields"] > div')
    .evaluateAll((rows) =>
      rows.map((row) => [row.querySelector('dt')?.textContent, row.querySelector('dd')?.textContent]),
    )
}

/** Each calendar's grids, today and picked days, as the page shows them now. */
function calendarState(page: Page) {
  return page.locator('[data-slot="calendar"]').evaluateAll((calendars) => {
    // A date picker's calendar renders at the end of its form or the body once its entry runs (#824), so each
    // calendar counts where its trigger is.
    let placeOf = (calendar: Element) => {
      let content = calendar.closest('[data-slot="popover-content"]')
      return (content?.id ? document.querySelector(`[aria-controls="${content.id}"]`) : null) ?? calendar
    }
    return calendars
      .map((calendar) => ({ calendar, place: placeOf(calendar) }))
      .sort((a, b) => (a.place.compareDocumentPosition(b.place) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
      .map(({ calendar, place }) => ({
        example: place.closest('[data-example]')?.getAttribute('data-example'),
        grids: [...calendar.querySelectorAll('[data-slot="calendar-grid"]')].map((grid) =>
          grid.getAttribute('aria-label'),
        ),
        today: [...calendar.querySelectorAll('[data-slot="calendar-day"][data-today]')].map((cell) =>
          cell.getAttribute('data-day'),
        ),
        selected: [...calendar.querySelectorAll('[data-slot="calendar-day"][aria-selected="true"]')].map((cell) =>
          cell.getAttribute('data-day'),
        ),
        // A calendar in a closed popover takes no focus, so only a calendar that shows has a tab stop to compare.
        tabStop: calendar.checkVisibility()
          ? calendar.querySelector('[data-slot="calendar-day-button"][tabindex="0"]')?.getAttribute('data-day')
          : undefined,
        // A date picker's native field holds the form value until its script runs, and its calendar from then on.
        inputs: [
          ...calendar.querySelectorAll<HTMLInputElement>('input[type="hidden"]'),
          ...(place === calendar
            ? []
            : place.parentElement!.querySelectorAll<HTMLInputElement>('input[type="date"][name]')),
        ].map((input) => input.value),
      }))
  })
}

const timeTrigger = '[data-example="date-picker-time"] button[data-variant="outline"]'

/**
 * Opens the examples in a context of its own whose scripts never load, with the page's animations paused, so a transition
 * that starts as theme.css applies keeps its first value, and reads the time picker's outline button once the page
 * loaded. With `read`, it holds theme.css, forces a style or layout read meanwhile, as #312's probe did, and then lets
 * the stylesheet through. Chromium only, since the pause runs through its DevTools protocol.
 */
async function timeTriggerAsThemeApplies(browser: Browser, baseURL: string, read?: 'style' | 'layout') {
  let context = await browser.newContext({ baseURL })
  try {
    let page = await context.newPage()
    await keepScriptsOut(page)
    let cdp = await context.newCDPSession(page)
    await cdp.send('Animation.enable')
    await cdp.send('Animation.setPlaybackRate', { playbackRate: 0 })
    let release = () => {}
    if (read) {
      let held = new Promise<void>((resolve) => (release = resolve))
      await page.route('**/lib/theme.css*', async (route) => {
        await held
        await route.continue()
      })
    }
    let loaded = page.goto('/')
    if (read) {
      let heading = page.locator('h1')
      await heading.waitFor({ state: 'attached' })
      await heading.evaluate(
        (element, read) => (read === 'style' ? getComputedStyle(element).color : element.getBoundingClientRect().width),
        read,
      )
      assert.equal(
        await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--spacing')),
        '',
        'theme.css still loads during the read',
      )
      release()
    }
    await loaded
    return await page.locator(timeTrigger).evaluate((button) => {
      let style = getComputedStyle(button)
      return {
        color: style.color,
        backgroundColor: style.backgroundColor,
        borderColor: style.borderColor,
        boxShadow: style.boxShadow,
        transitions: button.getAnimations().map((animation) => (animation as CSSTransition).transitionProperty),
      }
    })
  } finally {
    await context.close()
  }
}

describe('Calendar and Date Picker examples', () => {
  it('hydrate every example without errors and pass axe in both themes', async (t) => {
    for (let colorScheme of ['light', 'dark'] as const) {
      let { page, errors } = await open(t, { colorScheme })
      let violations = await findAccessibilityViolations(page)
      assert.deepEqual(violations, [], `${colorScheme}: ${violations.join('\n')}`)
      assert.deepEqual(errors, [], errors.join('\n'))
    }
  })

  it('pass axe before hydration, and hydrate to the grids the server rendered', async (t) => {
    let { page: unhydrated } = await open(t, { hydrate: false })
    let violations = await findAccessibilityViolations(unhydrated)
    assert.deepEqual(violations, [], violations.join('\n'))
    let server = await calendarState(unhydrated)

    let { page } = await open(t)
    assert.deepEqual(await calendarState(page), server)
    assert.ok(server.length > 20)
  })

  for (let [label, choice] of [
    ['Month', '11'],
    ['Year', '2025'],
  ] as const) {
    it(`show the grid's month in the ${label.toLowerCase()} dropdown once it hydrates after an earlier pick`, async (t) => {
      let examples = await createCalendarExamples()
      t.after(() => void examples.close())
      let page = await t.serve(await createTestServer(examples.fetch))
      let release!: () => void
      let held = new Promise<void>((resolve) => (release = resolve))
      await page.route(/entry\.ts/, async (route) => {
        await held
        await route.continue()
      })
      // A module script holds DOMContentLoaded, so wait for the server's HTML instead.
      await page.goto('/', { waitUntil: 'commit' })
      let single = example(page, 'calendar-single')
      let dropdown = single.locator(`select[aria-label="${label}"]`)
      await dropdown.waitFor()

      await dropdown.selectOption(choice)
      release()
      await page.locator('html[data-ready]').waitFor({ state: 'attached' })

      assert.equal(await single.locator('[data-slot="calendar-grid"]').getAttribute('aria-label'), 'October 2026')
      assert.equal(await single.locator('select[aria-label="Month"]').inputValue(), '10')
      assert.equal(await single.locator('select[aria-label="Year"]').inputValue(), '2026')
    })
  }

  for (let timezoneId of ['Pacific/Kiritimati', 'Pacific/Pago_Pago']) {
    it(`keep today and every picked day in a browser in ${timezoneId}`, async (t) => {
      let { page: unhydrated } = await open(t, { hydrate: false })
      let server = await calendarState(unhydrated)
      let { page } = await open(t, { timezoneId })
      assert.deepEqual(await calendarState(page), server)
      assert.equal(await page.evaluate(() => Intl.DateTimeFormat().resolvedOptions().timeZone), timezoneId)

      // A day picked near the year's end submits as itself.
      let form = example(page, 'form')
      await form.locator('[aria-haspopup="dialog"][id$="-trigger"]').click()
      await waitFocusedDay(page, fixtureToday)
      await page.keyboard.press('ArrowRight')
      await page.keyboard.press('Enter')
      assert.match(
        (await form.locator('[aria-haspopup="dialog"][id$="-trigger"]').textContent()) ?? '',
        /October 31, 2026/,
      )
      await page.keyboard.press('Escape')
      await form.getByRole('button', { name: 'Send' }).click()
      let fields = await echoed(page)
      assert.deepEqual(
        fields.filter(([name]) => name === 'due'),
        [['due', '2026-10-31']],
      )
    })
  }

  it('open a date picker from the keyboard on today, move by day, week and month, pick, and return focus', async (t) => {
    let { page } = await open(t)
    let basic = '[data-example="date-picker-basic"]'
    let trigger = page.locator(`${basic} [aria-haspopup="dialog"][id$="-trigger"]`)
    let content = await pickerOf(page, 'date-picker-basic')

    await example(page, 'date-picker-basic').locator('h3').click()
    await page.keyboard.press('Tab')
    assert.equal(await trigger.evaluate((element) => element === document.activeElement), true)
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
    await page.keyboard.press('Enter')
    await waitFocusedDay(page, fixtureToday)
    assert.equal(await isOpen(page, content), true)
    assert.equal(await trigger.getAttribute('aria-expanded'), 'true')

    await page.keyboard.press('ArrowLeft')
    assert.equal(await focusedDay(page), '2026-10-29')
    assert.deepEqual(
      await page
        .locator(`${content} [data-slot="calendar-day-button"][tabindex="0"]`)
        .evaluateAll((buttons) => buttons.map((button) => button.getAttribute('data-day'))),
      ['2026-10-29'],
      'the open calendar keeps one tab stop, on the focused day',
    )
    await page.keyboard.press('ArrowDown')
    await waitFocusedDay(page, '2026-11-05')
    assert.equal(
      await page.locator(`${content} [data-slot="calendar-grid"]`).getAttribute('aria-label'),
      'November 2026',
    )
    await page.keyboard.press('PageUp')
    await waitFocusedDay(page, '2026-10-05')
    await page.keyboard.press('Home')
    assert.equal(await focusedDay(page), '2026-10-04')
    await page.keyboard.press('End')
    assert.equal(await focusedDay(page), '2026-10-10')
    await page.keyboard.press('Shift+PageDown')
    await waitFocusedDay(page, '2027-10-10')
    await page.keyboard.press('Shift+PageUp')
    await waitFocusedDay(page, '2026-10-10')
    await page.keyboard.press('Space')
    assert.equal(await trigger.evaluate((element) => element.textContent?.trim()), 'October 10, 2026')
    // The trigger names itself from its label and the day it shows.
    assert.equal(
      await example(page, 'date-picker-basic').getByRole('button', { name: 'Date October 10, 2026' }).count(),
      1,
    )
    assert.equal(
      await dayIn(page, content, '2026-10-10').evaluate((button) =>
        button.parentElement?.getAttribute('aria-selected'),
      ),
      'true',
    )

    // The basic picker stays open; Escape closes it and focus returns to the trigger.
    await page.keyboard.press('Escape')
    await page.waitForFunction((selector) => !document.querySelector(selector)?.matches(':popover-open'), content)
    await waitFocused(page, `${basic} [aria-haspopup="dialog"][id$="-trigger"]`)

    // Opening again lands on the picked day.
    await page.keyboard.press('Enter')
    await waitFocusedDay(page, '2026-10-10')
    // Tab moves on to the next control and keeps one tab stop in the grid.
    let stops = await page.locator(`${content} [data-slot="calendar-day-button"][tabindex="0"]`).count()
    assert.equal(stops, 1)
  })

  it('close the date-of-birth picker once a day is picked with the pointer, and pick a year from its dropdown', async (t) => {
    let { page } = await open(t)
    let dob = example(page, 'date-picker-dob')
    let trigger = dob.locator('[aria-haspopup="dialog"][id$="-trigger"]')
    let content = await pickerOf(page, 'date-picker-dob')
    await trigger.click()
    await waitFocusedDay(page, fixtureToday)

    let year = page.locator(`${content} select[aria-label="Year"]`)
    await year.selectOption('1990')
    let month = page.locator(`${content} select[aria-label="Month"]`)
    let before = await month.elementHandle()
    await month.focus()
    await month.selectOption('4')
    assert.equal(await page.locator(`${content} [data-slot="calendar-grid"]`).getAttribute('aria-label'), 'April 1990')
    // The same select stays, with focus, once the grid moved.
    assert.equal(await before!.evaluate((select) => select.isConnected && select === document.activeElement), true)
    await dayIn(page, content, '1990-04-17').click()

    await page.waitForFunction((selector) => !document.querySelector(selector)?.matches(':popover-open'), content)
    assert.equal(await trigger.textContent(), 'Apr 17, 1990')
    await waitFocused(page, '[data-example="date-picker-dob"] [aria-haspopup="dialog"][id$="-trigger"]')
    // Days after today can't be picked.
    await trigger.click()
    await waitFocusedDay(page, '1990-04-17')
  })

  it('pick a range across two months with the pointer and write it the way the locale writes ranges', async (t) => {
    let { page } = await open(t)
    let range = example(page, 'date-picker-range')
    let trigger = range.locator('[aria-haspopup="dialog"][id$="-trigger"]')
    let content = await pickerOf(page, 'date-picker-range')
    assert.match((await trigger.textContent()) ?? '', /Jan 20\s–\sFeb 9, 2026/)
    await trigger.click()
    await waitFocusedDay(page, '2026-01-20')
    // A day before the start moves the start; a day after it moves the end.
    await dayIn(page, content, '2026-01-27').click()
    assert.match((await trigger.textContent()) ?? '', /Jan 20\s–\s27, 2026/)
    await dayIn(page, content, '2026-01-14').click()
    assert.match((await trigger.textContent()) ?? '', /Jan 14\s–\s27, 2026/)
    await dayIn(page, content, '2026-02-03').click()
    assert.match((await trigger.textContent()) ?? '', /Jan 14\s–\sFeb 3, 2026/)
    let selected = await page
      .locator(`${content} [data-slot="calendar-day"][aria-selected="true"]:not([data-outside])`)
      .evaluateAll((cells) => cells.map((cell) => cell.getAttribute('data-day')))
    assert.equal(selected.length, 21)
    assert.equal(selected[0], '2026-01-14')
    assert.equal(selected.at(-1), '2026-02-03')
    await page.locator(`${content} [data-slot="calendar-next"]`).click()
    assert.deepEqual(
      await page
        .locator(`${content} [data-slot="calendar-grid"]`)
        .evaluateAll((grids) => grids.map((grid) => grid.getAttribute('aria-label'))),
      ['February 2026', 'March 2026'],
    )
  })

  it('take a typed day in words or as ISO, refuse any other, open from Arrow Down and write the picked day', async (t) => {
    let { page } = await open(t)
    let field = example(page, 'date-picker-input')
    let input = field.getByRole('textbox', { name: 'Subscription date' })
    let content = await pickerOf(page, 'date-picker-input')

    assert.equal(await input.inputValue(), 'June 01, 2026')

    // A day that doesn't exist, a numeric date and a day without its year are refused, not guessed.
    for (let text of ['February 29, 2026', '2026-02-29', '03/04/2026', 'June 1']) {
      await input.fill(text)
      await input.press('Tab')
      assert.equal(await input.getAttribute('aria-invalid'), 'true', text)
      assert.match((await field.getByRole('alert').textContent()) ?? '', /Enter a day that exists/)
      assert.equal(await input.evaluate((element: HTMLInputElement) => element.validity.customError), true)
      assert.match((await input.getAttribute('aria-describedby')) ?? '', /error/)
    }

    await input.fill('2024-02-28')
    assert.equal(await input.getAttribute('aria-invalid'), null)
    await input.press('ArrowDown')
    await waitFocusedDay(page, '2024-02-28')
    await page.keyboard.press('Escape')
    await waitFocused(page, '[data-example="date-picker-input"] input:not([type="hidden"])')

    await input.fill('29 Feb 2024')
    await input.press('ArrowDown')
    await waitFocusedDay(page, '2024-02-29')
    assert.equal(
      await page.locator(`${content} [data-slot="calendar-grid"]`).getAttribute('aria-label'),
      'February 2024',
    )
    await page.keyboard.press('ArrowRight')
    await waitFocusedDay(page, '2024-03-01')
    await page.keyboard.press('Enter')
    await page.waitForFunction((selector) => !document.querySelector(selector)?.matches(':popover-open'), content)
    assert.equal(await input.inputValue(), 'March 01, 2024')
    await waitFocused(page, '[data-example="date-picker-input"] input:not([type="hidden"])')

    // The field reads back a picked day of a year below 1000.
    await input.fill('0999-06-01')
    await input.press('ArrowDown')
    await waitFocusedDay(page, '0999-06-01')
    await page.keyboard.press('ArrowRight')
    await waitFocusedDay(page, '0999-06-02')
    await page.keyboard.press('Enter')
    await page.waitForFunction((selector) => !document.querySelector(selector)?.matches(':popover-open'), content)
    assert.equal(await input.inputValue(), 'June 02, 0999')
    assert.equal(await input.getAttribute('aria-invalid'), null)
    assert.equal(await example(page, 'date-picker-input').locator('input[type="hidden"]').inputValue(), '0999-06-02')
  })

  it('leave the whole line to the text at rest, and clear it by pointer or keyboard once it has focus', async (t) => {
    let { page } = await open(t)
    let field = example(page, 'date-picker-input')
    let input = field.getByRole('textbox', { name: 'Subscription date' })
    let clear = field.getByRole('button', { name: 'Clear date' })
    let focused = () => input.evaluate((element) => element === document.activeElement)
    let calendarButton = field.getByRole('button', { name: 'Select date' })
    await input.scrollIntoViewIfNeeded()

    let rest = (await input.boundingBox())!
    let button = (await calendarButton.boundingBox())!
    assert.ok(button.x - (rest.x + rest.width) < 4, 'the text reaches the calendar button')
    await page.mouse.click(rest.x + rest.width - 2, rest.y + rest.height / 2)
    assert.equal(await focused(), true)

    let box = (await clear.boundingBox())!
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
    assert.equal(await input.inputValue(), '')
    assert.equal(await focused(), true)
    assert.equal(await clear.count(), 0)

    await input.fill('June 1, 2026')
    await input.press('Tab')
    assert.equal(await clear.evaluate((element) => element === document.activeElement), true)
    await page.keyboard.press('Enter')
    assert.equal(await input.inputValue(), '')
    assert.equal(await focused(), true)
  })

  it('read relative and written days from the given today, and submit no day for other words', async (t) => {
    let { page } = await open(t)
    let field = example(page, 'date-picker-natural-language')
    let input = field.getByRole('textbox', { name: 'Schedule Date' })
    let line = field.locator('[data-slot="field-description"]')
    let content = await pickerOf(page, 'date-picker-natural-language')
    let says = (day: string) => `Your post will be published on ${day}.`

    // WebKit doesn't scroll to a field a script focuses, and a calendar whose field is out of view stays hidden.
    await input.scrollIntoViewIfNeeded()

    // The fixture's today is 30 October 2026.
    assert.equal(await input.inputValue(), 'In 2 days')
    assert.equal(await line.textContent(), says('November 01, 2026'))
    assert.equal(await input.getAttribute('aria-describedby'), await line.getAttribute('id'))
    for (let [text, day] of [
      ['Tomorrow', 'October 31, 2026'],
      ['next week', 'November 06, 2026'],
      ['in 9 weeks', 'January 01, 2027'],
      ['June 1, 2040', 'June 01, 2040'],
    ] as const) {
      await input.fill(text)
      assert.equal(await line.textContent(), says(day), text)
    }
    await input.press('ArrowDown')
    await waitFocusedDay(page, '2040-06-01')
    await page.keyboard.press('Escape')

    for (let text of ['next friday', '03/04/2026', 'soon']) {
      await input.fill(text)
      assert.doesNotMatch((await line.textContent()) ?? '', /published/, text)
      await input.press('Tab')
      assert.equal(await input.getAttribute('aria-invalid'), 'true', text)
      assert.match((await field.getByRole('alert').textContent()) ?? '', /Enter a day, such as tomorrow/)
    }

    await input.fill('tomorrow')
    await field.getByRole('button', { name: 'Select date' }).click()
    await waitFocusedDay(page, '2026-10-31')
    await dayIn(page, content, '2026-10-12').click()
    await page.waitForFunction((selector) => !document.querySelector(selector)?.matches(':popover-open'), content)
    assert.equal(await input.inputValue(), 'October 12, 2026')
    assert.equal(await line.textContent(), says('October 12, 2026'))
  })

  it("read text typed before the script ran, and until then hold back a form whose text isn't the value's", async (t) => {
    let { page: unhydrated } = await open(t, { hydrate: false })
    let subscription = example(unhydrated, 'form').getByRole('textbox', { name: 'Subscription date' })
    let valid = () => subscription.evaluate((element: HTMLInputElement) => element.checkValidity())
    let sent = () =>
      unhydrated
        .locator('form[data-example="form"]')
        .evaluate((form: HTMLFormElement) => [
          new FormData(form).get('subscription'),
          new FormData(form).get('publish'),
        ])
    assert.equal(await subscription.inputValue(), 'June 01, 2026')
    assert.equal(await valid(), true)
    assert.deepEqual(await sent(), ['2026-06-01', '2026-11-01'])
    for (let text of ['July 15, 2026', 'June 011 2026', '   ', '']) {
      await subscription.fill(text)
      assert.equal(await valid(), false, `"${text}" waits for the script`)
    }
    let refused = await suppressValidationMessages(unhydrated)
    await subscription.fill('June 011 2026')
    await example(unhydrated, 'form').getByRole('button', { name: 'Send' }).click()
    assert.deepEqual(await refused(), [await subscription.getAttribute('id')])
    assert.equal(await unhydrated.locator('[data-echo]').count(), 0)
    // The calendar opens natively.
    let calendarButton = example(unhydrated, 'form').getByRole('button', { name: 'Select date' }).first()
    let content = `[id="${await calendarButton.getAttribute('aria-controls')}"]`
    await calendarButton.click()
    assert.equal(await isOpen(unhydrated, content), true)

    let release = () => {}
    let held = new Promise<void>((resolve) => (release = resolve))
    let { page } = await open(t, {
      prepare: (page) =>
        page.route('**/assets/**', async (route) => {
          if (!route.request().url().endsWith('.css')) await held
          await route.continue()
        }),
      typed: async (page) => {
        await example(page, 'form').getByRole('textbox', { name: 'Subscription date' }).fill('July 15, 2026')
        release()
      },
    })
    let value = page.locator('[data-example="form"] input[type="hidden"][name="subscription"]')
    await page.waitForFunction(
      () =>
        document.querySelector<HTMLInputElement>('[data-example="form"] input[type="hidden"][name="subscription"]')
          ?.value === '2026-07-15',
    )
    assert.equal(await value.count(), 1)
  })

  it('reset every field of the form to its default, and submit what it shows', async (t) => {
    let { page } = await open(t)
    let form = example(page, 'form')
    let input = form.getByRole('textbox', { name: 'Subscription date' })
    let rangeScope = '[data-example="form"] [role="group"][aria-label="Stay"]'

    await input.fill('July 15, 2026')
    await form.getByRole('textbox', { name: 'Schedule Date' }).fill('tomorrow')
    await form.locator('[aria-haspopup="dialog"][id$="-trigger"]').click()
    await waitFocusedDay(page, fixtureToday)
    await page.keyboard.press('Enter')
    await page.keyboard.press('Escape')
    await dayIn(page, rangeScope, '2026-10-20').click()

    await form.getByRole('button', { name: 'Reset' }).click()
    await page.waitForFunction(
      () => document.querySelector('[data-example="form"] input[name="subscription"]') !== null,
    )
    await page.waitForFunction(
      (scope) =>
        [...document.querySelectorAll<HTMLInputElement>(`${scope} input[type="hidden"]`)].map((i) => i.value).join() ===
        '2026-10-12,2026-10-16',
      rangeScope,
    )
    assert.equal(await input.inputValue(), 'June 01, 2026')
    assert.equal(await form.getByRole('textbox', { name: 'Schedule Date' }).inputValue(), 'In 2 days')
    await page.waitForFunction(() => {
      let sent = new FormData(document.querySelector<HTMLFormElement>('form[data-example="form"]')!)
      return sent.get('subscription') === '2026-06-01' && sent.get('publish') === '2026-11-01'
    })
    assert.equal(
      await form
        .locator('[aria-haspopup="dialog"][id$="-trigger"]')
        .textContent()
        .then((text) => text?.trim()),
      'Pick a date',
    )

    // An empty required field blocks the submit. WebKit's own message would
    // starve the next click of frames (see validation.ts).
    let invalidControls = await suppressValidationMessages(page)
    await input.fill('')
    await input.blur()
    await form.getByRole('button', { name: 'Send' }).click()
    assert.equal(await page.locator('[data-echo]').count(), 0)
    assert.deepEqual(await invalidControls(), [await input.getAttribute('id')])
    assert.equal(await input.evaluate((element: HTMLInputElement) => element.validity.valueMissing), true)
    assert.equal(await input.evaluate((element) => element === document.activeElement), false)

    // Spaces fill a required text field for the browser, but they name no day.
    await input.fill('   ')
    await input.blur()
    await form.getByRole('button', { name: 'Send' }).click()
    assert.equal(await page.locator('[data-echo]').count(), 0)
    assert.equal(await input.evaluate((element: HTMLInputElement) => element.checkValidity()), false)

    await input.fill('2026-12-24')
    await dayIn(page, rangeScope, '2026-10-20').click()
    await form.getByRole('button', { name: 'Send' }).click()
    // The date picker's field renders at the end of the form once its entry runs (#824), so it's sent last.
    assert.deepEqual(await echoed(page), [
      ['subscription', '2026-12-24'],
      ['publish', '2026-11-01'],
      ['stay', '2026-10-12'],
      ['stay', '2026-10-20'],
      ['due', '(empty)'],
    ])
  })

  it('submit and reset the form without JavaScript, through the typed field and the default values', async (t) => {
    let { page } = await open(t, { javaScriptEnabled: false })
    let form = example(page, 'form')
    let input = form.getByRole('textbox', { name: 'Subscription date' })
    assert.equal(await form.getByRole('button', { name: 'Clear date' }).isVisible(), false, 'clearing needs the script')

    // A native date field stands in for each text field.
    assert.equal(await input.getAttribute('type'), 'date')
    await input.fill('2026-07-15')
    await form.getByRole('button', { name: 'Reset' }).click()
    assert.equal(await input.inputValue(), '2026-06-01')
    await input.fill('')
    assert.equal(await input.evaluate((element: HTMLInputElement) => element.validity.valueMissing), true)

    // The other picker's native field takes a day, resets and submits it under the same name.
    let due = form.getByRole('textbox', { name: 'Date', exact: true })
    await due.fill('2026-11-20')
    await form.getByRole('button', { name: 'Reset' }).click()
    assert.equal(await due.inputValue(), '')
    await due.fill('2026-11-20')

    await input.fill('2026-09-01')
    await form.getByRole('button', { name: 'Send' }).click()
    assert.deepEqual(await echoed(page), [
      ['subscription', '2026-09-01'],
      ['publish', '2026-11-01'],
      ['due', '2026-11-20'],
      ['stay', '2026-10-12'],
      ['stay', '2026-10-16'],
    ])
  })

  it("show native date fields in place of each picker's trigger without JavaScript", async (t) => {
    let { page } = await open(t, { javaScriptEnabled: false })
    let fields: Array<[example: string, name: string, value: string]> = [
      ['date-picker-demo', 'Choose a date', ''],
      ['date-picker-basic', 'Date', ''],
      ['date-picker-range', 'From', '2026-01-20'],
      ['date-picker-range', 'To', '2026-02-09'],
      ['date-picker-dob', 'Date of birth', ''],
      ['date-picker-time', 'Date', ''],
      ['date-picker-input', 'Subscription Date', '2026-06-01'],
      ['date-picker-natural-language', 'Schedule Date', '2026-11-01'],
      ['rtl-date-picker', 'اختر تاريخًا', ''],
    ]
    for (let [name, label, value] of fields) {
      let field = example(page, name)
        .locator('input[type="date"]')
        .and(page.getByRole('textbox', { name: label, exact: true }))
      assert.equal(await field.isVisible(), true, `${name} shows ${label}`)
      assert.equal(await field.inputValue(), value, `${name}: ${label}`)
      assert.equal(
        await example(page, name).locator('[aria-haspopup="dialog"]').isVisible(),
        false,
        `${name}'s trigger`,
      )
    }
    let shown = await page.locator('input[type="date"]').evaluateAll((inputs) => inputs.length)
    assert.equal(shown, fields.length + 5, 'three more in the form and one in each theme')

    // The range names its ends in text you can see, under the field's own label.
    let range = example(page, 'date-picker-range')
    assert.deepEqual(await range.locator('label:visible, legend:visible').allTextContents(), [
      'Date Picker Range',
      'From',
      'To',
    ])
    assert.equal(await range.getByRole('group', { name: 'Date Picker Range' }).isVisible(), true)

    let birth = example(page, 'date-picker-dob').locator('input[type="date"]')
    await birth.fill('2026-10-31')
    assert.equal(await birth.evaluate((input: HTMLInputElement) => input.validity.rangeOverflow), true, 'after today')

    // A press on the label reaches the field.
    await example(page, 'date-picker-basic').locator('label:visible').click()
    let focused = example(page, 'date-picker-basic').locator('input[type="date"]:focus')
    assert.equal(await focused.count(), 1)
  })

  it("open each picker's popover from its label before the script runs", async (t) => {
    let { page } = await open(t, { hydrate: false })
    let pickers = [
      ['date-picker-basic', 'Date'],
      ['date-picker-range', 'Date Picker Range'],
      ['date-picker-dob', 'Date of birth'],
      ['date-picker-time', 'Date'],
    ]
    for (let [name, text] of pickers) {
      let content = await pickerOf(page, name)
      let label = example(page, name).locator('label:visible').getByText(text, { exact: true })
      assert.equal(await label.count(), 1, `${name} shows one ${text} label`)
      await label.click()
      assert.equal(await isOpen(page, content), true, `${name}'s label opens its popover`)
      await page.keyboard.press('Escape')
      assert.equal(await isOpen(page, content), false)
    }
  })

  it('pass axe with the native date fields shown', async (t) => {
    let { page } = await open(t, { hydrate: false })
    // axe can't run in a page without JavaScript, so this page answers its scripting queries as one would.
    await page.route(page.url(), async (route) => {
      let response = await route.fetch()
      let html = await response.text()
      let body = html.replaceAll('(scripting: none)', 'all').replaceAll('(scripting: enabled)', 'not all')
      await route.fulfill({ response, body })
    })
    await page.reload()
    assert.equal(await example(page, 'date-picker-basic').locator('input[type="date"]').isVisible(), true)
    assert.equal(await example(page, 'date-picker-basic').locator('[aria-haspopup="dialog"]').isVisible(), false)
    // A calendar dims the controls that need its script, and WCAG asks no contrast of inactive controls.
    let violations = await findAccessibilityViolations(page, {
      except: [{ rule: 'color-contrast', selector: '[data-slot="calendar"] *' }],
    })
    assert.deepEqual(violations, [], violations.join('\n'))
  })

  it("send a picker's value once, from its hidden native field before the script runs and from its calendar after", async (t) => {
    let due = (page: Page) =>
      page
        .locator('form[data-example="form"]')
        .evaluate((form: HTMLFormElement) => new FormData(form).getAll('due').map(String))

    let { page: unhydrated } = await open(t, { hydrate: false })
    let form = example(unhydrated, 'form')
    assert.deepEqual(await due(unhydrated), [''])
    assert.equal(await form.locator('input[type="date"]:visible').count(), 0)
    // The trigger shows and opens its popover natively before the script runs.
    let trigger = form.locator('[aria-haspopup="dialog"][id$="-trigger"]')
    await trigger.click()
    assert.equal(await isOpen(unhydrated, `[id="${await trigger.getAttribute('aria-controls')}"]`), true)

    let { page, errors } = await open(t)
    assert.deepEqual(await due(page), [''])
    assert.equal(await page.locator('input[type="date"]').count(), 0, 'the native fields leave')
    // The label names and opens the trigger again.
    await example(page, 'form')
      .locator('label', { hasText: /^Date$/ })
      .click()
    await waitFocusedDay(page, fixtureToday)
    await page.keyboard.press('Enter')
    assert.deepEqual(await due(page), [fixtureToday])
    assert.deepEqual(errors, [], errors.join('\n'))
  })

  it('mirror the arrow keys and the navigation in right-to-left text', async (t) => {
    let { page } = await open(t)
    let scope = '[data-example="rtl-he"]'
    await dayIn(page, scope, fixtureToday).focus()
    await page.keyboard.press('ArrowLeft')
    assert.equal(await focusedDay(page), '2026-10-31')
    await page.keyboard.press('ArrowRight')
    assert.equal(await focusedDay(page), fixtureToday)

    let previous = await page.locator(`${scope} [data-slot="calendar-previous"]`).boundingBox()
    let next = await page.locator(`${scope} [data-slot="calendar-next"]`).boundingBox()
    assert.ok(previous && next && previous.x > next.x, 'previous sits on the right')
    let firstWeekday = await page.locator(`${scope} [data-slot="calendar-weekday"]`).first().boundingBox()
    let lastWeekday = await page.locator(`${scope} [data-slot="calendar-weekday"]`).last().boundingBox()
    assert.ok(firstWeekday && lastWeekday && firstWeekday.x > lastWeekday.x, 'the week runs from the right')
  })

  it('pick Persian days, months and years by pointer and keyboard, and submit nothing but Gregorian days', async (t) => {
    let { page, errors } = await open(t)
    let scope = '[data-example="calendar-persian"]'
    let grid = page.locator(`${scope} [data-slot="calendar-grid"]`)
    let picked = () =>
      page
        .locator(`${scope} [data-slot="calendar-day"][aria-selected="true"]`)
        .evaluateAll((cells) => cells.map((cell) => [cell.getAttribute('data-day'), cell.textContent]))
    assert.equal(await grid.getAttribute('aria-label'), 'خرداد ۱۴۰۴')
    assert.deepEqual(await picked(), [['2025-06-12', '۲۲']])
    let next = page.locator(`${scope}`).getByRole('button', { name: 'ماه بعد' })
    let previous = page.locator(`${scope}`).getByRole('button', { name: 'ماه قبل' })
    let [nextBox, previousBox] = [await next.boundingBox(), await previous.boundingBox()]
    assert.ok(nextBox!.x < previousBox!.x, 'next sits on the left')

    await dayIn(page, scope, '2025-05-22').click()
    assert.deepEqual(await picked(), [['2025-05-22', '۱']])
    for (let label of ['اردیبهشت ۱۴۰۴', 'فروردین ۱۴۰۴', 'اسفند ۱۴۰۳']) {
      await previous.click()
      assert.equal(await grid.getAttribute('aria-label'), label)
    }
    // Left goes forward: from the leap day into the new year.
    await dayIn(page, scope, '2025-03-20').focus()
    await page.keyboard.press('ArrowLeft')
    await waitFocusedDay(page, '2025-03-21')
    assert.equal(await grid.getAttribute('aria-label'), 'فروردین ۱۴۰۴')
    await page.keyboard.press('Enter')
    assert.deepEqual(await picked(), [['2025-03-21', '۱']])

    let dropdown = '[data-example="calendar-persian-dropdown"]'
    await page.locator(dropdown).getByRole('combobox', { name: 'سال' }).selectOption({ label: '۱۴۰۳' })
    await page.locator(dropdown).getByRole('combobox', { name: 'ماه', exact: true }).selectOption({ label: 'اسفند' })
    assert.equal(await page.locator(`${dropdown} [data-slot="calendar-grid"]`).getAttribute('aria-label'), 'اسفند ۱۴۰۳')
    assert.equal(await dayIn(page, dropdown, '2025-03-20').textContent(), '۳۰')

    let english = page.locator('[data-example="calendar-persian-english"]')
    assert.deepEqual(
      await english
        .locator('input[type="hidden"]')
        .evaluateAll((inputs: HTMLInputElement[]) => inputs.map((i) => i.value)),
      ['2025-03-19', '2025-03-25'],
    )
    assert.deepEqual(errors, [], errors.join('\n'))
  })

  it('leave the pointer its default cursor, and let an arrow at the last month take focus and its hover fill', async (t) => {
    let { page } = await open(t)
    let scope = '[data-example="calendar-single"]'
    let next = page.locator(`${scope} [data-slot="calendar-next"]`)
    while ((await next.getAttribute('aria-disabled')) !== 'true') await next.click()
    let cursors = await page
      .locator(`${scope} :is(button, select)`)
      .evaluateAll((controls) => [...new Set(controls.map((control) => getComputedStyle(control).cursor))])
    assert.deepEqual(cursors, ['default'])

    let read = () => next.evaluate((button) => getComputedStyle(button).backgroundColor)
    await page.mouse.move(0, 0)
    let rest = await read()
    let month = await page.locator(`${scope} [data-slot="calendar-grid"]`).getAttribute('aria-label')
    await dayIn(page, scope, '2026-12-12').focus()
    await next.hover()
    assert.notEqual(await read(), rest)
    await page.mouse.down()
    assert.equal(await next.evaluate((button) => getComputedStyle(button).transform), 'matrix(1, 0, 0, 1, 0, 1)')
    await page.mouse.up()
    assert.equal(await next.evaluate((button) => button === document.activeElement), true)
    assert.equal(await page.locator(`${scope} [data-slot="calendar-grid"]`).getAttribute('aria-label'), month)
  })

  it('move a pressed day down 1px and back in a calendar, a range and a date picker, and leave the grid and disabled days in place', async (t) => {
    let { page } = await open(t)
    let place = (day: Locator) =>
      day.evaluate((button) => {
        let cell = button.parentElement!.getBoundingClientRect()
        let grid = button.closest('[data-slot="calendar-grid"]')!.getBoundingClientRect()
        return { down: button.getBoundingClientRect().top - cell.top, height: cell.height, grid: grid.height }
      })
    let assertMoves = async (day: Locator, by: number, press: () => Promise<void>, release: () => Promise<void>) => {
      let rest = await place(day)
      assert.equal(rest.down, 0)
      await press()
      assert.deepEqual(await place(day), { ...rest, down: by })
      await release()
      assert.deepEqual(await place(day), rest)
    }
    let mouse = [() => page.mouse.down(), () => page.mouse.up()] as const
    let days = (scope: string) => page.locator(`${scope} [data-slot="calendar-day-button"]:not([data-outside])`)

    let single = days('[data-example="calendar-basic"]').nth(9)
    await single.hover()
    await assertMoves(single, 1, ...mouse)
    // Firefox gives no button its pressed state from a held Space.
    let bySpace = page.context().browser()!.browserType().name() === 'firefox' ? 0 : 1
    await assertMoves(
      single,
      bySpace,
      () => page.keyboard.down('Space'),
      () => page.keyboard.up('Space'),
    )

    let range = '[data-example="calendar-range"]'
    for (let part of ['start', 'middle', 'end']) {
      let day = page.locator(`${range} [data-range-${part}]:is(button)`).first()
      await day.hover()
      // Moving away before the release keeps the range for the next part.
      await assertMoves(day, 1, mouse[0], async () => {
        await page.mouse.move(0, 0)
        await page.mouse.up()
      })
    }

    let disabled = page.locator('[data-example="calendar-booked"] [data-slot="calendar-day-button"]:disabled').first()
    await disabled.hover({ force: true })
    await assertMoves(disabled, 0, ...mouse)

    await example(page, 'date-picker-basic').locator('[aria-haspopup="dialog"]').click()
    let picked = days(await pickerOf(page, 'date-picker-basic')).nth(9)
    await picked.hover()
    await assertMoves(picked, 1, ...mouse)
  })

  it('move a tapped day down 1px and back in Chromium, and pick it', async (t) => {
    let { page } = await open(t, { reducedMotion: 'no-preference' })
    let browser = page.context().browser()!
    if (browser.browserType().name() !== 'chromium') return
    let context = await browser.newContext({ hasTouch: true, baseURL: new URL(page.url()).origin })
    t.after(() => context.close())
    let phone = await context.newPage()
    await phone.goto('/')
    await phone.locator('html[data-ready]').waitFor({ state: 'attached' })
    let day = phone.locator('[data-example="calendar-basic"] [data-slot="calendar-day-button"]').nth(9)
    await day.scrollIntoViewIfNeeded()
    // Chromium shows a tap as a press for a moment after the finger lifts.
    let farthest = day.evaluate(async (button) => {
      let down = () => button.getBoundingClientRect().top - button.parentElement!.getBoundingClientRect().top
      let most = 0
      for (let start = performance.now(); performance.now() - start < 3000;) {
        await new Promise(requestAnimationFrame)
        most = Math.max(most, down())
        if (most > 0.5 && down() === 0) break
      }
      return { most, rest: down() }
    })
    await day.tap()
    let { most, rest } = await farthest
    assert.ok(most > 0.5 && most <= 1, `${most}px down`)
    assert.equal(rest, 0)
    assert.equal(await day.locator('..').getAttribute('aria-selected'), 'true')
  })

  it('leave a wheel to the page while a day in the last row of a calendar without padding is pressed', async (t) => {
    let { page } = await open(t)
    let calendar = page.locator('[data-example="calendar-with-time"] [data-slot="calendar"]')
    await calendar.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    await calendar.locator('[data-slot="calendar-day-button"]').last().hover()
    let from = await page.evaluate(() => scrollY)
    await page.mouse.down()
    await page.mouse.wheel(0, 40)
    await page.waitForFunction((from) => scrollY > from, from, { timeout: 5000 })
    assert.equal(await calendar.evaluate((element) => element.scrollTop), 0)
    await page.mouse.up()
  })

  it('reach the month and year selects anywhere between them, on targets at least 24px tall', async (t) => {
    let { page } = await open(t)
    let caption = page.locator('[data-example="calendar-single"] [data-slot="calendar-dropdowns"]')
    await caption.scrollIntoViewIfNeeded()
    let [month, year] = await caption.locator('select').evaluateAll((selects) =>
      selects.map((select) => {
        let { left, right, top, bottom, height } = select.getBoundingClientRect()
        return { left, right, middle: (top + bottom) / 2, height }
      }),
    )
    assert.ok(month.height >= 24 && year.height >= 24, `${month.height} and ${year.height}`)
    assert.ok(Math.abs(year.left - month.right) < 0.1, 'no gap between them')
    let hit = (x: number) =>
      page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.getAttribute('aria-label'), [x, month.middle])
    assert.deepEqual([await hit(month.right - 1), await hit(year.left + 1)], ['Month', 'Year'])
  })

  it('dim a disabled day twice and a booked one once, and with more contrast once and not at all', async (t) => {
    let { page } = await open(t)
    let opacity = (selector: string) =>
      page
        .locator(selector)
        .first()
        .evaluate(
          (button) =>
            Number(getComputedStyle(button).opacity) * Number(getComputedStyle(button.parentElement!).opacity),
        )
    let booked = '[data-example="calendar-booked"] [data-booked] > button'
    let dob = `${await pickerOf(page, 'date-picker-dob')} [data-disabled] > button`
    assert.equal(await opacity(booked), 0.5)
    assert.equal(await opacity(dob), 0.25)
    assert.deepEqual(await withMoreContrast(page, async () => [await opacity(booked), await opacity(dob)]), [1, 0.5])
  })

  it('tell a parent each day and month a calendar proposes, and keep both when a listener cancels them', async (t) => {
    let { page, errors } = await open(t)
    let events = example(page, 'events-range')
    let status = events.locator('[data-status="range"]')
    await dayIn(page, '[data-example="events-range"]', '2026-10-12').click()
    await dayIn(page, '[data-example="events-range"]', '2026-10-16').click()
    assert.equal(await status.textContent(), 'day-press: 2026-10-12 to 2026-10-16')
    assert.deepEqual(
      await events
        .locator('[data-slot="calendar-day"][aria-selected="true"]')
        .evaluateAll((cells) => cells.map((cell) => cell.getAttribute('data-day'))),
      ['2026-10-12', '2026-10-13', '2026-10-14', '2026-10-15', '2026-10-16'],
    )
    await events.locator('[data-slot="calendar-next"]').click()
    assert.equal(await events.locator('[data-status="month"]').textContent(), 'Showing 2026-11-01')

    let locked = example(page, 'events-locked')
    let scope = '[data-example="events-locked"]'
    let grid = locked.locator('[data-slot="calendar-grid"]')
    let month = await grid.getAttribute('aria-label')
    await dayIn(page, scope, '2026-10-14').click()
    assert.equal(await locked.locator('[data-status="locked"]').textContent(), 'Refused 1')
    assert.equal(
      await dayIn(page, scope, '2026-10-12').evaluate((button) => button.parentElement!.ariaSelected === 'true'),
      true,
    )
    assert.equal(
      await dayIn(page, scope, '2026-10-14').evaluate((button) => button.parentElement!.ariaSelected === 'true'),
      false,
    )

    // A canceled month change keeps the grid, and a key that would leave it keeps focus on its day.
    await locked.locator('[data-slot="calendar-next"]').click()
    assert.equal(await grid.getAttribute('aria-label'), month)
    await dayIn(page, scope, '2026-10-31').focus()
    await page.keyboard.press('ArrowDown')
    assert.equal(await locked.locator('[data-status="locked"]').textContent(), 'Refused 3')
    assert.equal(await grid.getAttribute('aria-label'), month)
    assert.equal(await focusedDay(page), '2026-10-31')
    assert.deepEqual(errors, [], errors.join('\n'))
  })

  it('keep outside days out of Tab, move focus once across months, and give Tab back the picked day after Shift+Tab', async (t) => {
    let { page, errors } = await open(t)
    // Every element that takes focus from here on, by its day or its slot.
    let recordFocus = () =>
      page.evaluate(() => {
        let seen: string[] = []
        ;(window as unknown as { focusSeen: string[] }).focusSeen = seen
        document.addEventListener(
          'focusin',
          (event) => {
            let target = event.target as Element
            seen.push(target.getAttribute('data-day') ?? target.getAttribute('data-slot') ?? target.tagName)
          },
          true,
        )
      })
    let focusSeen = () => page.evaluate(() => (window as unknown as { focusSeen: string[] }).focusSeen.splice(0))
    let isOutsideDay = () =>
      page.evaluate(() => document.activeElement?.closest('[data-slot="calendar-day"]')?.hasAttribute('data-outside'))

    // The date picker: ArrowDown from the month's last week shows November and focuses only the day it asked for.
    let content = await pickerOf(page, 'date-picker-basic')
    await example(page, 'date-picker-basic').locator('h3').click()
    await page.keyboard.press('Tab')
    await page.keyboard.press('Enter')
    await waitFocusedDay(page, fixtureToday)
    await recordFocus()
    await page.keyboard.press('ArrowDown')
    await waitFocusedDay(page, '2026-11-06')
    assert.equal(
      await page.locator(`${content} [data-slot="calendar-grid"]`).getAttribute('aria-label'),
      'November 2026',
    )
    assert.deepEqual(await focusSeen(), ['2026-11-06'], 'focus moves once, to the day the key asked for')
    await page.keyboard.press('Escape')
    await page.waitForFunction((selector) => !document.querySelector(selector)?.matches(':popover-open'), content)

    // An inline range: Shift+Tab to Next, then Tab back lands on the picked range's first day, not the last one focused.
    let scope = '[data-example="events-range"]'
    let events = example(page, 'events-range')
    let next = events.locator('[data-slot="calendar-next"]')
    await dayIn(page, scope, '2026-10-12').click()
    await dayIn(page, scope, '2026-10-16').click()
    await dayIn(page, scope, '2026-10-16').focus()
    await page.keyboard.press('ArrowRight')
    assert.equal(await focusedDay(page), '2026-10-17')
    await page.keyboard.press('Shift+Tab')
    assert.equal(await next.evaluate((button) => button === document.activeElement), true)
    await page.keyboard.press('Tab')
    assert.equal(await focusedDay(page), '2026-10-12')

    // After Next shows November, Tab enters at its first day and leaves the grid without stopping on December's.
    await next.click()
    assert.equal(await events.locator('[data-slot="calendar-grid"]').getAttribute('aria-label'), 'November 2026')
    await next.focus()
    await focusSeen()
    await page.keyboard.press('Tab')
    assert.equal(await focusedDay(page), '2026-11-01')
    assert.equal(await isOutsideDay(), false)
    await page.keyboard.press('Tab')
    assert.equal(
      await events.locator('[data-slot="calendar-grid"]').evaluate((grid) => grid.contains(document.activeElement)),
      false,
      'the next stop is past the grid',
    )
    await page.keyboard.press('Shift+Tab')
    assert.equal(await focusedDay(page), '2026-11-01')

    // An outside day that the pointer focused still moves by date: back into November, and on into December.
    let outside = (date: string) =>
      events.locator(`[data-slot="calendar-day"][data-day="${date}"][data-outside] > button`)
    await outside('2026-12-01').focus()
    await page.keyboard.press('ArrowLeft')
    assert.equal(await focusedDay(page), '2026-11-30')
    assert.equal(await isOutsideDay(), false)
    await outside('2026-12-01').focus()
    await focusSeen()
    await page.keyboard.press('ArrowRight')
    await waitFocusedDay(page, '2026-12-02')
    assert.equal(await events.locator('[data-slot="calendar-grid"]').getAttribute('aria-label'), 'December 2026')
    assert.equal(await isOutsideDay(), false)
    assert.deepEqual(await focusSeen(), ['2026-12-02'])
    assert.deepEqual(errors, [], errors.join('\n'))
  })

  it('draw the day look on plain buttons the server renders, and keep one tab stop in a calendar without JavaScript', async (t) => {
    let { page } = await open(t, { javaScriptEnabled: false })
    let days = await example(page, 'server-days')
      .locator('button')
      .evaluateAll((buttons) =>
        buttons.map((button) => ({
          day: button.getAttribute('data-day'),
          type: button.getAttribute('type'),
          slot: button.getAttribute('data-slot'),
          today: button.hasAttribute('data-today'),
          current: button.getAttribute('aria-current'),
          picked: button.hasAttribute('data-selected-single'),
          disabled: (button as HTMLButtonElement).disabled,
        })),
      )
    assert.equal(days.length, 7)
    assert.ok(days.every((day) => day.type === 'button' && day.slot === 'calendar-day-button'))
    assert.deepEqual(
      days.map(({ day, today, current, picked, disabled }) => ({ day, today, current, picked, disabled })).slice(0, 3),
      [
        { day: '2026-10-29', today: false, current: null, picked: false, disabled: true },
        { day: fixtureToday, today: true, current: 'date', picked: false, disabled: false },
        { day: '2026-10-31', today: false, current: null, picked: true, disabled: false },
      ],
    )
    let picked = example(page, 'server-days').locator('[data-selected-single]')
    let fill = await picked.evaluate((button) => getComputedStyle(button).backgroundColor)
    assert.notEqual(fill, 'rgba(0, 0, 0, 0)', 'the picked day is filled')
    // The caller's own buttons work without JavaScript, so only the Calendar's days look disabled.
    let opacity = (selector: string) =>
      page
        .locator(selector)
        .first()
        .evaluate((day) => getComputedStyle(day).opacity)
    assert.equal(await opacity('[data-example="server-days"] [data-today]'), '1')
    assert.equal(await opacity('[data-example="server-calendar"] [data-slot="calendar-day-button"]'), '0.5')

    let stops = await example(page, 'server-calendar')
      .locator('[data-slot="calendar-day-button"]')
      .evaluateAll((buttons) =>
        buttons.filter((button) => button.getAttribute('tabindex') === '0').map((button) => button.dataset.day),
      )
    assert.deepEqual(stops, ['2026-10-12'])
  })

  it('fit 320px without scrolling the page sideways, also with text at 200%', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 800 })
    let overflow = () =>
      page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    assert.equal(await overflow(), 0)

    await page.evaluate(() => (document.documentElement.style.fontSize = '32px'))
    assert.equal(await overflow(), 0)
    // The month grid needs both dimensions, so it scrolls inside the calendar.
    let calendar = page.locator('[data-example="calendar-basic"] [data-slot="calendar"]')
    let scrolls = await calendar.evaluate((element) => element.scrollWidth > element.clientWidth)
    assert.equal(scrolls, true)
    await dayIn(page, '[data-example="calendar-basic"]', '2026-10-31').focus()
    // WebKit may scroll the focused day into view a frame or two after focus, so wait for it.
    await page
      .waitForFunction(
        () => {
          let element = document.querySelector('[data-example="calendar-basic"] [data-slot="calendar"]')!
          let day = element.querySelector('[data-day="2026-10-31"]:not([data-outside]) button')!.getBoundingClientRect()
          let box = element.getBoundingClientRect()
          return day.left >= box.left - 1 && day.right <= box.right + 1
        },
        undefined,
        { timeout: 5000 },
      )
      .catch((error: Error) => assert.fail(`focus scrolls the day into view: ${error.message}`))
  })

  it('keep 4.5:1 for picked, today, range, outside and weekday text in both themes', async (t) => {
    let { page } = await open(t)
    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
      let scope = '[data-example="calendar-range"]'
      let samples = [
        ...(await paintColors(page, `${scope} [data-range-start] > button`)),
        ...(await paintColors(page, `${scope} [data-range-middle] > button`)),
        ...(await paintColors(page, `${scope} [data-outside] > button`)),
        ...(await paintColors(page, `${scope} [data-slot="calendar-weekday"]`)),
        ...(await paintColors(page, '[data-example="calendar-basic"] [data-today] > button')),
        ...(await paintColors(page, '[data-example="calendar-single"] [data-selected] > button')),
      ]
      assert.ok(samples.length > 10)
      for (let { label, background, text } of samples) {
        let ratio = contrastRatio(toRgba(text), toRgba(background))
        assert.ok(ratio >= 4.5, `${colorScheme} ${label}: ${ratio.toFixed(2)}`)
      }
    }
  })

  it('edge the picked days in forced colors and mark today by more than color', async (t) => {
    let { page } = await open(t)
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' })
    let border = (selector: string) =>
      page
        .locator(selector)
        .first()
        .evaluate((button) => {
          let style = getComputedStyle(button)
          return `${style.borderTopStyle} ${style.borderTopWidth}`
        })
    let scope = '[data-example="calendar-range"]'
    assert.equal(await border(`${scope} [data-range-start] > button`), 'solid 2px')
    assert.equal(await border(`${scope} [data-range-middle] > button`), 'dashed 1px')
    assert.match(await border(`${scope} [data-slot="calendar-day"]:not([data-selected]) > button`), /^none/)
    let today = await page
      .locator('[data-example="calendar-basic"] [data-today] > button')
      .evaluate((button) => [getComputedStyle(button).fontWeight, getComputedStyle(button).textDecorationLine])
    assert.deepEqual(today, ['600', 'underline'])
  })

  it('keep a placeholder muted under the pointer, and darken a picked day', async (t) => {
    let { page } = await open(t)
    let trigger = example(page, 'date-picker-demo').locator('[aria-haspopup="dialog"][id$="-trigger"]')
    let read = () =>
      trigger.evaluate((button) => {
        let { color, backgroundColor } = getComputedStyle(button)
        return { color, backgroundColor }
      })
    let rest = await read()
    await trigger.hover()
    let hovered = await read()
    assert.equal(hovered.color, rest.color)
    assert.notEqual(hovered.backgroundColor, rest.backgroundColor)

    await trigger.click()
    await dayIn(page, await pickerOf(page, 'date-picker-demo'), fixtureToday).click()
    await page.keyboard.press('Escape')
    assert.notEqual((await read()).color, rest.color)
  })

  // A read while theme.css loads once gave the button untokened styles, from which it transitioned (#303). FieldGroup
  // skips its contents until the page renders, and still shows them when the stylesheet fails (#319).
  it("give the time picker's outline button the theme's colors without a transition when theme.css applies late", async (t) => {
    let examples = await createCalendarExamples()
    t.after(() => void examples.close())
    let server = await createTestServer(examples.fetch)
    let page = await t.serve(server)
    let browser = page.context().browser()!
    if (browser.browserType().name() !== 'chromium') return

    let normal = await timeTriggerAsThemeApplies(browser, server.baseUrl)
    assert.deepEqual(normal.transitions, [])
    assert.notEqual(normal.backgroundColor, 'rgba(0, 0, 0, 0)')
    for (let read of ['style', 'layout'] as const) {
      assert.deepEqual(await timeTriggerAsThemeApplies(browser, server.baseUrl, read), normal, `a ${read} read`)
    }
  })

  it("fade the time picker's outline button on hover and keep it in place on a press, only without reduced motion", async (t) => {
    let { page } = await open(t, { reducedMotion: 'no-preference' })
    let trigger = page.locator(timeTrigger)
    let read = () =>
      trigger.evaluate((button) => {
        let style = getComputedStyle(button)
        return { background: style.backgroundColor, transform: style.transform, duration: style.transitionDuration }
      })
    let rest = await read()
    assert.notEqual(rest.duration, '0s')
    assert.match(
      await trigger.evaluate((button) => getComputedStyle(button).transitionProperty),
      /color, background-color, border-color, box-shadow/,
    )

    await trigger.hover()
    await page.waitForFunction(
      (selector) => document.querySelector(selector)!.getAnimations().length === 0,
      timeTrigger,
      {
        timeout: 5000,
      },
    )
    let hovered = await read()
    assert.notEqual(hovered.background, rest.background)
    await page.mouse.down()
    assert.equal((await read()).transform, 'none', 'a popup trigger stays in place on a press')
    await page.mouse.up()

    await page.emulateMedia({ reducedMotion: 'reduce' })
    assert.equal((await read()).duration, '0s')
  })

  it('fade the day fills only without reduced motion', async (t) => {
    let { page } = await open(t, { reducedMotion: 'no-preference' })
    let duration = () =>
      page
        .locator('[data-example="calendar-basic"] [data-slot="calendar-day-button"]')
        .first()
        .evaluate((button) => getComputedStyle(button).transitionDuration)
    assert.notEqual(await duration(), '0s')
    await page.emulateMedia({ reducedMotion: 'reduce' })
    assert.equal(await duration(), '0s')
  })
})

/**
 * A browser time zone whose day isn't the server's now. UTC+14 and UTC−11 are 25 hours apart, so one of them
 * always reads another day than any host.
 */
function otherDayZone() {
  let zone = ['Pacific/Kiritimati', 'Pacific/Pago_Pago'].find((zone) => todayIn(zone) !== todayIn())
  assert.ok(zone, 'a time zone on another day than the host')
  return zone
}

describe('Date of birth picker in a browser on another day than the server', () => {
  it("limits the server's native field to the server's today when today is omitted, and to the given today", async (t) => {
    let timezoneId = otherDayZone()
    let before = todayIn()
    let { page } = await open(t, { path: '/date-of-birth', javaScriptEnabled: false, timezoneId })
    let after = todayIn()
    let omitted = example(page, 'date-picker-dob-omitted').getByRole('textbox', { name: 'Date of birth' })
    let given = example(page, 'date-picker-dob-given').getByRole('textbox', { name: 'Date of birth' })

    let max = await omitted.getAttribute('max')
    assert.ok(max === before || max === after, `the omitted picker's max ${max} is the server's today`)
    assert.equal(await given.getAttribute('max'), fixtureToday)

    for (let [field, limit] of [
      [omitted, max!],
      [given, fixtureToday],
    ] as const) {
      await field.fill(addDays(limit, 1))
      assert.equal(await field.evaluate((input: HTMLInputElement) => input.validity.rangeOverflow), true, 'after today')
      await field.fill(limit)
      assert.equal(await field.evaluate((input: HTMLInputElement) => input.checkValidity()), true, 'today')
      await field.fill('1990-04-17')
      assert.equal(await field.evaluate((input: HTMLInputElement) => input.checkValidity()), true, 'earlier')
    }
  })

  for (let name of ['date-picker-dob-omitted', 'date-picker-dob-given']) {
    it(`offers no day after today in ${name}'s calendar, and closes with focus on the trigger once today is picked`, async (t) => {
      let timezoneId = otherDayZone()
      let before = todayIn()
      let { page, errors } = await open(t, { path: '/date-of-birth', timezoneId })
      let after = todayIn()
      let trigger = example(page, name).locator('[aria-haspopup="dialog"][id$="-trigger"]')
      let content = await pickerOf(page, name)
      await trigger.click()

      // The omitted picker keeps the server's today, which its native field had as its limit, not the browser's.
      let limit = await page
        .locator(`${content} [data-slot="calendar-day"][data-today]:not([data-outside])`)
        .getAttribute('data-day')
      if (name === 'date-picker-dob-given') assert.equal(limit, fixtureToday, 'the given today')
      else assert.ok(limit === before || limit === after, `today ${limit} is the server's, not ${todayIn(timezoneId)}`)
      await waitFocusedDay(page, limit!)

      let offered = await page
        .locator(`${content} [data-slot="calendar-day"][data-day]`)
        .evaluateAll(
          (cells, limit) =>
            cells
              .filter((cell) => cell.getAttribute('data-day')! > limit && !cell.hasAttribute('data-disabled'))
              .map((cell) => cell.getAttribute('data-day')),
          limit!,
        )
      assert.deepEqual(offered, [], 'no day after today')

      await dayIn(page, content, limit!).click()
      await page.waitForFunction((selector) => !document.querySelector(selector)?.matches(':popover-open'), content)
      assert.equal(await trigger.textContent(), formatCivilDate(limit!, 'en-US', { dateStyle: 'medium' }))
      await waitFocused(page, `[data-example="${name}"] [aria-haspopup="dialog"][id$="-trigger"]`)
      assert.deepEqual(errors, [], errors.join('\n'))
    })
  }
})

describe('Natural language picker in a browser on another day than the server', () => {
  it("counts from the server's today before and after it runs when today is omitted, with no hydration error", async (t) => {
    let read = async (page: Page) => {
      let field = example(page, 'date-picker-natural-language-omitted')
      return {
        text: await field.getByRole('textbox', { name: 'Schedule Date' }).inputValue(),
        line: await field.locator('[data-slot="field-description"]').textContent(),
        value: (await field.locator('input[name="publish"]').inputValue()) as CivilDate,
      }
    }
    let release = () => {}
    let held = new Promise<void>((resolve) => (release = resolve))
    let served: Awaited<ReturnType<typeof read>> | undefined
    let before = todayIn()
    let { page, errors } = await open(t, {
      path: '/date-of-birth',
      timezoneId: otherDayZone(),
      prepare: (page) =>
        page.route('**/assets/**', async (route) => {
          if (!route.request().url().endsWith('.css')) await held
          await route.continue()
        }),
      typed: async (page) => {
        served = await read(page)
        release()
      },
    })
    let { text, line, value } = served!
    let day = formatWrittenDate(value, 'en-US')
    assert.ok(
      [before, todayIn()].some((today) => value === addDays(today, 2)),
      `${value} counts from the server's today`,
    )
    assert.deepEqual([text, line], ['In 2 days', `Your post will be published on ${day}.`])
    assert.deepEqual(await read(page), served)

    await example(page, 'date-picker-natural-language-omitted').getByRole('textbox').fill('tomorrow')
    assert.equal((await read(page)).value, addDays(value, -1))
    assert.deepEqual(errors, [], errors.join('\n'))
  })
})
