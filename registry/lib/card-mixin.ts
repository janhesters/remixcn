// RemixCN Card mixin: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, css } from 'remix/component'
import type { MixInput } from 'remix/component'

export type CardSize = 'default' | 'sm'

export interface CardOptions {
  /** The spacing: 1rem around and between the parts, or 0.75rem when small. */
  size?: CardSize
}

export interface CardHeaderOptions {
  /** Draws a line between the header and the content, with the card's spacing on both sides. */
  border?: boolean
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const cardSpacing = 'var(--card-spacing)'

// --card-spacing sets the padding and gaps. The parts read it, so a caller
// can change it on the card, and each part reacts in its own rule.
const cardRule = css({
  '--card-spacing': space(4),
  display: 'flex',
  flexDirection: 'column',
  gap: cardSpacing,
  minWidth: 0,
  paddingBlock: cardSpacing,
  overflow: 'hidden',
  // A border instead of shadcn's ring, so the edge stays visible in forced colors.
  // The card's fill stops at it, so it mixes with the page behind, as the ring does.
  border: '1px solid color-mix(in oklab, var(--foreground) 10%, transparent)',
  backgroundClip: 'padding-box',
  borderRadius: 'var(--radius-xl)',
  backgroundColor: 'var(--card)',
  color: 'var(--card-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '&:where([data-size="sm"])': { '--card-spacing': space(3) },
  // The footer reaches the card's bottom edge.
  '&:has(> [data-slot="card-footer"])': { paddingBlockEnd: 0 },
  // An image that starts the card reaches its top edge.
  '&:has(> img:first-child)': { paddingBlockStart: 0 },
  '& > img': { display: 'block', width: '100%' },
})

/**
 * The card's look on the element you render: its surface, the spacing its
 * parts read from `--card-spacing`, and data-slot="card" with data-size.
 * `card()` in `registry/ui/card.tsx` is its public entry.
 */
export function cardMixin(options: CardOptions = {}): MixInput<HTMLElement> {
  return [cardRule, attrs({ 'data-slot': 'card', 'data-size': options.size ?? 'default' })]
}

const headerRule = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gridAutoRows: 'min-content',
  alignItems: 'start',
  gap: space(1),
  paddingInline: cardSpacing,
  borderStartStartRadius: 'var(--radius-xl)',
  borderStartEndRadius: 'var(--radius-xl)',
  containerType: 'inline-size',
  containerName: 'card-header',
  '&:has([data-slot="card-action"])': { gridTemplateColumns: 'minmax(0, 1fr) auto' },
  '&:has([data-slot="card-description"])': { gridTemplateRows: 'auto auto' },
  '&:where([data-border])': { paddingBlockEnd: cardSpacing, borderBlockEnd: '1px solid var(--border)' },
})

/**
 * The header's look and data-slot="card-header", with data-border when it
 * draws its line. `card.header()` is its public entry.
 */
export function cardHeaderMixin(options: CardHeaderOptions = {}): MixInput<HTMLElement> {
  return [headerRule, attrs({ 'data-slot': 'card-header', 'data-border': options.border ? '' : undefined })]
}

const titleRule = css({
  margin: 0,
  fontSize: 'var(--text-base)',
  lineHeight: 1.375,
  fontWeight: 500,
  overflowWrap: 'anywhere',
  ':where([data-slot="card"][data-size="sm"]) &': { fontSize: 'var(--text-sm)' },
})

/**
 * The title's look and data-slot="card-title". `card.title()` is its public
 * entry.
 */
export function cardTitleMixin(): MixInput<HTMLElement> {
  return [titleRule, attrs({ 'data-slot': 'card-title' })]
}

const descriptionRule = css({
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  overflowWrap: 'anywhere',
})

/**
 * The description's look and data-slot="card-description".
 * `card.description()` is its public entry.
 */
export function cardDescriptionMixin(): MixInput<HTMLElement> {
  return [descriptionRule, attrs({ 'data-slot': 'card-description' })]
}

const actionRule = css({ gridColumn: '2', gridRow: '1 / span 2', alignSelf: 'start', justifySelf: 'end' })

/**
 * The action's place in the header's end corner and data-slot="card-action".
 * `card.action()` is its public entry.
 */
export function cardActionMixin(): MixInput<HTMLElement> {
  return [actionRule, attrs({ 'data-slot': 'card-action' })]
}

const contentRule = css({ paddingInline: cardSpacing })

/**
 * The content's spacing and data-slot="card-content". `card.content()` is its
 * public entry.
 */
export function cardContentMixin(): MixInput<HTMLElement> {
  return [contentRule, attrs({ 'data-slot': 'card-content' })]
}

const footerRule = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: space(2),
  padding: cardSpacing,
  borderBlockStart: '1px solid var(--border)',
  backgroundColor: 'color-mix(in oklab, var(--muted) 50%, transparent)',
})

/**
 * The footer's muted band, its line and data-slot="card-footer".
 * `card.footer()` is its public entry.
 */
export function cardFooterMixin(): MixInput<HTMLElement> {
  // Every footer draws its line and carries data-border, so styles written for that attribute match.
  return [footerRule, attrs({ 'data-slot': 'card-footer', 'data-border': '' })]
}
