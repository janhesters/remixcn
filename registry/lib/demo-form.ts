// RemixCN Demo form: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { on } from 'remix/component'
import type { MixInput } from 'remix/component'

/** Options of {@link demoForm}. */
export interface DemoFormOptions {
  /** Your route. With it, the form posts there, and the mixin leaves every submit to the browser. */
  action?: string
  /**
   * Gets what the form would have sent, in place of the request, while it has
   * no `action`: its fields and, when it has a name, the button that submitted it.
   */
  onDemo: (data: FormData) => void
}

/**
 * Makes the `<form>` you render a demo until it has your route: each submit
 * the browser validated goes to `onDemo` with the form's data and sends
 * nothing. With `action`, the form posts natively, also before and without
 * the script. Keep its submit button disabled until the script runs while it
 * has no `action`, such as with `disabledUntilRunning()` from `aria.ts`, so
 * the server's form sends nothing either.
 */
export function demoForm({ action, onDemo }: DemoFormOptions): MixInput<HTMLFormElement> {
  return on<HTMLFormElement, 'submit'>('submit', (event) => {
    if (action) return
    event.preventDefault()
    onDemo(new FormData(event.currentTarget, event.submitter))
  })
}
