// RemixCN Radio Group: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { MixInput } from 'remix/component'

import { radioGroupMixin, radioMixin } from '#remixcn/lib/radio-group-mixins.ts'
import type { RadioGroupOptions, RadioHost, RadioOptions } from '#remixcn/lib/radio-group-mixins.ts'

export type { RadioGroupOptions, RadioHost, RadioOptions } from '#remixcn/lib/radio-group-mixins.ts'

/**
 * Makes the element you render a radio group, such as `<div role="radiogroup"
 * aria-label="Plan" mix={radioGroup()}>` or a `<fieldset>` with a legend,
 * around native radios that share one name. The browser groups the radios
 * by their name: the arrow keys move the selection, Tab enters at the
 * selected radio, and forms submit and reset the value without JavaScript.
 *
 * It lays the radios out in one column, defaults to role="radiogroup" and
 * data-slot="radio-group", and returns its look's rule first, so a `css()`
 * mixed in after it wins. With `value`, a group its owner controls checks
 * the radio of that value again after each change. With `readOnly`, it keeps
 * the selection once the script runs and says aria-readonly="true": pass
 * `readOnly` to each `radio()` too, so the selection holds before that.
 */
export function radioGroup(options: RadioGroupOptions = {}): MixInput<HTMLElement> {
  return radioGroupMixin(options)
}

/**
 * Gives the native `<input type="radio">` you render shadcn's radio look: a
 * 1rem ring, filled with the primary color and a dot while checked, dimmed
 * while disabled, and with the destructive border while aria-invalid="true".
 * It keeps the native radio, so its label, keys, name, form and validation
 * are the browser's. It adds data-slot="radio-group-item", and type="radio"
 * when the element has none. With `readOnly`, as in a read-only group, a
 * radio that isn't checked stays disabled until its script runs, so the
 * browser can't select it before the group keeps the selection.
 */
export function radio<Host extends RadioHost = HTMLInputElement>(options: RadioOptions = {}): MixInput<Host> {
  return radioMixin<Host>(options)
}
