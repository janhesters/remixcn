import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { changelogDays, daySection, entries, page, pullRequestUrl } from './changelog.tsx'

describe('the changelog', () => {
  it('lists its entries newest day first, each on a real day', () => {
    let days = entries.map((entry) => entry.day)
    assert.deepEqual(days, days.toSorted().toReversed())
    for (let day of days) {
      assert.match(day, /^\d{4}-\d{2}-\d{2}$/)
      assert.equal(new Date(`${day}T00:00:00Z`).toISOString().slice(0, 10), day, `${day} is no real day`)
    }
  })

  it('points every entry to at least one pull request, and each pull request to one entry', () => {
    let numbers = entries.flatMap((entry) => entry.prs)
    assert.ok(entries.every((entry) => entry.prs.length > 0))
    assert.ok(numbers.every((number) => Number.isInteger(number) && number > 0))
    assert.equal(new Set(numbers).size, numbers.length)
    assert.equal(pullRequestUrl(44), 'https://github.com/janhesters/remixcn/pull/44')
  })

  it('opens with the release status, then a section per day, newest first', () => {
    assert.deepEqual(daySection('2026-12-03'), { id: 'december-3-2026', title: 'December 3, 2026' })
    assert.deepEqual(daySection('2026-10-29'), { id: 'october-29-2026', title: 'October 29, 2026' })
    assert.deepEqual(
      page.sections.map((section) => section.id),
      ['release-status', ...changelogDays().map(({ day }) => daySection(day).id)],
    )
  })

  it("groups a day's entries in their order", () => {
    let first = { day: '2026-12-02', change: 'First', prs: [1] }
    let second = { day: '2026-12-03', change: 'Second', prs: [2] }
    let third = { day: '2026-12-02', change: 'Third', prs: [3] }
    assert.deepEqual(changelogDays([second, first, third]), [
      { day: '2026-12-03', entries: [second] },
      { day: '2026-12-02', entries: [first, third] },
    ])
  })
})
