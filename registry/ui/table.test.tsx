import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slots, tags, text } from '../../test/html.ts'
import { table } from './table.tsx'

describe('table()', () => {
  it('gives the native elements you render their data-slots, the table inside its container', async () => {
    let html = await renderToString(
      <div mix={table.container()}>
        <table mix={table()}>
          <caption mix={table.caption()}>Recent invoices</caption>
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
            <tr mix={table.row()}>
              <th scope="row" mix={table.head()}>
                INV001
              </th>
              <td mix={table.cell()}>$250.00</td>
            </tr>
          </tbody>
          <tfoot mix={table.footer()}>
            <tr mix={table.row()}>
              <th scope="row" mix={table.head()}>
                Total
              </th>
              <td mix={table.cell()}>$250.00</td>
            </tr>
          </tfoot>
        </table>
      </div>,
    )

    assert.deepEqual(
      tags(html).map((tag) => [tag.name, tag.attributes.get('data-slot')]),
      [
        ['div', 'table-container'],
        ['table', 'table'],
        ['caption', 'table-caption'],
        ['thead', 'table-header'],
        ['tr', 'table-row'],
        ['th', 'table-head'],
        ['th', 'table-head'],
        ['tbody', 'table-body'],
        ['tr', 'table-row'],
        ['th', 'table-head'],
        ['td', 'table-cell'],
        ['tfoot', 'table-footer'],
        ['tr', 'table-row'],
        ['th', 'table-head'],
        ['td', 'table-cell'],
      ],
    )
    assert.equal(text(html), 'Recent invoicesInvoiceAmountINV001$250.00Total$250.00')
    assert.deepEqual(
      slots(html, 'table-head').map((head) => head.get('scope')),
      ['col', 'col', 'row', 'row'],
    )
  })

  it("keeps every attribute you write on your elements: a named scrolling region, the table's own name and ARIA", async () => {
    let html = await renderToString(
      <div role="region" aria-labelledby="invoices-caption" tabIndex={0} mix={table.container()}>
        <table id="invoices" aria-label="Invoices" mix={table()}>
          <tbody mix={table.body()}>
            <tr data-state="selected" aria-rowindex={2} mix={table.row()}>
              <td colSpan={3} headers="amount" mix={table.cell()}>
                $250.00
              </td>
            </tr>
          </tbody>
        </table>
      </div>,
    )
    let container = attributes(html, 'div')

    assert.equal(container.get('role'), 'region')
    assert.equal(container.get('aria-labelledby'), 'invoices-caption')
    assert.equal(container.get('tabindex'), '0')
    assert.equal(container.has('id'), false)
    assert.equal(attributes(html, 'table').get('id'), 'invoices')
    assert.equal(attributes(html, 'table').get('aria-label'), 'Invoices')
    assert.equal(attributes(html, 'tr').get('data-state'), 'selected')
    assert.equal(attributes(html, 'tr').get('aria-rowindex'), '2')
    assert.equal(attributes(html, 'td').get('colspan'), '3')
    assert.equal(attributes(html, 'td').get('headers'), 'amount')
  })

  it('lets an element that names itself keep its own data-slot', async () => {
    let html = await renderToString(
      <table mix={table()}>
        <tbody mix={table.body()}>
          <tr data-slot="table-actions-empty" mix={table.row()}>
            <td mix={table.cell()}>No products.</td>
          </tr>
        </tbody>
      </table>,
    )

    assert.equal(attributes(html, 'tr').get('data-slot'), 'table-actions-empty')
  })
})
