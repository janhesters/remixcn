# Data Table

A Table with a text filter, sortable headers, a checkbox per row, the rows per page and page links, in plain TypeScript. There is no TanStack Table: the state is a small object, the logic is a set of pure functions you can test and reuse, and the `DataTable` part renders them with the registry's own components. You copy the recipe and change it.

- Source: `registry/examples/data-table.tsx`, a recipe. Needs `registry/ui/table.tsx`, `button.tsx`, `checkbox.tsx`, `input.tsx`, `label.tsx`, `native-select.tsx`, `pagination.tsx` and `spinner.tsx`, and `registry/lib/theme.css`, `styles.ts` and `icons.tsx`.
- Run the examples with `bun run table-examples`.
- Upstream: shadcn/ui's [Data Table docs](https://ui.shadcn.com/docs/components/base/data-table) and their [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/components/base/data-table.mdx), which build on `@tanstack/react-table`.

## Usage

```tsx
// npx shadcn@latest add @remixcn/data-table installs it in your components directory.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { DataTable } from './data-table.tsx'
import type { DataTableColumn } from './data-table.tsx'

interface Invoice {
  id: string
  customer: string
  amount: number
}

const columns: Array<DataTableColumn<Invoice>> = [
  { id: 'customer', header: 'Customer', value: (invoice) => invoice.customer, rowHeader: true },
  { id: 'amount', header: 'Amount', value: (invoice) => invoice.amount, align: 'end' },
]

export const Invoices = clientEntry(import.meta.url, function Invoices(handle: Handle<{ rows: Invoice[]; page: number }>) {
  return () => (
    <DataTable
      caption="Invoices"
      rows={handle.props.rows}
      columns={columns}
      getRowId={(invoice) => invoice.id}
      selectable
      filterColumn="customer"
      defaultState={{ page: handle.props.page }}
    />
  )
})
```

`DataTable` takes your functions, such as `getRowId` and the columns' `value`, so it runs inside a client entry of yours: an entry's props cross from the server as JSON. Read `?page=` on the server and pass it on, so the page links work before the script runs and without JavaScript.

## How it runs

- **Server and no JavaScript.** The server renders the whole table: the current page of rows, sorted and filtered by the starting state, the header, the selection summary, the page text, and Previous and Next as real links to `?page=N`, or `pageHref`. The filter, the sort buttons, the checkboxes, the rows per page and the menus' buttons render turned off, and a note says they start once the script runs. The note shows at once without scripting, and after two seconds when the script is late or never loads.
- **Once it runs.** The controls turn on and the note goes. Previous and Next change the page in place and keep the URL, while a click with a modifier key still opens the link.
- **State.** The state holds the sort, the filters, the page from 0, the rows per page, the hidden columns and the selected row ids. Each part is yours or the table's: pass a part in `state` to control it, and `defaultState` for where the others start.
- **Changes.** Before any part changes, the table dispatches a `DataTableChangeEvent` on its root, which bubbles. `change` names the part, `state` is the whole next state, and `cause` the event that asked. Cancel it with `preventDefault()` to keep the current state. For the parts you control, set your `state` from it; the table changes only the parts it owns.
- **Selection by id.** The selection is a list of row ids, so it stays with its rows when they sort, filter or move to another page. The page's checkbox selects or clears only the rows on the current page, and shows a mixed state while some are selected. A selected row that the filter hides stays selected, and the summary says how many are hidden, so an action on "the selected rows" can't take them by surprise. Ids of rows that went away leave the selection.
- **Pages.** A new filter goes back to the first page. A new page size keeps the first row of the page in view. When rows go away, the page stays inside the pages that are left; for a page you control, the table asks for the clamped page once with a `page` change.
- **Server results.** Pass `rowCount`, and `rows` is the current page as your server sent it: the table neither sorts, filters nor pages it, and only asks for changes. Set `status="loading"` while you fetch, which marks the table `aria-busy` and shows a spinner, and `status="error"` with `error` when it fails. The table never fetches. The selection keeps ids from other pages, since those rows are the server's, so only your server knows how many selected rows match the filter: pass that count as `selectedRowCount`, and the summary says "N of M row(s) selected." and how many the filter hides. Without it, the summary says only how many rows are selected.
- **Columns.** `columnsMenu` adds a Columns menu to the toolbar: a `menu.checkboxItem()` button for each column you didn't mark `hideable: false`, checked while it shows. It reads the live `hiddenColumns`, asks with a `hiddenColumns` change, and stays open, so several columns change in a row.
- **Row actions.** A column's `cell` gets `{ id, selected, ready }`: `ready` is false until the table runs, so a menu's button there stays off before the script, as `PaymentActions` does. Bind each action to the row's `id`, never its place, so a sort, a filter or a removed row can't point it at another row.
- **Focus.** Every control keeps its node through updates, so focus stays where it was. When Previous or Next turns off under focus, focus moves to the other link. An action menu returns focus to its button; when the action removed the row, focus stays on the page's controls.
- **Locales.** `locale` sorts, matches and formats on the server and in the browser alike, so name the numbering system where engines disagree on it: Node writes Latin digits for `ar` and WebKit Arabic-Indic ones, so `DataTableRtl` uses `ar-u-nu-latn`, and hydration finds the server's text.
- **Duplicate ids.** Two rows with one id throw an error that names the id, so a selection or an action can never reach the wrong row.

## API

### `DataTable`

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `rows` | `readonly Row[]` | | Your rows. With `rowCount`, the current page |
| `columns` | `DataTableColumn<Row>[]` | | The columns, in order |
| `getRowId` | `(row) => string` | | A stable id per row, such as its database id |
| `caption` | `string` | | Names the table and the region that scrolls; the caption is visually hidden |
| `getRowLabel` | `(row) => string` | The row header's value, else the id | Names each row's checkbox, such as "Select ken99@example.com" |
| `state` | `Partial<DataTableState>` | | The parts you control |
| `defaultState` | `Partial<DataTableState>` | `defaultDataTableState` | Where the other parts start |
| `rowCount` | `number` | | The number of matching rows on your server |
| `selectedRowCount` | `number` | | With `rowCount`: how many selected rows match the filter on your server, for the summary |
| `status` | `'ready' \| 'loading' \| 'error'` | `'ready'` | Loading marks the table busy; error shows `error` in place of the rows |
| `error` | `string` | `labels.error` | What the error state says |
| `selectable` | `boolean` | `false` | Adds a column of checkboxes and the page's checkbox |
| `filterColumn` | `string` | | The column the toolbar's text field filters; without it, there is no filter |
| `pageSizes` | `readonly number[]` | `[10, 20, 30, 40, 50]` | The choices of rows per page |
| `pageHref` | `(page) => string` | `?page=<page + 1>` | The URL of a page, from 0, for the links before the script runs. The table asks it only for a page that exists, so a disabled Previous or Next never calls it |
| `locale` | `string` | `'en-US'` | The locale text sorts and matches in |
| `labels` | `Partial<DataTableLabels>` | English | Every text the table writes, for another language |
| `columnsMenu` | `boolean` | `false` | Adds the Columns menu, which shows and hides the hideable columns |
| `columnsMenuWidth` | `'8rem' \| '10rem' \| '11rem'` | `'11rem'` | The Columns menu's least width: 11rem as shadcn's demo, 8rem as its RTL example |
| `toolbar` | `RemixNode` | | Controls of yours after the filter and the Columns menu |
| `mix` | `MixValue<HTMLDivElement>` | | Mixins for the root, such as `on(dataTableChangeType, …)` |

### `DataTableColumn<Row>`

| Field | Type | What it does |
| --- | --- | --- |
| `id` | `string` | Names the column in the state |
| `header` | `string` | The header's text, which also names its sort button |
| `headerHidden` | `boolean` | Hides the header's text visually, such as on a column of actions |
| `value` | `(row) => DataTableValue` | What the column sorts and filters by, and shows without `cell` |
| `cell` | `(row, { id, selected, ready }) => RemixNode` | What a cell shows; `ready` is true once the table runs |
| `sortable` | `boolean` | Defaults to true for a column with `value` or `compare` |
| `compare` | `(a, b) => number` | The ascending order; defaults to the values: empty values last, numbers by size, text by the locale with numbers in text read as numbers |
| `filter` | `(row, query) => boolean` | Whether a row matches; defaults to the value containing the text, in any case |
| `hideable` | `boolean` | Whether the column may be hidden; defaults to true |
| `align` | `'start' \| 'end'` | `'end'` for amounts |
| `rowHeader` | `boolean` | Renders its cells as `<th scope="row">`, which name their rows |

### State and logic

| Export | What it does |
| --- | --- |
| `DataTableState`, `defaultDataTableState` | `{ sort, filters, page, pageSize, hiddenColumns, selected }`; by default no sort or filter, page 0 and ten rows |
| `dataTableModel(rows, columns, state, options)` | What the table shows: the visible columns, the page's rows with their selection, the matching total, the page kept in range, the page count, the selection of rows that exist, the counts of selected rows matching and hidden, and the page's selection |
| `sortDataTableRows`, `filterDataTableRows`, `compareDataTableValues` | A stable sort with empty values last in both directions, and the filters |
| `dataTablePageCount`, `clampDataTablePage` | At least one page, and a page within them |
| `nextDataTableSort` | Ascending first, then the other direction |
| `withDataTableFilter`, `withDataTablePageSize`, `withDataTableRowSelected`, `withDataTablePageSelected`, `withDataTableColumnVisible`, `dataTablePageSelection` | The next state for each change, as the table makes it |
| `DataTableChangeEvent`, `dataTableChangeType` | The change event and its type, `'remixcn:data-table-change'` |
| `DataTableLabels`, `defaultDataTableLabels` | The texts, with functions for counts |

Also exported: `DataTableProps`, `DataTableValue`, `DataTableSort`, `DataTableSortDirection`, `DataTableChange`, `DataTableCellContext`, `DataTableModel`, `DataTableModelRow`, `DataTableModelOptions`, `DataTablePageSelection` and `DataTableStatus`.

### The examples

| Export | What it is |
| --- | --- |
| `DataTableDemo` | shadcn's payments: an email filter, the Columns menu, a sortable email column, an amount, selection, row actions and pages. Copy payment ID writes to the clipboard and says whether the browser allowed it; the other actions say what they would show. Takes `rows` and `defaultState` |
| `DataTableControlled` | The same payments with every part of the state in the example's hands. It shows the state, removes a payment from its row actions or the selected rows the filter shows, and restores them; focus moves on when Remove or Restore turns itself off |
| `DataTableServer` | Server results from a made-up server that answers each change after a wait: loading, the page from the server, the count of selected rows that match, late answers dropped, and an error when the filter is "fail" |
| `PaymentActions`, `paymentActionsColumn`, `PaymentAction`, `PaymentActionResult`, `PaymentActionLabels`, `defaultPaymentActionLabels` | shadcn's row actions: a ghost button with an ellipsis, named by the payment's email, and a menu with a labeled group, a separator, and actions bound to the payment's id. Copy payment ID writes the id to the clipboard and closes the menu only once the browser confirms. When it refuses, the menu stays open with focus on Copy, an error right after it says so and describes it, and `onAction` gets `'denied'`. `labels` replaces its words, as the Arabic example does, and `width` its least width: 11rem, as shadcn's demo, or 10rem, as its RTL example. The error sits in the menu because the page outside an open menu is inert (C-3522). A menu owns only its choices, so the error takes no role: the group around Copy is an assertive live region that announces it. The payment examples use it |
| `DataTableStates` | The loading, error and empty states |
| `DataTableRtl` | The payments in Arabic, right to left, with the Columns menu and each row's actions in Arabic, as shadcn's RTL example |
| `Payment`, `payments`, `paymentColumns`, `queryPayments` | The invented payments, their columns, and the query the made-up server answers |

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `useReactTable` from `@tanstack/react-table` | `dataTableModel` and the `with…` functions | Plain TypeScript; no table library |
| `ColumnDef` with `accessorKey`, `header`, `cell` | `DataTableColumn` with `value`, `header`, `cell` | `header` is text, so it names the sort button. The status shows as plain text, as in shadcn's demo |
| `getSortedRowModel`, `SortingState` | `sortDataTableRows`, `state.sort` | One column at a time; stable, with empty values last |
| `getFilteredRowModel`, `ColumnFiltersState` | `filterDataTableRows`, `state.filters` | Text filters by column |
| `getPaginationRowModel`, `table.previousPage()`, `nextPage()` | `state.page`, `state.pageSize`, Previous and Next links | Real links, so pages work without JavaScript |
| `RowSelectionState` by row index | `state.selected` by row id | Stays with its rows through sorting, filtering, paging and removal |
| `table.getIsAllPageRowsSelected()`, `getIsSomePageRowsSelected()` | `dataTablePageSelection`, the page's checkbox | Selects only the current page; mixed while some rows are |
| "N of M row(s) selected." | Same, and how many selected rows the filter hides | |
| `manualPagination`, `manualSorting`, `manualFiltering` | `rowCount` and `status` | The table never fetches |
| The sort button with `ArrowUpDown` | A ghost Button with `aria-sort` on its header | RemixCN's own up-and-down arrow until the column is sorted, then an arrow that shows the direction. Amount sorts too |
| The rows-per-page Select | A native select with `nativeSelect()` and a label | Shows the current choice but stays turned off before the script runs, and has no form name, so it sends nothing; once the script runs, a choice changes the rows per page in place |
| `VisibilityState` | `state.hiddenColumns`, `withDataTableColumnVisible`, `hideable` | |
| The Columns menu of `menu.checkboxItem()` buttons | `columnsMenu` | Offers only hideable columns, reads the live state, and stays open between toggles |
| The row actions menu of `menu.item()` buttons, a label and a separator | `PaymentActions` | The label and separator are native markup: a labeled `role="group"` and an `<hr>`. Each action takes the payment's id. The Controlled example adds Remove payment |
| "N of M row(s) selected." for server rows | `selectedRowCount`, else "N row(s) selected." | The count comes from the server, so it never claims more selected rows than match |
| — | Loading, error and empty states, a clamped page, the pending note, right-to-left text | New |

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- The table is a native table named by its caption, in a named region with a tab stop that scrolls sideways; the emails are row headers.
- Without JavaScript and when the script never loads, the rows, page text and page links work, the controls are turned off, and a note says why.
- Sorting sets `aria-sort` on the header and keeps focus on its button; the filter keeps focus and goes back to the first page; Previous and Next keep the URL and move focus to the other link when they turn off.
- The filter, every checkbox and the rows per page are named; the page's checkbox shows a mixed state.
- The selection stays with its rows across pages, filters and removal, and the summary names selected rows the filter hides.
- A controlled owner can decline a change, and the checkboxes show the owner's state; a page clamped after rows go away is reported again after the page came back in range.
- The Columns menu lists only hideable columns as `menuitemcheckbox` options with their state, hides and shows them by keyboard and pointer, stays open between toggles, keeps a column an owner declines to hide, and returns focus on Escape.
- Row actions run for their own row after a sort, close and return focus to their button by keyboard and pointer; Escape returns focus; a removed row's action leaves focus on the page's controls; their buttons are off until the table runs.
- Remove and Restore move focus on when they turn themselves off, from the keyboard.
- With server rows, the summary counts the selected rows the server says match, across a filter change.
- Loading marks the table busy and shows a spinner and text; an error is an alert; no rows says so.
- Several tables on a page keep their own ids and state; removing one stops its waits.
- Keyboard and real pointer input sort, filter, select and page.
- Borders draw in `CanvasText` in forced colors; the columns and the page arrows mirror in right-to-left text.
- axe-core finds no WCAG 2.2 A or AA violations on the example page in either color scheme.
- The page fits 320px without scrolling sideways, with normal text and at 200%.

Not checked, so not claimed:

- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) weren't tested, including how they announce `aria-sort` and the busy table. Safari itself wasn't run, only Playwright's WebKit in CI. Forced colors were emulated, not tested in Windows.
- This isn't an accessibility certification.
