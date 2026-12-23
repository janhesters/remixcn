// RemixCN Textarea examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { field } from '#remixcn/ui/field.tsx'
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
    <div mix={field()}>
      <label for="textarea-message" mix={field.label()}>
        Message
      </label>
      <p id="textarea-message-hint" mix={field.description()}>
        Enter your message below.
      </p>
      <textarea
        id="textarea-message"
        name="message"
        placeholder="Type your message here."
        aria-describedby="textarea-message-hint"
        mix={textarea()}
      />
    </div>
  )
}

/** A disabled textarea is skipped by the keyboard and left out of the form. */
export function TextareaDisabled() {
  return () => (
    <div mix={field({ disabled: true })}>
      <label for="textarea-demo-disabled" mix={field.label()}>
        Message
      </label>
      <textarea
        id="textarea-demo-disabled"
        name="message"
        placeholder="Type your message here."
        disabled
        mix={textarea()}
      />
    </div>
  )
}

/** An invalid textarea in its invalid field, with a description that says what's wrong. */
export function TextareaInvalid() {
  return () => (
    <div mix={field({ invalid: true })}>
      <label for="textarea-invalid" mix={field.label()}>
        Message
      </label>
      <textarea
        id="textarea-invalid"
        name="message"
        placeholder="Type your message here."
        aria-invalid={true}
        aria-describedby="textarea-invalid-hint"
        mix={textarea()}
      />
      <p id="textarea-invalid-hint" mix={field.description()}>
        Please enter a valid message.
      </p>
    </div>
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
export function TextareaRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  let translations = {
    ar: {
      placeholder: 'تعليقاتك تساعدنا على التحسين...',
      label: 'التعليقات',
      description: 'شاركنا أفكارك حول خدمتنا.',
    },
    he: {
      placeholder: 'המשוב שלך עוזר לנו להשתפר...',
      label: 'משוב',
      description: 'שתף את מחשבותיך על השירות שלנו.',
    },
    en: {
      placeholder: 'Your feedback helps us improve...',
      label: 'Feedback',
      description: 'Share your thoughts about our service.',
    },
  }

  return () => {
    let { language = 'ar' } = handle.props
    let text = translations[language]

    return (
      <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={field()}>
        <label for="textarea-rtl-feedback" mix={field.label()}>
          {text.label}
        </label>
        <textarea
          id="textarea-rtl-feedback"
          name="feedback"
          placeholder={text.placeholder}
          rows={4}
          aria-describedby="textarea-rtl-feedback-hint"
          mix={textarea()}
        />
        <p id="textarea-rtl-feedback-hint" mix={field.description()}>
          {text.description}
        </p>
      </div>
    )
  }
}

/** A label above six rows. */
export function TextareaWithLabel() {
  return () => (
    <div mix={field()}>
      <label for="textarea-demo-message" mix={field.label()}>
        Message
      </label>
      <textarea
        id="textarea-demo-message"
        name="message"
        placeholder="Type your message here."
        rows={6}
        mix={textarea()}
      />
    </div>
  )
}

/** A description under the textarea, which its aria-describedby names. */
export function TextareaWithDescription() {
  return () => (
    <div mix={field()}>
      <label for="textarea-demo-note" mix={field.label()}>
        Note on the invoice
      </label>
      <textarea
        id="textarea-demo-note"
        name="note"
        placeholder="Thanks for your order."
        rows={6}
        maxLength={500}
        aria-describedby="textarea-demo-note-hint"
        mix={textarea()}
      />
      <p id="textarea-demo-note-hint" mix={field.description()}>
        Up to 500 characters, printed under the total.
      </p>
    </div>
  )
}
