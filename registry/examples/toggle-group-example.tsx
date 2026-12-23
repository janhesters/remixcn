// RemixCN Toggle Group examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// Toggle Group examples, after shadcn's toggle-group-example.tsx. A group
// needs the browser to change state and to move focus with the arrow keys,
// so each example is a client entry.
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { mirrorInRtl, mergeStyles } from '#remixcn/lib/styles.ts'
import { field } from '#remixcn/ui/field.tsx'
import { onToggleGroupChange, toggleGroup } from '#remixcn/ui/toggle-group.tsx'

// Layout for the examples, the way an app would lay out its own forms. The
// controls bring their own look; these rules only place labels and text.
const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: 'xs' | 'sm') => ({
  fontSize: `var(--text-${size})`,
  lineHeight: `var(--text-${size}--line-height)`,
})

const styles = {
  stack: css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(3) }),
  sizes: css({ display: 'flex', flexDirection: 'column', gap: space(4) }),
  status: css({ ...text('sm'), margin: 0, color: 'var(--muted-foreground)' }),
  list: css({ ...text('sm'), margin: 0, paddingInlineStart: space(5), display: 'grid', gap: space(1) }),
}

/** Three lines of text, the middle one aligned to the start, the center or the end. */
function AlignIcon(handle: Handle<IconProps & { side: 'start' | 'center' | 'end' }>) {
  return () => (
    <Icon label={handle.props.label}>
      <path d="M4 6h16M4 18h16" />
      <path d={{ start: 'M4 12h10', center: 'M7 12h10', end: 'M10 12h10' }[handle.props.side]} />
    </Icon>
  )
}

function BoldIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label}>
      <path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" />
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

/** Outline icon toggles for bold, italic and underline, several of which can be pressed at once. */
export const ToggleGroupDemo = clientEntry(import.meta.url, function ToggleGroupDemo() {
  return () => (
    <toggleGroup.Context type="multiple" variant="outline">
      <div aria-label="Formatting" mix={toggleGroup.root()}>
        <button aria-label="Toggle bold" mix={toggleGroup.item({ value: 'bold' })}>
          <BoldIcon />
        </button>
        <button aria-label="Toggle italic" mix={toggleGroup.item({ value: 'italic' })}>
          <ItalicIcon />
        </button>
        <button aria-label="Toggle underline" mix={toggleGroup.item({ value: 'underline' })}>
          <UnderlineIcon />
        </button>
      </div>
    </toggleGroup.Context>
  )
})

export const ToggleGroupOutline = clientEntry(import.meta.url, function ToggleGroupOutline() {
  return () => (
    <toggleGroup.Context variant="outline" defaultValue={['all']}>
      <div aria-label="Calls" mix={toggleGroup.root()}>
        <button aria-label="Toggle all" mix={toggleGroup.item({ value: 'all' })}>
          All
        </button>
        <button aria-label="Toggle missed" mix={toggleGroup.item({ value: 'missed' })}>
          Missed
        </button>
      </div>
    </toggleGroup.Context>
  )
})

const sides = ['Top', 'Bottom', 'Left', 'Right']

export const ToggleGroupSizes = clientEntry(import.meta.url, function ToggleGroupSizes() {
  return () => (
    <div mix={styles.sizes}>
      {(['sm', 'default'] as const).map((size) => (
        <toggleGroup.Context key={size} size={size} variant="outline" defaultValue={['top']}>
          <div aria-label={`Position, ${size} size`} mix={toggleGroup.root()}>
            {sides.map((side) => (
              <button
                key={side}
                aria-label={`Toggle ${side.toLowerCase()}`}
                mix={toggleGroup.item({ value: side.toLowerCase() })}
              >
                {side}
              </button>
            ))}
          </div>
        </toggleGroup.Context>
      ))}
    </div>
  )
})

/** Spacing sets the gap between the items, in spacing steps. */
export const ToggleGroupSpacing = clientEntry(import.meta.url, function ToggleGroupSpacing() {
  return () => (
    <toggleGroup.Context size="sm" defaultValue={['top']} variant="outline" spacing={2}>
      <div aria-label="Position" mix={toggleGroup.root()}>
        {sides.map((side) => (
          <button
            key={side}
            aria-label={`Toggle ${side.toLowerCase()}`}
            mix={toggleGroup.item({ value: side.toLowerCase() })}
          >
            {side}
          </button>
        ))}
      </div>
    </toggleGroup.Context>
  )
})

/** A column of icon toggles, where the up and down arrows move. */
export const ToggleGroupVertical = clientEntry(import.meta.url, function ToggleGroupVertical() {
  return () => (
    <toggleGroup.Context type="multiple" orientation="vertical" spacing={1} defaultValue={['bold', 'italic']}>
      <div aria-label="Text style" mix={toggleGroup.root()}>
        <button aria-label="Toggle bold" mix={toggleGroup.item({ value: 'bold' })}>
          <BoldIcon />
        </button>
        <button aria-label="Toggle italic" mix={toggleGroup.item({ value: 'italic' })}>
          <ItalicIcon />
        </button>
        <button aria-label="Toggle underline" mix={toggleGroup.item({ value: 'underline' })}>
          <UnderlineIcon />
        </button>
      </div>
    </toggleGroup.Context>
  )
})

/** A disabled group: no item takes focus or a press. */
export const ToggleGroupDisabled = clientEntry(import.meta.url, function ToggleGroupDisabled() {
  return () => (
    <toggleGroup.Context disabled>
      <div aria-label="Disabled formatting" mix={toggleGroup.root()}>
        <button aria-label="Toggle bold" mix={toggleGroup.item({ value: 'bold' })}>
          <BoldIcon />
        </button>
        <button aria-label="Toggle italic" mix={toggleGroup.item({ value: 'italic' })}>
          <ItalicIcon />
        </button>
        <button aria-label="Toggle underline" mix={toggleGroup.item({ value: 'underline' })}>
          <UnderlineIcon />
        </button>
      </div>
    </toggleGroup.Context>
  )
})

const weights = [
  { value: 'light', label: 'Light', weight: 300 },
  { value: 'normal', label: 'Normal', weight: 400 },
  { value: 'medium', label: 'Medium', weight: 500 },
  { value: 'bold', label: 'Bold', weight: 700 },
]

const weightStyles = {
  field: css({ display: 'grid', gap: space(2), width: '20rem', maxWidth: '100%' }),
  item: css({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: space(16),
    height: space(16),
    borderRadius: 'var(--radius-xl)',
  }),
  sample: css({ fontSize: 'var(--text-2xl)', lineHeight: 1 }),
  name: css({ ...text('xs'), color: 'var(--muted-foreground)' }),
  code: css({
    paddingInline: space(1),
    paddingBlock: space(0.5),
    borderRadius: 'var(--radius-md)',
    backgroundColor: 'var(--muted)',
    fontFamily: 'var(--font-mono)',
  }),
}

/**
 * Custom items: large squares that show each weight. The group always keeps
 * one weight pressed, and the description names the class it stands for.
 */
export const ToggleGroupCustom = clientEntry(import.meta.url, function ToggleGroupCustom(handle: Handle) {
  let fontWeight = 'normal'

  return () => {
    let title = `${handle.id}-title`
    let description = `${handle.id}-description`

    return (
      <div mix={[field(), weightStyles.field]}>
        <div id={title} mix={field.title()}>
          Font Weight
        </div>
        <toggleGroup.Context value={[fontWeight]} variant="outline" spacing={2} size="lg">
          <div
            aria-labelledby={title}
            aria-describedby={description}
            mix={[
              toggleGroup.root(),
              onToggleGroupChange((event) => {
                // Releasing the pressed weight would leave none, so it stays pressed.
                let [next] = event.value
                if (next === undefined) return event.preventDefault()
                fontWeight = next
                void handle.update()
              }),
            ]}
          >
            {weights.map((weight) => (
              <button
                key={weight.value}
                aria-label={weight.label}
                mix={[toggleGroup.item({ value: weight.value }), weightStyles.item]}
              >
                <span mix={[weightStyles.sample, css({ fontWeight: weight.weight })]}>Aa</span>
                <span mix={weightStyles.name}>{weight.label}</span>
              </button>
            ))}
          </div>
        </toggleGroup.Context>
        <p id={description} mix={field.description()}>
          Use <code mix={weightStyles.code}>font-{fontWeight}</code> to set the font weight.
        </p>
      </div>
    )
  }
})

/** Outline toggles in right-to-left text, labelled in Arabic. */
export const ToggleGroupRtl = clientEntry(
  import.meta.url,
  function ToggleGroupRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: {
        view: 'العرض',
        list: 'قائمة',
        grid: 'شبكة',
        cards: 'بطاقات',
      },
      he: {
        view: 'תצוגה',
        list: 'רשימה',
        grid: 'רשת',
        cards: 'כרטיסים',
      },
      en: {
        view: 'View',
        list: 'List',
        grid: 'Grid',
        cards: 'Cards',
      },
    }

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]

      return (
        <toggleGroup.Context variant="outline" defaultValue={['list']}>
          <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} aria-label={text.view} mix={toggleGroup.root()}>
            <button mix={toggleGroup.item({ value: 'list' })}>{text.list}</button>
            <button mix={toggleGroup.item({ value: 'grid' })}>{text.grid}</button>
            <button mix={toggleGroup.item({ value: 'cards' })}>{text.cards}</button>
          </div>
        </toggleGroup.Context>
      )
    }
  },
)

export const ToggleGroupBasic = clientEntry(import.meta.url, function ToggleGroupBasic() {
  return () => (
    <toggleGroup.Context type="multiple" spacing={1} defaultValue={['bold']}>
      <div aria-label="Text formatting" mix={toggleGroup.root()}>
        <button aria-label="Bold" mix={toggleGroup.item({ value: 'bold' })}>
          <BoldIcon />
        </button>
        <button aria-label="Italic" mix={toggleGroup.item({ value: 'italic' })}>
          <ItalicIcon />
        </button>
        <button aria-label="Underline" mix={toggleGroup.item({ value: 'underline' })}>
          <UnderlineIcon />
        </button>
      </div>
    </toggleGroup.Context>
  )
})

// Start and end swap sides in right-to-left text, so their icons mirror.
const mirrored = css(mergeStyles({ display: 'inline-flex' }, mirrorInRtl))

/** Spacing 0 joins the items into one bar, with logical corners that also fit right-to-left text. */
export const ToggleGroupJoined = clientEntry(
  import.meta.url,
  function ToggleGroupJoined(handle: Handle<{ label: string }>) {
    return () => (
      <toggleGroup.Context variant="outline" spacing={0} defaultValue={['start']}>
        <div aria-label={handle.props.label} mix={toggleGroup.root()}>
          <button aria-label="Align to the start" mix={toggleGroup.item({ value: 'start' })}>
            <span mix={mirrored}>
              <AlignIcon side="start" />
            </span>
          </button>
          <button aria-label="Align to the center" mix={toggleGroup.item({ value: 'center' })}>
            <AlignIcon side="center" />
          </button>
          <button aria-label="Align to the end" mix={toggleGroup.item({ value: 'end' })}>
            <span mix={mirrored}>
              <AlignIcon side="end" />
            </span>
          </button>
        </div>
      </toggleGroup.Context>
    )
  },
)

type Filter = 'all' | 'open' | 'paid' | 'overdue'

const invoices: Array<{ number: string; status: Exclude<Filter, 'all'> }> = [
  { number: 'INV-0041', status: 'paid' },
  { number: 'INV-0042', status: 'open' },
  { number: 'INV-0043', status: 'overdue' },
  { number: 'INV-0044', status: 'open' },
]

/** A filter whose list changes with the pressed item, so the result shows the selection too. */
export const ToggleGroupFilter = clientEntry(import.meta.url, function ToggleGroupFilter(handle: Handle) {
  let filter: Filter = 'all'

  return () => {
    let shown = invoices.filter((invoice) => filter === 'all' || invoice.status === filter)

    return (
      <div mix={styles.stack}>
        <toggleGroup.Context variant="outline" size="sm" value={[filter]}>
          <div
            aria-label="Invoice status"
            aria-controls="invoice-list"
            mix={[
              toggleGroup.root(),
              onToggleGroupChange((event) => {
                // A filter always has a value: releasing the pressed item shows all again.
                filter = (event.value[0] as Filter | undefined) ?? 'all'
                void handle.update()
              }),
            ]}
          >
            <button mix={toggleGroup.item({ value: 'all' })}>All</button>
            <button mix={toggleGroup.item({ value: 'open' })}>Open</button>
            <button mix={toggleGroup.item({ value: 'paid' })}>Paid</button>
            <button mix={toggleGroup.item({ value: 'overdue' })}>Overdue</button>
          </div>
        </toggleGroup.Context>
        <ul id="invoice-list" mix={styles.list}>
          {shown.map((invoice) => (
            <li key={invoice.number}>
              {invoice.number}, {invoice.status}
            </li>
          ))}
        </ul>
        <p role="status" mix={styles.status}>
          Showing {shown.length} of {invoices.length} invoices
        </p>
      </div>
    )
  }
})
