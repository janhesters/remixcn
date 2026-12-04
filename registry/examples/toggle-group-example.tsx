// RemixCN Toggle Group examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// Toggle Group examples, after shadcn's toggle-group-example.tsx. A group
// needs the browser to change state and to move focus with the arrow keys,
// so each example is a client entry.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { mirrorInRtl, mergeStyles } from '#remixcn/lib/styles.ts'
import { Field, FieldDescription, FieldTitle } from '#remixcn/ui/field.tsx'
import { ToggleGroup, ToggleGroupItem, toggleGroupChangeType } from '#remixcn/ui/toggle-group.tsx'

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
    <ToggleGroup variant="outline" multiple aria-label="Formatting">
      <ToggleGroupItem value="bold" aria-label="Toggle bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Toggle italic">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="strikethrough" aria-label="Toggle strikethrough">
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  )
})

export const ToggleGroupOutline = clientEntry(import.meta.url, function ToggleGroupOutline() {
  return () => (
    <ToggleGroup variant="outline" defaultValue={['all']} aria-label="Calls">
      <ToggleGroupItem value="all" aria-label="Toggle all">
        All
      </ToggleGroupItem>
      <ToggleGroupItem value="missed" aria-label="Toggle missed">
        Missed
      </ToggleGroupItem>
    </ToggleGroup>
  )
})

const sides = ['Top', 'Bottom', 'Left', 'Right']

export const ToggleGroupSizes = clientEntry(import.meta.url, function ToggleGroupSizes() {
  return () => (
    <div mix={styles.sizes}>
      {(['sm', 'default'] as const).map((size) => (
        <ToggleGroup
          key={size}
          size={size}
          variant="outline"
          defaultValue={['top']}
          aria-label={`Position, ${size} size`}
        >
          {sides.map((side) => (
            <ToggleGroupItem key={side} value={side.toLowerCase()} aria-label={`Toggle ${side.toLowerCase()}`}>
              {side}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      ))}
    </div>
  )
})

/** Spacing sets the gap between the items, in spacing steps. */
export const ToggleGroupSpacing = clientEntry(import.meta.url, function ToggleGroupSpacing() {
  return () => (
    <ToggleGroup size="sm" defaultValue={['top']} variant="outline" spacing={2} aria-label="Position">
      {sides.map((side) => (
        <ToggleGroupItem key={side} value={side.toLowerCase()} aria-label={`Toggle ${side.toLowerCase()}`}>
          {side}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
})

/** A column of icon toggles, where the up and down arrows move. */
export const ToggleGroupVertical = clientEntry(import.meta.url, function ToggleGroupVertical() {
  return () => (
    <ToggleGroup multiple orientation="vertical" spacing={1} defaultValue={['bold', 'italic']} aria-label="Text style">
      <ToggleGroupItem value="bold" aria-label="Toggle bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Toggle italic">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Toggle underline">
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  )
})

/** A disabled group: no item takes focus or a press. */
export const ToggleGroupDisabled = clientEntry(import.meta.url, function ToggleGroupDisabled() {
  return () => (
    <ToggleGroup disabled aria-label="Disabled formatting">
      <ToggleGroupItem value="bold" aria-label="Toggle bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Toggle italic">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="strikethrough" aria-label="Toggle strikethrough">
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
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
      <Field mix={weightStyles.field}>
        <FieldTitle id={title}>Font Weight</FieldTitle>
        <ToggleGroup
          value={[fontWeight]}
          variant="outline"
          spacing={2}
          size="lg"
          aria-labelledby={title}
          aria-describedby={description}
          mix={on(toggleGroupChangeType, (event) => {
            // Releasing the pressed weight would leave none, so it stays pressed.
            if (event.value.length === 0) return event.preventDefault()
            fontWeight = event.value[0]
            void handle.update()
          })}
        >
          {weights.map((weight) => (
            <ToggleGroupItem key={weight.value} value={weight.value} aria-label={weight.label} mix={weightStyles.item}>
              <span mix={[weightStyles.sample, css({ fontWeight: weight.weight })]}>Aa</span>
              <span mix={weightStyles.name}>{weight.label}</span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <FieldDescription id={description}>
          Use <code mix={weightStyles.code}>font-{fontWeight}</code> to set the font weight.
        </FieldDescription>
      </Field>
    )
  }
})

/** Outline toggles in right-to-left text, labelled in Arabic. */
export const ToggleGroupRtl = clientEntry(import.meta.url, function ToggleGroupRtl() {
  return () => (
    <ToggleGroup variant="outline" defaultValue={['list']} dir="rtl" lang="ar" aria-label="العرض">
      <ToggleGroupItem value="list">قائمة</ToggleGroupItem>
      <ToggleGroupItem value="grid">شبكة</ToggleGroupItem>
      <ToggleGroupItem value="cards">بطاقات</ToggleGroupItem>
    </ToggleGroup>
  )
})

export const ToggleGroupBasic = clientEntry(import.meta.url, function ToggleGroupBasic() {
  return () => (
    <ToggleGroup multiple spacing={1} defaultValue={['bold']} aria-label="Text formatting">
      <ToggleGroupItem value="bold" aria-label="Bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  )
})

// Start and end swap sides in right-to-left text, so their icons mirror.
const mirrored = css(mergeStyles({ display: 'inline-flex' }, mirrorInRtl))

/** Spacing 0 joins the items into one bar, with logical corners that also fit right-to-left text. */
export const ToggleGroupJoined = clientEntry(
  import.meta.url,
  function ToggleGroupJoined(handle: Handle<{ label: string }>) {
    return () => (
      <ToggleGroup variant="outline" spacing={0} defaultValue={['start']} aria-label={handle.props.label}>
        <ToggleGroupItem value="start" aria-label="Align to the start">
          <span mix={mirrored}>
            <AlignIcon side="start" />
          </span>
        </ToggleGroupItem>
        <ToggleGroupItem value="center" aria-label="Align to the center">
          <AlignIcon side="center" />
        </ToggleGroupItem>
        <ToggleGroupItem value="end" aria-label="Align to the end">
          <span mix={mirrored}>
            <AlignIcon side="end" />
          </span>
        </ToggleGroupItem>
      </ToggleGroup>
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
        <ToggleGroup
          variant="outline"
          size="sm"
          value={[filter]}
          aria-label="Invoice status"
          aria-controls="invoice-list"
          mix={on(toggleGroupChangeType, (event) => {
            // A filter always has a value: releasing the pressed item shows all again.
            filter = (event.value[0] as Filter | undefined) ?? 'all'
            void handle.update()
          })}
        >
          <ToggleGroupItem value="all">All</ToggleGroupItem>
          <ToggleGroupItem value="open">Open</ToggleGroupItem>
          <ToggleGroupItem value="paid">Paid</ToggleGroupItem>
          <ToggleGroupItem value="overdue">Overdue</ToggleGroupItem>
        </ToggleGroup>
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
