// RemixCN Native Select: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { MixInput } from 'remix/component'

import { nativeSelectMixin, nativeSelectOptionMixin } from '#remixcn/lib/native-select-mixin.ts'
import type { NativeSelectOptionOptions, NativeSelectOptions } from '#remixcn/lib/native-select-mixin.ts'

export type {
  NativeSelectOptionOptions,
  NativeSelectOptions,
  NativeSelectSize,
} from '#remixcn/lib/native-select-mixin.ts'

/**
 * Gives the native `<select>` you render shadcn's native select look, its
 * chevron, data-slot="native-select" and data-size, such as
 * `<select name="status" mix={nativeSelect({ size: 'sm' })}>`. Your
 * `<option>` and `<optgroup>` elements stay plain, and every native
 * attribute stays yours: name, multiple, required, disabled, autocomplete,
 * form and the rest. So the browser draws the list, on touch screens too,
 * and submits, validates and resets the select, also before any script runs.
 * A boolean aria-* state, such as aria-invalid={true}, is written as "true"
 * or "false".
 *
 * Mark the option a form starts on with `nativeSelect.option({ selected })`.
 * For a select whose owner controls the choice, pass `value` on the select.
 *
 * Remix orders each `css()` rule by where the page first renders it. A rule
 * made for your select and mixed in after `nativeSelect()` first renders
 * after the look's, so it wins, but a rule that another element rendered
 * first loses. To change the look for sure, use the style attribute, a rule
 * in `@layer app`, or a token such as `--input`.
 */
function select({ size = 'default' }: NativeSelectOptions = {}): MixInput<HTMLElement> {
  return nativeSelectMixin({ size })
}

/**
 * Marks the `<option>` a form starts on when `selected` is true, such as
 * `<option value="ch" mix={nativeSelect.option({ selected: true })}>`. The
 * server writes `selected`, so the browser shows, submits and resets to it
 * without JavaScript, on every Remix 3 release. Once the script runs, it moves
 * only the form's reset default: a choice made before the script ran stays,
 * and a later render, such as a refused form's values, becomes what a reset
 * returns to.
 */
function option({ selected = false }: NativeSelectOptionOptions = {}): MixInput<HTMLOptionElement> {
  return nativeSelectOptionMixin({ selected })
}

/**
 * Native selects you render, with shadcn's look: `nativeSelect()` on the
 * `<select>`, and `nativeSelect.option()` on the option a form starts on.
 */
export const nativeSelect = Object.assign(select, {
  option,
})
