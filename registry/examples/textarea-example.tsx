// RemixCN Textarea examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { Field, FieldDescription, FieldLabel } from '#remixcn/ui/field.tsx'
import { textarea } from '#remixcn/ui/textarea.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', width: '100%', gap: space(2) })

/** A textarea that grows with its text where the browser supports it. */
export function TextareaBasic() {
  return () => <textarea name="message" aria-label="Message" placeholder="Type your message here." mix={textarea()} />
}

/** A label, a description and the textarea, as a field lays them out. */
export function TextareaField() {
  return () => (
    <Field>
      <FieldLabel for="textarea-message">Message</FieldLabel>
      <FieldDescription id="textarea-message-hint">Enter your message below.</FieldDescription>
      <textarea
        id="textarea-message"
        name="message"
        placeholder="Type your message here."
        aria-describedby="textarea-message-hint"
        mix={textarea()}
      />
    </Field>
  )
}

/** A disabled textarea is skipped by the keyboard and left out of the form. */
export function TextareaDisabled() {
  return () => (
    <Field disabled>
      <FieldLabel for="textarea-demo-disabled">Message</FieldLabel>
      <textarea
        id="textarea-demo-disabled"
        name="message"
        placeholder="Type your message here."
        disabled
        mix={textarea()}
      />
    </Field>
  )
}

/** An invalid textarea in its invalid field, with a description that says what's wrong. */
export function TextareaInvalid() {
  return () => (
    <Field invalid>
      <FieldLabel for="textarea-invalid">Message</FieldLabel>
      <textarea
        id="textarea-invalid"
        name="message"
        placeholder="Type your message here."
        aria-invalid={true}
        aria-describedby="textarea-invalid-hint"
        mix={textarea()}
      />
      <FieldDescription id="textarea-invalid-hint">Please enter a valid message.</FieldDescription>
    </Field>
  )
}

/** A textarea with its button below it. */
export function TextareaButton() {
  return () => (
    <div mix={stackStyles}>
      <textarea name="message" aria-label="Message" placeholder="Type your message here." mix={textarea()} />
      <button mix={button()}>Send message</button>
    </div>
  )
}

/** A field in Arabic, right to left. */
export function TextareaRtl() {
  return () => (
    <Field dir="rtl" lang="ar">
      <FieldLabel for="textarea-rtl-feedback">التعليقات</FieldLabel>
      <textarea
        id="textarea-rtl-feedback"
        name="feedback"
        placeholder="تعليقاتك تساعدنا على التحسين..."
        rows={4}
        aria-describedby="textarea-rtl-feedback-hint"
        mix={textarea()}
      />
      <FieldDescription id="textarea-rtl-feedback-hint">شاركنا أفكارك حول خدمتنا.</FieldDescription>
    </Field>
  )
}

/** A label above six rows. */
export function TextareaWithLabel() {
  return () => (
    <Field>
      <FieldLabel for="textarea-demo-message">Message</FieldLabel>
      <textarea
        id="textarea-demo-message"
        name="message"
        placeholder="Type your message here."
        rows={6}
        mix={textarea()}
      />
    </Field>
  )
}

/** A description under the textarea, which its aria-describedby names. */
export function TextareaWithDescription() {
  return () => (
    <Field>
      <FieldLabel for="textarea-demo-note">Note on the invoice</FieldLabel>
      <textarea
        id="textarea-demo-note"
        name="note"
        placeholder="Thanks for your order."
        rows={6}
        maxLength={500}
        aria-describedby="textarea-demo-note-hint"
        mix={textarea()}
      />
      <FieldDescription id="textarea-demo-note-hint">Up to 500 characters, printed under the total.</FieldDescription>
    </Field>
  )
}
