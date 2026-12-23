import * as examples from '../../../../../registry/examples/data-table.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'data-table',
  keywords: [
    'table',
    'sort',
    'filter',
    'pagination',
    'selection',
    'columns',
    'tanstack',
    'server',
    'url',
    'frame',
    'recipe',
  ],
  usage: `// npx shadcn@latest add @remixcn/data-table installs it in your components directory.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { DataTable } from '#remixcn/components/data-table.tsx'
import type { DataTableColumn } from '#remixcn/components/data-table.tsx'

interface Invoice {
  id: string
  customer: string
  amount: number
}

const columns: Array<DataTableColumn<Invoice>> = [
  { id: 'customer', header: 'Customer', value: (invoice) => invoice.customer, rowHeader: true },
  { id: 'amount', header: 'Amount', value: (invoice) => invoice.amount, align: 'end' },
]

export const Invoices = clientEntry(
  import.meta.url,
  function Invoices(handle: Handle<{ rows: Invoice[]; page: number }>) {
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
  },
)`,
  usageNotes: () => (
    <>
      <P>
        Data Table is a recipe: a <A to="docs/components/table/">Table</A> with a text filter, sortable headers, a
        checkbox per row, the rows per page and page links. The state is a small object, and the logic is a set of pure
        functions, such as <Code>sortDataTableRows</Code> and <Code>dataTableModel</Code>, that you can test and reuse.
      </P>
      <P>
        <Code>DataTable</Code> takes your functions, so it runs inside a client entry of yours. Read <Code>?page=</Code>{' '}
        on the server and pass it on, so the page links work before the script runs.
      </P>
      <P>
        With <Code>url</Code>, the sort, the filter, the rows per page and the page live in the URL instead, as in{' '}
        <Code>/invoices?q=ken&amp;sort=-amount&amp;page=2</Code>: GET forms and links that work without JavaScript, can
        be shared, and reload only a named <Code>&lt;Frame&gt;</Code> once Remix runs. Your route reads them with{' '}
        <Code>readDataTableSearch</Code>, answers with the page of rows, and passes what it read as <Code>state</Code>,
        as <Code>DataTableInTheUrl</Code> shows.
      </P>
    </>
  ),
  examples: {
    fill: true,
    module: examples,
    exclude: ['DataTable'],
    props: {
      DataTableServer: {},
      DataTableStates: { status: 'loading' },
    },
  },
  keyboard: [
    ['Tab', 'Moves through the filter, the sort buttons, the checkboxes, the menus and the page controls.'],
    ['Enter, Space on a header', 'Sorts by that column, then the other way.'],
    [
      'Enter in the filter',
      'With url, sends the filter; once Remix runs, typing sends it where Remix can navigate in place.',
    ],
    ['Space on a checkbox', 'Selects the row, or every row on the page.'],
    ['Arrow keys, Escape in a menu', 'Work as in Dropdown Menu, and Escape returns focus to the menu’s button.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The table is native, named by its caption, in a named region with a tab stop that scrolls sideways. A column
        with <Code>rowHeader</Code> makes its cells row headers.
      </li>
      <li>
        Sorting sets <Code>aria-sort</Code> on the header and keeps focus on its button. The page's checkbox shows a
        mixed state while some rows are selected.
      </li>
      <li>
        Every control keeps its node through updates, so focus stays where it was. When Previous or Next turns off under
        focus, focus moves to the other link.
      </li>
    </List>
  ),
  forms: () => (
    <P>
      Without <Code>url</Code>, the table sends nothing by itself. Listen for <Code>DataTableChangeEvent</Code>, which
      bubbles from its root before any part of the state changes, and call <Code>preventDefault()</Code> to keep the
      current state. With <Code>url</Code>, the event announces only the selection and the hidden columns: the sort, the
      filter, the rows per page and the page are native GET submits and links, which you stop by canceling their{' '}
      <Code>submit</Code> or <Code>click</Code> event. The selection is a list of row ids, so it stays with its rows
      across sorts, filters and pages.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders the current page of rows, sorted and filtered by the starting state, the selection summary, and
      Previous and Next as real links to <Code>?page=N</Code>, or <Code>pageHref</Code>. The filter, the sort buttons,
      the checkboxes and the menus' buttons render turned off, with a note that they start once the script runs. Once it
      runs, Previous and Next change the page in place. With <Code>url</Code>, the filter, the sort buttons and the rows
      per page work before the script too, as GET forms, with a Show button for the rows per page; only selection and
      the Columns menu wait.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Server data: pass <Code>rowCount</Code>, and <Code>rows</Code> is the current page as your server sent it. Set{' '}
        <Code>status="loading"</Code> while you fetch, which marks the table <Code>aria-busy</Code>, and{' '}
        <Code>status="error"</Code> with <Code>error</Code> when it fails. The table never fetches.
      </li>
      <li>
        A selected row the filter hides stays selected, and the summary says how many are hidden. Ids of rows that went
        away leave the selection.
      </li>
      <li>
        The rows per page and the page count show once the rows need more than one page at some page size, or whenever{' '}
        <Code>rowCount</Code> says your server pages them.
      </li>
      <li>
        When rows go away, the page stays inside the pages that are left. Two rows with one id throw an error that names
        the id.
      </li>
      <li>
        Name the numbering system where engines disagree: the right-to-left example uses <Code>ar-u-nu-latn</Code>, so
        hydration finds the server's digits.
      </li>
    </List>
  ),
  replaces: [
    [
      '@tanstack/react-table',
      'The state object and the pure functions of the recipe, rendered with Table and its neighbors.',
    ],
    ['lucide-react', 'Lucide’s icons as inline SVG in `registry/lib/icons.tsx`, and two more for the sort arrows.'],
  ],
  related: ['table', 'pagination', 'checkbox', 'dropdown-menu'],
})
