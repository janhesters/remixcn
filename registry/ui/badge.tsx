// RemixCN Badge: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { destructiveText, invalidBorder, mergeStyles, transition } from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'

export const badgeVariantNames = ['default', 'secondary', 'destructive', 'outline', 'ghost', 'link'] as const

export type BadgeVariant = (typeof badgeVariantNames)[number]

export interface BadgeOptions {
  /** The look: a filled primary badge by default. */
  variant?: BadgeVariant
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
// Only a badge that is a link reacts to the pointer; a plain badge is a label.
const linkHover = '&:where(a):hover'

const base: Styles = mergeStyles(
  {
    display: 'inline-flex',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space(1),
    width: 'fit-content',
    // shadcn keeps a badge on one line and clips the rest. A badge never grows
    // past its container instead, and wraps only then, so no text is lost on a
    // narrow screen or with large text.
    maxWidth: '100%',
    // shadcn's h-5: 20px on one line. Its fixed height absorbs its 2px block
    // padding. A minimum height would grow to 22px with it, so there's none
    // here: the text and icon sit where shadcn's do, and long text can wrap.
    minHeight: space(5),
    paddingInline: space(2),
    paddingBlock: 0,
    border: '1px solid transparent',
    borderRadius: '999px',
    fontSize: 'var(--text-xs)',
    lineHeight: 'var(--text-xs--line-height)',
    fontWeight: 500,
    textDecoration: 'none',
    overflowWrap: 'anywhere',
    // Important, as shadcn's size-3!, so an icon with its own size, such as a spinner, takes the badge's.
    '& > svg': { flexShrink: 0, pointerEvents: 'none', width: '0.75rem !important', height: '0.75rem !important' },
    '&:has(> [data-icon="inline-start"])': { paddingInlineStart: space(1.5) },
    '&:has(> [data-icon="inline-end"])': { paddingInlineEnd: space(1.5) },
    '&:focus-visible': { borderColor: 'var(--ring)' },
  },
  transition('color', 'background-color', 'border-color'),
)

// Colors that differ by scheme use light-dark(), so a data-theme ancestor picks them too.
const variants: Record<BadgeVariant, Styles> = {
  default: {
    backgroundColor: 'var(--primary)',
    color: 'var(--primary-foreground)',
    [linkHover]: { backgroundColor: 'color-mix(in oklab, var(--primary) 80%, transparent)' },
  },
  secondary: {
    backgroundColor: 'var(--secondary)',
    color: 'var(--secondary-foreground)',
    [linkHover]: { backgroundColor: 'color-mix(in oklch, var(--secondary), var(--foreground) 5%)' },
  },
  destructive: {
    backgroundColor:
      'light-dark(color-mix(in oklab, var(--destructive) 10%, transparent), color-mix(in oklab, var(--destructive) 20%, transparent))',
    ...destructiveText,
    [linkHover]: {
      backgroundColor:
        'light-dark(color-mix(in oklab, var(--destructive) 20%, transparent), color-mix(in oklab, var(--destructive) 30%, transparent))',
    },
    '&:focus-visible': { outlineColor: 'var(--destructive)' },
  },
  outline: {
    borderColor: 'var(--border)',
    color: 'var(--foreground)',
    [linkHover]: { backgroundColor: 'var(--muted)', color: 'var(--muted-foreground)' },
  },
  ghost: {
    color: 'var(--foreground)',
    [linkHover]: {
      backgroundColor: 'light-dark(var(--muted), color-mix(in oklab, var(--muted) 50%, transparent))',
      color: 'var(--muted-foreground)',
    },
  },
  link: {
    color: 'var(--primary)',
    textUnderlineOffset: '4px',
    [linkHover]: { textDecoration: 'underline' },
  },
}

const rules = new Map<BadgeVariant, ReturnType<typeof css>>()

function badgeRule(variant: BadgeVariant) {
  let rule = rules.get(variant)
  if (!rule) {
    rule = css(mergeStyles(base, variants[variant], invalidBorder))
    rules.set(variant, rule)
  }
  return rule
}

/**
 * Gives the element you render shadcn's badge look, with its variant, and
 * data-slot="badge" and data-variant attributes, such as
 * `<span mix={badge({ variant: 'secondary' })}>Paid</span>`. On a native
 * link, `<a href="/invoices" mix={badge()}>`, it keeps the link's role and
 * navigation, and only a link reacts to the pointer. Your own attributes,
 * events and mixins stay as they are.
 *
 * It returns the look's rule first, so a `css()` made for your element and
 * mixed in after it wins.
 */
export function badge({ variant = 'default' }: BadgeOptions = {}): MixInput<HTMLElement> {
  return [badgeRule(variant), attrs({ 'data-slot': 'badge', 'data-variant': variant })]
}
