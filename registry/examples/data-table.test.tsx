import { readFileSync } from 'node:fs'

import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { findScriptImports } from '../../packages/cli/src/source.ts'
import { attributes, slots, tags, text } from '../../test/html.ts'
import {
  clampDataTablePage,
  compareDataTableValues,
  dataTableHref,
  dataTableModel,
  dataTablePageCount,
  dataTablePageSelection,
  dataTableSearch,
  DataTable,
  defaultDataTableState,
  filterDataTableRows,
  nextDataTableSort,
  paymentColumns,
  payments,
  queryPayments,
  readDataTableSearch,
  sortDataTableRows,
  withDataTableColumnVisible,
  withDataTableFilter,
  withDataTablePageSelected,
  withDataTablePageSize,
  withDataTableRowSelected,
} from './data-table.tsx'
import type { DataTableColumn, DataTableState, Payment } from './data-table.tsx'

interface Invoice {
  id: string
  customer: string
  amount: number | null
}

const invoices: Invoice[] = [
  { id: 'a', customer: 'Globex', amount: 300 },
  { id: 'b', customer: 'acme', amount: 100 },
  { id: 'c', customer: 'Initech', amount: null },
  { id: 'd', customer: 'Acme', amount: 200 },
  { id: 'e', customer: 'Umbrella', amount: 100 },
]

const columns: Array<DataTableColumn<Invoice>> = [
  { id: 'customer', header: 'Customer', value: (row) => row.customer, rowHeader: true },
  { id: 'amount', header: 'Amount', value: (row) => row.amount, align: 'end' },
  { id: 'note', header: 'Note', hideable: false, cell: () => 'note' },
]

const getRowId = (row: { id: string }) => row.id
const state = (overrides: Partial<DataTableState> = {}): DataTableState => ({ ...defaultDataTableState, ...overrides })
const idsOf = (rows: Array<{ id: string }>) => rows.map((row) => row.id)

describe('Data Table state', () => {
  it('sorts stably in both directions, keeping rows that compare equal in their order and empty values last', () => {
    let ascending = sortDataTableRows(invoices, columns, { column: 'amount', direction: 'ascending' })
    let descending = sortDataTableRows(invoices, columns, { column: 'amount', direction: 'descending' })

    assert.deepEqual(idsOf(ascending), ['b', 'e', 'd', 'a', 'c'])
    assert.deepEqual(idsOf(descending), ['a', 'd', 'b', 'e', 'c'])
    // Text sorts by the locale, ignoring case, and equal text keeps its order.
    assert.deepEqual(idsOf(sortDataTableRows(invoices, columns, { column: 'customer', direction: 'ascending' })), [
      'b',
      'd',
      'a',
      'c',
      'e',
    ])
    assert.deepEqual(idsOf(sortDataTableRows(invoices, columns, null)), ['a', 'b', 'c', 'd', 'e'])
    assert.deepEqual(idsOf(sortDataTableRows(invoices, columns, { column: 'gone', direction: 'ascending' })), [
      'a',
      'b',
      'c',
      'd',
      'e',
    ])
  })

  it('compares numbers by size and text with numbers in it naturally', () => {
    let collator = new Intl.Collator('en-US', { numeric: true, sensitivity: 'base' })

    assert.ok(compareDataTableValues(9, 10, collator) < 0)
    assert.ok(compareDataTableValues('INV9', 'INV10', collator) < 0)
    assert.ok(compareDataTableValues('', 'a', collator) > 0)
    assert.equal(compareDataTableValues(undefined, null, collator), 0)
  })

  it('uses a column’s own compare and filter', () => {
    let byLength: Array<DataTableColumn<Invoice>> = [
      {
        id: 'customer',
        header: 'Customer',
        compare: (a, b) => a.customer.length - b.customer.length,
        filter: (row, query) => row.customer.toLowerCase().startsWith(query),
      },
    ]

    assert.deepEqual(idsOf(sortDataTableRows(invoices, byLength, { column: 'customer', direction: 'descending' })), [
      'e',
      'c',
      'a',
      'b',
      'd',
    ])
    assert.deepEqual(idsOf(filterDataTableRows(invoices, byLength, { customer: 'AC' })), ['b', 'd'])
  })

  it('filters by text in any case, ignores blank filters, and goes back to the first page on a new filter', () => {
    assert.deepEqual(idsOf(filterDataTableRows(invoices, columns, { customer: 'ACME' })), ['b', 'd'])
    assert.deepEqual(idsOf(filterDataTableRows(invoices, columns, { customer: '  ' })), idsOf(invoices))
    assert.deepEqual(idsOf(filterDataTableRows(invoices, columns, { customer: 'e', amount: '100' })), ['b', 'e'])

    let onPage2 = state({ page: 2 })
    assert.equal(withDataTableFilter(onPage2, 'customer', 'acme').page, 0)
    assert.deepEqual(withDataTableFilter(onPage2, 'customer', 'acme').filters, { customer: 'acme' })
    assert.deepEqual(withDataTableFilter(state({ filters: { customer: 'x' } }), 'customer', '').filters, {})
    assert.equal(withDataTableFilter(onPage2, 'customer', ''), onPage2)
  })

  it('filters before it pages, and counts the pages of the matching rows', () => {
    let model = dataTableModel(invoices, columns, state({ filters: { customer: 'M' }, pageSize: 2, page: 1 }), {
      getRowId,
    })

    // acme, Acme and Umbrella have an m, in any case.
    assert.equal(model.total, 3)
    assert.equal(model.pageCount, 2)
    assert.deepEqual(idsOf(model.rows), ['e'])
  })

  it('keeps the page inside the pages there are, also for an empty table', () => {
    assert.equal(dataTablePageCount(0, 10), 1)
    assert.equal(dataTablePageCount(21, 10), 3)
    assert.equal(clampDataTablePage(7, 3), 2)
    assert.equal(clampDataTablePage(-1, 3), 0)
    assert.equal(clampDataTablePage(Number.NaN, 3), 0)

    let past = dataTableModel(invoices, columns, state({ page: 9, pageSize: 2 }), { getRowId })
    assert.equal(past.page, 2)
    assert.deepEqual(idsOf(past.rows), ['e'])

    let empty = dataTableModel([], columns, state({ page: 3 }), { getRowId })
    assert.equal(empty.page, 0)
    assert.equal(empty.pageCount, 1)
    assert.equal(empty.pageSelection, 'none')
  })

  it('changes the page size and keeps the first row of the page in view', () => {
    let next = withDataTablePageSize(state({ page: 3, pageSize: 10 }), 20)
    assert.equal(next.pageSize, 20)
    // Row 31 was first on page 4 of 10; it is on page 2 of 20.
    assert.equal(next.page, 1)
    assert.equal(withDataTablePageSize(state({ page: 1, pageSize: 20 }), 5).page, 4)
  })

  it('moves the page back inside the pages after rows go away', () => {
    let lastPage = state({ page: 2, pageSize: 2 })
    assert.deepEqual(idsOf(dataTableModel(invoices, columns, lastPage, { getRowId }).rows), ['e'])

    let model = dataTableModel(invoices.slice(0, 4), columns, lastPage, { getRowId })
    assert.equal(model.page, 1)
    assert.deepEqual(idsOf(model.rows), ['c', 'd'])
  })

  it('hides the columns you hide, except one that may not be hidden', () => {
    let hidden = withDataTableColumnVisible(withDataTableColumnVisible(state(), 'amount', false), 'note', false)
    assert.deepEqual(hidden.hiddenColumns, ['amount', 'note'])
    assert.deepEqual(
      dataTableModel(invoices, columns, hidden, { getRowId }).columns.map((column) => column.id),
      ['customer', 'note'],
    )
    assert.deepEqual(withDataTableColumnVisible(hidden, 'amount', true).hiddenColumns, ['note'])
  })

  it('keeps the selection with row ids through sorting, filtering and paging', () => {
    let selected = withDataTableRowSelected(withDataTableRowSelected(state({ pageSize: 2 }), 'd', true), 'a', true)
    assert.deepEqual(selected.selected, ['d', 'a'])

    let sorted = dataTableModel(
      invoices,
      columns,
      { ...selected, sort: { column: 'amount', direction: 'descending' } },
      {
        getRowId,
      },
    )
    assert.deepEqual(
      sorted.rows.map((row) => [row.id, row.selected]),
      [
        ['a', true],
        ['d', true],
      ],
    )
    assert.equal(sorted.pageSelection, 'all')

    let filtered = dataTableModel(invoices, columns, { ...selected, filters: { customer: 'acme' } }, { getRowId })
    assert.equal(filtered.selectedMatching, 1)
    assert.deepEqual(filtered.selectedMatchingIds, ['d'])
    assert.equal(filtered.selectedHidden, 1)
    assert.deepEqual(filtered.selected, ['d', 'a'])
    assert.equal(filtered.pageSelection, 'some')

    let page2 = dataTableModel(invoices, columns, { ...selected, page: 1 }, { getRowId })
    assert.deepEqual(
      page2.rows.map((row) => [row.id, row.selected]),
      [
        ['c', false],
        ['d', true],
      ],
    )
    assert.deepEqual(withDataTableRowSelected(selected, 'd', false).selected, ['a'])
  })

  it('selects and clears only the current page, and reports a mixed page', () => {
    let selected = state({ selected: ['a', 'e'] })

    assert.deepEqual(withDataTablePageSelected(selected, ['b', 'c'], true).selected, ['a', 'e', 'b', 'c'])
    assert.deepEqual(withDataTablePageSelected(selected, ['a', 'b'], false).selected, ['e'])
    assert.equal(dataTablePageSelection(['a'], ['a', 'b']), 'some')
    assert.equal(dataTablePageSelection(['a', 'b'], ['a', 'b']), 'all')
    assert.equal(dataTablePageSelection(['e'], ['a', 'b']), 'none')
    assert.equal(dataTablePageSelection(['a'], []), 'none')
  })

  it('drops selected ids of rows that went away, so a later row with the same position is never chosen', () => {
    let model = dataTableModel(
      invoices.filter((row) => row.id !== 'b'),
      columns,
      state({ selected: ['b', 'd', 'd'] }),
      { getRowId },
    )

    assert.deepEqual(model.selected, ['d'])
    assert.equal(model.selectedMatching, 1)
    assert.equal(model.selectedHidden, 0)
  })

  it('refuses two rows with one id, since an action could reach the wrong row', () => {
    assert.throws(
      () => dataTableModel([...invoices, { id: 'a', customer: 'Copy', amount: 1 }], columns, state(), { getRowId }),
      /two rows share the id "a"/,
    )
  })

  it('shows server results as they are and counts pages from rowCount', () => {
    let model = dataTableModel(invoices.slice(0, 2), columns, state({ page: 4, pageSize: 2, selected: ['zz'] }), {
      getRowId,
      rowCount: 9,
    })

    assert.deepEqual(idsOf(model.rows), ['a', 'b'])
    assert.equal(model.total, 9)
    assert.equal(model.pageCount, 5)
    assert.equal(model.page, 4)
    // Other pages are the server's, so a selection there stays.
    assert.deepEqual(model.selected, ['zz'])
    // Without the server's count of the selected rows that match, it claims none.
    assert.equal(model.selectedMatching, undefined)
    assert.equal(model.selectedMatchingIds, undefined)
    assert.equal(model.selectedHidden, undefined)
  })

  it('reports the server’s count of selected rows that match, never more than are selected', () => {
    let selected = state({ pageSize: 2, selected: ['a', 'zz'] })
    let counted = dataTableModel(invoices.slice(0, 2), columns, selected, {
      getRowId,
      rowCount: 1,
      selectedRowCount: 1,
    })
    assert.equal(counted.selectedMatching, 1)
    assert.equal(counted.selectedHidden, 1)

    let tooMany = dataTableModel(invoices.slice(0, 2), columns, selected, {
      getRowId,
      rowCount: 9,
      selectedRowCount: 7,
    })
    assert.equal(tooMany.selectedMatching, 2)
    assert.equal(tooMany.selectedHidden, 0)
  })

  it('answers the example server’s queries like the table would', () => {
    let answer = queryPayments(payments, state({ filters: { email: 'example.com' }, pageSize: 2, page: 1 }))
    assert.equal(answer.rowCount, 5)
    assert.deepEqual(idsOf(answer.rows), ['derv1ws0', '5kma53ae'])

    let sorted = queryPayments(payments, state({ sort: { column: 'amount', direction: 'descending' }, pageSize: 2 }))
    assert.deepEqual(idsOf(sorted.rows), ['5kma53ae', 'derv1ws0'])

    let selected = queryPayments(
      payments,
      state({ filters: { email: 'ken99' }, selected: ['m5gr84i9', '3u1reuv4', '5kma53ae'], pageSize: 2 }),
    )
    assert.equal(selected.rowCount, 1)
    assert.equal(selected.selectedRowCount, 1)
  })

  it('sorts first, then turns the sort around', () => {
    assert.deepEqual(nextDataTableSort(null, 'email'), { column: 'email', direction: 'ascending' })
    assert.deepEqual(nextDataTableSort({ column: 'email', direction: 'ascending' }, 'email'), {
      column: 'email',
      direction: 'descending',
    })
    assert.deepEqual(nextDataTableSort({ column: 'email', direction: 'descending' }, 'email'), {
      column: 'email',
      direction: 'ascending',
    })
    assert.deepEqual(nextDataTableSort({ column: 'amount', direction: 'descending' }, 'email'), {
      column: 'email',
      direction: 'ascending',
    })
  })

  it('reads the sort, the filter, the page and the rows per page from a URL', () => {
    let read = (search: string, options = { filterColumn: 'customer', pageSizes: [2, 5] }) =>
      readDataTableSearch(new URLSearchParams(search), columns, options)

    assert.deepEqual(read('q=acme&sort=-amount&page=3&size=5'), {
      sort: { column: 'amount', direction: 'descending' },
      filters: { customer: 'acme' },
      page: 2,
      pageSize: 5,
    })
    assert.deepEqual(read('sort=customer'), {
      sort: { column: 'customer', direction: 'ascending' },
      filters: {},
      page: 0,
      pageSize: 2,
    })
    // What the table can't ask for falls back: a column that doesn't sort, a page that isn't a whole
    // number from 1, and rows per page that aren't a choice.
    for (let search of ['sort=note&page=0&size=3', 'sort=-gone&page=1.5&size=abc', 'sort=&page=-2&size=1e9']) {
      assert.deepEqual(read(search), { sort: null, filters: {}, page: 0, pageSize: 2 }, search)
    }
    // Without a filter column, the URL holds no filter; without choices, the table's own.
    assert.deepEqual(read('q=acme&size=50', {} as never), { sort: null, filters: {}, page: 0, pageSize: 50 })
  })

  it('writes the state as search params without what a bare URL shows, and reads it back the same', () => {
    let options = { filterColumn: 'customer', pageSizes: [2, 5] }
    let full = {
      sort: { column: 'amount', direction: 'descending' as const },
      filters: { customer: 'a&b', amount: 'ignored' },
      page: 1,
      pageSize: 5,
    }

    assert.equal(dataTableSearch(full, options).toString(), 'q=a%26b&sort=-amount&page=2&size=5')
    assert.deepEqual(readDataTableSearch(dataTableSearch(full, options), columns, options), {
      ...full,
      filters: { customer: 'a&b' },
    })
    assert.equal(dataTableSearch(state({ pageSize: 2 }), options).toString(), '')
    assert.equal(dataTableHref('/invoices', state({ pageSize: 2 }), options), '/invoices')
    assert.equal(dataTableHref('/invoices', state({ pageSize: 2, page: 2 }), options), '/invoices?page=3')
    // An empty path keeps the current page's, so an empty search still clears it.
    assert.equal(dataTableHref('', state({ pageSize: 2 }), options), '?')
  })
})

function paymentsTable(overrides: Record<string, unknown> = {}) {
  return (
    <DataTable<Payment>
      caption="Payments"
      rows={payments}
      columns={paymentColumns()}
      getRowId={(payment) => payment.id}
      selectable
      filterColumn="email"
      {...overrides}
    />
  )
}

describe('Data Table on the server', () => {
  it('renders the whole first page as a named table, with sort buttons and checkboxes off until the script runs', async () => {
    let html = await renderToString(
      paymentsTable({ defaultState: { pageSize: 2, sort: { column: 'amount', direction: 'descending' } } }),
    )

    assert.equal(attributes(html, 'slot:table-container').get('role'), 'region')
    assert.equal(attributes(html, 'slot:table-container').get('tabindex'), '0')
    let caption = attributes(html, 'caption')
    assert.equal(attributes(html, 'slot:table-container').get('aria-labelledby'), caption.get('id'))
    assert.ok(text(html).includes('Payments'))

    let rows = tags(html, 'tr').filter((row) => row.attributes.has('data-row-id'))
    assert.deepEqual(
      rows.map((row) => row.attributes.get('data-row-id')),
      ['5kma53ae', 'derv1ws0'],
    )
    assert.deepEqual(
      slots(html, 'table-head').map((head) => head.get('aria-sort') ?? ''),
      ['', '', '', 'descending', '', ''],
    )
    assert.ok(tags(html, 'button').every((button) => button.attributes.has('disabled')))
    assert.ok(tags(html, 'input').every((input) => input.attributes.has('disabled')))
    assert.ok(text(html).includes('Sorting, filtering and selecting start once the page’s script runs.'))
    assert.ok(text(html).includes('Page 1 of 3'))
    assert.ok(text(html).includes('0 of 5 row(s) selected.'))
  })

  it('names each row’s checkbox by its row header, and makes that column the row headers', async () => {
    let html = await renderToString(paymentsTable())
    let checkboxes = tags(html, 'input').filter((input) => input.attributes.get('type') === 'checkbox')

    assert.deepEqual(
      checkboxes.map((box) => box.attributes.get('aria-label')),
      [
        'Select all rows on this page',
        'Select ken99@example.com',
        'Select Abe45@example.com',
        'Select Monserrat44@example.com',
        'Select Silas22@example.com',
        'Select carmella@example.com',
      ],
    )
    assert.equal(slots(html, 'table-head').filter((head) => head.get('scope') === 'row').length, 5)
  })

  it('renders real page links, so the pages work before the script runs', async () => {
    let html = await renderToString(paymentsTable({ defaultState: { pageSize: 2, page: 1 } }))
    let links = tags(html, 'a')

    assert.deepEqual(
      links.map((link) => [link.attributes.get('data-page-link'), link.attributes.get('href')]),
      [
        ['previous', '?page=1'],
        ['next', '?page=3'],
      ],
    )

    let last = tags(await renderToString(paymentsTable({ defaultState: { pageSize: 2, page: 2 } })), 'a')
    assert.equal(last[1].attributes.has('href'), false)
    assert.equal(last[1].attributes.get('aria-disabled'), 'true')
  })

  it('leaves out the rows per page and the page count while every row fits on one page', async () => {
    let short = await renderToString(paymentsTable({ rows: payments, pageSizes: [10, 20] }))
    assert.equal(short.includes('data-slot="data-table-page-size"'), false)
    assert.equal(short.includes('data-slot="data-table-page"'), false)
    assert.equal(short.match(/data-page-link=/g)?.length, 2)

    // The rows fit on one page now, but a smaller size would split them. A server's rows may grow with the next filter.
    for (let props of [{ pageSizes: [2, 10] }, { pageSizes: [10, 20], rowCount: payments.length }]) {
      let html = await renderToString(paymentsTable({ rows: payments, ...props }))
      assert.ok(html.includes('data-slot="data-table-page-size"'))
      assert.ok(html.includes('data-slot="data-table-page"'))
    }
  })

  it('asks pageHref only for the pages that exist, so a route builder of real pages can render every page', async () => {
    let render = async (rows: Payment[], page: number) => {
      let pageCount = Math.max(1, Math.ceil(rows.length / 2))
      let asked: number[] = []
      let pageHref = (index: number) => {
        asked.push(index)
        if (!Number.isInteger(index) || index < 0 || index >= pageCount) throw new RangeError(`No page ${index}`)
        return `/payments/${index}`
      }
      let links = tags(
        await renderToString(paymentsTable({ rows, pageHref, defaultState: { pageSize: 2, page } })),
        'a',
      )
      return {
        asked,
        links: links.map((link) => [
          link.attributes.get('data-page-link'),
          link.attributes.get('href') ?? null,
          link.attributes.get('aria-disabled') ?? null,
        ]),
      }
    }

    assert.deepEqual(await render(payments, 0), {
      asked: [1],
      links: [
        ['previous', null, 'true'],
        ['next', '/payments/1', null],
      ],
    })
    assert.deepEqual(await render(payments, 1), {
      asked: [0, 2],
      links: [
        ['previous', '/payments/0', null],
        ['next', '/payments/2', null],
      ],
    })
    assert.deepEqual(await render(payments, 2), {
      asked: [1],
      links: [
        ['previous', '/payments/1', null],
        ['next', null, 'true'],
      ],
    })
    let disabled = [
      ['previous', null, 'true'],
      ['next', null, 'true'],
    ]
    assert.deepEqual(await render(payments.slice(0, 2), 0), { asked: [], links: disabled })
    assert.deepEqual(await render([], 0), { asked: [], links: disabled })
  })

  it('shows the empty, loading and error states across every column', async () => {
    let empty = await renderToString(paymentsTable({ rows: [] }))
    assert.equal(attributes(empty, 'slot:data-table-empty').get('data-slot'), 'data-table-empty')
    assert.equal(attributes(empty, 'td').get('colspan'), '4')
    assert.ok(text(empty).includes('No results.'))
    assert.ok(
      tags(empty, 'input')
        .find((input) => input.attributes.get('type') === 'checkbox')!
        .attributes.has('disabled'),
    )

    let loading = await renderToString(paymentsTable({ rows: [], status: 'loading' }))
    assert.ok(text(loading).includes('Loading…'))
    assert.equal(attributes(loading, 'table').get('aria-busy'), 'true')

    let busyWithRows = await renderToString(paymentsTable({ status: 'loading' }))
    assert.equal(attributes(busyWithRows, 'table').get('aria-busy'), 'true')
    assert.equal(tags(busyWithRows, 'tr').filter((row) => row.attributes.has('data-row-id')).length, 5)
    assert.equal(slots(busyWithRows, 'data-table-busy').length, 1)
    assert.ok(text(busyWithRows).includes('Loading…'))

    let failed = await renderToString(paymentsTable({ status: 'error', error: 'The server is down.' }))
    assert.equal(tags(failed, 'tr').filter((row) => row.attributes.has('data-row-id')).length, 0)
    assert.ok(tags(failed, 'span').some((span) => span.attributes.get('role') === 'alert'))
    assert.ok(text(failed).includes('The server is down.'))
  })

  it('leaves out hidden columns and the selection column when it isn’t selectable', async () => {
    let html = await renderToString(paymentsTable({ selectable: false, defaultState: { hiddenColumns: ['status'] } }))

    assert.deepEqual(
      slots(html, 'table-head')
        .filter((head) => head.get('scope') === 'col')
        .map((head) => head.get('data-column')),
      ['email', 'amount'],
    )
    assert.equal(tags(html, 'input').filter((input) => input.attributes.get('type') === 'checkbox').length, 0)
  })

  it('takes controlled state over its own, and shows server results with their row count', async () => {
    let html = await renderToString(
      paymentsTable({
        rows: payments.slice(0, 2),
        rowCount: 41,
        selectedRowCount: 1,
        state: { pageSize: 2, page: 3, selected: ['m5gr84i9'] },
        defaultState: { page: 0 },
      }),
    )

    assert.ok(text(html).includes('Page 4 of 21'))
    assert.ok(text(html).includes('1 of 41 row(s) selected.'))
    assert.equal(
      tags(html, 'tr')
        .find((row) => row.attributes.get('data-row-id') === 'm5gr84i9')!
        .attributes.get('data-state'),
      'selected',
    )
  })

  it('counts only the selection when the server doesn’t say how many selected rows match', async () => {
    let html = await renderToString(
      paymentsTable({ rows: payments.slice(0, 2), rowCount: 1, state: { pageSize: 2, selected: ['a', 'b'] } }),
    )

    assert.ok(text(html).includes('2 row(s) selected.'))
    assert.ok(!text(html).includes('of 1 row(s) selected.'))
  })
})

describe('Data Table with its state in the URL, on the server', () => {
  let render = (start: Record<string, unknown> = {}, overrides: Record<string, unknown> = {}) =>
    renderToString(
      paymentsTable({
        pageSizes: [2, 5],
        state: { sort: null, filters: {}, page: 0, pageSize: 2, ...start },
        url: { action: '/payments', target: 'payments' },
        ...overrides,
      }),
    )

  it('renders the filter, the sort buttons and the rows per page as GET forms that work before the script runs', async () => {
    let html = await render({ sort: { column: 'amount', direction: 'descending' }, filters: { email: 'e' }, page: 1 })
    let forms = tags(html, 'form').map((form) => form.attributes)

    assert.equal(forms.length, 4, 'the filter, two sort buttons and the rows per page')
    for (let form of forms) {
      assert.equal(form.get('method'), 'get')
      assert.equal(form.get('action'), '/payments')
      assert.equal(form.get('data-rmx-target'), 'payments')
      assert.equal(form.get('data-rmx-reset-focus'), 'manual')
    }
    assert.ok(
      !tags(html, 'input').some(
        (input) => input.attributes.get('type') !== 'checkbox' && input.attributes.has('disabled'),
      ),
    )
    assert.ok(
      !tags(html, 'button').some(
        (button) => button.attributes.get('type') === 'submit' && button.attributes.has('disabled'),
      ),
    )
    assert.ok(!tags(html, 'select').some((select) => select.attributes.has('disabled')))

    let fields = (form: string) =>
      [...form.matchAll(/<(?:input|select|button)\s[^>]*name="([^"]+)"(?:[^>]*value="([^"]*)")?/g)].map(
        ([, name, value]) => `${name}=${value ?? ''}`,
      )
    let [filter, email, amount, size] = [...html.matchAll(/<form[\s\S]*?<\/form>/g)].map(([form]) => fields(form))
    assert.deepEqual(filter, ['q=e', 'sort=-amount'], 'a new filter starts on the first page')
    assert.deepEqual(email, ['q=e', 'page=2', 'sort=email'])
    assert.deepEqual(amount, ['q=e', 'page=2', 'sort=amount'], 'a sorted column turns around')
    assert.deepEqual(size, ['q=e', 'sort=-amount', 'size='], 'new rows per page start on the first page')
    assert.ok(text(html).includes('Show'), 'Show sends the rows per page without JavaScript')
  })

  it('links each page with the whole state, for its frame', async () => {
    let html = await render({ filters: { email: 'e' }, page: 1 })
    let links = tags(html, 'a').map((link) => link.attributes)

    assert.deepEqual(
      links.map((link) => [link.get('data-page-link'), link.get('href'), link.get('data-rmx-target')]),
      [
        ['previous', '/payments?q=e', 'payments'],
        ['next', '/payments?q=e&amp;page=3', 'payments'],
      ],
    )
  })

  it('stays on the page it is on without an action, and loads it whole without a target', async () => {
    let html = await render({ page: 1 }, { url: { action: '' } })

    for (let form of tags(html, 'form').map((form) => form.attributes)) {
      assert.equal(form.has('action'), false, 'a form without an action sends to its own page')
      assert.equal(form.has('data-rmx-target'), false)
    }
    assert.deepEqual(
      tags(html, 'a').map((link) => [link.attributes.get('href'), link.attributes.has('data-rmx-target')]),
      [
        ['?', false],
        ['?page=3', false],
      ],
    )
  })

  it('says only selection and the Columns menu wait for the script, and says nothing when nothing waits', async () => {
    let html = await render()
    assert.ok(text(html).includes('Selecting rows and choosing columns start once the page’s script runs.'))
    assert.ok(!text(html).includes('Sorting, filtering'))
    assert.deepEqual(slots(await render({}, { selectable: false }), 'data-table-pending'), [])
  })
})

describe('Data Table manifests', () => {
  let read = (path: string) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8')
  let imported = findScriptImports(read('registry/examples/data-table.tsx'))
    .filter((specifier) => specifier.startsWith('#remixcn/'))
    .map((specifier) => specifier.replace(/^#remixcn\/(?:ui|lib)\/(.+)\.tsx?$/, '$1'))

  it('installs only the items its file imports', () => {
    let item = JSON.parse(read('registry/items/data-table.json'))
    assert.deepEqual(
      item.registryDependencies.map((dependency: string) => dependency.replace('@remixcn/', '')).sort(),
      [...new Set(imported)].sort(),
    )
  })

  it('depends in the catalog only on the theme and the items its file imports', () => {
    let catalog = JSON.parse(read('registry/catalog.json'))
    let entry = catalog.entries.find((candidate: { name: string }) => candidate.name === 'data-table')
    assert.deepEqual([...entry.dependsOn].sort(), [...new Set(['theme', ...imported])].sort())
  })
})
