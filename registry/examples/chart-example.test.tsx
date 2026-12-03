import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { text } from '../../test/html.ts'
import { ChartStepBars, ChartStepGrid } from './chart-example.tsx'

describe('the first-chart steps without a visible axis', () => {
  for (let [name, Step] of [
    ['Your first chart', ChartStepBars],
    ['Add a grid', ChartStepGrid],
  ] as const) {
    it(`${name} names its months in the summary and the table`, async () => {
      let html = await renderToString(<Step />)
      assert.match(text(html), /over 6 categories, from January to June\./)
      let table = html.slice(html.indexOf('<table'), html.indexOf('</table>'))
      assert.match(text(table), /MonthDesktopMobileJanuary18680February305200/)
      assert.ok(!html.includes('data-slot="chart-tick"'), 'the axis stays hidden')
    })
  }
})
