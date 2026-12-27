// RemixCN Item mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { durationQuick, keptRadius, mergeStyles, transition } from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'
import { separator as line } from '#remixcn/lib/separator-mixins.ts'

export const itemVariantNames = ['default', 'outline', 'muted'] as const
export const itemSizes = ['default', 'sm', 'xs'] as const

export type ItemVariant = (typeof itemVariantNames)[number]
export type ItemSize = (typeof itemSizes)[number]
export type ItemMediaVariant = 'default' | 'icon' | 'image'

export interface ItemOptions {
  /** default has no border, outline draws one, and muted fills the row. */
  variant?: ItemVariant
  /** default and sm share their padding and gap, and xs has less. The size also sets an image's size and the gap of a group. */
  size?: ItemSize
}

export interface ItemMediaOptions {
  /** default holds content as it is, icon sizes an icon, and image crops an image to a square. */
  variant?: ItemMediaVariant
}

export interface ItemSeparatorOptions {
  /** Hides the line from assistive technology, the default, since a list holds only list items. Pass false outside a list for a separator it announces. */
  decorative?: boolean
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const groupRule = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(4),
  width: '100%',
  '&:where(:has([data-size="sm"]))': { gap: space(2.5) },
  '&:where(:has([data-size="xs"]))': { gap: space(2) },
})

const separatorRule = css({ marginBlock: space(2) })

const base: Styles = mergeStyles(
  {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    width: '100%',
    border: '1px solid transparent',
    borderRadius: keptRadius('md', 'var(--radius-lg)'),
    color: 'inherit',
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    textDecoration: 'none',
    '@media (hover: hover)': { '&:where(a):hover': { backgroundColor: 'var(--muted)' } },
    '&:focus-visible': { borderColor: 'var(--ring)' },
  },
  { ...transition('color', 'background-color', 'border-color'), transitionDuration: durationQuick },
)

const variants: Record<ItemVariant, Styles> = {
  default: {},
  outline: { borderColor: 'var(--border)' },
  muted: { backgroundColor: 'color-mix(in oklab, var(--muted) 50%, transparent)' },
}

// Nova gives default and sm the same room. They differ in an image's size and a group's gap.
const regular: Styles = { gap: space(2.5), paddingInline: space(3), paddingBlock: space(2.5) }

const sizes: Record<ItemSize, Styles> = {
  default: regular,
  sm: regular,
  xs: {
    gap: space(2),
    paddingInline: space(2.5),
    paddingBlock: space(2),
    ':where([data-slot="dropdown-menu-content"]) &': { padding: 0 },
  },
}

const rules = new Map<string, ReturnType<typeof css>>()

function itemRule(variant: ItemVariant, size: ItemSize) {
  let key = `${variant} ${size}`
  let rule = rules.get(key)
  if (!rule) {
    rule = css(mergeStyles(base, variants[variant], sizes[size]))
    rules.set(key, rule)
  }
  return rule
}

const withDescription = ':where([data-slot="item"]:has([data-slot="item-description"])) > &'
const inSize = <Size extends ItemSize>(size: Size) => `:where([data-slot="item"][data-size="${size}"]) > &` as const

const mediaRule = css({
  display: 'flex',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  gap: space(2),
  '& svg': { pointerEvents: 'none' },
  [withDescription]: { alignSelf: 'flex-start', translate: '0 0.125rem' },
  '&:where([data-variant="icon"]) :where(svg)': { width: '1rem', height: '1rem' },
  '&:where([data-variant="image"])': {
    width: space(10),
    height: space(10),
    overflow: 'hidden',
    borderRadius: 'var(--radius-sm)',
    '& img': { width: '100%', height: '100%', objectFit: 'cover' },
    [inSize('sm')]: { width: space(8), height: space(8) },
    [inSize('xs')]: { width: space(6), height: space(6) },
  },
})

const contentRule = css({
  display: 'flex',
  flex: '1 1 0%',
  flexDirection: 'column',
  gap: space(1),
  // Too narrow a row wraps the content onto a line of its own instead of squeezing it.
  minWidth: 'min(100%, 8rem)',
  [inSize('xs')]: { gap: 0 },
  // A second content part, such as a progress bar, keeps its own width.
  ':where([data-slot="item-content"]) + &': { flex: 'none', minWidth: 0 },
})

const titleRule = css({
  display: 'flex',
  alignItems: 'center',
  gap: space(2),
  width: 'fit-content',
  maxWidth: '100%',
  margin: 0,
  fontSize: 'var(--text-sm)',
  lineHeight: 1.375,
  fontWeight: 500,
  textUnderlineOffset: '4px',
  overflowWrap: 'anywhere',
})

const descriptionRule = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 1.5,
  fontWeight: 400,
  textAlign: 'start',
  overflowWrap: 'anywhere',
  [`:where([data-slot="item"][data-size="xs"]) &`]: { fontSize: 'var(--text-xs)' },
  '& > a': { color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '4px' },
  '& > a:hover': { color: 'var(--primary)' },
})

const actionsRule = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })

const edgeRule = css({
  display: 'flex',
  flexBasis: '100%',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: space(2),
})

/**
 * A row that shows media, a title, a description and actions about one
 * thing, on the element you render, with data-slot="item", data-variant and
 * data-size. On a native link, `<a href="/customers/acme" mix={item()}>`, the
 * whole row is one link. Inside a list, give it role="listitem", or wrap a
 * link in an element that has it.
 */
function root({ variant = 'default', size = 'default' }: ItemOptions = {}): MixInput<HTMLElement> {
  return [itemRule(variant, size), attrs({ 'data-slot': 'item', 'data-variant': variant, 'data-size': size })]
}

/** Stacks items. Give it role="list" and each item role="listitem" when they form a list. */
function group(): MixInput<HTMLElement> {
  return [groupRule, attrs({ 'data-slot': 'item-group' })]
}

/** A line between items, an `<hr>` or a `<div>`, hidden from assistive technology unless you pass decorative: false. */
function separator({ decorative = true }: ItemSeparatorOptions = {}): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'item-separator' }), line({ decorative }), separatorRule]
}

/** An icon, an image or an avatar at the start of the row. */
function media({ variant = 'default' }: ItemMediaOptions = {}): MixInput<HTMLElement> {
  return [mediaRule, attrs({ 'data-slot': 'item-media', 'data-variant': variant })]
}

/** Holds the title and the description, and takes the room the row has. */
function content(): MixInput<HTMLElement> {
  return [contentRule, attrs({ 'data-slot': 'item-content' })]
}

/** The item's title, on a `<div>` as in shadcn, or a heading, such as an `<h3>`, so it joins the document outline. */
function title(): MixInput<HTMLElement> {
  return [titleRule, attrs({ 'data-slot': 'item-title' })]
}

/** A paragraph of detail under the title, on a `<p>`. */
function description(): MixInput<HTMLElement> {
  return [descriptionRule, attrs({ 'data-slot': 'item-description' })]
}

/** Holds buttons or links at the end of the row. */
function actions(): MixInput<HTMLElement> {
  return [actionsRule, attrs({ 'data-slot': 'item-actions' })]
}

/** A full-width line above the row's content, such as an image or a label. */
function header(): MixInput<HTMLElement> {
  return [edgeRule, attrs({ 'data-slot': 'item-header' })]
}

/** A full-width line below the row's content. */
function footer(): MixInput<HTMLElement> {
  return [edgeRule, attrs({ 'data-slot': 'item-footer' })]
}

/**
 * shadcn's item look on the elements you render, such as
 * `<div role="list" mix={item.group()}><div role="listitem"><a href="/plans/pro" mix={item({ variant: 'outline' })}>…</a></div></div>`.
 * Every part needs no JavaScript and keeps your own attributes and roles.
 * Each mixin returns its look's rule first, so a `css()` made for your element
 * and mixed in after it wins, then its data-slot as a default.
 */
export const item = Object.assign(root, {
  group,
  separator,
  media,
  content,
  title,
  description,
  actions,
  header,
  footer,
})
