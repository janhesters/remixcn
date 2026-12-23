// RemixCN Separator examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { separator } from '#remixcn/ui/separator.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = { fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)' }
const stackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4), ...text })
const headingStyles = css({ margin: 0, fontSize: 'inherit', fontWeight: 500 })
const mutedStyles = css({ margin: 0, color: 'var(--muted-foreground)' })
const menuStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'stretch', gap: space(4), ...text })
const entryStyles = css({ display: 'grid', gap: space(1) })
const listStyles = css({ display: 'grid', gap: space(2), ...text })
const pairStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  gap: `0 ${space(4)}`,
  margin: 0,
  '& dd': { margin: 0 },
})

const demoStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(4),
  width: 'min(100%, 24rem)',
  marginInline: 'auto',
  ...text,
})
const demoHeaderStyles = css({ display: 'flex', flexDirection: 'column', gap: space(1.5) })
const demoTitleStyles = css({ lineHeight: 1, fontWeight: 500 })
const demoMutedStyles = css({ color: 'var(--muted-foreground)' })

interface DemoText {
  title: string
  subtitle: string
  description: string
}

const demoText: DemoText = {
  title: 'shadcn/ui',
  subtitle: 'The Foundation for your Design System',
  description: 'A set of beautifully designed components that you can customize, extend, and build on.',
}

function SeparatedIntro(handle: Handle<{ text: DemoText; dir?: 'ltr' | 'rtl'; lang?: string }>) {
  return () => {
    let { text, dir, lang } = handle.props

    return (
      <div dir={dir} lang={lang} mix={demoStyles}>
        <div mix={demoHeaderStyles}>
          <div mix={demoTitleStyles}>{text.title}</div>
          <div mix={demoMutedStyles}>{text.subtitle}</div>
        </div>
        <hr mix={separator()} />
        <div>{text.description}</div>
      </div>
    )
  }
}

/** A separator between a title and the text under it. Assistive technology announces it. */
export function SeparatorDemo() {
  return () => <SeparatedIntro text={demoText} />
}

const verticalStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: space(4),
  minHeight: space(5),
  ...text,
})

/** Vertical separators between the words of a row, as tall as the row. */
export function SeparatorVertical() {
  return () => (
    <div mix={verticalStyles}>
      <div>Blog</div>
      <div mix={separator({ orientation: 'vertical' })} />
      <div>Docs</div>
      <div mix={separator({ orientation: 'vertical' })} />
      <div>Source</div>
    </div>
  )
}

const wide = '@media (min-width: 48rem)'
const menuRowStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: space(2),
  ...text,
  [wide]: { gap: space(4) },
})
const menuEntryStyles = css({ display: 'flex', flexDirection: 'column', gap: space(1) })
const menuTitleStyles = css({ fontWeight: 500 })
const menuDetailStyles = css({
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-xs)',
  lineHeight: 'var(--text-xs--line-height)',
})
const wideOnlyStyles = css({ display: 'none', [wide]: { display: 'block' } })
const wideOnlyEntryStyles = css({ display: 'none', [wide]: { display: 'flex' } })

/** Vertical separators between the entries of a menu row. The third entry shows from 48rem. */
export function SeparatorMenu() {
  return () => (
    <div mix={menuRowStyles}>
      <div mix={menuEntryStyles}>
        <span mix={menuTitleStyles}>Settings</span>
        <span mix={menuDetailStyles}>Manage preferences</span>
      </div>
      <div mix={separator({ orientation: 'vertical' })} />
      <div mix={menuEntryStyles}>
        <span mix={menuTitleStyles}>Account</span>
        <span mix={menuDetailStyles}>Profile & security</span>
      </div>
      <div mix={[separator({ orientation: 'vertical' }), wideOnlyStyles]} />
      <div mix={[menuEntryStyles, wideOnlyEntryStyles]}>
        <span mix={menuTitleStyles}>Help</span>
        <span mix={menuDetailStyles}>Support & docs</span>
      </div>
    </div>
  )
}

const listRowsStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(2),
  width: 'min(100%, 24rem)',
  marginInline: 'auto',
  ...text,
})
const listPairStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  margin: 0,
  '& dd': { margin: 0, color: 'var(--muted-foreground)' },
})

/** Separators between rows of terms and values. Each row is a description list of its own, so a list holds only its terms and values. */
export function SeparatorList() {
  return () => (
    <div mix={listRowsStyles}>
      {[1, 2, 3].map((row) => [
        row > 1 ? <hr key={`separator-${row}`} mix={separator()} /> : null,
        <dl key={`item-${row}`} mix={listPairStyles}>
          <dt>Item {row}</dt>
          <dd>Value {row}</dd>
        </dl>,
      ])}
    </div>
  )
}

/** The demo in Arabic, right to left. */
export function SeparatorRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  let translations = {
    ar: {
      subtitle: 'الأساس لنظام التصميم الخاص بك',
      description: 'مجموعة من المكونات المصممة بشكل جميل يمكنك تخصيصها وتوسيعها والبناء عليها.',
    },
    he: {
      subtitle: 'הבסיס למערכת העיצוב שלך',
      description: 'סט של רכיבים מעוצבים בצורה יפה שאתה יכול להתאים אישית, להרחיב ולבנות עליהם.',
    },
    en: {
      subtitle: 'The Foundation for your Design System',
      description: 'A set of beautifully designed components that you can customize, extend, and build on.',
    },
  }

  return () => {
    let { language = 'ar' } = handle.props
    let text = translations[language]

    return (
      <SeparatedIntro
        dir={language === 'en' ? 'ltr' : 'rtl'}
        lang={language}
        text={{
          title: 'shadcn/ui',
          subtitle: text.subtitle,
          description: text.description,
        }}
      />
    )
  }
}

/** A meaningful separator between two sections. Assistive technology announces it. */
export function SeparatorHorizontal() {
  return () => (
    <div mix={stackStyles}>
      <div mix={entryStyles}>
        <h3 mix={headingStyles}>Acme Labs</h3>
        <p mix={mutedStyles}>Customer since March 2024</p>
      </div>
      <hr mix={separator()} />
      <p mix={mutedStyles}>Pays by bank transfer within 14 days. Prefers invoices in English.</p>
    </div>
  )
}

/** Vertical separators between the entries of a menu row. */
export function SeparatorVerticalMenu() {
  let entries = [
    { title: 'Settings', detail: 'Manage preferences' },
    { title: 'Account', detail: 'Profile and security' },
    { title: 'Help', detail: 'Support and docs' },
  ]

  return () => (
    <div mix={menuStyles}>
      {entries.map((entry, index) => [
        index > 0 ? <div key={`${entry.title}-separator`} mix={separator({ orientation: 'vertical' })} /> : null,
        <div key={entry.title} mix={entryStyles}>
          <span style={{ fontWeight: 500 }}>{entry.title}</span>
          <span mix={mutedStyles}>{entry.detail}</span>
        </div>,
      ])}
    </div>
  )
}

/**
 * Separators between terms and values. A description list holds only its
 * terms and values, so each pair is its own list with a line between.
 */
export function SeparatorInList() {
  let pairs = [
    ['Subtotal', '€1,000.00'],
    ['VAT (20%)', '€200.00'],
    ['Total', '€1,200.00'],
  ]

  return () => (
    <div mix={listStyles}>
      {pairs.map(([term, value], index) => [
        index > 0 ? <hr key={`${term}-separator`} mix={separator()} /> : null,
        <dl key={term} mix={pairStyles}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </dl>,
      ])}
    </div>
  )
}
