// The Field states the browser tests check: each control with a label, a
// description before or after it, required, invalid and disabled, beside
// its label, as a choice card and in a field set. They were the Field page's
// examples until #247 matched those to shadcn's; the tests keep them here.
import { css } from 'remix/component'

import { Badge } from '#remixcn/ui/badge.tsx'
import { Checkbox } from '#remixcn/ui/checkbox.tsx'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from '#remixcn/ui/field.tsx'
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from '#remixcn/ui/native-select.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { RadioGroup, RadioGroupItem } from '#remixcn/ui/radio-group.tsx'
import { Slider } from '#remixcn/ui/slider.tsx'
import { Switch } from '#remixcn/ui/switch.tsx'
import { textarea } from '#remixcn/ui/textarea.tsx'

const requiredStyles = css({ color: 'var(--destructive)' })
const endStyles = css({ marginInlineStart: 'auto' })

/** Labels, descriptions before or after the input, required, disabled and invalid inputs. */
export function FieldInputs() {
  return () => (
    <FieldGroup>
      <Field>
        <FieldLabel for="field-demo-basic">Company name</FieldLabel>
        <input id="field-demo-basic" name="company" placeholder="Acme Labs" autocomplete="organization" mix={input()} />
      </Field>
      <Field>
        <FieldLabel for="field-demo-username">Username</FieldLabel>
        <input id="field-demo-username" name="username" aria-describedby="field-demo-username-hint" mix={input()} />
        <FieldDescription id="field-demo-username-hint">Your teammates see it on shared invoices.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel for="field-demo-email">Email address</FieldLabel>
        <FieldDescription id="field-demo-email-hint">We never share your email.</FieldDescription>
        <input
          id="field-demo-email"
          name="email"
          type="email"
          placeholder="ada@example.com"
          aria-describedby="field-demo-email-hint"
          mix={input()}
        />
      </Field>
      <Field>
        <FieldLabel for="field-demo-required">
          VAT number
          <span aria-hidden="true" mix={requiredStyles}>
            *
          </span>
        </FieldLabel>
        <input id="field-demo-required" name="vat" required aria-describedby="field-demo-required-hint" mix={input()} />
        <FieldDescription id="field-demo-required-hint">Required for invoices to companies.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel for="field-demo-badge">
          Reference
          <Badge variant="secondary" mix={endStyles}>
            Recommended
          </Badge>
        </FieldLabel>
        <input id="field-demo-badge" name="reference" placeholder="PO-1234" mix={input()} />
      </Field>
      <Field invalid>
        <FieldLabel for="field-demo-invalid">IBAN</FieldLabel>
        <input
          id="field-demo-invalid"
          name="iban"
          defaultValue="CH93 0076"
          aria-invalid={true}
          aria-describedby="field-demo-invalid-error"
          mix={input()}
        />
        <FieldError id="field-demo-invalid-error" errors={[{ message: 'Enter all 21 characters of a Swiss IBAN.' }]} />
      </Field>
      <Field disabled>
        <FieldLabel for="field-demo-disabled">Workspace</FieldLabel>
        <input
          id="field-demo-disabled"
          name="workspace"
          defaultValue="Acme Labs"
          disabled
          aria-describedby="field-demo-disabled-hint"
          mix={input()}
        />
        <FieldDescription id="field-demo-disabled-hint">Your administrator sets the workspace name.</FieldDescription>
      </Field>
    </FieldGroup>
  )
}

/** Textareas with a description before or after them, invalid and disabled. */
export function FieldTextareas() {
  return () => (
    <FieldGroup>
      <Field>
        <FieldLabel for="field-demo-comments">Comments</FieldLabel>
        <textarea
          id="field-demo-comments"
          name="comments"
          placeholder="Share your thoughts…"
          maxLength={500}
          aria-describedby="field-demo-comments-hint"
          mix={textarea()}
        />
        <FieldDescription id="field-demo-comments-hint">Up to 500 characters.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel for="field-demo-bio">About your company</FieldLabel>
        <FieldDescription id="field-demo-bio-hint">A few sentences for your customers.</FieldDescription>
        <textarea id="field-demo-bio" name="bio" rows={4} aria-describedby="field-demo-bio-hint" mix={textarea()} />
      </Field>
      <Field invalid>
        <FieldLabel for="field-demo-reason">Reason for the credit note</FieldLabel>
        <textarea
          id="field-demo-reason"
          name="reason"
          aria-invalid={true}
          aria-describedby="field-demo-reason-error"
          mix={textarea()}
        />
        <FieldError id="field-demo-reason-error" errors={[{ message: 'Say why you credit this invoice.' }]} />
      </Field>
      <Field disabled>
        <FieldLabel for="field-demo-terms-text">Standard terms</FieldLabel>
        <textarea
          id="field-demo-terms-text"
          name="terms"
          defaultValue="Payable within 30 days."
          disabled
          mix={textarea()}
        />
      </Field>
    </FieldGroup>
  )
}

/** Native selects with descriptions, option groups, an invalid and a disabled one. */
export function FieldNativeSelects() {
  return () => (
    <FieldGroup>
      <Field>
        <FieldLabel for="field-demo-country">Country</FieldLabel>
        <NativeSelect
          id="field-demo-country"
          name="country"
          autocomplete="country"
          aria-describedby="field-demo-country-hint"
        >
          <NativeSelectOption value="">Select your country</NativeSelectOption>
          <NativeSelectOption value="at">Austria</NativeSelectOption>
          <NativeSelectOption value="de">Germany</NativeSelectOption>
          <NativeSelectOption value="ch">Switzerland</NativeSelectOption>
        </NativeSelect>
        <FieldDescription id="field-demo-country-hint">Where the company is registered.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel for="field-demo-region">Sales region</FieldLabel>
        <NativeSelect id="field-demo-region" name="region" defaultValue="emea">
          <NativeSelectOptGroup label="Europe">
            <NativeSelectOption value="emea">Europe, Middle East and Africa</NativeSelectOption>
            <NativeSelectOption value="dach">Germany, Austria and Switzerland</NativeSelectOption>
          </NativeSelectOptGroup>
          <NativeSelectOptGroup label="Americas">
            <NativeSelectOption value="na">North America</NativeSelectOption>
            <NativeSelectOption value="latam">Latin America</NativeSelectOption>
          </NativeSelectOptGroup>
        </NativeSelect>
      </Field>
      <Field invalid>
        <FieldLabel for="field-demo-plan">Plan</FieldLabel>
        <NativeSelect
          id="field-demo-plan"
          name="plan"
          required
          aria-invalid={true}
          aria-describedby="field-demo-plan-error"
        >
          <NativeSelectOption value="">Select a plan</NativeSelectOption>
          <NativeSelectOption value="free">Free</NativeSelectOption>
          <NativeSelectOption value="pro">Pro</NativeSelectOption>
        </NativeSelect>
        <FieldError id="field-demo-plan-error" errors={[{ message: 'Choose a plan to continue.' }]} />
      </Field>
      <Field disabled>
        <FieldLabel for="field-demo-locale">Language</FieldLabel>
        <NativeSelect id="field-demo-locale" name="locale" defaultValue="en" disabled>
          <NativeSelectOption value="en">English</NativeSelectOption>
          <NativeSelectOption value="de">German</NativeSelectOption>
        </NativeSelect>
      </Field>
    </FieldGroup>
  )
}

/** Checkboxes: before or after their label, with a description, as a card, in a field set, invalid and disabled. */
export function FieldCheckboxes() {
  return () => (
    <FieldGroup>
      <Field orientation="horizontal">
        <Checkbox id="field-demo-agree" name="agree" defaultChecked />
        <FieldLabel for="field-demo-agree">I agree to the payment terms</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <FieldLabel for="field-demo-copy">Send me a copy</FieldLabel>
        <Checkbox id="field-demo-copy" name="copy" />
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="field-demo-newsletter" name="newsletter" aria-describedby="field-demo-newsletter-hint" />
        <FieldContent>
          <FieldLabel for="field-demo-newsletter">Product updates</FieldLabel>
          <FieldDescription id="field-demo-newsletter-hint">One email a month about new features.</FieldDescription>
        </FieldContent>
      </Field>
      <FieldLabel for="field-demo-autopay">
        <Field orientation="horizontal">
          <Checkbox
            id="field-demo-autopay"
            name="autopay"
            aria-labelledby="field-demo-autopay-title"
            aria-describedby="field-demo-autopay-hint"
          />
          <FieldContent>
            <FieldTitle id="field-demo-autopay-title">Pay automatically</FieldTitle>
            <FieldDescription id="field-demo-autopay-hint">
              We charge the card on file on each due date.
            </FieldDescription>
          </FieldContent>
        </Field>
      </FieldLabel>
      <FieldSet>
        <FieldLegend variant="label">Reminders</FieldLegend>
        <FieldDescription>Choose when customers hear from you.</FieldDescription>
        <FieldGroup data-slot="checkbox-group">
          {[
            ['before', 'Three days before the due date'],
            ['due', 'On the due date'],
            ['after', 'A week after the due date'],
          ].map(([value, text]) => (
            <Field key={value} orientation="horizontal">
              <Checkbox id={`field-demo-reminder-${value}`} name="reminders" value={value} />
              <FieldLabel for={`field-demo-reminder-${value}`}>{text}</FieldLabel>
            </Field>
          ))}
        </FieldGroup>
      </FieldSet>
      <Field orientation="horizontal" invalid>
        <Checkbox
          id="field-demo-consent"
          name="consent"
          required
          aria-invalid="true"
          aria-describedby="field-demo-consent-error"
        />
        <FieldContent>
          <FieldLabel for="field-demo-consent">I may send invoices by email</FieldLabel>
          <FieldError id="field-demo-consent-error" errors={[{ message: 'Agree to receive invoices by email.' }]} />
        </FieldContent>
      </Field>
      <Field orientation="horizontal" disabled>
        <Checkbox id="field-demo-sms" name="sms" disabled />
        <FieldLabel for="field-demo-sms">Text message reminders</FieldLabel>
      </Field>
    </FieldGroup>
  )
}

const plans = [
  { value: 'free', title: 'Free', description: 'Ten invoices a month.' },
  { value: 'pro', title: 'Pro', description: 'Unlimited invoices and reminders.' },
]

/** Radio groups in field sets: a plain group, choice cards, an invalid and a disabled group. */
export function FieldRadios() {
  return () => (
    <FieldGroup>
      <FieldSet>
        <FieldLegend variant="label">Billing cycle</FieldLegend>
        <RadioGroup name="cycle" defaultValue="monthly">
          {['Monthly', 'Yearly'].map((cycle) => (
            <Field key={cycle} orientation="horizontal">
              <RadioGroupItem id={`field-demo-cycle-${cycle}`} value={cycle.toLowerCase()} />
              <FieldLabel for={`field-demo-cycle-${cycle}`}>{cycle}</FieldLabel>
            </Field>
          ))}
        </RadioGroup>
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">Plan</FieldLegend>
        <FieldDescription>You can change it at any time.</FieldDescription>
        <RadioGroup name="plan-card" defaultValue="pro">
          {plans.map((plan) => (
            <FieldLabel key={plan.value} for={`field-demo-plan-${plan.value}`}>
              <Field orientation="horizontal">
                <RadioGroupItem
                  id={`field-demo-plan-${plan.value}`}
                  value={plan.value}
                  aria-labelledby={`field-demo-plan-${plan.value}-title`}
                  aria-describedby={`field-demo-plan-${plan.value}-hint`}
                />
                <FieldContent>
                  <FieldTitle id={`field-demo-plan-${plan.value}-title`}>{plan.title}</FieldTitle>
                  <FieldDescription id={`field-demo-plan-${plan.value}-hint`}>{plan.description}</FieldDescription>
                </FieldContent>
              </Field>
            </FieldLabel>
          ))}
        </RadioGroup>
      </FieldSet>
      <FieldSet aria-describedby="field-demo-delivery-error">
        <FieldLegend variant="label">Delivery</FieldLegend>
        <RadioGroup name="delivery" required>
          {['Email', 'Post'].map((way) => (
            <Field key={way} orientation="horizontal" invalid>
              <RadioGroupItem id={`field-demo-delivery-${way}`} value={way.toLowerCase()} aria-invalid="true" />
              <FieldLabel for={`field-demo-delivery-${way}`}>{way}</FieldLabel>
            </Field>
          ))}
        </RadioGroup>
        <FieldError id="field-demo-delivery-error" errors={[{ message: 'Choose how invoices reach the customer.' }]} />
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">Archive</FieldLegend>
        <RadioGroup name="archive" defaultValue="year" disabled>
          {[
            ['year', 'After a year'],
            ['never', 'Never'],
          ].map(([value, text]) => (
            <Field key={value} orientation="horizontal" disabled>
              <RadioGroupItem id={`field-demo-archive-${value}`} value={value} />
              <FieldLabel for={`field-demo-archive-${value}`}>{text}</FieldLabel>
            </Field>
          ))}
        </RadioGroup>
      </FieldSet>
    </FieldGroup>
  )
}

/** Switches: after or before their text, in a field of their own, invalid and disabled. */
export function FieldSwitches() {
  return () => (
    <FieldGroup>
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel for="field-demo-pause">Pause reminders</FieldLabel>
          <FieldDescription id="field-demo-pause-hint">
            No reminders go out until you turn them back on.
          </FieldDescription>
        </FieldContent>
        <Switch id="field-demo-pause" name="pause" aria-describedby="field-demo-pause-hint" />
      </Field>
      <Field orientation="horizontal">
        <FieldLabel for="field-demo-dark">Dark invoices</FieldLabel>
        <Switch id="field-demo-dark" name="dark" />
      </Field>
      <Field orientation="horizontal">
        <Switch id="field-demo-receipts" name="receipts" defaultChecked aria-describedby="field-demo-receipts-hint" />
        <FieldContent>
          <FieldLabel for="field-demo-receipts">Payment receipts</FieldLabel>
          <FieldDescription id="field-demo-receipts-hint">Email the customer when a payment arrives.</FieldDescription>
        </FieldContent>
      </Field>
      <Field aria-labelledby="field-demo-portal-title">
        <FieldTitle id="field-demo-portal-title">Customer portal</FieldTitle>
        <FieldDescription>What customers see when they sign in.</FieldDescription>
        <Field orientation="horizontal">
          <Switch id="field-demo-portal-history" name="history" defaultChecked />
          <FieldLabel for="field-demo-portal-history">Show past invoices</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Switch id="field-demo-portal-notes" name="notes" />
          <FieldLabel for="field-demo-portal-notes">Show internal notes</FieldLabel>
        </Field>
      </Field>
      <Field orientation="horizontal" invalid>
        <FieldContent>
          <FieldLabel for="field-demo-autocharge">Charge automatically</FieldLabel>
          <FieldError id="field-demo-autocharge-error" errors={[{ message: 'Add a card before you turn this on.' }]} />
        </FieldContent>
        <Switch
          id="field-demo-autocharge"
          name="autocharge"
          defaultChecked
          aria-invalid="true"
          aria-describedby="field-demo-autocharge-error"
        />
      </Field>
      <Field orientation="horizontal" disabled>
        <FieldContent>
          <FieldLabel for="field-demo-sso">Single sign-on</FieldLabel>
          <FieldDescription id="field-demo-sso-hint">Available on the Pro plan.</FieldDescription>
        </FieldContent>
        <Switch id="field-demo-sso" name="sso" disabled aria-describedby="field-demo-sso-hint" />
      </Field>
    </FieldGroup>
  )
}

/** Sliders that their labels name, with a description, invalid and disabled. */
export function FieldSliders() {
  return () => (
    <FieldGroup>
      <Field>
        <FieldLabel for="field-demo-volume">Reminder volume</FieldLabel>
        <Slider id="field-demo-volume" name="volume" defaultValue={50} max={100} step={1} />
      </Field>
      <Field>
        <FieldLabel for="field-demo-quality">Scan quality</FieldLabel>
        <FieldDescription id="field-demo-quality-hint">Higher quality makes larger files.</FieldDescription>
        <Slider
          id="field-demo-quality"
          name="quality"
          aria-describedby="field-demo-quality-hint"
          defaultValue={300}
          min={150}
          max={600}
          step={150}
        />
      </Field>
      <Field disabled>
        <FieldLabel for="field-demo-limit">Credit limit</FieldLabel>
        <Slider id="field-demo-limit" name="limit" defaultValue={40} max={100} disabled />
      </Field>
    </FieldGroup>
  )
}
