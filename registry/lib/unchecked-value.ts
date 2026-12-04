// RemixCN Unchecked value: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createMixin } from 'remix/component'
import type { MixinFactory } from 'remix/component'

// A form builds its entries, for a submission or for new FormData(form), and
// then fires formdata with them, so the box's state at that moment decides:
// a reset, a controlled update or a script that set checked needs no sync.
// The off entry follows the rules that would have sent the checked one: the
// box's form owner, also through the form attribute, a name that isn't empty,
// and no disabled box, also inside a disabled fieldset. A blocked submission
// builds no entries, so validation still stops it. The entry comes after the
// form's other entries, and the other entries under the same name stay.

/**
 * Adds `value()` under the box's name to the entries its form builds while the
 * box is unchecked, named, enabled and `value()` isn't undefined, until
 * `signal` aborts. An empty string is a value too.
 */
export function addUncheckedEntry(
  input: HTMLInputElement,
  value: () => string | undefined,
  signal?: AbortSignal,
): void {
  input.ownerDocument.addEventListener(
    'formdata',
    (event) => {
      let entry = value()
      if (entry === undefined || event.target !== input.form) return
      if (input.checked || input.name === '' || input.matches(':disabled')) return
      event.formData.append(input.name, entry)
    },
    { capture: true, signal },
  )
}

/**
 * Submits `value` under the box's name while it's unchecked, as a native box
 * submits its own value while checked. `undefined` submits nothing, as usual.
 * It runs in the browser only.
 */
export const uncheckedEntry: MixinFactory<HTMLInputElement, [value: string | undefined]> = createMixin<
  HTMLInputElement,
  [value: string | undefined]
>(
  (handle) => {
    let current: string | undefined

    handle.addEventListener('insert', (event) => {
      addUncheckedEntry(event.node, () => current, handle.signal)
    })

    return (value) => {
      current = value
      return handle.element
    }
  },
  { ssr: false },
)
