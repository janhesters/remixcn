// A client entry of the Questionnaire fixture: a native form with the
// browser's own checks, questionnaire.form({ nativeValidation: true }), and
// email boxes beside required choices and on an optional last question, so
// a picked choice, typed text and a skip each decide what the browser
// checks. It posts to its action. No registry example turns the checks on.
import { clientEntry } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { questionnaire } from '#remixcn/ui/questionnaire.tsx'
import { radio } from '#remixcn/ui/radio-group.tsx'

const outline = button({ variant: 'outline' })

function choice(value: string, text: RemixNode) {
  return (
    <label mix={questionnaire.choice()}>
      <input type="radio" name="contact" value={value} required mix={radio()} />
      <span>{text}</span>
    </label>
  )
}

export const NativeValidationQuestionnaire = clientEntry(
  import.meta.url,
  function NativeValidationQuestionnaire(handle: Handle<{ action: string }>) {
    return () => (
      <questionnaire.Context items={[{ id: 'contact', required: true }, { id: 'copy' }]}>
        <form
          aria-label="Invoice contact"
          action={handle.props.action}
          method="post"
          mix={questionnaire.form({ nativeValidation: true })}
        >
          <questionnaire.Progress />
          <fieldset mix={questionnaire.item({ id: 'contact' })}>
            <legend mix={questionnaire.title()}>How should we reach you about the invoice?</legend>
            <p mix={questionnaire.description()}>Pick one, or type an email address.</p>
            <div mix={questionnaire.choices()}>
              {choice('phone', 'Phone')}
              {choice('post', 'Post')}
              <input
                type="email"
                name="contact"
                aria-label="Email address"
                placeholder="ap@example.com"
                mix={input()}
              />
            </div>
            <questionnaire.Error />
          </fieldset>
          <fieldset mix={questionnaire.item({ id: 'copy' })}>
            <legend mix={questionnaire.title()}>Who else gets a copy?</legend>
            <p mix={questionnaire.description()}>Optional. Skip to send no copy.</p>
            <input type="email" name="copy" aria-label="Copy to" placeholder="cc@example.com" mix={input()} />
            <questionnaire.Error />
          </fieldset>
          <div mix={questionnaire.actions()}>
            <button mix={[outline, questionnaire.previous()]}>Previous</button>
            <button mix={[outline, questionnaire.skip()]}>Skip</button>
            <button mix={[button(), questionnaire.next()]}>Next</button>
            <button mix={[button(), questionnaire.submit()]}>Save contact</button>
          </div>
        </form>
      </questionnaire.Context>
    )
  },
)
