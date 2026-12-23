// RemixCN Alert mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, css } from 'remix/component'
import type { MixInput } from 'remix/component'

/** The alert's looks: `'default'`, neutral, or `'destructive'`, red for an error. */
export type AlertVariant = 'default' | 'destructive'

/** What `alert()` takes. */
export interface AlertOptions {
  /** The look: neutral by default, or red for an error. */
  variant?: AlertVariant
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const links = {
  '& a': { color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' },
  '& a:hover': { color: 'var(--foreground)' },
}

// The alert is a grid: an icon column when it starts with an icon, the text,
// and an action column when it has an action. An action takes shadcn's 4.5rem
// of end padding and reaches back into it, so its column only grows, and the
// text only gives way, for one that doesn't fit there. The parts place
// themselves and move the action under the text when the alert is narrow,
// through a container query on the alert, whose width leaves out its padding.
const actionPadding = 18
const actionInset = 2
const narrow = '@container (max-width: 10.75rem)'
/** The end margin that takes a part of a narrow alert back to the alert's usual padding. */
const fullWidth = space(2.5 - actionPadding)
const alertRule = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  rowGap: space(0.5),
  width: '100%',
  paddingInline: space(2.5),
  paddingBlock: space(2),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-lg)',
  backgroundColor: 'var(--card)',
  color: 'var(--card-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  textAlign: 'start',
  containerType: 'inline-size',
  '&:where(:has(> [data-slot="alert-action"]))': { paddingInlineEnd: space(actionPadding) },
  '&:has(> svg)': { gridTemplateColumns: 'auto minmax(0, 1fr)' },
  '&:has(> [data-slot="alert-action"])': { gridTemplateColumns: 'minmax(0, 1fr) auto' },
  '&:has(> svg):has(> [data-slot="alert-action"])': { gridTemplateColumns: 'auto minmax(0, 1fr) auto' },
  '& > svg': {
    gridRow: 'span 2',
    width: '1rem',
    height: '1rem',
    marginInlineEnd: space(2),
    color: 'currentColor',
    translate: '0 0.125rem',
  },
  '&:where([data-variant="destructive"])': { color: 'var(--destructive)' },
})

const besideIcon = ':where([data-slot="alert"]:has(> svg)) > &'
const withAction = ':where([data-slot="alert"]:has(> [data-slot="alert-action"])) > &'

const titleRule = css({
  margin: 0,
  fontSize: 'inherit',
  lineHeight: 'inherit',
  fontWeight: 500,
  overflowWrap: 'anywhere',
  gridColumnStart: '1',
  [besideIcon]: { gridColumnStart: '2' },
  [narrow]: { [withAction]: { marginInlineEnd: fullWidth } },
  ...links,
})

const descriptionRule = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  textWrap: 'balance',
  '@media (min-width: 48rem)': { textWrap: 'pretty' },
  overflowWrap: 'anywhere',
  gridColumnStart: '1',
  [besideIcon]: { gridColumnStart: '2' },
  [narrow]: { [withAction]: { marginInlineEnd: fullWidth } },
  // A destructive alert keeps its description red. With more contrast, the foreground mixes in, which keeps it at 4.5:1.
  ':where([data-slot="alert"][data-variant="destructive"]) > &': {
    color: 'color-mix(in oklab, var(--destructive) 90%, transparent)',
    '@media (prefers-contrast: more)': {
      color: 'color-mix(in oklab, var(--destructive) 85%, var(--foreground))',
    },
  },
  '& p': { margin: 0 },
  '& p:not(:last-child)': { marginBlockEnd: space(4) },
  ...links,
})

const actionRule = css({
  gridColumn: '-2 / -1',
  gridRow: '1 / span 2',
  alignSelf: 'start',
  justifySelf: 'end',
  marginInlineStart: space(1.5),
  marginInlineEnd: space(actionInset - actionPadding),
  // A narrow alert keeps its width for the text and puts the action under it.
  [narrow]: {
    gridColumn: '1 / -1',
    gridRow: 'auto',
    justifySelf: 'start',
    marginInlineStart: 0,
    marginInlineEnd: fullWidth,
    marginBlockStart: space(2),
    [besideIcon]: { gridColumnStart: '2' },
  },
})

/**
 * The callout's look, with data-slot="alert" and data-variant. It sets no
 * live role: write role="alert" on a message that must interrupt, or
 * role="status" on one that can wait.
 */
function root(options: AlertOptions = {}): MixInput<HTMLElement> {
  return [alertRule, attrs({ 'data-slot': 'alert', 'data-variant': options.variant ?? 'default' })]
}

/** The alert's title, on a `<div>` as in shadcn, or a heading, such as an `<h5>`, so it joins the document outline. */
function title(): MixInput<HTMLElement> {
  return [titleRule, attrs({ 'data-slot': 'alert-title' })]
}

/** The alert's message, on a `<p>` or a `<div>` that holds paragraphs and links. */
function description(): MixInput<HTMLElement> {
  return [descriptionRule, attrs({ 'data-slot': 'alert-description' })]
}

/**
 * Holds a button or link that acts on the alert. It sits in the end corner,
 * where a wide one takes room from the text instead of covering it, and moves
 * under the text when the alert is narrow.
 */
function action(): MixInput<HTMLElement> {
  return [actionRule, attrs({ 'data-slot': 'alert-action' })]
}

/**
 * shadcn's alert look on the elements you render, such as
 * `<div role="alert" mix={alert({ variant: 'destructive' })}><h5 mix={alert.title()}>Payment failed</h5><p mix={alert.description()}>…</p></div>`.
 * Every part needs no JavaScript and keeps your own attributes and roles: you
 * pick the title's element and the alert's live role. Each mixin returns its
 * look's rule first, so a `css()` made for your element and mixed in after it
 * wins, then its data-slot as a default.
 */
export const alert = Object.assign(root, { title, description, action })
