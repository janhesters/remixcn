// RemixCN Empty mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { keptRadius } from '#remixcn/lib/styles.ts'

/** The media's looks: `'default'`, an image or avatars as they are, or `'icon'`, an icon on a muted tile. */
export type EmptyMediaVariant = 'default' | 'icon'

/** What `empty.media()` takes. */
export interface EmptyMediaOptions {
  /** default holds an image or avatars as they are; icon puts an icon on a muted tile. */
  variant?: EmptyMediaVariant
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const emptyRule = css({
  display: 'flex',
  flex: '1 1 0%',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: space(4),
  width: '100%',
  minWidth: 0,
  padding: space(6),
  // Dashed and ready to show: give it a border width to draw it.
  borderWidth: 0,
  borderStyle: 'dashed',
  borderColor: 'var(--border)',
  borderRadius: keptRadius('lg', 'var(--radius-xl)'),
  textAlign: 'center',
  textWrap: 'balance',
})

const headerRule = css({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: space(2),
  maxWidth: 'min(100%, 24rem)',
})

const mediaRule = css({
  display: 'flex',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  marginBlockEnd: space(2),
  '& svg': { flexShrink: 0, pointerEvents: 'none' },
  '&:where([data-variant="icon"])': {
    width: space(8),
    height: space(8),
    borderRadius: 'var(--radius-lg)',
    backgroundColor: 'var(--muted)',
    color: 'var(--foreground)',
    '& svg': { width: '1rem', height: '1rem' },
    // Forced colors drop the tile's background, so a border keeps its shape.
    '@media (forced-colors: active)': { border: '1px solid' },
  },
})

const titleRule = css({
  margin: 0,
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  fontWeight: 500,
  letterSpacing: '-0.025em',
  overflowWrap: 'anywhere',
})

const descriptionRule = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 1.625,
  overflowWrap: 'anywhere',
  '& > a': {
    paddingBlock: space(0.5),
    color: 'inherit',
    textDecoration: 'underline',
    textUnderlineOffset: '4px',
  },
  '& > a:hover': { color: 'var(--primary)' },
})

const contentRule = css({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: space(2.5),
  width: '100%',
  maxWidth: 'min(100%, 24rem)',
  minWidth: 0,
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  textWrap: 'balance',
})

/** The empty state's look: a centered column, with data-slot="empty". */
function root(): MixInput<HTMLElement> {
  return [emptyRule, attrs({ 'data-slot': 'empty' })]
}

/** Holds the media, the title and the description. */
function header(): MixInput<HTMLElement> {
  return [headerRule, attrs({ 'data-slot': 'empty-header' })]
}

/** An icon, an image or avatars above the title. It keeps shadcn's data-slot="empty-icon". */
function media(options: EmptyMediaOptions = {}): MixInput<HTMLElement> {
  return [mediaRule, attrs({ 'data-slot': 'empty-icon', 'data-variant': options.variant ?? 'default' })]
}

/** Says what is empty, on a `<div>` as in shadcn, or a heading, such as an `<h3>`, so it joins the document outline. */
function title(): MixInput<HTMLElement> {
  return [titleRule, attrs({ 'data-slot': 'empty-title' })]
}

/** Says why it is empty or what comes next, on a `<p>` or a `<div>`. It may hold links. */
function description(): MixInput<HTMLElement> {
  return [descriptionRule, attrs({ 'data-slot': 'empty-description' })]
}

/** Holds the actions, such as a button or a search field. */
function content(): MixInput<HTMLElement> {
  return [contentRule, attrs({ 'data-slot': 'empty-content' })]
}

/**
 * shadcn's empty state look on the elements you render, such as
 * `<div mix={empty()}><div mix={empty.media({ variant: 'icon' })}>…</div><h3 mix={empty.title()}>No invoices</h3></div>`.
 * Every part needs no JavaScript and keeps your own attributes: you pick the
 * title's element. Each mixin returns its look's rule first, so a `css()` made
 * for your element and mixed in after it wins, then its data-slot as a
 * default.
 */
export const empty = Object.assign(root, { header, media, title, description, content })
