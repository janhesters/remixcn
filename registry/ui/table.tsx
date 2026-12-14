// RemixCN Table: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { MixInput } from 'remix/component'

import {
  tableMixin,
  tableContainerMixin,
  tableHeaderMixin,
  tableBodyMixin,
  tableFooterMixin,
  tableRowMixin,
  tableHeadMixin,
  tableCellMixin,
  tableCaptionMixin,
} from '#remixcn/lib/table-mixins.ts'

/**
 * Gives the native `<table>` you render shadcn's table look and
 * data-slot="table". Put it in an element with `table.container()`, so a wide
 * table scrolls there instead of widening the page.
 */
function look(): MixInput<HTMLTableElement> {
  return tableMixin()
}

/**
 * The element around the table, such as a `<div>`, which scrolls sideways
 * when the table is wider than the room. Give it `role="region"`, a name and
 * `tabIndex={0}` where the table may scroll, so a keyboard can scroll it and a
 * screen reader says what it holds.
 */
function container(): MixInput<HTMLElement> {
  return tableContainerMixin()
}

/** The header rows' native `<thead>`. */
function header(): MixInput<HTMLTableSectionElement> {
  return tableHeaderMixin()
}

/** The body rows' native `<tbody>`. */
function body(): MixInput<HTMLTableSectionElement> {
  return tableBodyMixin()
}

/** The footer rows' native `<tfoot>`, such as a total, on a muted background. */
function footer(): MixInput<HTMLTableSectionElement> {
  return tableFooterMixin()
}

/**
 * A native `<tr>`. Give a selected row `data-state="selected"`; it then shows
 * the muted background. Say the selection in text or with a checkbox too,
 * since a background alone isn't enough.
 */
function row(): MixInput<HTMLTableRowElement> {
  return tableRowMixin()
}

/** A header cell's native `<th>`. Give it `scope="col"` or `scope="row"` where the table needs it. */
function head(): MixInput<HTMLTableCellElement> {
  return tableHeadMixin()
}

/** A data cell's native `<td>`. */
function cell(): MixInput<HTMLTableCellElement> {
  return tableCellMixin()
}

/** The table's native `<caption>`, below it, which names the table for assistive technology. */
function caption(): MixInput<HTMLTableCaptionElement> {
  return tableCaptionMixin()
}

/**
 * Native table elements with shadcn's look, such as
 * `<div mix={table.container()}><table mix={table()}>…</table></div>`. Every
 * part is an element you render, with its own attributes, and needs no
 * JavaScript. Each mixin returns its look's rule first, so a `css()` made for
 * your element and mixed in after it wins, then its data-slot as a default.
 */
export const table = Object.assign(look, {
  container,
  header,
  body,
  footer,
  row,
  head,
  cell,
  caption,
})
