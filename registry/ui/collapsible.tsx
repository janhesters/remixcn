// RemixCN Collapsible: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'

import { disclosurePanel, disclosureTrigger } from '#remixcn/lib/disclosure.ts'
import type { Disclosure } from '#remixcn/lib/disclosure.ts'
import { controllable, defineChangeEvent } from '#remixcn/lib/state.ts'
import type { ChangeEventOf } from '#remixcn/lib/state.ts'

/**
 * Announced from the trigger, or from the panel that find in page matched,
 * before the collapsible opens or closes. It bubbles, and `open` is the next
 * state. Cancel it with `preventDefault()` to keep the current one. It takes
 * the place of shadcn's `onOpenChange`.
 */
export const CollapsibleChangeEvent = defineChangeEvent('remixcn:collapsible-change', (open: boolean) => ({ open }))
export type CollapsibleChangeEvent = ChangeEventOf<typeof CollapsibleChangeEvent>

/** Listens for `CollapsibleChangeEvent` on the element it's mixed into, also as it bubbles from the trigger or panel inside. */
export const onCollapsibleChange = CollapsibleChangeEvent.on

export interface CollapsibleContextProps {
  /** Names the trigger's and panel's ids, `<id>-trigger` and `<id>-panel`. Give one that stays the same on the server and in the browser. */
  id?: string
  /** Whether the panel is open, for a collapsible you control. Update it from `CollapsibleChangeEvent`. */
  open?: boolean
  /** Whether the panel starts open. */
  defaultOpen?: boolean
  /** Disables the trigger, so the panel keeps its state. */
  disabled?: boolean
  children?: RemixNode
}

export interface CollapsiblePanelOptions {
  /** Hides the closed panel with hidden="until-found", so find in page searches and opens it. */
  hiddenUntilFound?: boolean
}

function CollapsibleContext(handle: Handle<CollapsibleContextProps, Disclosure>) {
  let state = controllable({
    value: () => handle.props.open,
    defaultValue: handle.props.defaultOpen ?? false,
    change: (open: boolean) => new CollapsibleChangeEvent(open),
    update: () => void handle.update(),
  })

  return () => {
    let { id = handle.id, disabled = false, children } = handle.props
    handle.context.set({
      open: state.value,
      disabled,
      triggerId: `${id}-trigger`,
      panelId: `${id}-panel`,
      setOpen: state.set,
    })
    return children
  }
}

function getCollapsible(handle: { context: { get(type: any): unknown } }, part: string): Disclosure {
  let disclosure = handle.context.get(CollapsibleContext) as Disclosure | undefined
  if (!disclosure) throw new Error(`collapsible.${part}() must be inside a collapsible.Context`)
  return disclosure
}

const triggerMixin = createMixin<HTMLButtonElement>((handle) => () => (
  <handle.element
    mix={[attrs({ 'data-slot': 'collapsible-trigger' }), disclosureTrigger(getCollapsible(handle, 'trigger'))]}
  />
))

const panelMixin = createMixin<HTMLElement, [options?: CollapsiblePanelOptions]>((handle) => (options) => (
  <handle.element
    mix={[attrs({ 'data-slot': 'collapsible-content' }), disclosurePanel(getCollapsible(handle, 'panel'), options)]}
  />
))

function collapsibleTrigger(): MixInput<HTMLButtonElement> {
  return triggerMixin()
}

function collapsiblePanel(options?: CollapsiblePanelOptions): MixInput<HTMLElement> {
  return panelMixin(options)
}

/** Collapsible's roles, and the Context they share. */
export const collapsible = {
  /**
   * Holds whether the panel is open, for the trigger and panel inside it. It
   * renders nothing: put it around the elements you render.
   */
  Context: CollapsibleContext,
  /**
   * Makes the `<button>` you render the trigger: `type="button"`, so it never
   * submits a form, and `aria-expanded`, with `aria-controls` naming the panel
   * while it's open. A click proposes the other state.
   */
  trigger: collapsibleTrigger,
  /**
   * Makes the element you render the panel. It stays in the document while
   * closed, hidden, and gives focus inside it back to the trigger as it
   * closes. It opens and closes at once. With a transition of your own on its
   * `height`, it grows and shrinks through `--collapsible-panel-height`, and
   * is inert while it closes.
   */
  panel: collapsiblePanel,
}
