// RemixCN Inline Citation mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createElement, createMixin, css, on } from 'remix/component'
import type { MixInput } from 'remix/component'

import type { Popup } from '#remixcn/lib/popup.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { hoverCard } from '#remixcn/ui/hover-card.tsx'

/** A cited source, such as the AI SDK's `source-url` part, with what the card says about it. */
export interface CitationSource {
  url: string
  /** The page's title. Without one, show the URL's host name. */
  title?: string
  /** A sentence about the page. */
  description?: string
  /** The words the reply relies on, quoted from the page. */
  quote?: string
}

/**
 * The URL as a link destination, or `undefined` when it isn't an absolute
 * http or https URL, so a `javascript:` or `data:` URL from a model never
 * becomes a link.
 */
export function citationHref(url: string): string | undefined {
  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return undefined
  }
  return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : undefined
}

/** The URL's host name without `www.`, or the URL as it came when it isn't one. */
export function citationHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '') || url
  } catch {
    return url
  }
}

/** The chip's text: the first source's host name, and how many more there are, such as "example.com +2". */
export function citationLabel(urls: readonly string[]): string {
  let [first, ...rest] = urls
  if (first === undefined) return ''
  let host = citationHost(first)
  return rest.length > 0 ? `${host} +${rest.length}` : host
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

// A tap opens the card, which Hover Card leaves to the link, and a second tap
// follows the link. A chip that is a button opens it on any press.
const tapToOpen = createMixin<HTMLElement, []>((handle, type) => {
  // Only a native button reports whether the card is open: a link keeps its own role.
  let isButton = type === 'button'
  // The pointer that pressed the chip last, so a click knows whether it was a tap.
  let pointer = ''

  return () => {
    let popup = handle.context.get(hoverCard.Context) as Popup | undefined
    if (!popup) throw new Error('inlineCitation.trigger() must be inside a hoverCard.Context')

    return createElement(handle.element, {
      'aria-expanded': isButton ? String(popup.open) : undefined,
      mix: [
        on<HTMLElement, 'pointerdown'>('pointerdown', (event) => {
          pointer = event.pointerType
        }),
        on<HTMLElement, 'keydown'>('keydown', () => {
          pointer = ''
        }),
        on<HTMLElement, 'click'>('click', (event) => {
          if (event.defaultPrevented) return
          let chip = event.currentTarget
          let link = chip instanceof HTMLAnchorElement && chip.hasAttribute('href')
          let tap = pointer === 'touch' || pointer === 'pen'
          if (!popup.open && (tap || !link)) {
            event.preventDefault()
            popup.setOpen(true, 'trigger-press', event)
          } else if (popup.open && tap && !link) {
            popup.setOpen(false, 'trigger-press', event)
          }
        }),
      ],
    })
  }
})

const triggerRule = css({ verticalAlign: 'baseline', fontWeight: 500 })

// The card resets what the sentence around it would pass on, since it sits in
// a <p> as a span. Its size and padding are the Hover Card's.
const cardRule = css({
  fontStyle: 'normal',
  fontWeight: 400,
  textAlign: 'start',
  textIndent: 0,
  whiteSpace: 'normal',
  // Only while open: a display outside :popover-open would show a closed card.
  '&:popover-open': { display: 'flex', flexDirection: 'column', gap: space(3) },
})

const sourceRule = css({ display: 'flex', flexDirection: 'column', gap: space(1), minWidth: 0 })
const titleRule = css({ fontWeight: 500 })
const descriptionRule = css({ color: 'var(--muted-foreground)' })
const linkRule = css({
  alignSelf: 'flex-start',
  maxWidth: '100%',
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-xs)',
  lineHeight: 'var(--text-xs--line-height)',
  textDecoration: 'underline',
  textUnderlineOffset: '4px',
  overflowWrap: 'anywhere',
  '&:hover': { color: 'var(--foreground)' },
})
const quoteRule = css({
  display: 'block',
  paddingInlineStart: space(3),
  borderInlineStart: '2px solid var(--border)',
  color: 'var(--muted-foreground)',
  fontStyle: 'italic',
})

/**
 * Makes the link or button you render the chip, inside a
 * `hoverCard.Context`, beside `hoverCard.trigger()`:
 * `<a href={url} mix={[inlineCitation.trigger(), hoverCard.trigger()]}>example.com</a>`.
 * It has a secondary Button's look. On touch or with a pen, the first tap
 * opens the card and a second tap follows the link; a mouse click follows it
 * at once. A button chip, for a URL that isn't http or https, opens the card
 * on any press and reports it with aria-expanded. The open-change event is
 * Hover Card's, so `onHoverCardOpenChange()` hears each one and may cancel it.
 */
function trigger(): MixInput<HTMLElement> {
  return [
    attrs({ 'data-slot': 'inline-citation-card-trigger' }),
    button({ variant: 'secondary', size: 'xs' }),
    triggerRule,
    tapToOpen(),
  ]
}

/**
 * Makes the span you render the card, right after the chip, beside
 * `hoverCard.content()`: `<span mix={[inlineCitation.card(), hoverCard.content()]}>`.
 * A span keeps the paragraph it sits in whole, since a div would end a `<p>`
 * in the server's HTML. It stacks a `inlineCitation.source()` for each source.
 */
function card(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'inline-citation-card-body' }), cardRule]
}

/** One source in the card, on a span: its title, its description, its link and a quote, one below the other. */
function source(): MixInput<HTMLElement> {
  return [sourceRule, attrs({ 'data-slot': 'inline-citation-source' })]
}

/** The source's title, such as the page's title, or its host name without one. */
function title(): MixInput<HTMLElement> {
  return [titleRule, attrs({ 'data-slot': 'inline-citation-title' })]
}

/** A sentence about the source, muted. */
function description(): MixInput<HTMLElement> {
  return [descriptionRule, attrs({ 'data-slot': 'inline-citation-description' })]
}

/**
 * The link to the source, small, muted and underlined, such as
 * `<a href={href} target="_blank" rel="noreferrer" mix={inlineCitation.link()}>`.
 * A long URL breaks to fit the card.
 */
function link(): MixInput<HTMLElement> {
  return [linkRule, attrs({ 'data-slot': 'inline-citation-link' })]
}

/** Words quoted from the source, on a `<q>`, set off by a line at their start edge. */
function quote(): MixInput<HTMLElement> {
  return [quoteRule, attrs({ 'data-slot': 'inline-citation-quote' })]
}

/**
 * A source in the sentence it supports, as AI Elements composes it from a
 * Hover Card, on the elements you render inside a `hoverCard.Context`: a
 * chip with the source's host name, and a card with its title, description
 * and link. Every part renders phrasing content, so a citation sits inside
 * a `<p>`.
 */
export const inlineCitation = {
  trigger,
  card,
  source,
  title,
  description,
  link,
  quote,
}
