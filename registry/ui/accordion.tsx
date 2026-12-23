// RemixCN Accordion: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'

import { disclosurePanel, disclosureTrigger } from '#remixcn/lib/disclosure.ts'
import type { Disclosure } from '#remixcn/lib/disclosure.ts'
import { controllable, createRegistry, defineChangeEvent, registerPart } from '#remixcn/lib/state.ts'
import type { ChangeEventOf, Registry } from '#remixcn/lib/state.ts'
import { disabledState, indicator, keptRadius, mergeStyles, transition } from '#remixcn/lib/styles.ts'

export type AccordionOrientation = 'vertical' | 'horizontal'

/**
 * Announced from the trigger, or the panel find in page matched, before an
 * item opens or closes, and bubbles to the root. `value` lists the open items
 * after it, `item` the one that changes, `open` its next state.
 */
export const AccordionChangeEvent = defineChangeEvent(
  'remixcn:accordion-change',
  (value: string[], item: string, open: boolean) => ({ value, item, open }),
)
export type AccordionChangeEvent = ChangeEventOf<typeof AccordionChangeEvent>

/** Listens for `AccordionChangeEvent`, also as it bubbles from a trigger or panel inside. */
export const onAccordionChange = AccordionChangeEvent.on

export interface AccordionContextProps {
  /** Names the parts' ids, `<id>-<value>-trigger` and `<id>-<value>-panel`. Keep it the same on the server and in the browser. */
  id?: string
  /** The values of the open items, for an accordion you control. Update it from `AccordionChangeEvent`. */
  value?: string[]
  /** The values of the items open at first. */
  defaultValue?: string[]
  /** Lets several items be open at once. Otherwise only the first value counts. */
  multiple?: boolean
  /** Disables every trigger. */
  disabled?: boolean
  /** Marked on the root as `data-orientation` (defaults to `vertical`). It changes no styles or keys. */
  orientation?: AccordionOrientation
  children?: RemixNode
}

export interface AccordionTriggerOptions {
  /** The item this button opens and closes. Leave it out on a native `<summary>`, which the browser opens. */
  value?: string
  /** Disables this item's trigger, so its panel keeps its state. The keyboard still reaches the trigger. */
  disabled?: boolean
}

export interface AccordionPanelOptions {
  /** The item this panel belongs to. Leave it out inside a native `<details>`, which the browser opens. */
  value?: string
  /** Hides the closed panel with hidden="until-found", so find in page searches and opens it. */
  hiddenUntilFound?: boolean
}

interface TriggerPart {
  value: string
  disabled: boolean
}

interface AccordionState {
  value: string[]
  disabled: boolean
  orientation: AccordionOrientation
  baseId: string
  triggers: Registry<TriggerPart>
  toggle(item: string, open: boolean, target: EventTarget): boolean
}

const sameItems = (a: string[], b: string[]) => a.length === b.length && a.every((item, index) => item === b[index])

function AccordionContext(handle: Handle<AccordionContextProps, AccordionState>) {
  let triggers = createRegistry<TriggerPart>({ signal: handle.signal })
  let change = { item: '', open: false }
  let state = controllable<string[]>({
    value: () => handle.props.value,
    defaultValue: handle.props.defaultValue ?? [],
    change: (next) => new AccordionChangeEvent(next, change.item, change.open),
    update: () => void handle.update(),
    equal: sameItems,
  })

  function current() {
    return handle.props.multiple ? state.value : state.value.slice(0, 1)
  }

  function itemDisabled(item: string) {
    return triggers.entries().some((entry) => entry.item.value === item && entry.item.disabled)
  }

  function toggle(item: string, open: boolean, target: EventTarget) {
    if (handle.props.disabled || itemDisabled(item)) return false
    let others = current().filter((value) => value !== item)
    let next = handle.props.multiple ? (open ? [...others, item] : others) : open ? [item] : []
    change = { item, open }
    return state.set(next, target)
  }

  return () => {
    let { id = handle.id, disabled = false, orientation = 'vertical', children } = handle.props
    handle.context.set({ value: current(), disabled, orientation, baseId: id, triggers, toggle })
    return children
  }
}

function getAccordion(handle: { context: { get(type: any): unknown } }, part: string): AccordionState {
  let accordion = handle.context.get(AccordionContext) as AccordionState | undefined
  if (!accordion) throw new Error(`accordion.${part}({ value }) must be inside an accordion.Context`)
  return accordion
}

function itemDisclosure(accordion: AccordionState, value: string, disabled: boolean): Disclosure {
  let id = `${accordion.baseId}-${encodeURIComponent(value)}`
  return {
    open: accordion.value.includes(value),
    disabled: accordion.disabled || disabled,
    triggerId: `${id}-trigger`,
    panelId: `${id}-panel`,
    setOpen: (open, target) => accordion.toggle(value, open, target),
  }
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

// Your own css() on the items renders later, so it wins.
const rootStyles = css({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  '& :where(h1, h2, h3, h4, h5, h6):has(> [data-slot="accordion-trigger"])': { display: 'flex', margin: 0 },
  '& > :where(:not(:first-child, [data-slot="accordion-content"]))': { borderBlockStart: '1px solid var(--border)' },
})

const rootMixin = createMixin<HTMLElement>((handle) => () => {
  let accordion = handle.context.get(AccordionContext) as AccordionState | undefined
  return (
    <handle.element
      mix={[
        rootStyles,
        attrs({
          'data-slot': 'accordion',
          'data-orientation': accordion?.orientation ?? 'vertical',
          'data-disabled': accordion?.disabled ? '' : undefined,
        }),
      ]}
    />
  )
})

const chevronSize = '1rem'

const triggerStyles = css(
  mergeStyles(
    {
      position: 'relative',
      display: 'flex',
      flex: '1 1 0%',
      alignItems: 'flex-start',
      width: '100%',
      minWidth: 0,
      margin: 0,
      paddingBlock: space(2.5),
      paddingInlineStart: 0,
      paddingInlineEnd: `calc(${chevronSize} + ${space(4)})`,
      border: '1px solid transparent',
      borderRadius: keptRadius('md', 'var(--radius-lg)'),
      backgroundColor: 'transparent',
      color: 'inherit',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--text-sm--line-height)',
      fontWeight: 500,
      textAlign: 'start',
      overflowWrap: 'anywhere',
      listStyle: 'none',
      cursor: 'default',
      '&:hover:not(:disabled, [aria-disabled="true"])': { textDecoration: 'underline' },
      '&::-webkit-details-marker': { display: 'none' },
    },
    indicator('chevron', {
      when: '&[aria-expanded="true"], :where(details[open]) > &',
      size: chevronSize,
      color: 'var(--muted-foreground)',
      place: { inlineEnd: '0px' },
    }),
    // The chevron stays beside the first line of a trigger that wraps.
    { '&::after': { insetBlockStart: space(2.5), insetBlockEnd: 'auto', marginBlock: 0 } },
    transition('color', 'background-color', 'border-color'),
    disabledState,
    {
      // Half as strong, a disabled trigger's ring needs the text color to stay visible.
      '&[aria-disabled="true"]:focus-visible': { outlineColor: 'var(--foreground)' },
      // The browser grays out a natively disabled button, but not an aria-disabled one.
      '@media (forced-colors: active)': { '&[aria-disabled="true"]': { color: 'GrayText' } },
    },
  ),
)

const triggerMixin = createMixin<HTMLElement, [options: AccordionTriggerOptions]>((handle) => (options) => {
  let slot = [triggerStyles, attrs({ 'data-slot': 'accordion-trigger' })]
  if (options.value === undefined) return <handle.element mix={slot} />

  let accordion = getAccordion(handle, 'trigger')
  let disabled = options.disabled ?? false
  return (
    <handle.element
      mix={[
        ...slot,
        disclosureTrigger(itemDisclosure(accordion, options.value, disabled)) as MixInput<HTMLElement>,
        registerPart(accordion.triggers, { value: options.value, disabled }),
      ]}
    />
  )
})

// The space under the text is a box of its own, so a closed panel shows none.
const panelStyles = css({
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  transitionProperty: 'height',
  transitionDuration: 'var(--duration-normal)',
  transitionTimingFunction: 'var(--ease-out)',
  '&::after': { content: '""', display: 'block', height: space(2.5) },
  '& a': { color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' },
  '& a:hover': { color: 'var(--foreground)' },
  '& p': { margin: 0 },
  '& p:not(:last-child)': { marginBlockEnd: space(4) },
})

const panelMixin = createMixin<HTMLElement, [options: AccordionPanelOptions]>((handle) => (options) => {
  let slot = [panelStyles, attrs({ 'data-slot': 'accordion-content' })]
  if (options.value === undefined) return <handle.element mix={slot} />

  let disclosure = itemDisclosure(getAccordion(handle, 'panel'), options.value, false)
  return (
    <handle.element
      mix={[
        ...slot,
        attrs({ role: 'region', 'aria-labelledby': disclosure.triggerId }),
        disclosurePanel(disclosure, { hiddenUntilFound: options.hiddenUntilFound }),
      ]}
    />
  )
})

function accordionRoot(): MixInput<HTMLElement> {
  return rootMixin()
}

function accordionTrigger(options: AccordionTriggerOptions = {}): MixInput<HTMLElement> {
  return triggerMixin(options)
}

function accordionPanel(options: AccordionPanelOptions = {}): MixInput<HTMLElement> {
  return panelMixin(options)
}

/** Accordion's roles, and the Context they share. */
export const accordion = {
  /** Holds which items are open, for the triggers and panels inside. It renders nothing. */
  Context: AccordionContext,
  /** Makes your element, such as a `<div>`, a column with a line between items, and renders `data-orientation` and `data-disabled`. */
  root: accordionRoot,
  /**
   * Makes your `<button>`, inside your heading, the trigger of the item `value`
   * names: `type="button"`, `aria-expanded`, and `aria-controls` while open. A
   * click proposes the other state. Without a `value`, it styles a `<summary>`.
   */
  trigger: accordionTrigger,
  /**
   * Makes your element the panel of the item `value` names: a region named by
   * its trigger, kept in the page while closed. Without a `value`, it styles a
   * `<details>`'s content.
   */
  panel: accordionPanel,
}
