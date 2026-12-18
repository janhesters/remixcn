// RemixCN Match fields: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createMixin, on } from 'remix/component'

/** What the browser says by default while the confirmation differs. */
const mismatch = "Passwords don't match."

/** Options of {@link matchFields}. */
export interface MatchFieldsOptions {
  /** The name of the field to repeat, such as `password`. */
  field: string
  /** The name of the field that repeats it, such as `confirm-password`. */
  confirmation: string
  /** What the browser says while they differ. Defaults to "Passwords don't match." */
  message?: string
}

/** A form control the browser validates, found by its name. */
function control(form: HTMLFormElement, name: string) {
  let item = form.elements.namedItem(name)
  return item && 'setCustomValidity' in item ? (item as HTMLInputElement) : null
}

/**
 * Makes the browser refuse the `<form>` you render while its `confirmation`
 * field differs from the `field` it repeats: the confirmation's custom
 * validity says `message`, from the form's first render in the browser and
 * as the reader types, so the browser's own validation shows it. It clears
 * only the message it set: once the fields match, when it's removed, or when
 * it names another confirmation. The server's form keeps its fields' own
 * rules, so check the match on your server too.
 */
export const matchFields = createMixin<HTMLFormElement, [options: MatchFieldsOptions]>((handle) => {
  let form: HTMLFormElement | null = null
  let options: MatchFieldsOptions
  // The confirmation that carries this mixin's message, if any.
  let marked: HTMLInputElement | null = null

  function check() {
    if (!form) return
    let field = control(form, options.field)
    let confirmation = field ? control(form, options.confirmation) : null
    let differs = field && confirmation && confirmation.value !== field.value ? confirmation : null
    if (marked && marked !== differs) marked.setCustomValidity('')
    differs?.setCustomValidity(options.message ?? mismatch)
    marked = differs
  }

  handle.addEventListener('insert', ({ node }) => {
    form = node
    check()
  })
  handle.addEventListener('remove', () => {
    marked?.setCustomValidity('')
    marked = null
    form = null
  })

  return (next) => {
    options = next
    if (form) handle.queueTask(check)
    return <handle.element mix={on('input', check)} />
  }
})
