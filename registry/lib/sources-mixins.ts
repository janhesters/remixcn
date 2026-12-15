// RemixCN Sources mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { mergeStyles, mirrorInRtl, transition } from '#remixcn/lib/styles.ts'
import { trace } from '#remixcn/lib/trace-mixins.tsx'

/** A source the agent used, such as the AI SDK's `source-url` part. */
export interface SourceItem {
  url: string
  /** The page's title. Without one, the source shows the URL's host name. */
  title?: string
}

export interface SourcesTriggerOptions {
  /** How many sources the row opens, such as `uniqueSources(sources).length`. With 0, the row hides. */
  count: number
}

/**
 * The URL as a link destination, or `undefined` when it isn't an absolute
 * http or https URL. A source comes from the model or a page it read, so a
 * `javascript:` or `data:` URL never becomes a link.
 */
export function sourceHref(url: string): string | undefined {
  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return undefined
  }
  return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : undefined
}

/** The URL's host name without `www.`, or `undefined` when it isn't a URL. */
export function sourceHost(url: string): string | undefined {
  try {
    return new URL(url).hostname.replace(/^www\./, '') || undefined
  } catch {
    return undefined
  }
}

/** The name a source shows: its title, its host name, or the URL as it came. */
export function sourceTitle(source: SourceItem): string {
  return source.title?.trim() || sourceHost(source.url) || source.url
}

/** The sources without repeats: the agent can cite the same URL more than once. The first one stays. */
export function uniqueSources<Source extends SourceItem>(sources: readonly Source[]): Source[] {
  return sources.filter((source, index) => sources.findIndex((other) => other.url === source.url) === index)
}

/** "Used 1 source" or "Used 3 sources". */
export function usedSourcesTitle(count: number): string {
  return `Used ${count} ${count === 1 ? 'source' : 'sources'}`
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

// An icon beside the text, one line high, so it sits on the first line of a title that wraps.
const iconStyles = { flexShrink: 0, width: '1rem', height: '1lh', pointerEvents: 'none' } as const

const triggerRule = css({
  gap: space(2),
  overflowWrap: 'anywhere',
  '& > svg': iconStyles,
  '&[hidden]': { display: 'none' },
})

/**
 * The row's `<button>`, such as "Used 3 sources", beside
 * `collapsible.trigger()`: Trace's trigger, with room for an icon before the
 * text. Its text is yours, such as `usedSourcesTitle(count)`. While `count`
 * is 0, it hides.
 */
function trigger({ count }: SourcesTriggerOptions): MixInput<HTMLButtonElement> {
  return [
    attrs({ 'data-slot': 'sources-trigger', hidden: count === 0 ? true : undefined }),
    trace.trigger(),
    triggerRule,
  ]
}

const contentRule = css({
  listStyle: 'none',
  '& > li + li': { marginBlockStart: space(2) },
  '&:empty': { display: 'none' },
})

/**
 * The sources, on a `<ul>` with an `<li>` for each, beside
 * `collapsible.panel()`, which keeps them in the document while closed. An
 * empty list hides. It says `role="list"`, since Safari drops the role of a
 * list without markers.
 */
function content(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'sources-content', role: 'list' }), trace.content(), contentRule]
}

const sourceRule = css(
  mergeStyles(
    {
      display: 'flex',
      alignItems: 'flex-start',
      gap: space(1),
      width: 'fit-content',
      maxWidth: '100%',
      borderRadius: 'var(--radius-md)',
      color: 'var(--muted-foreground)',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--text-sm--line-height)',
      overflowWrap: 'anywhere',
      textDecoration: 'none',
      '&[href]:hover': { color: 'var(--foreground)' },
      '& > svg': mergeStyles(iconStyles, mirrorInRtl),
    },
    transition('color'),
  ),
)

/**
 * One source, on the `<a>` you render, with an arrow icon after its title if
 * you like, which mirrors in right-to-left text. Take its href from
 * `sourceHref()`, and put a URL without one on a `<span>` instead.
 */
function source(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'source' }), sourceRule]
}

/**
 * Sources' roles on the elements you render, inside a `collapsible.Context`
 * that holds whether the row is open.
 */
export const sources = { trigger, content, source }
