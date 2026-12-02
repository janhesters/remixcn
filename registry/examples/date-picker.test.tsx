import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { text } from '../../test/html.ts'
import { DatePickerNaturalLanguage, parseNaturalDate } from './date-picker.tsx'

// A Wednesday.
const today = '2026-12-02'

describe('parseNaturalDate', () => {
  it('count relative words from today', () => {
    assert.deepEqual(
      ['today', 'Tomorrow', 'yesterday', 'In 2 days', 'in a week', '3 weeks from now', '2 days ago', 'next month'].map(
        (words) => parseNaturalDate(words, today),
      ),
      ['2026-12-02', '2026-12-03', '2026-12-01', '2026-12-04', '2026-12-09', '2026-12-23', '2026-11-30', '2027-01-02'],
    )
  })

  it('find the weekday on or after today, or strictly after or before it with next and last', () => {
    assert.deepEqual(
      ['friday', 'wednesday', 'next wednesday', 'next fri', 'last monday', 'last wednesday'].map((words) =>
        parseNaturalDate(words, today),
      ),
      ['2026-12-04', '2026-12-02', '2026-12-09', '2026-12-04', '2026-11-30', '2026-11-25'],
    )
  })

  it('read a month name with a day, in either order and with a year, and the ISO form', () => {
    assert.deepEqual(
      ['December 25', '25 Dec 2027', 'June 01, 2025', 'Feb 29th 2028', '2026-07-04'].map((words) =>
        parseNaturalDate(words, today),
      ),
      ['2026-12-25', '2027-12-25', '2025-06-01', '2028-02-29', '2026-07-04'],
    )
  })

  it('refuse numeric dates, days that do not exist and words it does not know, instead of guessing', () => {
    for (let words of ['03/04/2026', '3.4.2026', 'February 30', 'Feb 29 2027', 'soon', 'in many days', ''])
      assert.equal(parseNaturalDate(words, today), undefined, words)
  })
})

describe('DatePickerNaturalLanguage', () => {
  it('render the day "In 2 days" names on the server, in words and as the form value', async () => {
    let html = await renderToString(<DatePickerNaturalLanguage today={today} name="publish" />)
    assert.match(text(html), /Your post will be published on December 04, 2026\./)
    assert.match(html, /value="In 2 days"/)
    assert.match(
      html,
      /<input[^>]*name="publish"[^>]*value="2026-12-04"|<input[^>]*value="2026-12-04"[^>]*name="publish"/,
    )
  })
})
