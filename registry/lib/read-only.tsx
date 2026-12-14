// RemixCN Read only: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createMixin } from 'remix/component'
import type { Props } from 'remix/component'

/**
 * Keeps a native checkbox or switch you render read-only, as Checkbox's and
 * Switch's `readOnly` option does: clicks, its label and Space change nothing
 * and fire no `change` event, while it stays focusable and says
 * `aria-readonly="true"` and `data-readonly`. Browsers ignore `readonly` on a
 * checkbox, so it cancels the click those all send, and the browser puts the
 * old state back. Nothing cancels them before the browser runs the mixin, so
 * until then the server renders the input disabled. A disabled input submits
 * nothing, so render its value in a hidden input beside it. `disabled` wins
 * when both are set, and `false` leaves the input as it is.
 */
export const readOnlyCheck = createMixin<HTMLInputElement, [readOnly: boolean], Props<'input'>>((handle) => {
  let running = false
  let readOnlyNow = false

  handle.addEventListener('insert', (event) => {
    event.node.addEventListener(
      'click',
      (click) => {
        if (readOnlyNow) click.preventDefault()
      },
      { signal: handle.signal },
    )
    running = true
    void handle.update()
  })

  return (readOnly, props) => {
    readOnlyNow = readOnly && !props.disabled
    if (!readOnlyNow) return handle.element
    return <handle.element disabled={running ? undefined : true} aria-readonly="true" data-readonly="" />
  }
})
