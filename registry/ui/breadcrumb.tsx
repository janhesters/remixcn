// RemixCN Breadcrumb: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { indicator, mergeStyles, transition } from '#remixcn/lib/styles.ts'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

// :where() keeps the <li> rule weak, so a css() you mix into an <li> wins.
const listRule = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: space(1.5),
  margin: 0,
  padding: 0,
  listStyle: 'none',
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  overflowWrap: 'break-word',
  '& > :where(li)': { display: 'inline-flex', alignItems: 'center', gap: space(1), minWidth: 0 },
})

const linkRule = css(
  mergeStyles(
    {
      margin: 0,
      padding: 0,
      border: 0,
      background: 'none',
      color: 'inherit',
      font: 'inherit',
      textDecoration: 'none',
      cursor: 'pointer',
      '&:hover': { color: 'var(--foreground)' },
    },
    transition('color'),
  ),
)

const pageRule = css({ color: 'var(--foreground)', fontWeight: 400 })

// An empty separator draws an onward chevron; your children replace it.
const separatorRule = css({
  display: 'inline-flex',
  alignItems: 'center',
  '& svg': { width: '0.875rem', height: '0.875rem' },
  '&:empty': mergeStyles(
    { width: '0.875rem', height: '0.875rem' },
    indicator('chevron', { size: '0.875rem', points: 'inline-end' }),
  ),
})

const ellipsisRule = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: space(5),
  height: space(5),
  '& > svg': { width: '1rem', height: '1rem' },
})

/** Lays out the trail's `<ol>` in a row that wraps. Put it in a `<nav aria-label="Breadcrumb">` and each level in an `<li>`. */
function list(): MixInput<HTMLElement> {
  return [listRule, attrs({ 'data-slot': 'breadcrumb-list' })]
}

/** Gives a level's link, or a button that opens a menu of collapsed levels, its look. */
function link(): MixInput<HTMLElement> {
  return [linkRule, attrs({ 'data-slot': 'breadcrumb-link' })]
}

/** Marks the current page with role="link" and aria-disabled="true", as shadcn does. Add aria-current="page" yourself. */
function page(): MixInput<HTMLElement> {
  return [pageRule, attrs({ 'data-slot': 'breadcrumb-page', role: 'link', 'aria-disabled': 'true' })]
}

/** Makes an `<li>` between two levels hidden from assistive technology. Left empty, it draws a chevron. */
function separator(): MixInput<HTMLElement> {
  return [separatorRule, attrs({ 'data-slot': 'breadcrumb-separator', role: 'presentation', 'aria-hidden': 'true' })]
}

/** Boxes the icon you render for collapsed levels. It's aria-hidden, so put it in a named control. */
function ellipsis(): MixInput<HTMLElement> {
  return [ellipsisRule, attrs({ 'data-slot': 'breadcrumb-ellipsis', role: 'presentation', 'aria-hidden': 'true' })]
}

/**
 * The trail to the current page, on elements you render. Its links are
 * native, so it works without JavaScript. A `css()` you mix in after a role
 * wins.
 */
export const breadcrumb = Object.assign(list, {
  link,
  page,
  separator,
  ellipsis,
})
