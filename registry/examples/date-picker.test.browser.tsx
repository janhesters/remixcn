import type { RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { addDays } from '#remixcn/lib/civil-date.ts'

import {
  DatePickerBasic,
  DatePickerDateOfBirth,
  DatePickerDemo,
  DatePickerInput,
  DatePickerNaturalLanguage,
  DatePickerRange,
  DatePickerRtl,
  DatePickerTime,
} from './date-picker.tsx'

const today = '2026-10-30'

function values(root: ParentNode) {
  return new FormData(root.querySelector('form')!).getAll('day').map(String)
}

/** The form as the server writes it, in the page but without any script. */
async function serve(t: TestContext, picker: RemixNode) {
  let container = document.createElement('div')
  container.innerHTML = await renderToString(<form>{picker}</form>)
  document.body.append(container)
  t.after(() => container.remove())
  return container
}

function mount(t: TestContext, picker: RemixNode) {
  let result = render(<form>{picker}</form>)
  t.after(result.cleanup)
  return result
}

const pickers: Array<[title: string, picker: () => RemixNode, values: string[]]> = [
  ['DatePickerDemo', () => <DatePickerDemo today={today} name="day" />, ['']],
  ['DatePickerBasic', () => <DatePickerBasic today={today} name="day" />, ['']],
  ['DatePickerRange', () => <DatePickerRange today={today} name="day" />, ['2026-01-20', '2026-02-09']],
  ['DatePickerDateOfBirth', () => <DatePickerDateOfBirth today={today} name="day" />, ['']],
  ['DatePickerInput', () => <DatePickerInput today={today} name="day" defaultValue="2026-06-01" />, ['2026-06-01']],
  ['DatePickerNaturalLanguage', () => <DatePickerNaturalLanguage today={today} name="day" />, ['2026-11-01']],
  ['DatePickerTime', () => <DatePickerTime today={today} name="day" />, ['']],
  ['DatePickerRtl', () => <DatePickerRtl today={today} name="day" />, ['']],
]

describe('Date Picker form values', () => {
  for (let [title, picker, expected] of pickers) {
    it(`come from ${title}'s native date fields in the server HTML and from the picker once it runs`, async (t) => {
      let served = await serve(t, picker())
      assert.equal(served.querySelectorAll('input[type="date"][name="day"]').length, expected.length)
      assert.deepEqual(values(served), expected)

      let { container, act } = mount(t, picker())
      await act(() => {})
      assert.equal(container.querySelectorAll('input[type="date"]').length, 0)
      assert.deepEqual(values(container), expected)
    })
  }

  it('follow the range picked in the calendar', async (t) => {
    let { container, act } = mount(t, <DatePickerRange today={today} name="day" />)
    await act(() => {})
    await act(() => container.querySelector<HTMLElement>('[aria-haspopup="dialog"]')!.click())
    // A press inside the range moves its end.
    let day = document.querySelector<HTMLElement>('[data-day="2026-01-27"]:not([data-outside]) > button')!
    await act(() => day.click())
    assert.deepEqual(values(container), ['2026-01-20', '2026-01-27'])
  })
})

// The host's clock at local noon on this day, so every time zone of the browser reads the same day.
const hostToday = '2027-03-15'

/** Runs `work` while the host's clock reads `hostToday`, then gives the real timers back. */
async function onHostToday<result>(t: TestContext, work: () => result | Promise<result>) {
  let timers = t.useFakeTimers({ now: new Date(2027, 2, 15, 12) })
  try {
    return await work()
  } finally {
    timers.restore()
  }
}

function nativeBirthField(root: ParentNode) {
  return root.querySelector<HTMLInputElement>('input[type="date"][name="day"]')!
}

/** Whether the native field accepts `date`, as the browser's own validation says. */
function accepts(input: HTMLInputElement, date: string) {
  input.value = date
  return input.checkValidity()
}

/** The calendar's today and the days it offers in its popover, as they show once the trigger opens it. */
async function openBirthCalendar(container: HTMLElement, act: (work: () => void) => Promise<void>) {
  let trigger = container.querySelector<HTMLButtonElement>('[aria-haspopup="dialog"]')!
  await act(() => trigger.click())
  let content = document.getElementById(trigger.getAttribute('aria-controls')!)!
  let cells = [...content.querySelectorAll<HTMLElement>('[data-slot="calendar-day"][data-day]')]
  return {
    trigger,
    content,
    today: content.querySelector('[data-today]:not([data-outside])')?.getAttribute('data-day'),
    enabledAfter: (limit: string) =>
      cells
        .filter((cell) => cell.dataset.day! > limit && !cell.hasAttribute('data-disabled'))
        .map((cell) => cell.dataset.day),
    day: (date: string) =>
      content.querySelector<HTMLButtonElement>(`[data-day="${date}"]:not([data-outside]) > button`)!,
  }
}

describe('Date Picker date of birth', () => {
  it("limits the server's native field to the host's today when today is omitted", async (t) => {
    let served = await onHostToday(t, () => serve(t, <DatePickerDateOfBirth name="day" />))
    let input = nativeBirthField(served)
    assert.equal(input.max, hostToday)
    assert.equal(accepts(input, addDays(hostToday, 1)), false)
    assert.equal(input.validity.rangeOverflow, true)
    assert.equal(accepts(input, hostToday), true)
    assert.equal(accepts(input, '1990-04-17'), true)
  })

  it("limits the server's native field to the given today", async (t) => {
    let served = await onHostToday(t, () => serve(t, <DatePickerDateOfBirth today={today} name="day" />))
    let input = nativeBirthField(served)
    assert.equal(input.max, today)
    assert.equal(accepts(input, addDays(today, 1)), false)
    assert.equal(accepts(input, today), true)
  })

  for (let [title, picker, limit] of [
    ["the host's today when today is omitted", () => <DatePickerDateOfBirth name="day" />, hostToday],
    ['the given today', () => <DatePickerDateOfBirth today={today} name="day" />, today],
  ] as const) {
    it(`offers no day after ${title} in the calendar, and closes with focus on the trigger once a day is picked`, async (t) => {
      let { container, act } = await onHostToday(t, () => mount(t, picker()))
      await act(() => {})
      let calendar = await openBirthCalendar(container, act)
      assert.equal(calendar.today, limit)
      assert.deepEqual(calendar.enabledAfter(limit), [])
      assert.equal(calendar.day(limit).closest('[data-disabled]'), null)

      await act(() => calendar.day(limit).click())
      await t.waitFor(() => {
        assert.equal(calendar.content.matches(':popover-open'), false)
        assert.equal(document.activeElement, calendar.trigger)
      })
      assert.deepEqual(values(container), [limit])
    })
  }
})
