// RemixCN Toggle examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// Toggle examples, after shadcn's toggle-example.tsx. A toggle needs the
// browser to change state, so each example is a client entry. The server
// still renders every toggle with its pressed state.
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { onToggleChange, toggle } from '#remixcn/ui/toggle.tsx'

// Layout for the examples, the way an app would lay out its own forms. The
// controls bring their own look; these rules only place labels and text.
const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: 'base' | 'sm') => ({
  fontSize: `var(--text-${size})`,
  lineHeight: `var(--text-${size}--line-height)`,
})

const styles = {
  stack: css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(3) }),
  wrap: css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) }),
  status: css({ ...text('sm'), margin: 0, color: 'var(--muted-foreground)' }),
  sample: css({
    ...text('base'),
    margin: 0,
    padding: space(3),
    border: '1px dashed var(--border)',
    borderRadius: 'var(--radius-md)',
    overflowWrap: 'anywhere',
  }),
}

function BoldIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label}>
      <path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" />
    </Icon>
  )
}

function BookmarkIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label}>
      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
    </Icon>
  )
}

function ItalicIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label}>
      <line x1="19" x2="10" y1="4" y2="4" />
      <line x1="14" x2="5" y1="20" y2="20" />
      <line x1="15" x2="9" y1="4" y2="20" />
    </Icon>
  )
}

function UnderlineIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label}>
      <path d="M6 4v6a6 6 0 0 0 12 0V4" />
      <line x1="4" x2="20" y1="20" y2="20" />
    </Icon>
  )
}

// The bookmark fills in while its toggle is pressed, as shadcn's demo does.
const filledWhenPressed = css({ '&[aria-pressed="true"] svg': { fill: 'var(--foreground)' } })

/** A small outline toggle with an icon and a label, whose icon fills in while it's pressed. */
export const ToggleDemo = clientEntry(import.meta.url, function ToggleDemo() {
  return () => (
    <button aria-label="Toggle bookmark" mix={[toggle({ size: 'sm', variant: 'outline' }), filledWhenPressed]}>
      <BookmarkIcon />
      Bookmark
    </button>
  )
})

export const ToggleOutline = clientEntry(import.meta.url, function ToggleOutline() {
  return () => (
    <div mix={styles.wrap}>
      <button aria-label="Toggle italic" mix={toggle({ variant: 'outline' })}>
        <ItalicIcon />
        Italic
      </button>
      <button aria-label="Toggle bold" mix={toggle({ variant: 'outline' })}>
        <BoldIcon />
        Bold
      </button>
    </div>
  )
})

/** A toggle with an icon before its label. */
export const ToggleWithText = clientEntry(import.meta.url, function ToggleWithText() {
  return () => (
    <button aria-label="Toggle italic" mix={toggle()}>
      <ItalicIcon />
      Italic
    </button>
  )
})

export const ToggleSizes = clientEntry(import.meta.url, function ToggleSizes() {
  return () => (
    <div mix={styles.wrap}>
      <button aria-label="Toggle small" mix={toggle({ variant: 'outline', size: 'sm' })}>
        Small
      </button>
      <button aria-label="Toggle default" mix={toggle({ variant: 'outline' })}>
        Default
      </button>
      <button aria-label="Toggle large" mix={toggle({ variant: 'outline', size: 'lg' })}>
        Large
      </button>
    </div>
  )
})

export const ToggleDisabled = clientEntry(import.meta.url, function ToggleDisabled() {
  return () => (
    <div mix={styles.wrap}>
      <button aria-label="Toggle disabled" disabled mix={toggle()}>
        Disabled
      </button>
      <button aria-label="Toggle disabled outline" disabled mix={toggle({ variant: 'outline' })}>
        Disabled
      </button>
    </div>
  )
})

/** The demo in right-to-left text. Its Arabic label names it, so the name matches what shows. */
export const ToggleRtl = clientEntry(
  import.meta.url,
  function ToggleRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: {
        label: 'إشارة مرجعية',
      },
      he: {
        label: 'סימנייה',
      },
      en: {
        label: 'Bookmark',
      },
    }

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]

      return (
        <button
          dir={language === 'en' ? 'ltr' : 'rtl'}
          lang={language}
          mix={[toggle({ size: 'sm', variant: 'outline' }), filledWhenPressed]}
        >
          <BookmarkIcon />
          {text.label}
        </button>
      )
    }
  },
)

export const ToggleBasic = clientEntry(import.meta.url, function ToggleBasic() {
  return () => (
    <div mix={styles.wrap}>
      <button aria-label="Bold" mix={toggle({ defaultPressed: true })}>
        <BoldIcon />
      </button>
      <button aria-label="Italic" mix={toggle()}>
        <ItalicIcon />
      </button>
      <button aria-label="Underline" mix={toggle()}>
        <UnderlineIcon />
      </button>
    </div>
  )
})

export const ToggleWithIcon = clientEntry(import.meta.url, function ToggleWithIcon() {
  return () => (
    <div mix={styles.wrap}>
      <button mix={toggle({ defaultPressed: true })}>
        <BookmarkIcon />
        Bookmark
      </button>
      <button mix={toggle({ variant: 'outline' })}>
        <BookmarkIcon />
        Bookmark
      </button>
    </div>
  )
})

const formattedStyles = {
  bold: css({ fontWeight: 700 }),
  italic: css({ fontStyle: 'italic' }),
  underline: css({ textDecoration: 'underline', textUnderlineOffset: '0.2em' }),
}

type Format = keyof typeof formattedStyles

/** Toggles that format a sample sentence, so the result shows each state too. */
export const ToggleFormatting = clientEntry(import.meta.url, function ToggleFormatting(handle: Handle) {
  let formats = new Set<Format>(['bold'])
  let icons = { bold: BoldIcon, italic: ItalicIcon, underline: UnderlineIcon }
  let labels = { bold: 'Bold', italic: 'Italic', underline: 'Underline' }

  return () => (
    <div mix={styles.stack}>
      <div
        mix={[
          styles.wrap,
          onToggleChange((event) => {
            let format = (event.target as HTMLButtonElement).value as Format
            if (event.pressed) formats.add(format)
            else formats.delete(format)
            void handle.update()
          }),
        ]}
      >
        {(Object.keys(icons) as Format[]).map((format) => {
          let FormatIcon = icons[format]
          return (
            <button
              key={format}
              value={format}
              aria-label={labels[format]}
              mix={toggle({ variant: 'outline', pressed: formats.has(format) })}
            >
              <FormatIcon />
            </button>
          )
        })}
      </div>
      <p mix={[styles.sample, ...[...formats].map((format) => formattedStyles[format])]}>
        The invoice is due in 14 days.
      </p>
      <p role="status" mix={styles.status}>
        Formatting: {formats.size > 0 ? [...formats].join(', ') : 'none'}
      </p>
    </div>
  )
})
