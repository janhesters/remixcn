// The Field states the browser tests check: each control with a label, a
// description before or after it, required, invalid and disabled, beside
// its label, as a choice card and in a field set. They were the Field page's
// examples until #247 matched those to shadcn's; the tests keep them here.
import { clientEntry, css } from 'remix/component'

import { badge } from '#remixcn/ui/badge.tsx'
import { checkbox } from '#remixcn/ui/checkbox.tsx'
import { field, FieldError } from '#remixcn/ui/field.tsx'
import { nativeSelect } from '#remixcn/ui/native-select.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { radio, radioGroup } from '#remixcn/ui/radio-group.tsx'
import { slider } from '#remixcn/ui/slider.tsx'
import { switchControl } from '#remixcn/ui/switch.tsx'
import { textarea } from '#remixcn/ui/textarea.tsx'

const requiredStyles = css({ color: 'var(--destructive)' })
const endStyles = css({ marginInlineStart: 'auto' })

/** Labels, descriptions before or after the input, required, disabled and invalid inputs. */
export function FieldInputs() {
  return () => (
    <div mix={field.group()}>
      <div mix={field()}>
        <label for="field-demo-basic" mix={field.label()}>
          Company name
        </label>
        <input id="field-demo-basic" name="company" placeholder="Acme Labs" autocomplete="organization" mix={input()} />
      </div>
      <div mix={field()}>
        <label for="field-demo-username" mix={field.label()}>
          Username
        </label>
        <input id="field-demo-username" name="username" aria-describedby="field-demo-username-hint" mix={input()} />
        <p id="field-demo-username-hint" mix={field.description()}>
          Your teammates see it on shared invoices.
        </p>
      </div>
      <div mix={field()}>
        <label for="field-demo-email" mix={field.label()}>
          Email address
        </label>
        <p id="field-demo-email-hint" mix={field.description()}>
          We never share your email.
        </p>
        <input
          id="field-demo-email"
          name="email"
          type="email"
          placeholder="ada@example.com"
          aria-describedby="field-demo-email-hint"
          mix={input()}
        />
      </div>
      <div mix={field()}>
        <label for="field-demo-required" mix={field.label()}>
          VAT number
          <span aria-hidden="true" mix={requiredStyles}>
            *
          </span>
        </label>
        <input id="field-demo-required" name="vat" required aria-describedby="field-demo-required-hint" mix={input()} />
        <p id="field-demo-required-hint" mix={field.description()}>
          Required for invoices to companies.
        </p>
      </div>
      <div mix={field()}>
        <label for="field-demo-badge" mix={field.label()}>
          Reference
          <span mix={[badge({ variant: 'secondary' }), endStyles]}>Recommended</span>
        </label>
        <input id="field-demo-badge" name="reference" placeholder="PO-1234" mix={input()} />
      </div>
      <div mix={field({ invalid: true })}>
        <label for="field-demo-invalid" mix={field.label()}>
          IBAN
        </label>
        <input
          id="field-demo-invalid"
          name="iban"
          defaultValue="CH93 0076"
          aria-invalid={true}
          aria-describedby="field-demo-invalid-error"
          mix={input()}
        />
        <FieldError id="field-demo-invalid-error" errors={[{ message: 'Enter all 21 characters of a Swiss IBAN.' }]} />
      </div>
      <div mix={field({ disabled: true })}>
        <label for="field-demo-disabled" mix={field.label()}>
          Workspace
        </label>
        <input
          id="field-demo-disabled"
          name="workspace"
          defaultValue="Acme Labs"
          disabled
          aria-describedby="field-demo-disabled-hint"
          mix={input()}
        />
        <p id="field-demo-disabled-hint" mix={field.description()}>
          Your administrator sets the workspace name.
        </p>
      </div>
    </div>
  )
}

/** Textareas with a description before or after them, invalid and disabled. */
export function FieldTextareas() {
  return () => (
    <div mix={field.group()}>
      <div mix={field()}>
        <label for="field-demo-comments" mix={field.label()}>
          Comments
        </label>
        <textarea
          id="field-demo-comments"
          name="comments"
          placeholder="Share your thoughts…"
          maxLength={500}
          aria-describedby="field-demo-comments-hint"
          mix={textarea()}
        />
        <p id="field-demo-comments-hint" mix={field.description()}>
          Up to 500 characters.
        </p>
      </div>
      <div mix={field()}>
        <label for="field-demo-bio" mix={field.label()}>
          About your company
        </label>
        <p id="field-demo-bio-hint" mix={field.description()}>
          A few sentences for your customers.
        </p>
        <textarea id="field-demo-bio" name="bio" rows={4} aria-describedby="field-demo-bio-hint" mix={textarea()} />
      </div>
      <div mix={field({ invalid: true })}>
        <label for="field-demo-reason" mix={field.label()}>
          Reason for the credit note
        </label>
        <textarea
          id="field-demo-reason"
          name="reason"
          aria-invalid={true}
          aria-describedby="field-demo-reason-error"
          mix={textarea()}
        />
        <FieldError id="field-demo-reason-error" errors={[{ message: 'Say why you credit this invoice.' }]} />
      </div>
      <div mix={field({ disabled: true })}>
        <label for="field-demo-terms-text" mix={field.label()}>
          Standard terms
        </label>
        <textarea
          id="field-demo-terms-text"
          name="terms"
          defaultValue="Payable within 30 days."
          disabled
          mix={textarea()}
        />
      </div>
    </div>
  )
}

/** Native selects with descriptions, option groups, an invalid and a disabled one. */
export function FieldNativeSelects() {
  return () => (
    <div mix={field.group()}>
      <div mix={field()}>
        <label for="field-demo-country" mix={field.label()}>
          Country
        </label>
        <select
          id="field-demo-country"
          name="country"
          autocomplete="country"
          aria-describedby="field-demo-country-hint"
          mix={nativeSelect()}
        >
          <option value="">Select your country</option>
          <option value="at">Austria</option>
          <option value="de">Germany</option>
          <option value="ch">Switzerland</option>
        </select>
        <p id="field-demo-country-hint" mix={field.description()}>
          Where the company is registered.
        </p>
      </div>
      <div mix={field()}>
        <label for="field-demo-region" mix={field.label()}>
          Sales region
        </label>
        <select id="field-demo-region" name="region" mix={nativeSelect()}>
          <optgroup label="Europe">
            <option value="emea" mix={nativeSelect.option({ selected: true })}>
              Europe, Middle East and Africa
            </option>
            <option value="dach">Germany, Austria and Switzerland</option>
          </optgroup>
          <optgroup label="Americas">
            <option value="na">North America</option>
            <option value="latam">Latin America</option>
          </optgroup>
        </select>
      </div>
      <div mix={field({ invalid: true })}>
        <label for="field-demo-plan" mix={field.label()}>
          Plan
        </label>
        <select
          id="field-demo-plan"
          name="plan"
          required
          aria-invalid={true}
          aria-describedby="field-demo-plan-error"
          mix={nativeSelect()}
        >
          <option value="">Select a plan</option>
          <option value="free">Free</option>
          <option value="pro">Pro</option>
        </select>
        <FieldError id="field-demo-plan-error" errors={[{ message: 'Choose a plan to continue.' }]} />
      </div>
      <div mix={field({ disabled: true })}>
        <label for="field-demo-locale" mix={field.label()}>
          Language
        </label>
        <select id="field-demo-locale" name="locale" disabled mix={nativeSelect()}>
          <option value="en" mix={nativeSelect.option({ selected: true })}>
            English
          </option>
          <option value="de">German</option>
        </select>
      </div>
    </div>
  )
}

/** Checkboxes: before or after their label, with a description, as a card, in a field set, invalid and disabled. */
export function FieldCheckboxes() {
  return () => (
    <div mix={field.group()}>
      <div mix={field({ orientation: 'horizontal' })}>
        <input type="checkbox" id="field-demo-agree" name="agree" defaultChecked mix={checkbox()} />
        <label for="field-demo-agree" mix={field.label()}>
          I agree to the payment terms
        </label>
      </div>
      <div mix={field({ orientation: 'horizontal' })}>
        <label for="field-demo-copy" mix={field.label()}>
          Send me a copy
        </label>
        <input type="checkbox" id="field-demo-copy" name="copy" mix={checkbox()} />
      </div>
      <div mix={field({ orientation: 'horizontal' })}>
        <input
          type="checkbox"
          id="field-demo-newsletter"
          name="newsletter"
          aria-describedby="field-demo-newsletter-hint"
          mix={checkbox()}
        />
        <div mix={field.content()}>
          <label for="field-demo-newsletter" mix={field.label()}>
            Product updates
          </label>
          <p id="field-demo-newsletter-hint" mix={field.description()}>
            One email a month about new features.
          </p>
        </div>
      </div>
      <label for="field-demo-autopay" mix={field.label()}>
        <div mix={field({ orientation: 'horizontal' })}>
          <input
            type="checkbox"
            id="field-demo-autopay"
            name="autopay"
            aria-labelledby="field-demo-autopay-title"
            aria-describedby="field-demo-autopay-hint"
            mix={checkbox()}
          />
          <div mix={field.content()}>
            <div id="field-demo-autopay-title" mix={field.title()}>
              Pay automatically
            </div>
            <p id="field-demo-autopay-hint" mix={field.description()}>
              We charge the card on file on each due date.
            </p>
          </div>
        </div>
      </label>
      <fieldset mix={field.set()}>
        <legend mix={field.legend({ variant: 'label' })}>Reminders</legend>
        <p mix={field.description()}>Choose when customers hear from you.</p>
        <div data-slot="checkbox-group" mix={field.group()}>
          {[
            ['before', 'Three days before the due date'],
            ['due', 'On the due date'],
            ['after', 'A week after the due date'],
          ].map(([value, text]) => (
            <div key={value} mix={field({ orientation: 'horizontal' })}>
              <input
                type="checkbox"
                id={`field-demo-reminder-${value}`}
                name="reminders"
                value={value}
                mix={checkbox()}
              />
              <label for={`field-demo-reminder-${value}`} mix={field.label()}>
                {text}
              </label>
            </div>
          ))}
        </div>
      </fieldset>
      <div mix={field({ orientation: 'horizontal', invalid: true })}>
        <input
          type="checkbox"
          id="field-demo-consent"
          name="consent"
          required
          aria-invalid="true"
          aria-describedby="field-demo-consent-error"
          mix={checkbox()}
        />
        <div mix={field.content()}>
          <label for="field-demo-consent" mix={field.label()}>
            I may send invoices by email
          </label>
          <FieldError id="field-demo-consent-error" errors={[{ message: 'Agree to receive invoices by email.' }]} />
        </div>
      </div>
      <div mix={field({ orientation: 'horizontal', disabled: true })}>
        <input type="checkbox" id="field-demo-sms" name="sms" disabled mix={checkbox()} />
        <label for="field-demo-sms" mix={field.label()}>
          Text message reminders
        </label>
      </div>
    </div>
  )
}

const plans = [
  { value: 'free', title: 'Free', description: 'Ten invoices a month.' },
  { value: 'pro', title: 'Pro', description: 'Unlimited invoices and reminders.' },
]

/** Radio groups in field sets: a plain group, choice cards, an invalid and a disabled group. */
export function FieldRadios() {
  return () => (
    <div mix={field.group()}>
      <fieldset mix={field.set()}>
        <legend mix={field.legend({ variant: 'label' })}>Billing cycle</legend>
        <div role="radiogroup" mix={radioGroup()}>
          {['Monthly', 'Yearly'].map((cycle) => (
            <div key={cycle} mix={field({ orientation: 'horizontal' })}>
              <input
                type="radio"
                name="cycle"
                id={`field-demo-cycle-${cycle}`}
                value={cycle.toLowerCase()}
                defaultChecked={cycle === 'Monthly'}
                mix={radio()}
              />
              <label for={`field-demo-cycle-${cycle}`} mix={field.label()}>
                {cycle}
              </label>
            </div>
          ))}
        </div>
      </fieldset>
      <fieldset mix={field.set()}>
        <legend mix={field.legend({ variant: 'label' })}>Plan</legend>
        <p mix={field.description()}>You can change it at any time.</p>
        <div role="radiogroup" mix={radioGroup()}>
          {plans.map((plan) => (
            <label key={plan.value} for={`field-demo-plan-${plan.value}`} mix={field.label()}>
              <div mix={field({ orientation: 'horizontal' })}>
                <input
                  type="radio"
                  name="plan-card"
                  id={`field-demo-plan-${plan.value}`}
                  value={plan.value}
                  defaultChecked={plan.value === 'pro'}
                  aria-labelledby={`field-demo-plan-${plan.value}-title`}
                  aria-describedby={`field-demo-plan-${plan.value}-hint`}
                  mix={radio()}
                />
                <div mix={field.content()}>
                  <div id={`field-demo-plan-${plan.value}-title`} mix={field.title()}>
                    {plan.title}
                  </div>
                  <p id={`field-demo-plan-${plan.value}-hint`} mix={field.description()}>
                    {plan.description}
                  </p>
                </div>
              </div>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset aria-describedby="field-demo-delivery-error" mix={field.set()}>
        <legend mix={field.legend({ variant: 'label' })}>Delivery</legend>
        <div role="radiogroup" aria-required="true" mix={radioGroup()}>
          {['Email', 'Post'].map((way) => (
            <div key={way} mix={field({ orientation: 'horizontal', invalid: true })}>
              <input
                type="radio"
                name="delivery"
                id={`field-demo-delivery-${way}`}
                value={way.toLowerCase()}
                required
                aria-invalid="true"
                mix={radio()}
              />
              <label for={`field-demo-delivery-${way}`} mix={field.label()}>
                {way}
              </label>
            </div>
          ))}
        </div>
        <FieldError id="field-demo-delivery-error" errors={[{ message: 'Choose how invoices reach the customer.' }]} />
      </fieldset>
      <fieldset mix={field.set()}>
        <legend mix={field.legend({ variant: 'label' })}>Archive</legend>
        <div role="radiogroup" mix={radioGroup()}>
          {[
            ['year', 'After a year'],
            ['never', 'Never'],
          ].map(([value, text]) => (
            <div key={value} mix={field({ orientation: 'horizontal', disabled: true })}>
              <input
                type="radio"
                name="archive"
                id={`field-demo-archive-${value}`}
                value={value}
                defaultChecked={value === 'year'}
                disabled
                mix={radio()}
              />
              <label for={`field-demo-archive-${value}`} mix={field.label()}>
                {text}
              </label>
            </div>
          ))}
        </div>
      </fieldset>
    </div>
  )
}

/** Switches: after or before their text, in a field of their own, invalid and disabled. */
export function FieldSwitches() {
  return () => (
    <div mix={field.group()}>
      <div mix={field({ orientation: 'horizontal' })}>
        <div mix={field.content()}>
          <label for="field-demo-pause" mix={field.label()}>
            Pause reminders
          </label>
          <p id="field-demo-pause-hint" mix={field.description()}>
            No reminders go out until you turn them back on.
          </p>
        </div>
        <input
          type="checkbox"
          role="switch"
          id="field-demo-pause"
          name="pause"
          aria-describedby="field-demo-pause-hint"
          mix={switchControl()}
        />
      </div>
      <div mix={field({ orientation: 'horizontal' })}>
        <label for="field-demo-dark" mix={field.label()}>
          Dark invoices
        </label>
        <input type="checkbox" role="switch" id="field-demo-dark" name="dark" mix={switchControl()} />
      </div>
      <div mix={field({ orientation: 'horizontal' })}>
        <input
          type="checkbox"
          role="switch"
          id="field-demo-receipts"
          name="receipts"
          defaultChecked
          aria-describedby="field-demo-receipts-hint"
          mix={switchControl()}
        />
        <div mix={field.content()}>
          <label for="field-demo-receipts" mix={field.label()}>
            Payment receipts
          </label>
          <p id="field-demo-receipts-hint" mix={field.description()}>
            Email the customer when a payment arrives.
          </p>
        </div>
      </div>
      <div aria-labelledby="field-demo-portal-title" mix={field()}>
        <div id="field-demo-portal-title" mix={field.title()}>
          Customer portal
        </div>
        <p mix={field.description()}>What customers see when they sign in.</p>
        <div mix={field({ orientation: 'horizontal' })}>
          <input
            type="checkbox"
            role="switch"
            id="field-demo-portal-history"
            name="history"
            defaultChecked
            mix={switchControl()}
          />
          <label for="field-demo-portal-history" mix={field.label()}>
            Show past invoices
          </label>
        </div>
        <div mix={field({ orientation: 'horizontal' })}>
          <input type="checkbox" role="switch" id="field-demo-portal-notes" name="notes" mix={switchControl()} />
          <label for="field-demo-portal-notes" mix={field.label()}>
            Show internal notes
          </label>
        </div>
      </div>
      <div mix={field({ orientation: 'horizontal', invalid: true })}>
        <div mix={field.content()}>
          <label for="field-demo-autocharge" mix={field.label()}>
            Charge automatically
          </label>
          <FieldError id="field-demo-autocharge-error" errors={[{ message: 'Add a card before you turn this on.' }]} />
        </div>
        <input
          type="checkbox"
          role="switch"
          id="field-demo-autocharge"
          name="autocharge"
          defaultChecked
          aria-invalid="true"
          aria-describedby="field-demo-autocharge-error"
          mix={switchControl()}
        />
      </div>
      <div mix={field({ orientation: 'horizontal', disabled: true })}>
        <div mix={field.content()}>
          <label for="field-demo-sso" mix={field.label()}>
            Single sign-on
          </label>
          <p id="field-demo-sso-hint" mix={field.description()}>
            Available on the Pro plan.
          </p>
        </div>
        <input
          type="checkbox"
          role="switch"
          id="field-demo-sso"
          name="sso"
          disabled
          aria-describedby="field-demo-sso-hint"
          mix={switchControl()}
        />
      </div>
    </div>
  )
}

/**
 * Sliders that their labels name, with a description and disabled. A client
 * entry, so the slider's parts run inside it.
 */
export const FieldSliders = clientEntry(import.meta.url, function FieldSliders() {
  return () => (
    <div mix={field.group()}>
      <div mix={field()}>
        <label for="field-demo-volume" mix={field.label()}>
          Reminder volume
        </label>
        <slider.Context defaultValue={50} max={100} step={1}>
          <div mix={slider.root()}>
            <div mix={slider.track()}>
              <div mix={slider.range()} />
            </div>
            <input type="range" id="field-demo-volume" name="volume" mix={slider.thumb()} />
          </div>
        </slider.Context>
      </div>
      <div mix={field()}>
        <label for="field-demo-quality" mix={field.label()}>
          Scan quality
        </label>
        <p id="field-demo-quality-hint" mix={field.description()}>
          Higher quality makes larger files.
        </p>
        <slider.Context defaultValue={300} min={150} max={600} step={150}>
          <div mix={slider.root()}>
            <div mix={slider.track()}>
              <div mix={slider.range()} />
            </div>
            <input
              type="range"
              id="field-demo-quality"
              name="quality"
              aria-describedby="field-demo-quality-hint"
              mix={slider.thumb()}
            />
          </div>
        </slider.Context>
      </div>
      <div mix={field({ disabled: true })}>
        <label for="field-demo-limit" mix={field.label()}>
          Credit limit
        </label>
        <slider.Context defaultValue={40} max={100} disabled>
          <div mix={slider.root()}>
            <div mix={slider.track()}>
              <div mix={slider.range()} />
            </div>
            <input type="range" id="field-demo-limit" name="limit" mix={slider.thumb()} />
          </div>
        </slider.Context>
      </div>
    </div>
  )
})
