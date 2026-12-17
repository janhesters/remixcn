// What the Create editor's canvases of cards share: the grid both lay their
// columns on, their spacing and type steps, the styles upstream writes as
// utility classes, the dismiss button several cards carry, and the style
// rules a card reads from the preset, such as the square bars of Lyra and Sera. Adapted from the cards of
// shadcn/ui's preview-02 block (MIT, Copyright (c) 2023 shadcn), at the commit
// SOURCES.md pins.
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import type { PresetStyle } from '../../../../packages/cli/src/preset.ts'
import { button } from '../../../../registry/ui/button.tsx'
import { presetIcon } from './preset-icon.tsx'

const CloseIcon = presetIcon('x')

export const space = (steps: number) => `calc(var(--spacing) * ${steps})`
export const text = (size: string) => ({
  fontSize: `var(--text-${size})`,
  lineHeight: `var(--text-${size}--line-height)`,
})

const md = '@media (width >= 48rem)'
// Upstream's own 3xl breakpoint, from apps/v4/styles/globals.css.
const xl3 = '@media (width >= 1600px)'
// Lyra and Mira, named on the canvas itself or on the frame's root, which the preset sets.
const compact = ':where([data-style="lyra"], [data-style="mira"])'
const compactRoot = ':root:is([data-preset-style="lyra"], [data-preset-style="mira"])'
const compactGap = { '--gap': space(6) }

/**
 * The layout both canvases share, as upstream's create page lays its canvases
 * out: a fixed-width grid of columns that scrolls sideways in the frame, with
 * a smaller gap and grid under Lyra and Mira.
 */
export const canvasLayout = {
  shell: css({
    '--gap': space(4),
    overflowX: 'auto',
    overflowY: 'hidden',
    contain: 'paint',
    backgroundColor: 'light-dark(var(--muted), var(--background))',
    color: 'var(--foreground)',
    // Lyra and Mira keep their smaller gap at every width from md, so their rules come last in each query.
    [md]: { '--gap': space(10), [`&${compact}`]: compactGap, [`${compactRoot} &`]: compactGap },
    [xl3]: { '--gap': space(12), [`&${compact}`]: compactGap, [`${compactRoot} &`]: compactGap },
  }),
  row: css({ display: 'flex', width: '100%', minWidth: 'max-content', justifyContent: 'center' }),
  grid: css({
    boxSizing: 'border-box',
    display: 'grid',
    width: '2400px',
    gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
    alignItems: 'start',
    gap: 'var(--gap)',
    padding: 'var(--gap)',
    [md]: { width: '3000px', [`${compact} &`]: { width: '2600px' }, [`${compactRoot} &`]: { width: '2600px' } },
  }),
  column: css({
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--gap)',
    padding: '4px',
    minWidth: 0,
    contentVisibility: 'auto',
    containIntrinsicSize: '380px 1200px',
  }),
  heading: css({
    position: 'absolute',
    width: '1px',
    height: '1px',
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    whiteSpace: 'nowrap',
  }),
}

/** What every card gets from the canvas: the preset's style, which some cards draw differently. */
export interface CanvasCardProps {
  style: PresetStyle
}

/** Whether a style rounds a bar chart's bars. Lyra and Sera draw them square, as upstream's cards do. */
export const roundsBars = (style: PresetStyle) => style !== 'lyra' && style !== 'sera'

/** A bar's radius: rounded at its top under the styles that round them, square otherwise. */
export const barRadius = (style: PresetStyle, radius: number): [number, number, number, number] | 0 =>
  roundsBars(style) ? [radius, radius, 0, 0] : 0

export const canvasStyles = {
  overline: css({
    ...text('xs'),
    fontWeight: 500,
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    color: 'var(--muted-foreground)',
  }),
  headingFont: css({ fontFamily: 'var(--font-heading, var(--font-sans))' }),
  stacked: css({ flexDirection: 'column', alignItems: 'stretch' }),
  gap1: css({ gap: space(1) }),
  gap3: css({ gap: space(3) }),
  column: css({ display: 'flex', flexDirection: 'column', gap: space(4) }),
  column2: css({ display: 'flex', flexDirection: 'column', gap: space(2) }),
  column3: css({ display: 'flex', flexDirection: 'column', gap: space(3) }),
  spread: css({ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: space(2) }),
  baseline: css({ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: space(2) }),
  muted: css({ ...text('sm'), color: 'var(--muted-foreground)' }),
  amount: css({ ...text('sm'), fontWeight: 500, fontVariantNumeric: 'tabular-nums' }),
  strong: css({ ...text('sm'), fontWeight: 600, fontVariantNumeric: 'tabular-nums' }),
  medium: css({ ...text('sm'), fontWeight: 500 }),
  full: css({ width: '100%' }),
  grow: css({ flex: '1 1 0', minWidth: 0 }),
  centered: css({ textAlign: 'center' }),
  pushEnd: css({ marginInlineStart: 'auto' }),
  fillDown: css({ display: 'flex', flex: '1 1 auto', flexDirection: 'column', justifyContent: 'flex-end' }),
  footerStack: css({ flexDirection: 'column', alignItems: 'stretch', gap: space(2) }),
  footerStackWide: css({ flexDirection: 'column', alignItems: 'stretch', gap: space(4) }),
  dismiss: css({ backgroundColor: 'var(--muted)' }),
  onward: css({
    display: 'inline-flex',
    flexShrink: 0,
    color: 'var(--muted-foreground)',
    '& svg': { width: '1rem', height: '1rem' },
  }),
  link: css({
    color: 'inherit',
    textDecoration: 'underline',
    textUnderlineOffset: '4px',
    '&:hover': { color: 'var(--primary)' },
  }),
  clamp: css({
    overflow: 'hidden',
    display: '-webkit-box',
    '--line-clamp': '1',
    WebkitLineClamp: 'var(--line-clamp)',
    WebkitBoxOrient: 'vertical',
  }),
  tabular: css({ fontVariantNumeric: 'tabular-nums' }),
}

/** The ghost icon button in a card's action slot, on a muted background, that would close the card in an app. */
export function DismissButton(handle: Handle<{ label: string }>) {
  return () => (
    <button aria-label={handle.props.label} mix={[button({ variant: 'ghost', size: 'icon-sm' }), canvasStyles.dismiss]}>
      <CloseIcon />
    </button>
  )
}

/** A label and its value on one line, as the cards' summaries list them. */
export function SummaryRow(
  handle: Handle<{ label: RemixNode; value: RemixNode; strong?: boolean; labelStrong?: boolean }>,
) {
  return () => (
    <div mix={canvasStyles.spread}>
      <span mix={handle.props.labelStrong ? canvasStyles.medium : canvasStyles.muted}>{handle.props.label}</span>
      <span mix={handle.props.strong ? canvasStyles.strong : canvasStyles.amount}>{handle.props.value}</span>
    </div>
  )
}
