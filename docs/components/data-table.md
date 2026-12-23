# Data Table

A Table with a text filter, sortable headers, a checkbox per row, the rows per page and page links, in plain TypeScript. There is no TanStack Table: the state is a small object, the logic is a set of pure functions you can test and reuse, and the `DataTable` part renders them with the registry's own components. You copy the recipe and change it.

- Source: `registry/examples/data-table.tsx`, a recipe. Needs `registry/ui/table.tsx`, `button.tsx`, `checkbox.tsx`, `dropdown-menu.tsx`, `input.tsx`, `label.tsx`, `native-select.tsx`, `pagination.tsx` and `spinner.tsx`, and `registry/lib/theme.css`, `styles.ts`, `icons.tsx` and `navigation.ts`.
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

## The state in the URL

With `url`, the sort, the filter, the rows per page and the page live in the URL, as a Remix app keeps them: `/invoices?q=ken&sort=-amount&page=2&size=5`. The filter, each sort button and the rows per page are native GET forms to `url.action`, and Previous and Next are links that carry the whole state. They work without JavaScript, the URL can be shared, and Back and Forward step through it. Once Remix runs, each reloads only the `<Frame>` that `url.target` names, as `data-rmx-target` asks, and leaves focus and the scroll where they were.

```tsx
// The page: /invoices renders its frame from the table's own route.
<Frame name="invoices" src={`/invoices/table${url.search}`} />

// The table's route, /invoices/table, and /invoices for a request with X-Remix-Target: invoices.
let state = readDataTableSearch(url.searchParams, columns, { filterColumn: 'customer', pageSizes: [2, 5, 10] })
let answer = await queryInvoices(state) // your query: the page it names and the matching count
return context.render(<Invoices rows={answer.rows} rowCount={answer.rowCount} state={state} />)

// Invoices, your client entry:
<DataTable
  caption="Invoices"
  rows={handle.props.rows}
  rowCount={handle.props.rowCount}
  state={handle.props.state}
  columns={columns}
  getRowId={(invoice) => invoice.id}
  filterColumn="customer"
  pageSizes={[2, 5, 10]}
  url={{ action: '/invoices', target: 'invoices' }}
/>
```

- **The URL.** `q` holds the text of `filterColumn`, `sort` the column, with a `-` for descending, `page` the page from 1, and `size` the rows per page. `dataTableSearch()` leaves out what a bare URL shows already: no filter, no sort, the first page, and the first of `pageSizes`. `readDataTableSearch()` reads it back, and anything the table couldn't ask for falls back: a column that doesn't sort, a page that isn't a whole number from 1, or rows per page that aren't a choice, so a URL can't ask your server for a million rows.
- **One route, two answers.** A form's GET goes to `url.action`, so without JavaScript that route renders the whole page, and once Remix runs it gets the frame's request, with `X-Remix-Target` set to the frame's name, and answers with the table alone. The table fixture's `/payments` shows both, with `DataTableInTheUrl`.
- **The forms.** A new filter and new rows per page start on the first page; a sort keeps the page, as the table does in memory. Each form carries the rest of the state as hidden fields. Enter sends the filter; once Remix runs, each change of the text sends it, replacing its history entry, and the newest request replaces the one before. A browser without the Navigation API's `NavigateEvent.prototype.sourceElement`, which Remix needs to reload the frame in place, would load a document per keystroke, so there only Enter sends the filter, as a native GET, and typing keeps focus in the field. The field keeps what you typed while an answer for earlier text renders, and the other forms send that text, until your `state` shows it. The rows per page send themselves once Remix runs; until then, a Show button beside them sends the choice.
- **Busy.** `pending()` from `registry/lib/navigation.ts` marks the form that started a navigation with `data-pending` and `aria-busy="true"` until it finishes, and the table marks itself `aria-busy` and shows the footer's spinner meanwhile.
- **In the page.** Selection and the Columns menu stay in the page and wait for the script, as the note says. A frame reload keeps your client entry's state, so the selection lasts across sorts, filters and pages. Back and Forward drop text typed into the filter that the URL doesn't hold yet, so the field and the links show the URL they went to.
- **Changes.** `DataTableChangeEvent` announces only the changes that stay in the page: the selection and the hidden columns. The sort, the filter, the rows per page and the page are native submits and link clicks, so you stop one as you stop any form or link, by canceling its `submit` or `click` event, and your route answers the URL it asks for.

## How it runs

- **Server and no JavaScript.** The server renders the whole table: the current page of rows, sorted and filtered by the starting state, the header, the selection summary, the page text when there is one, and Previous and Next as real links to `?page=N`, or `pageHref`. The filter, the sort buttons, the checkboxes, the rows per page and the menus' buttons render turned off, and a note says they start once the script runs. The note shows at once without scripting, and after two seconds when the script is late or never loads.
- **Once it runs.** The controls turn on and the note goes. Previous and Next change the page in place and keep the URL, while a click with a modifier key still opens the link.
- **State.** The state holds the sort, the filters, the page from 0, the rows per page, the hidden columns and the selected row ids. Each part is yours or the table's: pass a part in `state` to control it, and `defaultState` for where the others start.
- **Changes.** Before any part changes in the page, the table dispatches a `DataTableChangeEvent` on its root, which bubbles. `change` names the part, `state` is the whole next state, and `cause` the event that asked. Cancel it with `preventDefault()` to keep the current state. For the parts you control, set your `state` from it; the table changes only the parts it owns. With `url`, only the selection and the hidden columns change this way, as [The state in the URL](#the-state-in-the-url) says.
- **Selection by id.** The selection is a list of row ids, so it stays with its rows when they sort, filter or move to another page. The page's checkbox selects or clears only the rows on the current page, and shows a mixed state while some are selected. A selected row that the filter hides stays selected, and the summary says how many are hidden, so an action on "the selected rows" can't take them by surprise. Ids of rows that went away leave the selection.
- **Pages.** The rows per page and the page text show once the rows need more than one page at some page size, or whenever `rowCount` says your server pages them. A short list, as in shadcn's demo, shows only the selection summary, Previous and Next. A new filter goes back to the first page. A new page size keeps the first row of the page in view. When rows go away, the page stays inside the pages that are left; for a page you control, the table asks for the clamped page once with a `page` change.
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
| `pageHref` | `(page) => string` | `?page=<page + 1>` | The URL of a page, from 0, for the links before the script runs. The table asks it only for a page that exists, so a disabled Previous or Next never calls it. With `url`, the links name the whole state instead |
| `url` | `{ action: string; target?: string }` | | Keeps the sort, the filter, the rows per page and the page in the URL, as GET forms to `action`, or the page the table is on for `''`, and links that reload the frame `target` names. Pass what `readDataTableSearch()` read as `state` |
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
| `DataTableLabels`, `defaultDataTableLabels` | The texts, with functions for counts. `pendingWithUrl` is the note with `url`, and `apply` its Show button |
| `readDataTableSearch(search, columns, options)` | The sort, the filter, the page and the rows per page a URL names, with what the table couldn't ask for falling back |
| `dataTableSearch(state, options)`, `dataTableHref(action, state, options)` | The same state as search params without its defaults, and as a URL of a path |
| `dataTableSearchParams`, `defaultDataTablePageSizes` | The params' names, `q`, `sort`, `page` and `size`, and the rows-per-page choices by default |
| `isDataTableColumnSortable` | Whether a column's header sorts |

Also exported: `DataTableProps`, `DataTableValue`, `DataTableSort`, `DataTableSortDirection`, `DataTableChange`, `DataTableCellContext`, `DataTableModel`, `DataTableModelRow`, `DataTableModelOptions`, `DataTablePageSelection`, `DataTableStatus`, `DataTableUrl`, `DataTableSearchState` and `DataTableSearchOptions`.

### The examples

| Export | What it is |
| --- | --- |
| `DataTableDemo` | shadcn's payments: an email filter, the Columns menu, a sortable email column, an amount, selection, row actions and pages. Copy payment ID writes to the clipboard and says whether the browser allowed it; the other actions say what they would show. Takes `rows` and `defaultState` |
| `DataTableControlled` | The same payments with every part of the state in the example's hands. It shows the state, removes a payment from its row actions or the selected rows the filter shows, and restores them; focus moves on when Remove or Restore turns itself off |
| `DataTableServer` | Server results from a made-up server that answers each change after a wait: loading, the page from the server, the count of selected rows that match, late answers dropped, and an error when the filter is "fail" |
| `PaymentActions`, `paymentActionsColumn`, `PaymentAction`, `PaymentActionResult`, `PaymentActionLabels`, `defaultPaymentActionLabels` | shadcn's row actions: a ghost button with an ellipsis, named by the payment's email, and a menu with a labeled group, a separator, and actions bound to the payment's id. Copy payment ID writes the id to the clipboard and closes the menu only once the browser confirms. When it refuses, the menu stays open with focus on Copy, an error right after it says so and describes it, and `onAction` gets `'denied'`. `labels` replaces its words, as the Arabic example does, and `width` its least width: 11rem, as shadcn's demo, or 10rem, as its RTL example. The error sits in the menu because the page outside an open menu is inert (C-3522). A menu owns only its choices, so the error takes no role: the group around Copy is an assertive live region that announces it. The payment examples use it |
| `DataTableInTheUrl` | The payments with their sort, email filter, rows per page and page in the URL, for a route that renders it in a frame named `payments`: it takes the page of `rows`, `rowCount` and the `state` the route read, and `action` and `target`, without which it stays on its page and loads it whole. `paymentPageSizes` are its choices |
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
| State kept in React | `url`, `readDataTableSearch`, `dataTableSearch` | Sort, filter, rows per page and page in the URL, as GET forms and links that reload a named `<Frame>`, marked busy with `pending()` |
| `RowSelectionState` by row index | `state.selected` by row id | Stays with its rows through sorting, filtering, paging and removal |
| `table.getIsAllPageRowsSelected()`, `getIsSomePageRowsSelected()` | `dataTablePageSelection`, the page's checkbox | Selects only the current page; mixed while some rows are |
| "N of M row(s) selected." | Same, and how many selected rows the filter hides | |
| `manualPagination`, `manualSorting`, `manualFiltering` | `rowCount` and `status` | The table never fetches |
| The sort button with `ArrowUpDown` | A ghost Button with `aria-sort` on its header | Lucide's up-and-down arrows, as shadcn's, until the column is sorted, then an arrow that shows the direction. Amount sorts too; its arrow comes before the text, so the text ends where the amounts end |
| The Previous and Next buttons | `button({ variant: 'outline', size: 'sm' })` on links | shadcn's look on real links. A link that leads nowhere has no `href` and says `aria-disabled` |
| The rows-per-page Select | A native select with `nativeSelect()` and a label | Shows only when the rows need more than one page at some size. It has the current choice but stays turned off before the script runs, and has no form name, so it sends nothing; once the script runs, a choice changes the rows per page in place |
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
- Borders draw in `CanvasText` in forced colors; the columns and the page links mirror in right-to-left text.
- The filter, the Columns and sort buttons, the page links and the amounts' heading keep shadcn's Nova sizes and alignment, on a wide window and at 390px, in both directions.
- axe-core finds no WCAG 2.2 A or AA violations on the example page in either color scheme.
- The page fits 320px without scrolling sideways, with normal text and at 200%.

Not checked, so not claimed:

- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) weren't tested, including how they announce `aria-sort` and the busy table. Safari itself wasn't run, only Playwright's WebKit in CI. Forced colors were emulated, not tested in Windows.
- This isn't an accessibility certification.
