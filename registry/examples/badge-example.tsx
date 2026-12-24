// RemixCN Badge examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { mirrorInRtl } from '#remixcn/lib/styles.ts'
import { badge } from '#remixcn/ui/badge.tsx'
import { Spinner } from '#remixcn/ui/spinner.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })
const centeredStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: space(2),
  width: '100%',
})

export function ArrowUpRightIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </Icon>
  )
}

export function VerifiedIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
      <path d="m9 12 2 2 4-4" />
    </Icon>
  )
}

export function BookmarkIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
    </Icon>
  )
}

/** The four main variants side by side. */
export function BadgeDemo() {
  return () => (
    <div mix={centeredStyles}>
      <span mix={badge()}>Badge</span>
      <span mix={badge({ variant: 'secondary' })}>Secondary</span>
      <span mix={badge({ variant: 'destructive' })}>Destructive</span>
      <span mix={badge({ variant: 'outline' })}>Outline</span>
    </div>
  )
}

/** Default, secondary, destructive, outline and ghost. */
export function BadgeVariants() {
  return () => (
    <div mix={rowStyles}>
      <span mix={badge()}>Default</span>
      <span mix={badge({ variant: 'secondary' })}>Secondary</span>
      <span mix={badge({ variant: 'destructive' })}>Destructive</span>
      <span mix={badge({ variant: 'outline' })}>Outline</span>
      <span mix={badge({ variant: 'ghost' })}>Ghost</span>
    </div>
  )
}

/** An icon before or after the text. data-icon tightens the padding on that side. */
export function BadgeWithIcons() {
  return () => (
    <div mix={rowStyles}>
      <span mix={badge({ variant: 'secondary' })}>
        <VerifiedIcon data-icon="inline-start" />
        Verified
      </span>
      <span mix={badge({ variant: 'outline' })}>
        Bookmark
        <BookmarkIcon data-icon="inline-end" />
      </span>
    </div>
  )
}

/** A decorative spinner next to text that says what is pending. */
export function BadgeWithSpinner() {
  return () => (
    <div mix={rowStyles}>
      <span mix={badge({ variant: 'destructive' })}>
        <Spinner decorative data-icon="inline-start" />
        Deleting
      </span>
      <span mix={badge({ variant: 'secondary' })}>
        Generating
        <Spinner decorative data-icon="inline-end" />
      </span>
    </div>
  )
}

const onwardStyles = css({ '& svg': mirrorInRtl })

/** A native link with badge(). Only a badge that is a link reacts to the pointer. */
export function BadgeAsLink() {
  return () => (
    <a href="#link" mix={[badge(), onwardStyles]}>
      Open Link <ArrowUpRightIcon data-icon="inline-end" />
    </a>
  )
}

// Tailwind's 50 and 700 shades in the light theme, 950 and 300 in the dark one, as shadcn's example uses them.
const colors = [
  {
    name: 'Blue',
    background: 'light-dark(oklch(0.97 0.014 254.604), oklch(0.282 0.091 267.935))',
    color: 'light-dark(oklch(0.488 0.243 264.376), oklch(0.809 0.105 251.813))',
  },
  {
    name: 'Green',
    background: 'light-dark(oklch(0.982 0.018 155.826), oklch(0.266 0.065 152.934))',
    color: 'light-dark(oklch(0.527 0.154 150.069), oklch(0.871 0.15 154.449))',
  },
  {
    name: 'Sky',
    background: 'light-dark(oklch(0.977 0.013 236.62), oklch(0.293 0.066 243.157))',
    color: 'light-dark(oklch(0.5 0.134 242.749), oklch(0.828 0.111 230.318))',
  },
  {
    name: 'Purple',
    background: 'light-dark(oklch(0.977 0.014 308.299), oklch(0.291 0.149 302.717))',
    color: 'light-dark(oklch(0.496 0.265 301.924), oklch(0.827 0.119 306.383))',
  },
  {
    name: 'Red',
    background: 'light-dark(oklch(0.971 0.013 17.38), oklch(0.258 0.092 26.042))',
    color: 'light-dark(oklch(0.505 0.213 27.518), oklch(0.808 0.114 19.571))',
  },
]

/** Your own colors with a css() you pass with mix, one pair for each theme. */
export function BadgeCustomColors() {
  return () => (
    <div mix={rowStyles}>
      {colors.map(({ name, background, color }) => (
        <span key={name} mix={[badge(), css({ backgroundColor: background, color })]}>
          {name}
        </span>
      ))}
    </div>
  )
}

/** The demo's variants and icons in Arabic, right to left. */
export function BadgeRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  let translations = {
    ar: {
      badge: 'شارة',
      secondary: 'ثانوي',
      destructive: 'مدمر',
      outline: 'مخطط',
      verified: 'متحقق',
      bookmark: 'إشارة مرجعية',
    },
    he: {
      badge: 'תג',
      secondary: 'משני',
      destructive: 'הרסני',
      outline: 'קווי מתאר',
      verified: 'מאומת',
      bookmark: 'סימנייה',
    },
    en: {
      badge: 'Badge',
      secondary: 'Secondary',
      destructive: 'Destructive',
      outline: 'Outline',
      verified: 'Verified',
      bookmark: 'Bookmark',
    },
  }

  return () => {
    let { language = 'ar' } = handle.props
    let text = translations[language]

    return (
      <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={centeredStyles}>
        <span mix={badge()}>{text.badge}</span>
        <span mix={badge({ variant: 'secondary' })}>{text.secondary}</span>
        <span mix={badge({ variant: 'destructive' })}>{text.destructive}</span>
        <span mix={badge({ variant: 'outline' })}>{text.outline}</span>
        <span mix={badge({ variant: 'secondary' })}>
          <VerifiedIcon data-icon="inline-start" />
          {text.verified}
        </span>
        <span mix={badge({ variant: 'outline' })}>
          {text.bookmark}
          <BookmarkIcon data-icon="inline-end" />
        </span>
      </div>
    )
  }
}

/** A badge never grows past its container: long text wraps instead of being cut off. */
export function BadgeLongText() {
  return () => (
    <div mix={rowStyles}>
      <span mix={badge({ variant: 'secondary' })}>Waiting for the customer to confirm the new billing address</span>
    </div>
  )
}

/** aria-invalid marks a badge in red, such as a field summary with an error. */
export function BadgeInvalid() {
  return () => (
    <div mix={rowStyles}>
      <span aria-invalid="true" mix={badge({ variant: 'outline' })}>
        Missing tax ID
      </span>
    </div>
  )
}
