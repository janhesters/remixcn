// RemixCN Toggle mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createElement, createMixin, css, on } from 'remix/component'
import type { MixInput } from 'remix/component'

import { controllable, defineChangeEvent } from '#remixcn/lib/state.ts'
import type { ChangeEventOf, Controllable } from '#remixcn/lib/state.ts'
import { disabledState, invalidBorder, keptRadius, mergeStyles, moreContrast, transition } from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'

export type ToggleVariant = 'default' | 'outline'
export type ToggleSize = 'default' | 'sm' | 'lg'

/** The options of `toggle()`. */
export interface ToggleOptions {
  /** Whether the toggle is pressed, for a toggle you control. Render the new value from ToggleChangeEvent. */
  pressed?: boolean
  /** Whether the toggle starts pressed, for a toggle that keeps its own state (defaults to `false`). */
  defaultPressed?: boolean
  /** The look: transparent by default, or with a border. */
  variant?: ToggleVariant
  /** The height and padding. */
  size?: ToggleSize
}

/**
 * Dispatched on the toggle before its pressed state changes, and bubbles.
 * `pressed` is the next state. Cancel it with `preventDefault()` to keep the
 * current one. It takes the place of Base UI's `onPressedChange`.
 */
export const ToggleChangeEvent = defineChangeEvent('remixcn:toggle-change', (pressed: boolean) => ({ pressed }))
export type ToggleChangeEvent = ChangeEventOf<typeof ToggleChangeEvent>

/** Listens for ToggleChangeEvent on the element it's mixed into, also when it bubbles up from a toggle inside it. */
export const onToggleChange = ToggleChangeEvent.on

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

// The default variant keeps a transparent border, which an invalid toggle and
// forced colors draw. Its padding gives that border's width back, so it's as
// wide as shadcn's, which has none.
const inline = (steps: number) => `calc(var(--spacing) * ${steps} - var(--toggle-edge))`

/** The padding of a toggle's sides, narrower beside an icon marked data-icon="inline-start" or "inline-end". */
export function togglePadding(steps: number, besideIcon: number): Styles {
  return {
    paddingInline: inline(steps),
    '&:where(:has([data-icon="inline-start"]))': { paddingInlineStart: inline(besideIcon) },
    '&:where(:has([data-icon="inline-end"]))': { paddingInlineEnd: inline(besideIcon) },
  }
}

const sizeStyles: Record<ToggleSize, Styles> = {
  default: { height: space(8), minWidth: space(8) },
  sm: {
    height: space(7),
    minWidth: space(7),
    ...togglePadding(2.5, 1.5),
    borderRadius: keptRadius('md', 'min(var(--radius-md), 12px)'),
    fontSize: '0.8rem',
    lineHeight: 'inherit',
    '& svg': { width: '0.875rem', height: '0.875rem' },
  },
  lg: { height: space(9), minWidth: space(9) },
}

const variantStyles: Record<ToggleVariant, Styles> = {
  default: { '--toggle-edge': '1px' },
  outline: {
    '--toggle-edge': '0px',
    borderColor: 'var(--input)',
    // Within :where(), so an invalid toggle keeps its red border while focused.
    '&:where(:focus-visible)': { borderColor: 'var(--ring)' },
  },
}

/**
 * The style object of a toggle in a variant and size, for `css()`. It takes
 * the place of shadcn's `toggleVariants`, so other controls can look like a toggle.
 */
export function toggleStyles({
  variant = 'default',
  size = 'default',
}: { variant?: ToggleVariant; size?: ToggleSize } = {}): Styles {
  return mergeStyles(
    {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: space(1),
      paddingBlock: 0,
      ...togglePadding(2.5, 2),
      whiteSpace: 'nowrap',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'transparent',
      borderRadius: keptRadius('md', 'var(--radius-lg)'),
      backgroundColor: 'transparent',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--text-sm--line-height)',
      fontWeight: 500,
      '& svg': { width: '1rem', height: '1rem', flexShrink: 0, pointerEvents: 'none' },
      '@media (hover: hover)': { '&:hover': { backgroundColor: 'var(--muted)', color: 'var(--foreground)' } },
      // The muted fill alone marks a pressed toggle, as in shadcn. Readers who
      // ask for more contrast also get a bar along its bottom edge.
      '&[aria-pressed="true"]': {
        backgroundColor: 'var(--muted)',
        ...moreContrast({ color: 'var(--foreground)', boxShadow: 'inset 0 -2px 0 0 var(--foreground)' }),
      },
    },
    sizeStyles[size],
    variantStyles[variant],
    invalidBorder,
    disabledState,
    { '&:disabled, &[aria-disabled="true"]': { pointerEvents: 'none' } },
    transition('color', 'background-color', 'border-color', 'box-shadow'),
    {
      // Forced colors drop shadows and backgrounds and draw a backplate behind
      // text, so there a thick bottom border in the system's highlight color
      // marks a pressed toggle.
      '@media (forced-colors: active)': {
        '&[aria-pressed="true"]': { borderColor: 'Highlight', borderBlockEndWidth: '3px' },
      },
    },
  )
}

/**
 * The look of every variant and size in one style object, which the element's
 * data-variant and data-size pick. It's for a part that learns them only as it
 * renders, such as a toggle group's item: one rule can then come before the
 * caller's own `css()`, which wins over it.
 */
export const toggleStylesByData: Styles = mergeStyles(toggleStyles(), {
  '&:where([data-size="sm"])': sizeStyles.sm,
  '&:where([data-size="lg"])': sizeStyles.lg,
  '&:where([data-variant="outline"])': variantStyles.outline,
})

const rules = new Map<string, ReturnType<typeof css>>()

function toggleRule(variant: ToggleVariant, size: ToggleSize) {
  let key = `${variant} ${size}`
  let rule = rules.get(key)
  if (!rule) {
    rule = css(toggleStyles({ variant, size }))
    rules.set(key, rule)
  }
  return rule
}

function isAriaDisabled(value: unknown) {
  return value === true || value === 'true'
}

const slot = attrs({ 'data-slot': 'toggle' })

const toggleBehavior = createMixin<
  HTMLButtonElement,
  [options: Required<Pick<ToggleOptions, 'variant' | 'size'>> & ToggleOptions]
>((handle) => {
  let options: ToggleOptions = {}
  let ariaDisabled = false
  let state: Controllable<boolean> | undefined

  let press = on<HTMLButtonElement, 'click'>('click', (event) => {
    if (event.defaultPrevented || ariaDisabled || !state) return
    state.set(!state.value, event.currentTarget)
  })

  return (next, props) => {
    options = next
    ariaDisabled = isAriaDisabled(props['aria-disabled'])
    state ??= controllable<boolean>({
      value: () => options.pressed,
      defaultValue: next.defaultPressed ?? false,
      change: (pressed) => new ToggleChangeEvent(pressed),
      update: () => void handle.update(),
    })
    let pressed = state.value

    return createElement(handle.element, {
      type: 'button',
      'aria-pressed': pressed ? 'true' : 'false',
      'data-state': pressed ? 'on' : 'off',
      'data-variant': next.variant,
      'data-size': next.size,
      mix: [slot, press],
    })
  }
})

/**
 * Makes the native `<button>` you render a toggle, such as `<button
 * aria-label="Bold" mix={toggle({ defaultPressed: true })}>`: a button that
 * turns on and off, with type="button", so it never submits a form, and a
 * literal aria-pressed="true" or "false", which the server writes too. It
 * adds data-slot="toggle", data-state="on" or "off", data-variant and
 * data-size, and shadcn's look in its variant and size.
 *
 * A press proposes the other state with a bubbling, cancelable
 * ToggleChangeEvent, which `onToggleChange()` listens for. With `pressed`,
 * you control it: it changes only when you render the new value. Otherwise it
 * keeps its own state, starting from `defaultPressed`. A disabled or
 * aria-disabled="true" toggle keeps its state, and so does a press a click
 * handler of yours, earlier in `mix`, cancels with `preventDefault()`.
 *
 * Unlike Remix UI's `toggle()`, which makes a switch, this one is Base UI's
 * Toggle: a pressed button, not a `role="switch"`.
 *
 * It returns the look's rule first, so a `css()` made for your button and
 * mixed in after it wins.
 */
export function toggle({
  variant = 'default',
  size = 'default',
  pressed,
  defaultPressed,
}: ToggleOptions = {}): MixInput<HTMLButtonElement> {
  return [toggleRule(variant, size), toggleBehavior({ variant, size, pressed, defaultPressed })]
}
