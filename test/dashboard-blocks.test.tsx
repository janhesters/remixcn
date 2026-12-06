// Server tests of Dashboard 01: the chart's ranges and the labels two dashboards on one page give their menus.
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { daysInRange } from '../registry/blocks/dashboard-01/chart-area-interactive.tsx'
import { Page } from '../registry/blocks/dashboard-01/page.tsx'
import { tags, text } from './html.ts'

describe('Dashboard 01', () => {
  it('shows exactly the number of days each range names, through the same last day', () => {
    for (let [range, count] of [
      ['7d', 7],
      ['30d', 30],
    ] as const) {
      let days = daysInRange(range).map((row) => row.date)
      assert.equal(days.length, count, range)
      assert.equal(days.at(-1), '2024-06-30', range)
      assert.equal(new Set(days).size, count, range)
    }
    let months = daysInRange('90d').map((row) => row.date)
    assert.deepEqual([months[0], months.at(-1), months.length], ['2024-04-01', '2024-06-30', 91])
  })

  it("links each dashboard's Documents menu to its own heading", async () => {
    let html = await renderToString(
      <div>
        <Page />
        <Page />
      </div>,
    )
    let all = tags(html)
    let menus = all.filter(
      (tag) => tag.attributes.get('data-slot') === 'sidebar-menu' && tag.attributes.has('aria-labelledby'),
    )
    let labels = menus.map((menu) => menu.attributes.get('aria-labelledby')!)
    assert.equal(labels.length, 2)
    assert.notEqual(labels[0], labels[1])
    for (let label of labels) {
      let headings = all.filter((tag) => tag.attributes.get('id') === label)
      assert.equal(headings.length, 1, `one element has the id ${label}`)
      let heading = html.match(new RegExp(`<[a-z]+[^>]*\\sid="${label}"[^>]*>([\\s\\S]*?)</`))
      assert.equal(text(heading?.[1] ?? ''), 'Documents')
    }
  })
})
