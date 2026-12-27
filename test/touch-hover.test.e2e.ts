// The controls that write a hover look into rules of their own, most of them Button's: each takes it under the mouse, and
// a tap on a touch screen leaves none behind, in both themes (#1653, #1657). Questionnaire's choices take it in light
// alone, as at shadcn (#1666). Button's own variants are in button.test.e2e.ts.
import type { Locator, Page } from 'playwright'
import * as assert from 'remix/assert'
import { describe } from 'remix/test'

import { createCalendarExamples } from './fixtures/calendar/server.tsx'
import { createComboboxExamples } from './fixtures/combobox/server.tsx'
import { createDialogExamples } from './fixtures/dialog/server.tsx'
import { createDisclosureExamples } from './fixtures/disclosure/server.tsx'
import { createDisplayExamples } from './fixtures/display/server.tsx'
import { createMessageScrollerExamples } from './fixtures/message-scroller/server.tsx'
import { createQuestionnaireExamples } from './fixtures/questionnaire/server.tsx'
import { createTraceExamples } from './fixtures/trace/server.tsx'
import { probe } from './phases.ts'
import { serveExamples } from './serve-examples.ts'
import type { Examples } from './serve-examples.ts'

const it = probe('touch-hover')

const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]

interface Control {
  name: string
  create: () => Promise<Examples>
  /** Brings the control into view and finds it. */
  find: (page: Page) => Promise<Locator>
  /** What a tap changes, read before and after it. Left out where a tap does nothing. */
  answer?: (page: Page, control: Locator) => Promise<string | number | null>
  /** Closes the popup a tap opened over the control. */
  closes?: boolean
  /** Whether a tap takes the control away, as a close button's does. */
  leaves?: boolean
  /** Whether the control looks the same under the mouse, as a picked day does, or does so in one theme alone. */
  steady?: boolean | Theme
}

const example = (page: Page, name: string) => page.locator(`[data-example="${name}"]`)
const day = (page: Page, name: string, date: string) => example(page, name).locator(`button[data-day="${date}"]`)
const attribute = (name: string) => (page: Page, control: Locator) => control.getAttribute(name)
const picked = (page: Page, control: Locator) => control.locator('..').getAttribute('aria-selected')
const checked = async (page: Page, control: Locator) => String(await control.locator('input').isChecked())
const choice = (page: Page, name: string, role: 'radio' | 'checkbox', label: RegExp) =>
  example(page, name)
    .locator('label')
    .filter({ has: page.getByRole(role, { name: label }) })
const openPopups = (page: Page) => page.locator('dialog[open], [popover]:popover-open').count()

async function press(control: Locator) {
  await control.focus()
  await control.press('Enter')
}

/** Goes to the first or last month its menus offer, where the arrow in that direction is off. */
async function atLimit(page: Page, arrow: 'previous' | 'next') {
  let calendar = page.locator('[data-example="calendar-single"] [data-slot="calendar"]')
  let year = calendar.locator('select').nth(1)
  await year.selectOption({ index: arrow === 'previous' ? 0 : (await year.locator('option').count()) - 1 })
  await calendar
    .locator('select')
    .first()
    .selectOption({ index: arrow === 'previous' ? 0 : 11 })
  return calendar.locator(`[data-slot="calendar-${arrow}"][aria-disabled="true"]`)
}

const controls: Control[] = [
  {
    name: "Pagination's current page",
    create: createDisclosureExamples,
    find: async (page) => example(page, 'Pagination simple').locator('[aria-current="page"]'),
    answer: async (page) => page.url(),
  },
  {
    name: "Collapsible's file tree folder",
    create: createDisclosureExamples,
    find: async (page) => example(page, 'File tree').getByRole('button', { name: 'components', exact: true }),
    answer: attribute('aria-expanded'),
  },
  {
    name: "Combobox's Popup trigger",
    create: createComboboxExamples,
    find: async (page) => example(page, 'In a popup').getByRole('combobox', { name: 'Country' }),
    answer: attribute('aria-expanded'),
    closes: true,
  },
  {
    name: "Combobox's button that removes a chip",
    create: createComboboxExamples,
    find: async (page) => example(page, 'Multiple').locator('[data-slot="combobox-chip-remove"]').first(),
    answer: (page) => example(page, 'Multiple').locator('[data-slot="combobox-chip"]').count(),
    leaves: true,
  },
  {
    name: 'a Calendar day a tap picks',
    create: createCalendarExamples,
    find: async (page) => day(page, 'calendar-multiple', '2026-10-20'),
    answer: picked,
  },
  {
    name: 'a picked Calendar day a tap clears',
    create: createCalendarExamples,
    find: async (page) => {
      await press(day(page, 'calendar-multiple', '2026-10-20'))
      return day(page, 'calendar-multiple', '2026-10-20')
    },
    answer: picked,
    steady: true,
  },
  {
    name: "Calendar's Previous at its first month",
    create: createCalendarExamples,
    find: (page) => atLimit(page, 'previous'),
  },
  {
    name: "Calendar's Next at its last month",
    create: createCalendarExamples,
    find: (page) => atLimit(page, 'next'),
  },
  {
    name: "Date Picker's day",
    create: createCalendarExamples,
    find: async (page) => {
      await press(example(page, 'date-picker-dob').locator('button[aria-haspopup="dialog"]'))
      return page.locator('[data-slot="popover-content"]:popover-open button[data-day="2026-10-20"]')
    },
    answer: openPopups,
    leaves: true,
  },
  {
    name: "Sheet's close button",
    create: createDialogExamples,
    find: async (page) => {
      await press(example(page, 'Long content').getByRole('button').first())
      return page.locator('dialog[open] [data-corner]')
    },
    answer: openPopups,
    leaves: true,
  },
  {
    name: "the close button of Trace's sheet",
    create: createTraceExamples,
    find: async (page) => {
      await press(example(page, 'Sheet').getByRole('button').first())
      return page.locator('dialog[open] [data-corner]')
    },
    answer: openPopups,
    leaves: true,
  },
  {
    name: "Trace's collapsible row",
    create: createTraceExamples,
    find: async (page) => example(page, 'Collapsible').locator('button[aria-expanded]').first(),
    answer: attribute('aria-expanded'),
  },
  {
    name: "Trace's linked line",
    create: createTraceExamples,
    find: async (page) =>
      example(page, 'Link').locator('a [data-slot="trace-line"], a[data-slot="trace-line"]').first(),
  },
  {
    name: "Message Scroller's jump button",
    create: createMessageScrollerExamples,
    find: async (page) => {
      let scroller = example(page, 'message-scroller-opening')
      await scroller.locator('[data-slot="message-scroller-viewport"]').evaluate((viewport) => viewport.scrollTo(0, 0))
      await scroller.locator('[data-direction="end"][data-active="true"]').waitFor()
      return scroller.locator('[data-slot="message-scroller-viewport"] ~ [data-direction="end"]')
    },
    answer: attribute('data-active'),
    leaves: true,
  },
  {
    name: "a question in Message Scroller's outline",
    create: createMessageScrollerExamples,
    find: async (page) => {
      await example(page, 'message-scroller-visibility')
        .getByRole('button', { name: 'Open transcript outline' })
        .focus()
      return page.locator('[data-slot="hover-card-content"]:popover-open button:not([aria-current])').first()
    },
    leaves: true,
  },
  {
    name: "Questionnaire's radio choice a tap picks",
    create: createQuestionnaireExamples,
    find: async (page) => choice(page, 'demo', 'radio', /Approval checkpoints/),
    answer: checked,
    steady: 'dark',
  },
  {
    name: "Questionnaire's picked radio choice",
    create: createQuestionnaireExamples,
    find: async (page) => {
      let control = choice(page, 'demo', 'radio', /Approval checkpoints/)
      await control.locator('input').press('Space')
      return control
    },
    steady: 'dark',
  },
  {
    name: "Questionnaire's checkbox choice a tap picks",
    create: createQuestionnaireExamples,
    find: async (page) => choice(page, 'multiple', 'checkbox', /Existing tests/),
    answer: checked,
    steady: 'dark',
  },
  {
    name: "Questionnaire's picked checkbox choice a tap clears",
    create: createQuestionnaireExamples,
    find: async (page) => {
      let control = choice(page, 'multiple', 'checkbox', /Existing tests/)
      await control.locator('input').press('Space')
      return control
    },
    answer: checked,
    steady: 'dark',
  },
  {
    name: 'an Item that is a link',
    create: createDisplayExamples,
    find: async (page) => example(page, 'item-links').getByRole('link').first(),
    answer: async (page) => page.url(),
  },
  {
    name: "an Item that isn't a link",
    create: createDisplayExamples,
    find: async (page) => example(page, 'item-media').locator('[data-slot="item"]').first(),
    steady: true,
  },
]

async function ready(page: Page) {
  // Firefox holds load until every client entry hydrated, so wait for the mark of the fixture's entry instead (agent notes).
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await page.locator('html:is([data-ready], [data-hydrated])').waitFor({ state: 'attached', timeout: 30_000 })
}

const look = (control: Locator) =>
  control.evaluate((element) => {
    let { backgroundColor, color, borderTopColor, opacity } = getComputedStyle(element)
    return { backgroundColor, color, borderTopColor, opacity }
  })

/** The control's look with the pointer on it and away from it. */
async function looks(page: Page, control: Locator) {
  // An arrow at its limit is aria-disabled, and still answers a pointer.
  await control.hover({ force: true })
  assert.equal(await control.evaluate((element) => element.matches(':hover')), true, 'the pointer is on the control')
  let hovered = await look(control)
  await page.mouse.move(0, 0)
  return { hovered, away: await look(control) }
}

describe('Controls with a hover look in rules of their own', () => {
  for (let { name, create, find, answer, closes, leaves, steady } of controls) {
    it(`show it under the mouse, and none after a tap: ${name}`, async (t) => {
      let { page: desktop, newPage } = await serveExamples(t, 'touch', create)
      await desktop.emulateMedia({ reducedMotion: 'reduce' })
      await ready(desktop)
      let control = await find(desktop)
      await control.scrollIntoViewIfNeeded()
      for (let colorScheme of themes) {
        await desktop.emulateMedia({ colorScheme })
        let { hovered, away } = await looks(desktop, control)
        if (steady === true || steady === colorScheme)
          assert.deepEqual(hovered, away, `${colorScheme}, under the mouse`)
        else assert.notDeepEqual(hovered, away, `${colorScheme}, under the mouse`)
      }

      // Only Chromium's emulated touch screen reports that nothing hovers.
      if (desktop.context().browser()!.browserType().name() !== 'chromium') return
      let phone = await newPage('phone', {
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        reducedMotion: 'reduce',
      })
      await ready(phone)
      control = await find(phone)
      await control.scrollIntoViewIfNeeded()
      // Chromium hovers a tapped control again once its layout moves, which takes a moment. The mouse makes that certain.
      let rests = async (when: string) => {
        for (let colorScheme of themes) {
          await phone.emulateMedia({ colorScheme })
          let { hovered, away } = await looks(phone, control)
          assert.deepEqual(hovered, away, `${colorScheme}, ${when}`)
        }
      }
      await rests('before a tap')
      let before = await answer?.(phone, control)
      await control.tap({ force: true })
      if (answer) {
        for (let start = Date.now(); (await answer(phone, control)) === before; await phone.waitForTimeout(50))
          assert.ok(Date.now() - start < 5000, `the tap still works: ${before}`)
      }
      if (leaves) return
      if (closes) await phone.keyboard.press('Escape')
      await rests('after a tap')
    })
  }

  it("keep a Questionnaire choice's fill in dark by the page's theme, not the device's", async (t) => {
    let { page } = await serveExamples(t, 'touch', createQuestionnaireExamples)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await ready(page)
    let picked = choice(page, 'multiple', 'checkbox', /Existing tests/)
    await picked.locator('input').press('Space')
    let unpicked = choice(page, 'demo', 'radio', /Approval checkpoints/)
    for (let theme of themes) {
      await page.emulateMedia({ colorScheme: theme === 'dark' ? 'light' : 'dark' })
      await page.evaluate((theme) => document.documentElement.setAttribute('data-theme', theme), theme)
      for (let [state, control] of Object.entries({ picked, unpicked })) {
        let { hovered, away } = await looks(page, control)
        assert.equal(hovered.backgroundColor === away.backgroundColor, theme === 'dark', `${theme}, ${state}`)
      }
    }
  })
})
