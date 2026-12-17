// RemixCN ARIA states: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from Base UI (MIT, Copyright (c) 2019 Material-UI SAS) and Remix (MIT, Copyright (c) 2025 Shopify Inc.).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createElement, createMixin, on } from 'remix/component'
import type { MixInput } from 'remix/component'

// Before Remix 3.2, the server writes a boolean attribute as a bare name, so
// aria-invalid={true} becomes aria-invalid="", which ARIA reads as false, and
// false leaves the attribute out. The browser writes "true" or "false" instead.
// ARIA states take the strings, so a control that passes your ARIA props
// through writes them as strings on both, in every Remix 3 release.

/** Returns the props with each boolean aria-* value written as "true" or "false". Other props stay as they are. */
export function ariaStates<P extends object>(props: P): P {
  let result = { ...props } as Record<string, unknown>

  for (let [name, value] of Object.entries(props)) {
    if (name.startsWith('aria-') && typeof value === 'boolean') result[name] = String(value)
  }

  return result as P
}

// Writes only the values ariaStates() changed, so a host without a boolean aria-* prop keeps its props as they are.
const ariaStateStringsMixin = createMixin<HTMLElement>((handle) => (props) => {
  let own = props as Record<string, unknown>
  let changed = Object.entries(ariaStates(own)).filter(([name, value]) => value !== own[name])
  if (changed.length === 0) return handle.element
  return createElement(handle.element, Object.fromEntries(changed))
})

/**
 * Writes each boolean aria-* prop of the element as "true" or "false", as
 * {@link ariaStates} does for props, so aria-invalid={true} reads as invalid
 * in the server's HTML in every Remix 3 release. Put it after the mixins that
 * set ARIA states.
 */
export function ariaStateStrings(): MixInput<HTMLElement> {
  return ariaStateStringsMixin()
}

const disabledUntilRunningMixin = createMixin<HTMLElement>((handle) => {
  // Tasks run only in the browser, after the first commit.
  let running = false

  handle.queueTask(() => {
    running = true
    // An update reads the host's props from when it was asked for, so ask once this flush ends.
    queueMicrotask(() => void handle.update())
  })

  return () => (running ? handle.element : createElement(handle.element, { disabled: true }))
})

/**
 * Keeps a native control disabled until it runs in the browser, inside a
 * client entry, so the server's HTML never shows a button that does nothing.
 * After that, the control follows its own `disabled`.
 */
export function disabledUntilRunning(): MixInput<HTMLElement> {
  return disabledUntilRunningMixin()
}

/** Options of {@link disabledControl}. */
export interface DisabledControlOptions {
  /**
   * Keeps a disabled control focusable once it runs in the browser, so focus
   * stays put while it waits, such as in a loading state. It then renders
   * aria-disabled="true" instead of disabled and cancels its presses. Before
   * that, and on a page that only renders on the server, the control is
   * disabled natively.
   */
  focusableWhenDisabled?: boolean
}

// The elements the disabled attribute disables. Anywhere else, such as on a
// link, only aria-disabled says so.
const disableable = new Set(['button', 'fieldset', 'input', 'optgroup', 'option', 'select', 'textarea'])

// An aria-disabled control stays focusable, so the browser still presses and
// activates it. Cancel the press and the click before the control's own
// handlers run, so it neither submits, resets, follows a link nor calls them,
// as Remix UI's button guards its pointerdown, mousedown and click. The click
// a key or a form's implicit submission sends ends here too, and other keys,
// hover and focus still reach your mixins.
function cancelWhileDisabled(event: Event & { currentTarget: HTMLElement }) {
  if (event.currentTarget.getAttribute('aria-disabled') !== 'true') return
  event.preventDefault()
  event.stopImmediatePropagation()
}

const cancelDisabledPress = [
  on<HTMLElement, 'pointerdown'>('pointerdown', cancelWhileDisabled, true),
  on<HTMLElement, 'mousedown'>('mousedown', cancelWhileDisabled, true),
  on<HTMLElement, 'click'>('click', cancelWhileDisabled, true),
]

const disabledControlMixin = createMixin<HTMLElement, [options?: DisabledControlOptions]>((handle, type) => {
  let nativeDisabled = disableable.has(type)
  // Tasks run only in the browser, after the first commit.
  let running = false
  let focusable = false

  handle.queueTask(() => {
    running = true
    // An update reads the host's props from when it was asked for, so decide once this flush ends,
    // after an owner that re-renders on its own first task, such as one that enables the control.
    queueMicrotask(() => {
      if (focusable) void handle.update()
    })
  })

  return ({ focusableWhenDisabled } = {}, props) => {
    let disabled = Boolean(props.disabled)
    let ariaDisabled = props['aria-disabled'] === true || props['aria-disabled'] === 'true'
    // A disabled control may keep focus with focusableWhenDisabled, or when you mark it aria-disabled yourself.
    focusable = disabled ? Boolean(focusableWhenDisabled) : ariaDisabled
    let keepsFocus = focusable && running

    if (!nativeDisabled) {
      return createElement(handle.element, {
        ...(ariaDisabled ? { 'aria-disabled': 'true' } : null),
      })
    }

    return createElement(handle.element, {
      disabled: (disabled || ariaDisabled) && !keepsFocus,
      ...(keepsFocus || ariaDisabled ? { 'aria-disabled': 'true' } : null),
    })
  }
})

/**
 * Gives a native control, or a link, the disabled behavior of Base UI's
 * button. A control you mark `disabled` stays natively disabled; with
 * `focusableWhenDisabled`, it keeps focus once it runs in the browser, with
 * aria-disabled="true" instead. A control you mark aria-disabled="true"
 * yourself keeps focus too. While it's aria-disabled, its presses and clicks
 * are canceled before its own handlers run, so it never submits, resets or
 * follows its link. Until it runs in the browser, a disabled or aria-disabled
 * control is disabled natively, so it never submits. A link has no native
 * disabled state, so an ordinary link always navigates. It returns its guard
 * first, so put it before your own mixins and it cancels a press before your
 * capturing handlers run too.
 */
export function disabledControl(options: DisabledControlOptions = {}): MixInput<HTMLElement> {
  // Remix runs a mixin's own mix after the element's other mixins, so the guard comes first here, before your capturing handlers.
  return [cancelDisabledPress, disabledControlMixin(options)]
}
