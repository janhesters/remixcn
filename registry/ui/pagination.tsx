// RemixCN Pagination: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css } from 'remix/component'
import type { ElementProps, MixInput } from 'remix/component'

import { indicator, mergeStyles } from '#remixcn/lib/styles.ts'
import type { ChevronDirection, Styles } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'

// Native links with your URLs: no JavaScript, no routing. Each link sets its
// data-slot before button(), since the first default wins.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const navRule = css({
  display: 'flex',
  justifyContent: 'center',
  width: '100%',
  marginInline: 'auto',
})

const contentRule = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'center',
  gap: space(0.5),
  margin: 0,
  padding: 0,
  listStyle: 'none',
})

// The arrow is the link's ::after, where shadcn's icon sits, and mirrors in
// right-to-left text. Below 640px the text shrinks to nothing but still names
// the link, and keeps the height of its line. The empty ::before then stands
// where shadcn's icon does, so its bottom edge is the link's baseline there too.
const arrowSide = `calc(${space(3)} + 1rem)`
const narrowSide = `calc(${space(1.5)} + 1rem)`
const textLine = 'calc(var(--text-sm) * var(--text-sm--line-height))'
function arrowRule(points: Exclude<ChevronDirection, 'down'>) {
  let side = points === 'inline-start' ? 'paddingInlineStart' : 'paddingInlineEnd'
  let place = points === 'inline-start' ? { inlineStart: space(1.5) } : { inlineEnd: space(1.5) }
  let wide: Styles = { [side]: arrowSide }
  let narrow = mergeStyles(
    { [side]: narrowSide },
    { gap: 0, fontSize: 0, lineHeight: textLine, '&::before': { content: '""', width: 0, height: '1rem' } },
  )
  return css(mergeStyles(indicator('chevron', { points, place }), wide, { '@media (max-width: 39.99rem)': narrow }))
}
const previousRule = arrowRule('inline-start')
const nextRule = arrowRule('inline-end')

const ellipsisRule = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: space(8),
  height: space(8),
  fontSize: 0,
  '& svg': { width: '1rem', height: '1rem' },
})

// Button's outline look, for the link aria-current marks.
const currentRule = css({
  '&[aria-current]:not([aria-current="false"])': {
    borderColor: 'light-dark(var(--border), var(--input))',
    backgroundColor: 'light-dark(var(--background), color-mix(in oklab, var(--input) 30%, transparent))',
    '@media (hover: hover)': {
      '&:hover': {
        backgroundColor: 'light-dark(var(--muted), color-mix(in oklab, var(--input) 50%, transparent))',
        color: 'var(--foreground)',
      },
    },
  },
})

/** Whether the caller marked the link as the current one with aria-current. */
function isCurrent(props: ElementProps): boolean {
  let current = props['aria-current']
  return current !== undefined && current !== null && current !== false && current !== 'false'
}

// Button's data-variant, and shadcn's data-active on the current link.
const currentState = createMixin<HTMLElement>((handle) => (props) => {
  let current = isCurrent(props)
  return <handle.element data-variant={current ? 'outline' : 'ghost'} data-active={current ? '' : undefined} />
})

/** Centers the `<nav>` around the pages. Name it yourself, such as aria-label="Pagination". */
function nav(): MixInput<HTMLElement> {
  return [navRule, attrs({ 'data-slot': 'pagination' })]
}

/** Lays out the `<ul>` of pages in a row. Put each link in an `<li>`. */
function content(): MixInput<HTMLElement> {
  return [contentRule, attrs({ 'data-slot': 'pagination-content' })]
}

/**
 * Gives a page's link the look of a square ghost button, or an outline button
 * while it has aria-current="page". Turn a link off by leaving out its href
 * and writing role="link" with aria-disabled="true".
 */
function link(): MixInput<HTMLElement> {
  return [
    attrs({ 'data-slot': 'pagination-link' }),
    button({ variant: 'ghost', size: 'icon' }),
    currentRule,
    currentState(),
  ]
}

/** Gives the previous page's link a ghost button's look with a back arrow before your text. */
function previous(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'pagination-link' }), button({ variant: 'ghost' }), previousRule]
}

/** Gives the next page's link a ghost button's look with an onward arrow after your text. */
function next(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'pagination-link' }), button({ variant: 'ghost' }), nextRule]
}

/** Boxes the icon you render for pages left out. Its text, such as "More pages", is read but not shown. */
function ellipsis(): MixInput<HTMLElement> {
  return [ellipsisRule, attrs({ 'data-slot': 'pagination-ellipsis' })]
}

/**
 * Page links on elements you render. They are native links, so the server
 * picks the page from the URL, such as `?page=2`, also without JavaScript. A
 * `css()` you mix in after a role wins.
 */
export const pagination = Object.assign(nav, {
  content,
  link,
  previous,
  next,
  ellipsis,
})
