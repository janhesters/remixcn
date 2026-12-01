import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slots, tags, text } from '../../test/html.ts'
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from './table.tsx'

describe('Table', () => {
  it('renders native table elements with their data-slots, inside a container', async () => {
    let html = await renderToString(
      <Table>
        <TableCaption>Recent invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Invoice</TableHead>
            <TableHead scope="col">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableHead scope="row">INV001</TableHead>
            <TableCell>$250.00</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableHead scope="row">Total</TableHead>
            <TableCell>$250.00</TableCell>
          </TableRow>
        </TableFooter>
      </Table>,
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

  it('passes the table props to the table and containerProps to the container', async () => {
    let html = await renderToString(
      <Table
        id="invoices"
        aria-label="Invoices"
        containerProps={{ role: 'region', 'aria-labelledby': 'invoices-caption', tabIndex: 0 }}
      />,
    )
    let container = attributes(html, 'div')
    let table = attributes(html, 'table')

    assert.equal(container.get('role'), 'region')
    assert.equal(container.get('aria-labelledby'), 'invoices-caption')
    assert.equal(container.get('tabindex'), '0')
    assert.equal(table.get('id'), 'invoices')
    assert.equal(table.get('aria-label'), 'Invoices')
    assert.equal(container.has('id'), false)
  })

  it('passes a selected state, colSpan and ARIA through to rows and cells', async () => {
    let html = await renderToString(
      <table>
        <tbody>
          <TableRow data-state="selected" aria-rowindex={2}>
            <TableCell colSpan={3} headers="amount">
              $250.00
            </TableCell>
          </TableRow>
        </tbody>
      </table>,
    )

    assert.equal(attributes(html, 'tr').get('data-state'), 'selected')
    assert.equal(attributes(html, 'tr').get('aria-rowindex'), '2')
    assert.equal(attributes(html, 'td').get('colspan'), '3')
    assert.equal(attributes(html, 'td').get('headers'), 'amount')
  })
})
