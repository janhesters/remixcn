import * as examples from '../../../../../registry/examples/table-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'table',
  keywords: ['data', 'grid', 'rows', 'columns', 'caption', 'invoices', 'scrolling'],
  usage: `import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '#remixcn/ui/table.tsx'

<Table>
  <TableCaption>A list of your recent invoices.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead scope="col">Invoice</TableHead>
      <TableHead scope="col">Status</TableHead>
      <TableHead scope="col" style={{ textAlign: 'end' }}>Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableHead scope="row">INV001</TableHead>
      <TableCell>Paid</TableCell>
      <TableCell style={{ textAlign: 'end' }}>$250.00</TableCell>
    </TableRow>
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableHead scope="row" colSpan={2}>Total</TableHead>
      <TableCell style={{ textAlign: 'end' }}>$250.00</TableCell>
    </TableRow>
  </TableFooter>
</Table>`,
  usageNotes: () => (
    <P>
      Every part renders a native table element and needs no script, so a table works the same on the server, in a
      client entry and without scripting. <Code>Table</Code> wraps the <Code>{'<table>'}</Code> in a container that
      scrolls sideways when the table is wider than its room. For sorting, filters, pages and selection, use the{' '}
      <A to="docs/components/data-table/">Data Table</A> recipe, which builds on these parts.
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
        Name a table with <Code>TableCaption</Code>, or with <Code>aria-label</Code> or <Code>aria-labelledby</Code> on{' '}
        <Code>Table</Code>, which go to the <Code>{'<table>'}</Code>.
      </li>
      <li>
        Give a column header <Code>scope="col"</Code> and a row header, such as an invoice number,{' '}
        <Code>TableHead</Code> with <Code>scope="row"</Code>, so screen readers announce both with each cell.
      </li>
      <li>
        For a wide table, give the container <Code>role="region"</Code>, a name and <Code>tabIndex: 0</Code> through{' '}
        <Code>containerProps</Code>, as the Scrolling example does.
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
  withoutJavaScript: () => <P>Table is native markup with styles: it needs no script.</P>,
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
