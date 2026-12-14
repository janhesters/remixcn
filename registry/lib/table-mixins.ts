// RemixCN Table mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { mergeStyles, transition } from '#remixcn/lib/styles.ts'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const containerRule = css({
  position: 'relative',
  width: '100%',
  overflowX: 'auto',
})

const tableRule = css({
  width: '100%',
  borderCollapse: 'collapse',
  captionSide: 'bottom',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})

const footerRule = css({
  borderTop: '1px solid var(--border)',
  '@media (forced-colors: active)': { borderTopColor: 'CanvasText' },
  backgroundColor: 'color-mix(in oklch, var(--muted) 50%, transparent)',
  fontWeight: 500,
})

// Each row draws its own bottom border, and reacts to the section it is in,
// instead of the section styling its rows.
const rowRule = css(
  mergeStyles(
    {
      borderBottom: '1px solid var(--border)',
      '&:hover': { backgroundColor: 'color-mix(in oklch, var(--muted) 50%, transparent)' },
      '&:has([aria-expanded="true"])': { backgroundColor: 'color-mix(in oklch, var(--muted) 50%, transparent)' },
      '&[data-state="selected"]': { backgroundColor: 'var(--muted)' },
      ':where(tbody) > &:last-child, :where(tfoot) > &:last-child': { borderBottomWidth: 0 },
      // Forced colors drop the backgrounds, and not every engine forces border colors.
      '@media (forced-colors: active)': { borderBottomColor: 'CanvasText' },
    },
    transition('background-color'),
  ),
)

// A cell that holds only a checkbox drops its end padding, as shadcn's does.
const checkboxCell = {
  '&:has(> [data-slot="checkbox-root"], > input[type="checkbox"], > [role="checkbox"])': { paddingInlineEnd: 0 },
}

const headRule = css(
  mergeStyles(
    {
      height: space(10),
      paddingBlock: 0,
      paddingInline: space(2),
      textAlign: 'start',
      verticalAlign: 'middle',
      fontWeight: 500,
      color: 'var(--foreground)',
      whiteSpace: 'nowrap',
      // A row header in the body or footer sits where shadcn puts a TableCell, so it takes a cell's size.
      ':where(tbody, tfoot) &': { height: 'auto', paddingBlock: space(2) },
    },
    checkboxCell,
  ),
)

const cellRule = css(
  mergeStyles(
    {
      padding: space(2),
      verticalAlign: 'middle',
      whiteSpace: 'nowrap',
    },
    checkboxCell,
  ),
)

const captionRule = css({
  marginTop: space(4),
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})

/**
 * The table's look on a native `<table>`, and data-slot="table" unless you
 * set your own. `table()` in `registry/ui/table.tsx` is its public entry.
 */
export function tableMixin(): MixInput<HTMLTableElement> {
  return [tableRule, attrs({ 'data-slot': 'table' })]
}

/** The container that scrolls a wide table sideways, and data-slot="table-container". */
export function tableContainerMixin(): MixInput<HTMLElement> {
  return [containerRule, attrs({ 'data-slot': 'table-container' })]
}

/** The header section's data-slot="table-header". */
export function tableHeaderMixin(): MixInput<HTMLTableSectionElement> {
  return [attrs({ 'data-slot': 'table-header' })]
}

/** The body section's data-slot="table-body". */
export function tableBodyMixin(): MixInput<HTMLTableSectionElement> {
  return [attrs({ 'data-slot': 'table-body' })]
}

/** The footer section's border, muted background and weight, and data-slot="table-footer". */
export function tableFooterMixin(): MixInput<HTMLTableSectionElement> {
  return [footerRule, attrs({ 'data-slot': 'table-footer' })]
}

/** A row's border, hover and selected backgrounds, and data-slot="table-row". */
export function tableRowMixin(): MixInput<HTMLTableRowElement> {
  return [rowRule, attrs({ 'data-slot': 'table-row' })]
}

/** A header cell's size and weight, and data-slot="table-head". */
export function tableHeadMixin(): MixInput<HTMLTableCellElement> {
  return [headRule, attrs({ 'data-slot': 'table-head' })]
}

/** A data cell's padding, and data-slot="table-cell". */
export function tableCellMixin(): MixInput<HTMLTableCellElement> {
  return [cellRule, attrs({ 'data-slot': 'table-cell' })]
}

/** The caption's space and muted text, and data-slot="table-caption". */
export function tableCaptionMixin(): MixInput<HTMLTableCaptionElement> {
  return [captionRule, attrs({ 'data-slot': 'table-caption' })]
}
