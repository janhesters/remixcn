// RemixCN Checkbox: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { readOnlyCheck } from '#remixcn/lib/read-only.tsx'
import {
  checkedInCard,
  indicator,
  invalidChecked,
  invalidState,
  keptRadius,
  mergeStyles,
  pressArea,
  transition,
} from '#remixcn/lib/styles.ts'
import { uncheckedEntry } from '#remixcn/lib/unchecked-value.ts'

export interface CheckboxOptions {
  /**
   * Shows the mixed state, such as a "select all" box over a partial
   * selection. It changes what the box shows and what assistive technology
   * announces, not what the form submits: that still follows `checked`.
   * Leave it out to keep a mixed state your own code sets.
   */
  indeterminate?: boolean
  /**
   * Keeps the box's state as it is: clicks, its label and Space change
   * nothing and fire no `change` event. It stays focusable and is announced
   * as read-only. Until the browser runs it, and outside a client entry, the
   * server renders the box disabled, so nothing can change it before then.
   * A disabled box submits nothing, so give the name to a hidden input you
   * render beside it, with the box's value while it's checked, and leave the
   * box without a name. `disabled` wins when both are set.
   */
  readOnly?: boolean
  /**
   * The value the form submits under the box's name while it's unchecked, as
   * Base UI's `uncheckedValue` does. A native box submits nothing then, so
   * without it your action can't tell an unchecked box from a missing one.
   * An empty string is a value too. The box's checked state when the form
   * submits decides, and the usual rules apply: a disabled or unnamed box
   * submits nothing either way. It runs in the browser only.
   */
  uncheckedValue?: string
}

// The input is the box, and draws its check and mixed-state minus in its own
// ::after, while its ::before widens the area that takes a press. It stays a
// native checkbox, so labels, Space, forms, reset and validation work without
// JavaScript. A read-only box that the server renders
// disabled keeps the enabled look.
const boxRule = css(
  mergeStyles(
    {
      appearance: 'none',
      display: 'inline-block',
      flexShrink: 0,
      verticalAlign: 'middle',
      width: '1rem',
      height: '1rem',
      margin: 0,
      padding: 0,
      border: '1px solid var(--input)',
      borderRadius: keptRadius('md', '4px'),
      backgroundColor: 'light-dark(transparent, color-mix(in oklch, var(--input) 30%, transparent))',
      color: 'var(--primary-foreground)',
      '&:is(:checked, :indeterminate)': { backgroundColor: 'var(--primary)', borderColor: 'var(--primary)' },
      '&:focus-visible': { borderColor: 'var(--ring)' },
      '&:disabled:not([data-readonly]), &[aria-disabled="true"]': { cursor: 'default', opacity: 0.5 },
    },
    pressArea,
    checkedInCard,
    invalidState,
    invalidChecked,
    transition('background-color', 'border-color'),
    indicator('check', { when: '&:checked' }),
    indicator('minus', { when: '&:indeterminate' }),
    // Forced colors draw the system's own checkbox, mixed state included.
    {
      '@media (forced-colors: active)': {
        appearance: 'auto',
        '&::after, &:checked::after, &:indeterminate::after': { content: 'none' },
      },
    },
  ),
)

// HTML has an indeterminate property but no attribute, so the server renders
// the checked value and the browser adds the mixed state once it runs.
const mixedState = createMixin<HTMLInputElement, [indeterminate: boolean | undefined]>(
  (handle) => (indeterminate) => {
    if (indeterminate === undefined) return handle.element
    handle.queueTask((input) => {
      input.indeterminate = indeterminate
    })
    return handle.element
  },
  { ssr: false },
)

/**
 * Gives the native checkbox you render shadcn's look, with its check and
 * mixed-state minus, and data-slot="checkbox", such as
 * `<label><input type="checkbox" name="terms" mix={checkbox()} /> Accept the terms</label>`.
 * Its name, value, checked state, required, disabled, reset and validation
 * stay the browser's own, and so do its label and Space. The options add the
 * mixed state, a read-only box and the value it submits while unchecked. Your
 * own attributes, events and mixins stay as they are.
 */
export function checkbox({
  indeterminate,
  readOnly = false,
  uncheckedValue,
}: CheckboxOptions = {}): MixInput<HTMLInputElement> {
  return [
    boxRule,
    attrs({ 'data-slot': 'checkbox' }),
    uncheckedEntry(uncheckedValue),
    mixedState(indeterminate),
    readOnlyCheck(readOnly),
  ]
}
