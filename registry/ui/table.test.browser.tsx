import { css } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import type { Within } from '../../test/mixin-mount.tsx'
import { checkbox } from './checkbox.tsx'
import { table } from './table.tsx'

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
    <div mix={table.container()}>
      <table aria-label="Monthly invoices" mix={table()}>
        <thead mix={table.header()}>
          <tr mix={table.row()}>
            {Array.from({ length: 12 }, (_, index) => (
              <th key={index} scope="col" mix={table.head()}>
                Month {index + 1}
              </th>
            ))}
          </tr>
        </thead>
        <tbody mix={table.body()}>
          <tr data-state="selected" mix={table.row()}>
            {Array.from({ length: 12 }, (_, index) => (
              <td key={index} mix={table.cell()}>
                Invoice count {index}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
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
      <div mix={table.container()}>
        <table aria-label="Invoices" mix={table()}>
          <thead mix={table.header()}>
            <tr mix={table.row()}>
              <th scope="col" mix={table.head()}>
                Invoice
              </th>
              <th scope="col" mix={table.head()}>
                Amount
              </th>
            </tr>
          </thead>
          <tbody mix={table.body()}>
            <tr data-row="header" mix={table.row()}>
              <th scope="row" mix={table.head()}>
                INV001
              </th>
              <td mix={table.cell()}>$250.00</td>
            </tr>
            <tr data-row="cells" mix={table.row()}>
              <td mix={table.cell()}>INV002</td>
              <td mix={table.cell()}>$150.00</td>
            </tr>
            <tr mix={table.row()}>
              <td mix={table.cell()}>INV003</td>
              <td mix={table.cell()}>$350.00</td>
            </tr>
          </tbody>
          <tfoot mix={table.footer()}>
            <tr data-row="total" mix={table.row()}>
              <th scope="row" mix={table.head()}>
                Total
              </th>
              <td mix={table.cell()}>$400.00</td>
            </tr>
          </tfoot>
        </table>
      </div>,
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
        <div mix={table.container()}>
          <table aria-label="Invoices" mix={table()}>
            <thead mix={table.header()}>
              <tr mix={table.row()}>
                <th scope="col" mix={table.head()}>
                  Invoice
                </th>
                <th scope="col" mix={table.head()}>
                  Amount
                </th>
              </tr>
            </thead>
          </table>
        </div>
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
      <div mix={table.container()}>
        <table aria-label="Payments" mix={table()}>
          <tbody mix={table.body()}>
            <tr data-state="selected" mix={table.row()}>
              <td mix={table.cell()}>
                <input type="checkbox" aria-label="Select INV001" mix={checkbox()} />
              </td>
              <td mix={table.cell()}>INV001</td>
            </tr>
            <tr mix={table.row()}>
              <td mix={table.cell()}>INV002</td>
              <td mix={table.cell()}>INV002</td>
            </tr>
          </tbody>
        </table>
      </div>,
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

  it('styles each plain element from the server HTML on, and drops its slot and look when the mixin goes', async (t) => {
    let inTable: Within = (element) => (
      <div style={tokens}>
        <table>{element}</table>
      </div>
    )
    let inBody: Within = (element) => inTable(<tbody>{element}</tbody>)
    let inRow: Within = (element) => inBody(<tr>{element}</tr>)
    let cases = [
      {
        slot: 'table-container',
        element: <div mix={table.container()} />,
        plain: <div />,
        within: undefined,
        property: 'overflow-x',
        styled: 'auto',
      },
      {
        slot: 'table',
        element: <table mix={table()} />,
        plain: <table />,
        within: undefined,
        property: 'border-collapse',
        styled: 'collapse',
      },
      {
        slot: 'table-caption',
        element: <caption mix={table.caption()} />,
        plain: <caption />,
        within: inTable,
        property: 'margin-top',
        styled: '16px',
      },
      {
        slot: 'table-header',
        element: <thead mix={table.header()} />,
        plain: <thead />,
        within: inTable,
        property: undefined,
        styled: undefined,
      },
      {
        slot: 'table-body',
        element: <tbody mix={table.body()} />,
        plain: <tbody />,
        within: inTable,
        property: undefined,
        styled: undefined,
      },
      {
        slot: 'table-footer',
        element: <tfoot mix={table.footer()} />,
        plain: <tfoot />,
        within: inTable,
        property: 'font-weight',
        styled: '500',
      },
      {
        slot: 'table-row',
        element: <tr mix={table.row()} />,
        plain: <tr />,
        within: inBody,
        property: 'border-bottom-style',
        styled: 'solid',
      },
      {
        slot: 'table-head',
        element: <th mix={table.head()} />,
        plain: <th />,
        within: inRow,
        property: 'padding-inline-start',
        styled: '8px',
      },
      {
        slot: 'table-cell',
        element: <td mix={table.cell()} />,
        plain: <td />,
        within: inRow,
        property: 'padding-top',
        styled: '8px',
      },
    ]

    for (let { slot, element, plain, within, property, styled } of cases) {
      let mounted = await mountMixins(t, element, {
        within: within ?? ((node) => <div style={tokens}>{node}</div>),
        server: true,
      })
      assert.equal(mounted.element.getAttribute('data-slot'), slot)
      if (property) assert.equal(getComputedStyle(mounted.element).getPropertyValue(property), styled, slot)

      await mounted.update({ element: plain })
      assert.equal(mounted.element.hasAttribute('data-slot'), false, slot)
      if (property) assert.notEqual(getComputedStyle(mounted.element).getPropertyValue(property), styled, slot)
      await mounted.unmount()
    }
  })

  it("lets a css() mixed in after a part's mixin win over its look", async (t) => {
    let { element } = await mountMixins(t, <td mix={[table.cell(), css({ paddingTop: '20px' })]} />, {
      within: (node) => (
        <table style={tokens}>
          <tbody>
            <tr>{node}</tr>
          </tbody>
        </table>
      ),
    })

    assert.equal(getComputedStyle(element).paddingTop, '20px')
  })
})
