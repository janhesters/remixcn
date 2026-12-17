// RemixCN Chain of Thought mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { trace, traceStatusWords } from '#remixcn/lib/trace-mixins.tsx'
import type { TraceStatus } from '#remixcn/lib/trace-mixins.tsx'
import { badge } from '#remixcn/ui/badge.tsx'
import type { BadgeOptions } from '#remixcn/ui/badge.tsx'

/** Where the run or a step stands. Left out, it's done. */
export type ChainOfThoughtStatus = TraceStatus | 'done'

export interface ChainOfThoughtOptions {
  /** The run's status, which the summary's line takes: running while the agent works, error once a step failed. */
  status?: ChainOfThoughtStatus
  /** Reads each status change of the summary and its steps through a polite live region. Off by default. */
  announce?: boolean
}

export interface ChainOfThoughtStepOptions {
  /** The step's status, which its line takes. */
  status?: ChainOfThoughtStatus
}

/** Trace marks work that is done by leaving its status out. */
function traceStatus(status?: ChainOfThoughtStatus): TraceStatus | undefined {
  return status === 'done' ? undefined : status
}

/** The hidden words after a title, such as " (in progress)", for `trace.status()`. Work that is done has none. */
export function chainOfThoughtStatusWords(status?: ChainOfThoughtStatus): string {
  return traceStatusWords(traceStatus(status))
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

/** The summary row, on the element around its header and steps, such as a `<div>` in a `collapsible.Context`. */
function look({ status, announce }: ChainOfThoughtOptions = {}): MixInput<HTMLElement> {
  return trace({ status: traceStatus(status), announce })
}

/**
 * The summary's `<button>`, such as "Researched in 3 steps", beside
 * `collapsible.trigger()`. It holds text, or a `trace.line()` with an icon.
 */
function header(): MixInput<HTMLButtonElement> {
  return [attrs({ 'data-slot': 'chain-of-thought-header' }), trace.trigger()]
}

const contentRule = css({ listStyle: 'none' })

/** The steps, on an `<ol>` beside `collapsible.panel()`, which keeps them in the document while closed. */
function content(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'chain-of-thought-content' }), trace.content(), contentRule]
}

const stepRule = css({ '&:not(:first-child)': { marginBlockStart: space(2) } })

/**
 * One step, on an `<li>`. It holds a `trace.line()`, a link around one, or a
 * `collapsible.Context` with a `trace.trigger()` and the `trace.content()` it opens.
 */
function step({ status }: ChainOfThoughtStepOptions = {}): MixInput<HTMLElement> {
  return [trace({ status: traceStatus(status) }), stepRule]
}

const searchResultsRule = css({
  display: 'flex',
  flexWrap: 'wrap',
  gap: space(1.5),
  minWidth: 0,
  margin: 0,
  padding: 0,
  listStyle: 'none',
})

/** A wrapping row of search results in a step's detail, such as the sites a search found. */
function searchResults(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'chain-of-thought-search-results' }), searchResultsRule]
}

const searchResultRule = css({ maxWidth: '100%', overflowWrap: 'anywhere', whiteSpace: 'normal' })

/** One search result, such as a site's hostname, as a Badge, secondary by default. */
function searchResult({ variant = 'secondary' }: BadgeOptions = {}): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'chain-of-thought-search-result' }), badge({ variant }), searchResultRule]
}

const imageRule = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(2),
  minWidth: 0,
  margin: 0,
})

/** An image a step made or read, such as a chart, on a `<figure>` around its frame and caption. */
function image(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'chain-of-thought-image' }), imageRule]
}

const imageFrameRule = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: 0,
  maxWidth: '100%',
  padding: space(3),
  overflow: 'hidden',
  borderRadius: 'var(--radius-lg)',
  backgroundColor: 'var(--muted)',
  '& > :where(img, svg)': { display: 'block', maxWidth: '100%', height: 'auto' },
})

/** The muted frame around the figure's `<img>` or `<svg>`. */
function imageFrame(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'chain-of-thought-image-frame' }), imageFrameRule]
}

const imageCaptionRule = css({
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-xs)',
  lineHeight: 'var(--text-xs--line-height)',
})

/** The words under the image, on the figure's `<figcaption>`. */
function imageCaption(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'chain-of-thought-image-caption' }), imageCaptionRule]
}

/**
 * Chain of Thought's roles on the elements you render, inside a
 * `collapsible.Context` that holds whether the summary is open.
 */
export const chainOfThought = Object.assign(look, {
  header,
  content,
  step,
  searchResults,
  searchResult,
  image,
  imageFrame,
  imageCaption,
})
