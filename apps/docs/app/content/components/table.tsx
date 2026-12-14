import * as examples from '../../../../../registry/examples/table-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'table',
  keywords: ['data', 'grid', 'rows', 'columns', 'caption', 'invoices', 'scrolling'],
  usage: `import { table } from '#remixcn/ui/table.tsx'

<div mix={table.container()}>
  <table mix={table()}>
    <caption mix={table.caption()}>A list of your recent invoices.</caption>
    <thead mix={table.header()}>
      <tr mix={table.row()}>
        <th scope="col" mix={table.head()}>Invoice</th>
        <th scope="col" mix={table.head()}>Status</th>
        <th scope="col" mix={table.head()} style={{ textAlign: 'end' }}>Amount</th>
      </tr>
    </thead>
    <tbody mix={table.body()}>
      <tr mix={table.row()}>
        <th scope="row" mix={table.head()}>INV001</th>
        <td mix={table.cell()}>Paid</td>
        <td mix={table.cell()} style={{ textAlign: 'end' }}>$250.00</td>
      </tr>
    </tbody>
    <tfoot mix={table.footer()}>
      <tr mix={table.row()}>
        <th scope="row" colSpan={2} mix={table.head()}>Total</th>
        <td mix={table.cell()} style={{ textAlign: 'end' }}>$250.00</td>
      </tr>
    </tfoot>
  </table>
</div>`,
  usageNotes: () => (
    <P>
      You render every table element, and each mixin gives it shadcn's look and its data-slot, with no script, so a
      table works the same on the server, in a client entry and without scripting. Put the <Code>{'<table>'}</Code> in
      an element with <Code>table.container()</Code>, which scrolls sideways when the table is wider than its room. For
      sorting, filters, pages and selection, use the <A to="docs/components/data-table/">Data Table</A> recipe, which
      builds on these mixins.
    </P>
  ),
  examples: { fill: true, module: examples },
  keyboard: [
    ['Tab', 'Reaches the controls in cells, and a scrolling container you give a tab stop.'],
    ['Arrow keys', 'Scroll a focused container that is wider than its room.'],
  ],
  accessibility: () => (
    <List>
      <li>
        Name a table with its <Code>{'<caption>'}</Code>, or with <Code>aria-label</Code> or{' '}
        <Code>aria-labelledby</Code> on the <Code>{'<table>'}</Code>.
      </li>
      <li>
        Give a column header <Code>scope="col"</Code> and a row header, such as an invoice number, <Code>{'<th>'}</Code>{' '}
        with <Code>scope="row"</Code>, so screen readers announce both with each cell.
      </li>
      <li>
        For a wide table, give the container <Code>role="region"</Code>, a name and <Code>tabIndex={'{0}'}</Code>, as
        the Scrolling example does.
      </li>
      <li>
        <Code>data-state="selected"</Code> draws a selected row on the muted color. Say the selection in text or with a
        checkbox too, since forced colors drop the background.
      </li>
    </List>
  ),
  forms: () => (
    <P>
      Native fields in cells, such as a <A to="docs/components/native-select/">Native Select</A> or an Input, submit
      with a form around the table. Name each by its row, such as “Assignee of Write the tests”.
    </P>
  ),
  withoutJavaScript: () => <P>A table is native markup with styles: it needs no script.</P>,
  edgeCases: () => (
    <List>
      <li>
        Cells don't wrap, so a wide table scrolls inside its container and never widens the page. Let a long text wrap
        with your own <Code>whiteSpace: 'normal'</Code> on its cell.
      </li>
      <li>
        A table with no rows shows nothing by itself. Render one row whose cell spans every column with{' '}
        <Code>colSpan</Code> and says why, as the With Actions example does once the last product is gone.
      </li>
      <li>
        A cell that holds only a checkbox drops its end padding, as shadcn's does. The last row of the body draws no
        border.
      </li>
    </List>
  ),
  related: ['data-table', 'pagination', 'scroll-area'],
})
