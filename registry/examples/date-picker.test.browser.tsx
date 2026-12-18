import type { RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import {
  DatePickerBasic,
  DatePickerDateOfBirth,
  DatePickerDemo,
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
  ['DatePickerTime', () => <DatePickerTime today={today} name="day" />, ['']],
  ['DatePickerRtl', () => <DatePickerRtl today={today} name="day" />, ['']],
]

describe('Date Picker form values', () => {
  for (let [title, picker, expected] of pickers) {
    it(`come from ${title}'s native date fields in the server HTML and from its calendar once it runs`, async (t) => {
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
