// RemixCN Context mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createElement, createMixin, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { hoverCard } from '#remixcn/ui/hover-card.tsx'
import type { HoverCardContentOptions } from '#remixcn/ui/hover-card.tsx'

/** The tokens of each kind the conversation used. */
export interface ContextUsage {
  input?: number
  output?: number
  reasoning?: number
  cachedInput?: number
}

export type ContextUsageKind = keyof ContextUsage

/** The kinds of tokens in the order the card lists them: input, output, reasoning and cached input. */
export const contextUsageKinds: readonly ContextUsageKind[] = ['input', 'output', 'reasoning', 'cachedInput']

/**
 * Shows a count of tokens briefly, as the shadcn example does: 980, 8.4k,
 * 128k, 1.2M. The same on the server and in every browser.
 */
export function formatTokens(value: number): string {
  if (!Number.isFinite(value)) return '0'
  let sign = value < 0 ? '-' : ''
  let size = Math.abs(Math.round(value))
  let short = (amount: number, unit: string) => `${sign}${amount.toFixed(1).replace(/\.0$/, '')}${unit}`
  if (size < 1000) return `${sign}${size}`
  if (size < 999_950) return short(size / 1000, 'k')
  return short(size / 1_000_000, 'M')
}

/**
 * The share of the limit used, as a whole percent: 8 for 10,660 of 128,000.
 * It passes 100 once the conversation uses more than half a percent over the
 * limit; a smaller overage still rounds to 100. Without a positive limit,
 * there's no share: null.
 */
export function getContextPercent(usedTokens: number, maxTokens: number): number | null {
  if (!Number.isFinite(maxTokens) || maxTokens <= 0) return null
  let used = Number.isFinite(usedTokens) ? Math.max(0, usedTokens) : 0
  return Math.round((used / maxTokens) * 100)
}

/** Whether the conversation used more tokens than its limit, from the counts themselves, since the share rounds. */
export function isContextOverLimit(usedTokens: number, maxTokens: number): boolean {
  return getContextPercent(usedTokens, maxTokens) !== null && Number.isFinite(usedTokens) && usedTokens > maxTokens
}

export interface ContextTriggerOptions {
  /** Marks a conversation past its limit with data-over-limit, such as from `isContextOverLimit()`. */
  overLimit?: boolean
  /** Milliseconds the pointer rests on the button before the card opens (defaults to `10`, as in shadcn). */
  delay?: number
  /** Milliseconds before the card closes once the pointer has left (defaults to `100`, as in shadcn). */
  closeDelay?: number
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const overLimitMark = createMixin<HTMLElement, [overLimit: boolean]>(
  (handle) => (overLimit) => createElement(handle.element, { 'data-over-limit': overLimit ? '' : undefined }),
)

const triggerRule = css({ fontVariantNumeric: 'tabular-nums' })

// Only while open: the browser hides a closed popover with display: none, which any display here would beat.
const contentRule = css({ '&:popover-open': { display: 'flex', flexDirection: 'column', gap: space(3) } })

const headerRule = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'baseline',
  justifyContent: 'space-between',
  columnGap: space(3),
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})
const titleRule = css({ fontWeight: 500 })
const mutedRule = css({ color: 'var(--muted-foreground)', fontVariantNumeric: 'tabular-nums' })
const bodyRule = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(1),
  margin: 0,
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})
// The row's own <dt> and <dd>, which carry no rule of their own.
const rowRule = css({
  display: 'flex',
  justifyContent: 'space-between',
  gap: space(3),
  '& > dt': { color: 'var(--muted-foreground)' },
  '& > dd': { margin: 0, fontVariantNumeric: 'tabular-nums' },
})
const footerRule = css({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  gap: space(3),
  paddingBlockStart: space(3),
  borderBlockStart: '1px solid var(--border)',
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-xs)',
  lineHeight: 'var(--text-xs--line-height)',
})

/**
 * Makes the button you render the card's trigger, inside a
 * `hoverCard.Context`: a small outline Button, with tabular numbers for the
 * share used, such as "8% context". The card opens while the pointer rests
 * on it or it has keyboard focus. The server renders its text, so it reads
 * before the script runs.
 */
function trigger({
  overLimit = false,
  delay = 10,
  closeDelay = 100,
}: ContextTriggerOptions = {}): MixInput<HTMLElement> {
  return [
    attrs({ 'data-slot': 'context-trigger' }),
    button({ variant: 'outline', size: 'sm' }),
    triggerRule,
    overLimitMark(overLimit),
    hoverCard.trigger({ delay, closeDelay }),
  ]
}

/**
 * Makes the element you render the card: a Hover Card's content, 16rem
 * wide, that stacks the header, the bar, the rows and the footer. Put it in
 * `hoverCard.Portal` to move it to the end of the page once the script runs.
 * It stays hidden until then.
 */
function content(options: HoverCardContentOptions = {}): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'context-content' }), hoverCard.content(options), contentRule]
}

/** The card's first line: the title at the start and the tokens used of the limit at the end. It wraps when narrow. */
function header(): MixInput<HTMLElement> {
  return [headerRule, attrs({ 'data-slot': 'context-content-header' })]
}

/** The card's title, such as "Context". */
function title(): MixInput<HTMLElement> {
  return [titleRule, attrs({ 'data-slot': 'context-title' })]
}

/** The model the numbers are for, muted, such as " · gpt-5" after the title. */
function model(): MixInput<HTMLElement> {
  return [mutedRule, attrs({ 'data-slot': 'context-model' })]
}

/** The tokens used of the limit, muted, with tabular numbers, such as "10.7k / 128k". */
function used(): MixInput<HTMLElement> {
  return [mutedRule, attrs({ 'data-slot': 'context-used' })]
}

/** The tokens of each kind, on a `<dl>`: put a `contextMeter.row()` in it for each kind. */
function body(): MixInput<HTMLElement> {
  return [bodyRule, attrs({ 'data-slot': 'context-content-body' })]
}

/** One kind of tokens, on a `<div>` that holds its `<dt>` name, muted, and its `<dd>` count at the end. */
function row(): MixInput<HTMLElement> {
  return [rowRule, attrs({ 'data-slot': 'context-usage-row' })]
}

/** A line below a border at the end of the card, for your own words, such as the cost so far. */
function footer(): MixInput<HTMLElement> {
  return [footerRule, attrs({ 'data-slot': 'context-content-footer' })]
}

/**
 * How much of the model's context window the conversation has used, as
 * shadcn's Context example lays it out, on the elements you render inside a
 * `hoverCard.Context`:
 * `<button mix={contextMeter.trigger()}>8% context</button><div mix={contextMeter.content()}>…</div>`.
 * Name the card's Progress bar yourself, such as "Context used".
 */
export const contextMeter = {
  trigger,
  content,
  header,
  title,
  model,
  used,
  body,
  row,
  footer,
}
