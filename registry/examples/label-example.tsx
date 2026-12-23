// RemixCN Label examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// Label examples, after shadcn's Base UI label demos. They need no
// JavaScript except the payment form, whose month and year are Selects.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { checkbox } from '#remixcn/ui/checkbox.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { label } from '#remixcn/ui/label.tsx'
import { select } from '#remixcn/ui/select.tsx'
import { textarea } from '#remixcn/ui/textarea.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const styles = {
  row: css({ display: 'flex', gap: space(2), minWidth: 0 }),
  form: css({ width: 'min(100%, 28rem)' }),
  expiry: css({ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: space(4) }),
  normalWeight: css({ fontWeight: 400 }),
  fixedSize: css({ resize: 'none' }),
  status: css({
    margin: 0,
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    color: 'var(--muted-foreground)',
    // Empty, it takes no room but stays a live region, so its message is announced.
    '&:empty': { position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clipPath: 'inset(50%)' },
  }),
}

/** A checkbox before its label. A click on the label toggles it. */
export function LabelWithCheckbox() {
  return () => (
    <div mix={styles.row}>
      <input type="checkbox" id="label-demo-terms" name="terms" mix={checkbox()} />
      <label for="label-demo-terms" mix={label()}>
        Accept terms and conditions
      </label>
    </div>
  )
}

const months = [
  { label: 'MM', value: null },
  ...Array.from({ length: 12 }, (_, index) => {
    let month = String(index + 1).padStart(2, '0')
    return { label: month, value: month }
  }),
]

const years = [
  { label: 'YYYY', value: null },
  ...['2024', '2025', '2026', '2027', '2028', '2029'].map((year) => ({ label: year, value: year })),
]

/**
 * Labels in a whole form: field.label() names each input, select and textarea, and label() works the same way.
 * The form takes its own submit and says that nothing was sent, without repeating a card detail. The card
 * fields have no name, as upstream's, so no submission carries them, also when the script never runs.
 */
export const LabelInField = clientEntry(import.meta.url, function LabelInField(handle: Handle) {
  let kept = false

  return () => (
    <form
      mix={[
        styles.form,
        on('submit', (event) => {
          event.preventDefault()
          kept = true
          void handle.update()
        }),
      ]}
    >
      <div mix={field.group()}>
        <fieldset mix={field.set()}>
          <legend mix={field.legend()}>Payment Method</legend>
          <p mix={field.description()}>All transactions are secure and encrypted</p>
          <div mix={field.group()}>
            <div mix={field()}>
              <label for="label-checkout-card-name" mix={field.label()}>
                Name on Card
              </label>
              <input id="label-checkout-card-name" placeholder="Evil Rabbit" required mix={input()} />
            </div>
            <div mix={field()}>
              <label for="label-checkout-card-number" mix={field.label()}>
                Card Number
              </label>
              <input
                id="label-checkout-card-number"
                placeholder="1234 5678 9012 3456"
                required
                aria-describedby="label-checkout-card-number-description"
                mix={input()}
              />
              <p id="label-checkout-card-number-description" mix={field.description()}>
                Enter your 16-digit card number
              </p>
            </div>
            <div mix={styles.expiry}>
              <div mix={field()}>
                <label for="label-checkout-exp-month" mix={field.label()}>
                  Month
                </label>
                <select.Context items={months}>
                  <button id="label-checkout-exp-month" mix={select.trigger()}>
                    <span mix={select.value()} />
                  </button>
                  <select.Portal>
                    <div mix={select.content()}>
                      <div mix={select.scrollButton({ direction: 'up' })} />
                      <div mix={select.group()}>
                        {months.map((item) => (
                          <div key={item.label} mix={select.item({ value: item.value })}>
                            {item.label}
                          </div>
                        ))}
                      </div>
                      <div mix={select.scrollButton({ direction: 'down' })} />
                    </div>
                  </select.Portal>
                  <select mix={select.hiddenInput()}>
                    <select.Options />
                  </select>
                </select.Context>
              </div>
              <div mix={field()}>
                <label for="label-checkout-exp-year" mix={field.label()}>
                  Year
                </label>
                <select.Context items={years}>
                  <button id="label-checkout-exp-year" mix={select.trigger()}>
                    <span mix={select.value()} />
                  </button>
                  <select.Portal>
                    <div mix={select.content()}>
                      <div mix={select.scrollButton({ direction: 'up' })} />
                      <div mix={select.group()}>
                        {years.map((item) => (
                          <div key={item.label} mix={select.item({ value: item.value })}>
                            {item.label}
                          </div>
                        ))}
                      </div>
                      <div mix={select.scrollButton({ direction: 'down' })} />
                    </div>
                  </select.Portal>
                  <select mix={select.hiddenInput()}>
                    <select.Options />
                  </select>
                </select.Context>
              </div>
              <div mix={field()}>
                <label for="label-checkout-cvv" mix={field.label()}>
                  CVV
                </label>
                <input id="label-checkout-cvv" placeholder="123" required mix={input()} />
              </div>
            </div>
          </div>
        </fieldset>
        <hr mix={field.separator()} />
        <fieldset mix={field.set()}>
          <legend mix={field.legend()}>Billing Address</legend>
          <p mix={field.description()}>The billing address associated with your payment method</p>
          <div mix={field.group()}>
            <div mix={field({ orientation: 'horizontal' })}>
              <input
                type="checkbox"
                id="label-checkout-same-as-shipping"
                name="same-as-shipping"
                defaultChecked
                mix={checkbox()}
              />
              <label for="label-checkout-same-as-shipping" mix={[field.label(), styles.normalWeight]}>
                Same as shipping address
              </label>
            </div>
          </div>
        </fieldset>
        <fieldset mix={field.set()}>
          <div mix={field.group()}>
            <div mix={field()}>
              <label for="label-checkout-comments" mix={field.label()}>
                Comments
              </label>
              <textarea
                id="label-checkout-comments"
                name="comments"
                placeholder="Add any additional comments"
                mix={[textarea(), styles.fixedSize]}
              />
            </div>
          </div>
        </fieldset>
        <div mix={field({ orientation: 'horizontal' })}>
          <button type="submit" mix={button()}>
            Submit
          </button>
          <button type="button" mix={button({ variant: 'outline' })}>
            Cancel
          </button>
        </div>
        <p role="status" mix={styles.status}>
          {kept ? 'Nothing was sent. This example keeps the payment details on the page.' : ''}
        </p>
      </div>
    </form>
  )
})

/** A checkbox and its label in right-to-left text, in Arabic. */
export function LabelRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  let translations = {
    ar: {
      label: 'قبول الشروط والأحكام',
    },
    he: {
      label: 'קבל תנאים והגבלות',
    },
    en: {
      label: 'Accept terms and conditions',
    },
  }

  return () => {
    let { language = 'ar' } = handle.props
    let text = translations[language]

    return (
      <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={styles.row}>
        <input type="checkbox" id="label-demo-terms-rtl" name="terms" mix={checkbox()} />
        <label for="label-demo-terms-rtl" mix={label()}>
          {text.label}
        </label>
      </div>
    )
  }
}

/** A label above the input it names. */
export function LabelWithInput() {
  return () => (
    <div mix={field()}>
      <label for="label-demo-username" mix={label()}>
        Username
      </label>
      <input
        id="label-demo-username"
        name="username"
        placeholder="ada.lovelace"
        autocomplete="username"
        mix={input()}
      />
    </div>
  )
}

/** A disabled field dims its label with the input. */
export function LabelDisabled() {
  return () => (
    <div mix={field({ disabled: true })}>
      <label for="label-demo-disabled" mix={label()}>
        Workspace
      </label>
      <input id="label-demo-disabled" name="workspace" placeholder="Acme Labs" disabled mix={input()} />
    </div>
  )
}

/** A label above a textarea. */
export function LabelWithTextarea() {
  return () => (
    <div mix={field()}>
      <label for="label-demo-message" mix={label()}>
        Message
      </label>
      <textarea id="label-demo-message" name="message" placeholder="Thanks for your order." mix={textarea()} />
    </div>
  )
}
