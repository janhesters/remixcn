// RemixCN Accordion: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, ref } from 'remix/component'
import type { Handle, Props } from 'remix/component'

import { disclosurePanel, disclosureTrigger } from '#remixcn/lib/disclosure.ts'
import type { Disclosure, DisclosurePanelOptions } from '#remixcn/lib/disclosure.ts'
import { ChevronDownIcon } from '#remixcn/lib/icons.tsx'
import { disabledState, keptRadius, mergeStyles } from '#remixcn/lib/styles.ts'

export type AccordionHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6

export type AccordionOrientation = 'vertical' | 'horizontal'

export const accordionChangeType = 'remixcn:accordion-change' as const

/**
 * Dispatched on an item before it opens or closes, and bubbles to the
 * accordion. `value` lists the open items after the change, `item` is the
 * item that changes and `open` its next state. Cancel it with
 * `preventDefault()` to keep the current items open. It takes the place of
 * shadcn's `onValueChange` on the accordion and `onOpenChange` on an item.
 */
export class AccordionChangeEvent extends Event {
  readonly value: string[]
  readonly item: string
  readonly open: boolean

  constructor(value: string[], item: string, open: boolean) {
    super(accordionChangeType, { bubbles: true, cancelable: true })
    this.value = value
    this.item = item
    this.open = open
  }
}

declare global {
  interface HTMLElementEventMap {
    [accordionChangeType]: AccordionChangeEvent
  }
}

export interface AccordionProps extends Omit<Props<'div'>, 'defaultValue'> {
  /** The values of the open items, for an accordion the caller controls. */
  value?: string[]
  /** The values of the items open at first. */
  defaultValue?: string[]
  /** Lets several items be open at once. Otherwise opening one closes the others. */
  multiple?: boolean
  /** Disables every item. */
  disabled?: boolean
  /**
   * How the items are laid out, which the accordion marks with `data-orientation` (defaults to `vertical`).
   * It changes no styles or keys: lay out a horizontal accordion with your own styles.
   */
  orientation?: AccordionOrientation
  /** The level of the headings around the triggers. */
  headingLevel?: AccordionHeadingLevel
  /** Hides closed panels with hidden="until-found", so find in page opens them. Closed panels stay in the document, hidden, either way. */
  hiddenUntilFound?: boolean
}

export interface AccordionItemProps extends Omit<Props<'div'>, 'value'> {
  /** Identifies the item in the accordion's value. Without one, the item gets a generated value. */
  value?: string
  /** Disables this item's trigger, so its panel keeps its state. */
  disabled?: boolean
}

export interface AccordionTriggerProps extends Omit<
  Props<'button'>,
  'type' | 'id' | 'aria-expanded' | 'aria-controls'
> {
  /** The level of this trigger's heading, instead of the accordion's. */
  headingLevel?: AccordionHeadingLevel
}

export interface AccordionContentProps extends Omit<Props<'div'>, 'id' | 'hidden'>, DisclosurePanelOptions {}

interface AccordionContext {
  value: string[]
  disabled: boolean
  headingLevel: AccordionHeadingLevel
  hiddenUntilFound: boolean
  baseId: string
  toggle(item: string, open: boolean, target: EventTarget): boolean
}

interface AccordionItemContext {
  disclosure: Disclosure
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const accordionStyles = css({ display: 'flex', flexDirection: 'column', width: '100%' })

/**
 * A stack of items, each a heading with a native button that opens a panel.
 * One item opens at a time unless `multiple` allows more. It runs in the
 * browser inside your client entry. Before that, it shows the items that
 * start open.
 */
export function Accordion(handle: Handle<AccordionProps, AccordionContext>) {
  let uncontrolledValue = handle.props.defaultValue ?? []

  // Without multiple, only the first value counts, so one item at most is open.
  function currentValue() {
    let value = handle.props.value ?? uncontrolledValue
    return handle.props.multiple ? value : value.slice(0, 1)
  }

  function toggle(item: string, open: boolean, target: EventTarget) {
    if (handle.props.disabled) return false

    let others = currentValue().filter((value) => value !== item)
    let next = handle.props.multiple ? (open ? [...others, item] : others) : open ? [item] : []

    let accepted = target.dispatchEvent(new AccordionChangeEvent(next, item, open))
    if (accepted && handle.props.value === undefined) {
      uncontrolledValue = next
      void handle.update()
    }
    return accepted
  }

  return () => {
    let {
      value: _value,
      defaultValue: _defaultValue,
      multiple: _multiple,
      disabled = false,
      orientation = 'vertical',
      headingLevel = 3,
      hiddenUntilFound = false,
      mix,
      ...props
    } = handle.props

    handle.context.set({
      value: currentValue(),
      disabled,
      headingLevel,
      hiddenUntilFound,
      baseId: props.id ?? handle.id,
      toggle,
    })

    return (
      <div
        data-slot="accordion"
        {...props}
        data-orientation={orientation}
        data-disabled={disabled ? '' : undefined}
        mix={[accordionStyles, mix]}
      />
    )
  }
}

const itemStyles = css({
  '&:not(:last-child)': { borderBlockEnd: '1px solid var(--border)' },
})

/**
 * One item: a trigger and a panel whose open state belongs to the accordion.
 * Its id, and so its trigger's and panel's, comes from the accordion's id and
 * the item's value, unless you give it one.
 */
export function AccordionItem(handle: Handle<AccordionItemProps, AccordionItemContext>) {
  let node: HTMLElement | undefined

  function setOpen(open: boolean, target: EventTarget) {
    let accordion = handle.context.get(Accordion) as AccordionContext | undefined
    let { value = handle.id } = handle.props
    // The change is announced from the item, so it bubbles to the accordion.
    return accordion?.toggle(value, open, node ?? target) ?? false
  }

  let attach = ref<HTMLDivElement>((element, signal) => {
    node = element
    signal.addEventListener('abort', () => {
      if (node === element) node = undefined
    })
  })

  return () => {
    let accordion = handle.context.get(Accordion) as AccordionContext | undefined
    let { value = handle.id, disabled: ownDisabled = false, mix, ...props } = handle.props
    let id = props.id ?? `${accordion?.baseId ?? handle.id}-${encodeURIComponent(value)}`
    let open = accordion?.value.includes(value) ?? false
    let disabled = (accordion?.disabled ?? false) || ownDisabled

    handle.context.set({
      disclosure: { open, disabled, triggerId: `${id}-trigger`, panelId: `${id}-panel`, setOpen },
    })

    return (
      <div
        data-slot="accordion-item"
        {...props}
        id={id}
        data-open={open ? '' : undefined}
        data-closed={open ? undefined : ''}
        data-disabled={disabled ? '' : undefined}
        mix={[itemStyles, mix, attach]}
      />
    )
  }
}

const headerStyles = css({ display: 'flex', margin: 0 })

const triggerStyles = css(
  mergeStyles(
    {
      position: 'relative',
      display: 'flex',
      flex: '1 1 0%',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: space(4),
      minWidth: 0,
      margin: 0,
      paddingBlock: space(2.5),
      paddingInline: 0,
      border: '1px solid transparent',
      borderRadius: keptRadius('md', 'var(--radius-lg)'),
      backgroundColor: 'transparent',
      color: 'inherit',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--text-sm--line-height)',
      fontWeight: 500,
      textAlign: 'start',
      overflowWrap: 'anywhere',
      cursor: 'pointer',
      '&:hover:not(:disabled)': { textDecoration: 'underline' },
      '& > svg': {
        flexShrink: 0,
        width: '1rem',
        height: '1rem',
        marginInlineStart: 'auto',
        color: 'var(--muted-foreground)',
        pointerEvents: 'none',
        transitionProperty: 'transform',
        transitionDuration: 'var(--duration-normal)',
        transitionTimingFunction: 'var(--ease-out)',
      },
      '&[aria-expanded="true"] > svg': { transform: 'rotate(180deg)' },
    },
    disabledState,
  ),
)

/**
 * The heading and its native button. Your props, events and mixins reach
 * the button. The chevron turns to point up while the panel is open.
 */
export function AccordionTrigger(handle: Handle<AccordionTriggerProps>) {
  return () => {
    let accordion = handle.context.get(Accordion) as AccordionContext | undefined
    let item = getItem(handle, 'AccordionTrigger')
    let { headingLevel, children, mix, ...props } = handle.props
    let Heading = `h${headingLevel ?? accordion?.headingLevel ?? 3}` as 'h3'

    return (
      <Heading data-slot="accordion-header" mix={headerStyles}>
        <button
          data-slot="accordion-trigger"
          {...props}
          // The caller's handlers run first, so they can cancel the click.
          mix={[triggerStyles, mix, disclosureTrigger(item.disclosure)]}
        >
          {children}
          <ChevronDownIcon />
        </button>
      </Heading>
    )
  }
}

const contentStyles = css({
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})

const innerStyles = css({
  paddingBlockEnd: space(2.5),
  '& a': { color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' },
  '& a:hover': { color: 'var(--foreground)' },
  '& p': { margin: 0 },
  '& p:not(:last-child)': { marginBlockEnd: space(4) },
})

/**
 * The panel, a region named by its trigger. It closes and opens like a
 * collapsible's panel: a closed one stays in the document, hidden, and takes
 * hiddenUntilFound from the accordion unless you set it here.
 */
export function AccordionContent(handle: Handle<AccordionContentProps>) {
  return () => {
    let accordion = handle.context.get(Accordion) as AccordionContext | undefined
    let { disclosure } = getItem(handle, 'AccordionContent')
    let { hiddenUntilFound, children, mix, ...props } = handle.props

    return (
      <div
        data-slot="accordion-content"
        role="region"
        aria-labelledby={disclosure.triggerId}
        {...props}
        mix={[
          contentStyles,
          disclosurePanel(disclosure, { hiddenUntilFound: hiddenUntilFound ?? accordion?.hiddenUntilFound }),
          mix,
        ]}
      >
        <div mix={innerStyles}>{children}</div>
      </div>
    )
  }
}

function getItem(handle: { context: { get(type: any): unknown } }, part: string): AccordionItemContext {
  let item = handle.context.get(AccordionItem) as AccordionItemContext | undefined
  if (!item) throw new Error(`${part} must be inside an AccordionItem`)
  return item
}
