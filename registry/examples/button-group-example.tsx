// RemixCN Button Group examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import {
  buttonGroupItem,
  disabledState,
  invalidState,
  mergeStyles,
  mirrorInRtl,
  transition,
} from '#remixcn/lib/styles.ts'
import { Button, buttonVariants } from '#remixcn/ui/button.tsx'
import type { ButtonSize } from '#remixcn/ui/button.tsx'
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupTextVariants,
  buttonGroupVariants,
} from '#remixcn/ui/button-group.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  justifyItems: 'start',
  gap: space(4),
})
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: space(6) })
const labelStyles = css({ fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)', fontWeight: 500 })

// A native input that joins the group: it merges buttonGroupItem into its own css().
const inputStyles = css(
  mergeStyles(
    {
      height: space(9),
      minWidth: 0,
      paddingInline: space(2.5),
      border: '1px solid var(--input)',
      borderRadius: 'var(--radius-md)',
      backgroundColor: 'transparent',
      boxShadow: 'var(--shadow-xs)',
      fontSize: 'var(--text-sm)',
      '&::placeholder': { color: 'var(--muted-foreground)', opacity: 1 },
    },
    transition('border-color'),
    invalidState,
    disabledState,
    buttonGroupItem,
  ),
)
const onwardStyles = css({ '& svg': mirrorInRtl })

function ArrowLeftIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </Icon>
  )
}

function ArrowRightIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </Icon>
  )
}

function PlusIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </Icon>
  )
}

function MinusIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5 12h14" />
    </Icon>
  )
}

function CopyIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </Icon>
  )
}

function ShareIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <polyline points="16 6 12 2 8 6" />
      <line x1="12" x2="12" y1="2" y2="15" />
    </Icon>
  )
}

function TrashIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    </Icon>
  )
}

function SearchIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </Icon>
  )
}

function ChevronDownIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m6 9 6 6 6-6" />
    </Icon>
  )
}

function HeartIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </Icon>
  )
}

/** Outline buttons joined into one control. Name the group with aria-label. */
export function ButtonGroupBasic() {
  return () => (
    <ButtonGroup aria-label="Invoice actions">
      <Button variant="outline">Archive</Button>
      <Button variant="outline">Report</Button>
      <Button variant="outline">Snooze</Button>
    </ButtonGroup>
  )
}

/**
 * An input and a submit button in one search form. The group adds no form of
 * its own, so the input and the button submit the form around them.
 */
export function ButtonGroupWithInput(handle: Handle<{ action: string }>) {
  return () => (
    <form role="search" action={handle.props.action} method="get" mix={stackStyles}>
      <ButtonGroup>
        <input
          data-slot="input"
          type="search"
          name="q"
          aria-label="Search invoices"
          placeholder="Invoice or customer"
          mix={inputStyles}
        />
        <Button type="submit" variant="outline" aria-label="Search">
          <SearchIcon />
        </Button>
      </ButtonGroup>
    </form>
  )
}

/** Text as a part of the group, and a native label styled as group text, so it keeps naming its field. */
export function ButtonGroupWithText(handle: Handle) {
  return () => {
    let amount = `${handle.id}-amount`

    return (
      <div mix={stackStyles}>
        <ButtonGroup aria-label="Due date">
          <ButtonGroupText>Due in</ButtonGroupText>
          <Button variant="outline">14 days</Button>
          <Button variant="outline">30 days</Button>
        </ButtonGroup>
        <ButtonGroup>
          <label for={amount} mix={buttonGroupTextVariants()}>
            CHF
          </label>
          <input id={amount} data-slot="input" name="amount" inputMode="decimal" placeholder="0.00" mix={inputStyles} />
        </ButtonGroup>
      </div>
    )
  }
}

/** Icon-only parts, each named with aria-label. */
export function ButtonGroupWithIcons() {
  return () => (
    <ButtonGroup aria-label="Share invoice">
      <Button variant="outline" size="icon" aria-label="Copy link">
        <CopyIcon />
      </Button>
      <Button variant="outline" size="icon" aria-label="Share">
        <ShareIcon />
      </Button>
      <Button variant="outline" size="icon" aria-label="Delete">
        <TrashIcon />
      </Button>
    </ButtonGroup>
  )
}

/**
 * A split button. Secondary buttons have no border, so a separator divides
 * the halves. The menu itself comes with Dropdown Menu.
 */
export function ButtonGroupSplit() {
  return () => (
    <ButtonGroup aria-label="Send invoice">
      <Button variant="secondary">Send invoice</Button>
      <ButtonGroupSeparator />
      <Button variant="secondary" size="icon" aria-label="More ways to send">
        <ChevronDownIcon />
      </Button>
    </ButtonGroup>
  )
}

/** A count shown as group text, so it reads as text and not as another button. */
export function ButtonGroupWithCount() {
  return () => (
    <ButtonGroup aria-label="Likes">
      <Button variant="outline">
        <HeartIcon data-icon="inline-start" />
        Like
      </Button>
      <ButtonGroupText>1.2K</ButtonGroupText>
    </ButtonGroup>
  )
}

/** Groups inside a group sit apart. */
export function ButtonGroupNested() {
  return () => (
    <ButtonGroup aria-label="Message">
      <ButtonGroup>
        <Button variant="outline" size="icon" aria-label="Attach a file">
          <PlusIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <input data-slot="input" aria-label="Message" placeholder="Write a note…" size={14} mix={inputStyles} />
        <Button variant="outline" mix={onwardStyles}>
          Send
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      </ButtonGroup>
    </ButtonGroup>
  )
}

/**
 * Page links joined into a group. buttonGroupVariants() turns the nav itself
 * into the group, and buttonVariants() keeps each link a native link.
 */
export function ButtonGroupPagination() {
  let pages = [1, 2, 3, 4, 5]

  return () => (
    <nav aria-label="Invoice pages" mix={buttonGroupVariants()}>
      <a href="#page-1" mix={[buttonVariants({ variant: 'outline', size: 'sm' }), onwardStyles]}>
        <ArrowLeftIcon data-icon="inline-start" />
        Previous
      </a>
      {pages.map((page) => (
        <a
          key={page}
          href={`#page-${page}`}
          aria-current={page === 2 ? 'page' : undefined}
          mix={buttonVariants({ variant: page === 2 ? 'secondary' : 'outline', size: 'sm' })}
        >
          {page}
        </a>
      ))}
      <a href="#page-3" mix={[buttonVariants({ variant: 'outline', size: 'sm' }), onwardStyles]}>
        Next
        <ArrowRightIcon data-icon="inline-end" />
      </a>
    </nav>
  )
}

/** A field label names the group through aria-labelledby. */
export function ButtonGroupLabelled(handle: Handle) {
  return () => {
    let label = `${handle.id}-label`

    return (
      <div mix={stackStyles}>
        <span id={label} mix={labelStyles}>
          Export as
        </span>
        <ButtonGroup aria-labelledby={label}>
          <Button variant="outline" size="sm">
            CSV
          </Button>
          <Button variant="outline" size="sm">
            PDF
          </Button>
          <Button variant="outline" size="sm">
            XLSX
          </Button>
        </ButtonGroup>
      </div>
    )
  }
}

/** Vertical groups join from top to bottom, also when nested. */
export function ButtonGroupVertical() {
  return () => (
    <div mix={rowStyles}>
      <ButtonGroup orientation="vertical" aria-label="Zoom">
        <Button variant="outline" size="icon" aria-label="Zoom in">
          <PlusIcon />
        </Button>
        <Button variant="outline" size="icon" aria-label="Zoom out">
          <MinusIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup orientation="vertical" aria-label="Invoice tools">
        <ButtonGroup orientation="vertical">
          <Button variant="outline" size="icon" aria-label="Search">
            <SearchIcon />
          </Button>
          <Button variant="outline" size="icon" aria-label="Copy">
            <CopyIcon />
          </Button>
        </ButtonGroup>
        <ButtonGroup orientation="vertical">
          <Button variant="outline" size="icon" aria-label="Share">
            <ShareIcon />
          </Button>
        </ButtonGroup>
      </ButtonGroup>
      <ButtonGroup orientation="vertical" aria-label="Reminder actions">
        <Button variant="secondary">Send now</Button>
        <ButtonGroupSeparator orientation="horizontal" />
        <Button variant="secondary">Send tomorrow</Button>
      </ButtonGroup>
    </div>
  )
}

/** Size each button; the group follows. */
export function ButtonGroupSizes() {
  let sizes: Array<[ButtonSize, ButtonSize]> = [
    ['xs', 'icon-xs'],
    ['sm', 'icon-sm'],
    ['default', 'icon'],
    ['lg', 'icon-lg'],
  ]

  return () => (
    <div mix={stackStyles}>
      {sizes.map(([size, iconSize]) => (
        <ButtonGroup key={size} aria-label={`Size ${size}`}>
          <Button variant="outline" size={size}>
            Small print
          </Button>
          <Button variant="outline" size={size}>
            Reminder
          </Button>
          <Button variant="outline" size={iconSize} aria-label="Add">
            <PlusIcon />
          </Button>
        </ButtonGroup>
      ))}
    </div>
  )
}

/**
 * A quantity stepper with its own state. A button that reaches the limit
 * keeps focus with focusableWhenDisabled, the output announces the new value,
 * and a hidden input, which has no data-slot, submits it without joining.
 */
export const ButtonGroupStepper = clientEntry(
  import.meta.url,
  function ButtonGroupStepper(handle: Handle<{ label: string; name: string; initial?: number; max?: number }>) {
    let count = handle.props.initial ?? 1

    return () => {
      let { label, name, max = 9 } = handle.props
      let change = (by: number) =>
        on<HTMLButtonElement, 'click'>('click', () => {
          count = Math.min(max, Math.max(1, count + by))
          void handle.update()
        })

      return (
        <ButtonGroup aria-label={label}>
          <Button
            variant="outline"
            size="icon"
            aria-label={`Fewer ${label}`}
            disabled={count <= 1}
            focusableWhenDisabled
            mix={change(-1)}
          >
            <MinusIcon />
          </Button>
          <output mix={buttonGroupTextVariants()}>{count}</output>
          <Button
            variant="outline"
            size="icon"
            aria-label={`More ${label}`}
            disabled={count >= max}
            focusableWhenDisabled
            mix={change(1)}
          >
            <PlusIcon />
          </Button>
          <input type="hidden" name={name} value={String(count)} />
        </ButtonGroup>
      )
    }
  },
)
