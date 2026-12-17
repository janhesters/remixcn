// RemixCN Toggle Group mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createElement, createMixin, css, on } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'

import { rovingFocus } from '#remixcn/lib/composite.ts'
import { controllable, defineChangeEvent } from '#remixcn/lib/state.ts'
import type { ChangeEventOf, Controllable } from '#remixcn/lib/state.ts'
import { keptRadius, mergeStyles } from '#remixcn/lib/styles.ts'
import { toggleStyles } from '#remixcn/lib/toggle-mixins.ts'
import type { ToggleSize, ToggleVariant } from '#remixcn/lib/toggle-mixins.ts'

/** Whether one item at a time stays pressed, or several. */
export type ToggleGroupType = 'single' | 'multiple'

/** Which arrow keys move between the items: left and right, or up and down. */
export type ToggleGroupOrientation = 'horizontal' | 'vertical'

export interface ToggleGroupContextProps {
  /** `single`, the default, releases the other items when one is pressed; `multiple` lets several stay pressed. */
  type?: ToggleGroupType
  /** The values of the pressed items, for a group you control. Render the new value from ToggleGroupChangeEvent. */
  value?: string[]
  /** The values of the items pressed at first, for a group that keeps its own value (defaults to `[]`). */
  defaultValue?: string[]
  /** Disables every item. */
  disabled?: boolean
  /** Which arrow keys move between the items (defaults to `horizontal`). */
  orientation?: ToggleGroupOrientation
  /** Whether the arrow keys wrap from the last item to the first (defaults to `true`). */
  loopFocus?: boolean
  /** The variant of every item. Without one, each item keeps its own. */
  variant?: ToggleVariant
  /** The size of every item. Without one, each item keeps its own. */
  size?: ToggleSize
  /** The gap between the items in spacing steps (defaults to `2`). `0` joins them into one bar. */
  spacing?: number
  children?: RemixNode
}

/** The options of `toggleGroup.item()`. */
export interface ToggleGroupItemOptions {
  /** Identifies the item in the group's value. */
  value: string
  /** The item's variant, unless the group sets one. */
  variant?: ToggleVariant
  /** The item's size, unless the group sets one. */
  size?: ToggleSize
}

/**
 * Dispatched on the pressed item before the group's value changes, and
 * bubbles through the group's root. `value` is the next value. Cancel it with
 * `preventDefault()` to keep the current one. It takes the place of Base UI's
 * `onValueChange`.
 */
export const ToggleGroupChangeEvent = defineChangeEvent('remixcn:toggle-group-change', (value: string[]) => ({
  value,
}))
export type ToggleGroupChangeEvent = ChangeEventOf<typeof ToggleGroupChangeEvent>

/** Listens for ToggleGroupChangeEvent on the element it's mixed into, such as the group's root. */
export const onToggleGroupChange = ToggleGroupChangeEvent.on

/** What toggleGroup.Context shares with its root and items. */
export interface ToggleGroupState {
  readonly value: readonly string[]
  readonly type: ToggleGroupType
  readonly disabled: boolean
  readonly orientation: ToggleGroupOrientation
  readonly loopFocus: boolean
  readonly variant?: ToggleVariant
  readonly size?: ToggleSize
  readonly spacing: number
  /** Proposes pressing or releasing `item`, announced from `target`. Returns whether the change was accepted. */
  toggle(item: string, target: EventTarget): boolean
}

function sameValues(a: readonly string[], b: readonly string[]) {
  return a.length === b.length && a.every((value, index) => value === b[index])
}

/** Holds the value, mode and look a toggle group's root and items share. It renders no element. */
function ToggleGroupContext(handle: Handle<ToggleGroupContextProps, ToggleGroupState>) {
  let value: Controllable<string[]> = controllable<string[]>({
    value: () => handle.props.value,
    defaultValue: handle.props.defaultValue ?? [],
    change: (next) => new ToggleGroupChangeEvent(next),
    update: () => {
      if (!handle.signal.aborted) void handle.update()
    },
    equal: sameValues,
  })

  let state: ToggleGroupState = {
    get value() {
      return value.value
    },
    get type() {
      return handle.props.type ?? 'single'
    },
    get disabled() {
      return handle.props.disabled ?? false
    },
    get orientation() {
      return handle.props.orientation ?? 'horizontal'
    },
    get loopFocus() {
      return handle.props.loopFocus ?? true
    },
    get variant() {
      return handle.props.variant
    },
    get size() {
      return handle.props.size
    },
    get spacing() {
      return handle.props.spacing ?? 2
    },
    toggle(item, target) {
      if (state.disabled) return false
      let current = value.value
      let pressed = current.includes(item)
      let next =
        state.type === 'multiple'
          ? pressed
            ? current.filter((other) => other !== item)
            : [...current, item]
          : pressed
            ? []
            : [item]
      return value.set(next, target)
    },
  }

  handle.context.set(state)

  return () => handle.props.children
}

interface ContextReader {
  readonly context: { get(component: any): unknown }
}

function getState(handle: ContextReader, part: string) {
  let state = handle.context.get(ToggleGroupContext) as ToggleGroupState | undefined
  if (!state) throw new Error(`${part} must sit inside toggleGroup.Context`)
  return state
}

function isAriaDisabled(value: unknown) {
  return value === true || value === 'true'
}

const rootRule = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  width: 'fit-content',
  maxWidth: '100%',
  gap: 'calc(var(--spacing) * var(--gap))',
  borderRadius: keptRadius('md', 'var(--radius-lg)'),
  '&:where([data-orientation="vertical"])': { flexDirection: 'column', flexWrap: 'nowrap', alignItems: 'stretch' },
  '&[data-spacing="0"][data-variant="outline"]': { boxShadow: 'var(--shadow-xs)' },
})

const gapRules = new Map<number, ReturnType<typeof css>>()

function gapRule(spacing: number) {
  let rule = gapRules.get(spacing)
  if (!rule) {
    rule = css({ '--gap': String(spacing) })
    gapRules.set(spacing, rule)
  }
  return rule
}

const rootDefaults = attrs({ role: 'group', 'data-slot': 'toggle-group' })

const rootBehavior = createMixin<HTMLElement>((handle) => () => {
  let state = getState(handle, 'toggleGroup.root()')
  let { orientation, spacing, variant, size } = state

  return createElement(handle.element, {
    'data-orientation': orientation,
    'data-spacing': spacing,
    'data-variant': variant,
    'data-size': size,
    'data-multiple': state.type === 'multiple' ? '' : undefined,
    'data-disabled': state.disabled ? '' : undefined,
    mix: [
      rootDefaults,
      gapRule(spacing),
      // One tab stop, the arrow keys, Home and End, from the shared helper.
      // Before the browser runs it, every item stays in the tab order.
      rovingFocus({ items: '[data-slot="toggle-group-item"]', orientation, loop: state.loopFocus }),
    ],
  })
})

/**
 * Makes the element you render, usually a `<div>`, the toggle group's root:
 * role="group" unless you give it another role, data-slot="toggle-group",
 * its orientation, spacing, variant and size as data attributes, and the
 * layout of a row or column of toggles. Once it runs in the browser, it's one
 * tab stop: the arrow keys of its orientation, Home and End move between its
 * items, mirrored in right-to-left text. Name it with aria-label or
 * aria-labelledby.
 */
function root(): MixInput<HTMLElement> {
  return [rootRule, rootBehavior()]
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const radius = keptRadius('md', 'var(--radius-lg)')

// With spacing 0 the items join into one bar: only the outer corners stay
// round, and outline items share their borders. Logical corners and borders
// keep the bar right in right-to-left text.
const joinedStyles = {
  position: 'relative',
  flexShrink: 0,
  '&:focus-visible': { zIndex: 1 },
  '&[data-spacing="0"]': { borderRadius: 0, paddingInline: space(2) },
  '&[data-spacing="0"]:not([aria-pressed="true"])': { boxShadow: 'none' },
  '&[data-spacing="0"][data-orientation="horizontal"]:first-child': {
    borderStartStartRadius: radius,
    borderEndStartRadius: radius,
  },
  '&[data-spacing="0"][data-orientation="horizontal"]:last-child': {
    borderStartEndRadius: radius,
    borderEndEndRadius: radius,
  },
  '&[data-spacing="0"][data-orientation="vertical"]:first-child': {
    borderStartStartRadius: radius,
    borderStartEndRadius: radius,
  },
  '&[data-spacing="0"][data-orientation="vertical"]:last-child': {
    borderEndStartRadius: radius,
    borderEndEndRadius: radius,
  },
  '&[data-spacing="0"][data-variant="outline"][data-orientation="horizontal"]:not(:first-child)': {
    borderInlineStartWidth: 0,
  },
  '&[data-spacing="0"][data-variant="outline"][data-orientation="vertical"]:not(:first-child)': {
    borderBlockStartWidth: 0,
  },
}

const itemRules = new Map<string, ReturnType<typeof css>>()

function itemRule(variant: ToggleVariant, size: ToggleSize) {
  let key = `${variant} ${size}`
  let rule = itemRules.get(key)
  if (!rule) {
    rule = css(mergeStyles(toggleStyles({ variant, size }), joinedStyles))
    itemRules.set(key, rule)
  }
  return rule
}

// The group's variant and size win over the item's own, and only a mixin can read the group.
const itemLook = createMixin<HTMLButtonElement, [options: ToggleGroupItemOptions]>((handle) => (options) => {
  let state = getState(handle, 'toggleGroup.item()')
  let variant = state.variant ?? options.variant ?? 'default'
  let size = state.size ?? options.size ?? 'default'
  return createElement(handle.element, { mix: itemRule(variant, size) })
})

const itemSlot = attrs({ 'data-slot': 'toggle-group-item' })

const itemBehavior = createMixin<HTMLButtonElement, [options: ToggleGroupItemOptions]>((handle) => {
  let current: ToggleGroupItemOptions
  let ariaDisabled = false

  let press = on<HTMLButtonElement, 'click'>('click', (event) => {
    if (event.defaultPrevented || ariaDisabled) return
    getState(handle, 'toggleGroup.item()').toggle(current.value, event.currentTarget)
  })

  return (options, props) => {
    current = options
    ariaDisabled = isAriaDisabled(props['aria-disabled'])
    let state = getState(handle, 'toggleGroup.item()')
    let pressed = state.value.includes(options.value)

    return createElement(handle.element, {
      type: 'button',
      value: options.value,
      'aria-pressed': pressed ? 'true' : 'false',
      'data-state': pressed ? 'on' : 'off',
      'data-variant': state.variant ?? options.variant ?? 'default',
      'data-size': state.size ?? options.size ?? 'default',
      'data-spacing': state.spacing,
      'data-orientation': state.orientation,
      ...(state.disabled ? { disabled: true } : null),
      mix: [itemSlot, press],
    })
  }
})

/**
 * Makes the native `<button>` you render one toggle of the group, which
 * `value` identifies in the group's value. It gets type="button", the value,
 * and a literal aria-pressed="true" or "false", which the server writes too,
 * with the look of a toggle in the group's variant and size, else its own. A
 * press proposes the group's next value with ToggleGroupChangeEvent. A
 * disabled or aria-disabled="true" item, or one in a disabled group, keeps
 * its state, and so does a press a click handler of yours, earlier in `mix`,
 * cancels with `preventDefault()`.
 */
function item(options: ToggleGroupItemOptions): MixInput<HTMLButtonElement> {
  return [itemLook(options), itemBehavior(options)]
}

/**
 * Toggle Group's Context and role mixins. `toggleGroup.Context` holds the
 * value, the single or multiple mode, the orientation and the look its parts
 * share; `toggleGroup.root()` makes the element around the items the group,
 * and `toggleGroup.item({ value })` makes each `<button>` one of its toggles.
 */
export const toggleGroup = {
  Context: ToggleGroupContext,
  root,
  item,
}
