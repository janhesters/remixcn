# Table

shadcn's table look as mixins on the native table elements you render, in a container that scrolls sideways when the table is wider than its room. Nothing needs JavaScript, so a table works the same on the server, in a client entry and without scripting.

- Source: `registry/ui/table.tsx`, which delegates to `registry/lib/table-mixins.ts`. Needs `registry/lib/theme.css`, `styles.ts` and `table-mixins.ts`.
- Examples: `registry/examples/table-example.tsx`. Run them with `bun run table-examples`. They also use Badge, Button, Dropdown Menu, Input, Native Select and the icons, so the item depends on them and one `npx shadcn@latest add @remixcn/table` installs everything a copied example imports. The catalog's `dependsOn` lists only what `table.tsx` imports, since Table lands in batch 1 and Dropdown Menu in batch 5.
- Upstream: shadcn/ui [`table.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/table.tsx), its [examples](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/examples/table-example.tsx) and [docs](https://ui.shadcn.com/docs/components/base/table).
- For sorting, filtering, pages and selection, see the [Data Table](data-table.md) recipe, which builds on these mixins.

## Usage

```tsx
import { table } from '#remixcn/ui/table.tsx'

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
</div>
```

## API

`table` is one export: `table()` and its roles. Each takes no options and returns the mixins for the element you render: the look's rule first, so a `css()` you mix in after it wins, then its `data-slot`, unless you set your own. Every attribute stays yours, such as `scope`, `colSpan`, `id`, `aria-label` and `data-state`.

| Mixin | On | Styles |
| --- | --- | --- |
| `table.container()` | The element around the table, such as a `<div>`, `data-slot="table-container"` | Scrolls sideways (`overflow-x: auto`) |
| `table()` | `<table>`, `data-slot="table"` | Fills the container, collapses its borders, sets `text-sm` and puts the caption below |
| `table.header()` | `<thead>`, `data-slot="table-header"` | |
| `table.body()` | `<tbody>`, `data-slot="table-body"` | |
| `table.footer()` | `<tfoot>`, `data-slot="table-footer"` | A top border, a muted background at 50%, and medium weight |
| `table.row()` | `<tr>`, `data-slot="table-row"` | A bottom border, except on the last row of the body and the footer; a muted background on hover, while a control in it has `aria-expanded="true"`, and with `data-state="selected"` |
| `table.head()` | `<th>`, `data-slot="table-head"` | 2.5rem tall, `text-start`, no wrapping, medium weight. A row header in the body or footer takes a cell's 0.5rem block padding instead of the height, so its row is as tall as shadcn's, where that cell is a `TableCell` |
| `table.cell()` | `<td>`, `data-slot="table-cell"` | 0.5rem padding, no wrapping |
| `table.caption()` | `<caption>`, `data-slot="table-caption"` | Muted text, 1rem above it |

A `<th>` or `<td>` that holds only a checkbox drops its end padding, as shadcn's do.

## Composition

- **Names.** Name a table with its `<caption>`, or with `aria-label` or `aria-labelledby` on the `<table>`.
- **Header cells.** Give a column header `scope="col"` and a row header, such as an invoice number, a `<th>` with `scope="row"`, so screen readers announce both with each cell.
- **Alignment.** Use `textAlign: 'end'` for amounts, in a `style` or a `css()` mix, so they line up and mirror in right-to-left text.
- **Selection.** `data-state="selected"` draws a selected row on the muted color. Say the selection in text or with a checkbox too, since a background alone isn't enough, and forced colors drop it.
- **Wide tables.** Cells don't wrap, so a wide table scrolls inside its container and never widens the page. Give that container `role="region"`, a name and `tabIndex={0}`, as `TableScrolling` does.
- **Controls in cells.** Native fields, such as a select with `nativeSelect()` or an input with `input()`, sit in cells and submit with a form. Name each by its row, such as "Assignee of Write the tests".
- **Overrides.** A `css()` you mix in after a mixin renders after its rule, so it wins.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Table`, a `div` with `relative w-full overflow-x-auto` around `table` | `table.container()` on your element around `table()` on your `<table>` | You render both, so a wide table's container can be a named, focusable region |
| `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption` | `table.header()`, `table.body()`, `table.footer()`, `table.row()`, `table.head()`, `table.cell()`, `table.caption()` on the native elements | Same elements, slots and measures |
| `[&_tr]:border-b` on the header, `[&_tr:last-child]:border-0` on the body, `[&>tr]:last:border-b-0` on the footer | The row's own rule, reacting to the section it's in | The parent doesn't style its children, as AGENTS.md asks |
| `has-aria-expanded:bg-muted/50` and `data-[state=selected]:bg-muted` | Same | |
| `[&:has([role=checkbox])]:pr-0` | `padding-inline-end: 0` on a cell that holds only a checkbox | A logical property, so it mirrors in right-to-left text |
| `text-left` on the head | `text-align: start` | Mirrors in right-to-left text |
| Border colors | `var(--border)`, `CanvasText` in forced colors | Not every engine forces border colors |
| Examples: Demo, Footer, Simple, With Badges, With Select, With Input, RTL | `TableDemo`, `TableWithFooter`, `TableSimple`, `TableWithBadges`, `TableWithSelect`, `TableWithInput`, `TableRtl` | shadcn's invoices: Demo shows all seven with the total, Footer the first three, RTL all seven in shadcn's Arabic. The totals add up, where shadcn's show $2,500.00 for each; the invoice numbers are row headers, and amounts align to the end, so they mirror in right-to-left text; Select becomes a native select with `nativeSelect()` and each field is named by its row, so they submit with a form without JavaScript. Demo, Footer, Simple and RTL put their tables in a region their caption names, with a tab stop, since they may not fit a narrow column, and a container that scrolls needs a way in for the keyboard |
| Example: With Actions | `TableWithActions` | Invented products with a Dropdown Menu of Edit, Duplicate and Delete per row, each bound to the product's id, in a client entry. Edit is off for an archived product. The menus' buttons stay off until the script runs, and a note says so. Once Delete takes the last product, a "No products." row shows and takes focus |
| — | `TableScrolling` | A twelve-month table that scrolls in a named, focusable region |

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- Each mixin gives its plain native element its slot and look from the server HTML on, and drops them when it goes; a `css()` mixed in after it wins. The caption names the table and row headers carry `scope="row"`.
- A wide table scrolls inside its container at 320px; the page fits 320px without scrolling sideways, with normal text and at 200%.
- Header text starts at the start of the line, also in right-to-left text.
- A selected row is muted, a checkbox cell drops its end padding, and the last row of the body draws no border.
- Row borders and the frame draw in `CanvasText` in forced colors.
- The fields in a table submit with a form without JavaScript.
- With Actions: each row's menu button is named by its product; Duplicate and Delete act on their own product by keyboard and pointer; the menu opens past the disabled Edit, which the arrow keys reach and nothing runs; after each Delete focus stays in the table, on the empty row once the last product is gone.
- axe-core finds no WCAG 2.2 A or AA violations on the example page in either color scheme.

Not checked, so not claimed:

- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) weren't tested. Safari itself wasn't run, only Playwright's WebKit in CI. Forced colors were emulated, not tested in Windows.
- This isn't an accessibility certification.
