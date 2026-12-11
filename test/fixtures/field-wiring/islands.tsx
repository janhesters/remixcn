// The fixture's client entries: fields whose FieldContext links their parts
// on the server and keeps them linked as an error shows and clears in the
// browser. Not examples to copy.
import { clientEntry, css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { FieldContext, fieldControl, fieldDescription, fieldError, fieldLabel } from '#remixcn/lib/field-wiring.tsx'

const stack = css({ display: 'grid', gap: '0.5rem', justifyItems: 'start', maxWidth: '24rem' })

function LateHint(handle: Handle<{ children?: RemixNode }>) {
  return () => <p mix={fieldDescription()}>{handle.props.children}</p>
}

/** An email field that checks its value on Check, and clears the error on Clear. */
export const CheckedEmail = clientEntry(
  import.meta.url,
  function CheckedEmail(handle: Handle<{ initialError?: string }>) {
    let error = handle.props.initialError

    return () => (
      <div data-island="email" mix={stack}>
        <FieldContext id="island-email">
          <label mix={fieldLabel()}>Billing email</label>
          <input name="email" type="email" mix={fieldControl()} />
          <p mix={fieldDescription()}>We send invoices here.</p>
          <LateHint>Only one address.</LateHint>
          {error ? (
            <p key="error" role="alert" mix={fieldError()}>
              {error}
            </p>
          ) : null}
        </FieldContext>
        <button
          type="button"
          mix={on('click', (event) => {
            let input = (event.currentTarget as HTMLElement).parentElement!.querySelector('input')!
            error = input.value.includes('@') ? undefined : 'Enter an email address like name@example.com.'
            void handle.update()
          })}
        >
          Check
        </button>
        <button
          type="button"
          mix={on('click', () => {
            error = undefined
            void handle.update()
          })}
        >
          Clear
        </button>
      </div>
    )
  },
)
