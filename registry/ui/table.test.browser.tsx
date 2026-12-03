import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { Checkbox } from './checkbox.tsx'
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from './table.tsx'

// Browser tests run without theme.css, so the container sets the tokens it measures.
const tokens = {
  '--spacing': '4px',
  '--border': 'rgb(200, 200, 200)',
  '--muted': 'rgb(240, 240, 240)',
  '--foreground': 'rgb(10, 10, 10)',
  '--muted-foreground': 'rgb(90, 90, 90)',
}

function mount(t: TestContext, node: RemixNode, width = '320px') {
  let result = render(<div style={{ ...tokens, width }}>{node}</div>)
  t.after(result.cleanup)
  return result
}

function WideTable() {
  return () => (
    <Table aria-label="Monthly invoices">
      <TableHeader>
        <TableRow>
          {Array.from({ length: 12 }, (_, index) => (
            <TableHead key={index} scope="col">
              Month {index + 1}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow data-state="selected">
          {Array.from({ length: 12 }, (_, index) => (
            <TableCell key={index}>Invoice count {index}</TableCell>
          ))}
        </TableRow>
      </TableBody>
    </Table>
  )
}

describe('Table in the browser', () => {
  it('scrolls a wide table inside its container instead of widening what holds it', async (t) => {
    let { container } = mount(t, <WideTable />)
    let holder = container.firstElementChild as HTMLElement
    let scroller = container.querySelector<HTMLElement>('[data-slot="table-container"]')!

    assert.equal(holder.scrollWidth, 320)
    assert.equal(scroller.clientWidth, 320)
    assert.ok(scroller.scrollWidth > 320, `table is ${scroller.scrollWidth}px`)
    assert.equal(getComputedStyle(scroller).overflowX, 'auto')
  })

  it('keeps a row with a row header as tall as a row of cells, as in shadcn, and shorter than the header row', async (t) => {
    let { container } = mount(
      t,
      <Table aria-label="Invoices">
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Invoice</TableHead>
            <TableHead scope="col">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow data-row="header">
            <TableHead scope="row">INV001</TableHead>
            <TableCell>$250.00</TableCell>
          </TableRow>
          <TableRow data-row="cells">
            <TableCell>INV002</TableCell>
            <TableCell>$150.00</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>INV003</TableCell>
            <TableCell>$350.00</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow data-row="total">
            <TableHead scope="row">Total</TableHead>
            <TableCell>$400.00</TableCell>
          </TableRow>
        </TableFooter>
      </Table>,
      '600px',
    )
    let height = (selector: string) => container.querySelector(selector)!.getBoundingClientRect().height
    let cells = height('[data-row="cells"]')

    assert.ok(cells < height('thead tr'), `a row of cells is ${cells}px, the header row ${height('thead tr')}px`)
    assert.equal(height('[data-row="header"]'), cells)
    assert.ok(height('[data-row="total"]') < height('thead tr'))
    for (let th of container.querySelectorAll('tbody th, tfoot th'))
      assert.equal(getComputedStyle(th).paddingTop, '8px')
  })

  it('lines up header text at the start of the line, also from right to left', async (t) => {
    let { container } = mount(
      t,
      <div dir="rtl">
        <Table aria-label="Invoices">
          <TableHeader>
            <TableRow>
              <TableHead scope="col">Invoice</TableHead>
              <TableHead scope="col">Amount</TableHead>
            </TableRow>
          </TableHeader>
        </Table>
      </div>,
      '600px',
    )
    let head = container.querySelector<HTMLElement>('th')!
    let text = document.createRange()
    text.selectNodeContents(head)

    assert.equal(getComputedStyle(head).textAlign, 'start')
    assert.ok(Math.abs(head.getBoundingClientRect().right - 8 - text.getBoundingClientRect().right) < 1)
  })

  it('draws a selected row on the muted color and drops the end padding of a checkbox cell', async (t) => {
    let { container } = mount(
      t,
      <Table aria-label="Payments">
        <TableBody>
          <TableRow data-state="selected">
            <TableCell>
              <Checkbox aria-label="Select INV001" />
            </TableCell>
            <TableCell>INV001</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>INV002</TableCell>
            <TableCell>INV002</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    )
    let [selected, plain] = [...container.querySelectorAll('tr')]
    let [checkboxCell, cell] = [...selected.querySelectorAll('td')]

    assert.equal(getComputedStyle(selected).backgroundColor, 'rgb(240, 240, 240)')
    assert.equal(getComputedStyle(plain).backgroundColor, 'rgba(0, 0, 0, 0)')
    assert.equal(getComputedStyle(checkboxCell).paddingInlineEnd, '0px')
    assert.equal(getComputedStyle(cell).paddingInlineEnd, '8px')
    // The body's last row draws no bottom border; the others do.
    assert.equal(getComputedStyle(selected).borderBottomWidth, '1px')
    assert.equal(getComputedStyle(plain).borderBottomWidth, '0px')
  })
})
