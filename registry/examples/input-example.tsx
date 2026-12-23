// RemixCN Input examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle, Props } from 'remix/component'

import { InfoIcon } from '#remixcn/lib/icons.tsx'
import { badge } from '#remixcn/ui/badge.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { buttonGroup } from '#remixcn/ui/button-group.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'
import type { InputType } from '#remixcn/ui/input.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'
import { nativeSelect } from '#remixcn/ui/native-select.tsx'
import { select } from '#remixcn/ui/select.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: space(2), width: '100%' })
const growStyles = css({ flex: '1 1 12rem' })
const formStyles = css({ width: '100%', margin: 0 })
// Two columns while each has 8rem, then one, so the grid reflows at 320px with text at 200%.
const twoColumnStyles = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 8rem), 1fr))',
  gap: space(4),
})
const requiredMarkStyles = css({ color: 'var(--destructive)' })
const badgeEndStyles = css({ marginInlineStart: 'auto' })
// The group fills the field, as shadcn's does, and its input takes the room its button leaves.
const fullGroupStyles = css({ width: '100%' })
const groupInputStyles = css({ flexBasis: 0 })

/** An API key in a password input, with its label and description. */
export function InputDemo() {
  return () => (
    <div mix={field()}>
      <label for="input-demo-api-key" mix={field.label()}>
        API Key
      </label>
      <input
        id="input-demo-api-key"
        name="api-key"
        type="password"
        placeholder="sk-..."
        autocomplete="off"
        aria-describedby="input-demo-api-key-hint"
        mix={input()}
      />
      <p id="input-demo-api-key-hint" mix={field.description()}>
        Your API key is encrypted and stored securely.
      </p>
    </div>
  )
}

/** A text input on its own. Without a visible label, aria-label names it. */
export function InputBasic() {
  return () => <input name="text" aria-label="Text" placeholder="Enter text" mix={input()} />
}

/** A label, the input and a description, as a field lays them out. */
export function InputField() {
  return () => (
    <div mix={field()}>
      <label for="input-field-username" mix={field.label()}>
        Username
      </label>
      <input
        id="input-field-username"
        name="username"
        type="text"
        placeholder="Enter your username"
        autocomplete="username"
        aria-describedby="input-field-username-hint"
        mix={input()}
      />
      <p id="input-field-username-hint" mix={field.description()}>
        Choose a unique username for your account.
      </p>
    </div>
  )
}

/** Fields stacked in a group, with the buttons of their form. */
export function InputFieldGroup(handle: Handle<{ action: string }>) {
  return () => (
    <form action={handle.props.action} method="get" mix={formStyles}>
      <div mix={field.group()}>
        <div mix={field()}>
          <label for="fieldgroup-name" mix={field.label()}>
            Name
          </label>
          <input id="fieldgroup-name" name="name" placeholder="Jordan Lee" autocomplete="name" mix={input()} />
        </div>
        <div mix={field()}>
          <label for="fieldgroup-email" mix={field.label()}>
            Email
          </label>
          <input
            id="fieldgroup-email"
            name="email"
            type="email"
            placeholder="name@example.com"
            autocomplete="email"
            aria-describedby="fieldgroup-email-hint"
            mix={input()}
          />
          <p id="fieldgroup-email-hint" mix={field.description()}>
            We'll send updates to this address.
          </p>
        </div>
        <div mix={field({ orientation: 'horizontal' })}>
          <button type="reset" mix={button({ variant: 'outline' })}>
            Reset
          </button>
          <button type="submit" mix={button()}>
            Submit
          </button>
        </div>
      </div>
    </form>
  )
}

/** A disabled input dims, is skipped by the keyboard and sends nothing. */
export function InputDisabled() {
  return () => (
    <div mix={field({ disabled: true })}>
      <label for="input-demo-disabled" mix={field.label()}>
        Email
      </label>
      <input
        id="input-demo-disabled"
        name="email"
        type="email"
        placeholder="Email"
        disabled
        aria-describedby="input-demo-disabled-hint"
        mix={input()}
      />
      <p id="input-demo-disabled-hint" mix={field.description()}>
        This field is currently disabled.
      </p>
    </div>
  )
}

/** An invalid input in its invalid field, with a description that says what's wrong. */
export function InputInvalid() {
  return () => (
    <div mix={field({ invalid: true })}>
      <label for="input-invalid" mix={field.label()}>
        Invalid Input
      </label>
      <input
        id="input-invalid"
        name="invalid"
        placeholder="Error"
        aria-invalid={true}
        aria-describedby="input-invalid-hint"
        mix={input()}
      />
      <p id="input-invalid-hint" mix={field.description()}>
        This field contains validation errors.
      </p>
    </div>
  )
}

/** A file input, whose button opens the system's file picker. */
export function InputFile() {
  return () => (
    <div mix={field()}>
      <label for="input-file-picture" mix={field.label()}>
        Picture
      </label>
      <input
        id="input-file-picture"
        name="picture"
        type="file"
        aria-describedby="input-file-picture-hint"
        mix={input()}
      />
      <p id="input-file-picture-hint" mix={field.description()}>
        Select a picture to upload.
      </p>
    </div>
  )
}

/** A search input and its button in one row. */
export function InputInline() {
  return () => (
    <div mix={field({ orientation: 'horizontal' })}>
      <input type="search" name="q" aria-label="Search" placeholder="Search..." mix={input()} />
      <button mix={button()}>Search</button>
    </div>
  )
}

/** Two fields side by side, which stack when the room runs out. */
export function InputGrid() {
  return () => (
    <div mix={[field.group(), twoColumnStyles]}>
      <div mix={field()}>
        <label for="input-grid-first-name" mix={field.label()}>
          First Name
        </label>
        <input
          id="input-grid-first-name"
          name="first-name"
          placeholder="Jordan"
          autocomplete="given-name"
          mix={input()}
        />
      </div>
      <div mix={field()}>
        <label for="input-grid-last-name" mix={field.label()}>
          Last Name
        </label>
        <input id="input-grid-last-name" name="last-name" placeholder="Lee" autocomplete="family-name" mix={input()} />
      </div>
    </div>
  )
}

/** A required input. The asterisk shows it, and the required attribute tells assistive technology. */
export function InputRequired() {
  return () => (
    <div mix={field()}>
      <label for="input-required" mix={field.label()}>
        Required Field{' '}
        <span aria-hidden="true" mix={requiredMarkStyles}>
          *
        </span>
      </label>
      <input
        id="input-required"
        name="required"
        placeholder="This field is required"
        required
        aria-describedby="input-required-hint"
        mix={input()}
      />
      <p id="input-required-hint" mix={field.description()}>
        This field must be filled out.
      </p>
    </div>
  )
}

/** A badge at the end of the label. */
export function InputBadge() {
  return () => (
    <div mix={field()}>
      <label for="input-badge" mix={field.label()}>
        Webhook URL <span mix={[badge({ variant: 'secondary' }), badgeEndStyles]}>Beta</span>
      </label>
      <input id="input-badge" name="webhook" type="url" placeholder="https://api.example.com/webhook" mix={input()} />
    </div>
  )
}

/** An input group in a field: a prefix before the input and an icon after it. */
export const InputInputGroup = clientEntry(import.meta.url, function InputInputGroup() {
  return () => (
    <div mix={field()}>
      <label for="input-group-url" mix={field.label()}>
        Website URL
      </label>
      <div mix={inputGroup()}>
        <input id="input-group-url" name="website" placeholder="example.com" mix={inputGroup.control()} />
        <div mix={inputGroup.addon()}>
          <span mix={inputGroup.text()}>https://</span>
        </div>
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <InfoIcon />
        </div>
      </div>
    </div>
  )
})

/** An input joined to its button in a button group. */
export function InputButtonGroup() {
  return () => (
    <div mix={field()}>
      <label for="input-button-group" mix={field.label()}>
        Search
      </label>
      <div mix={[buttonGroup(), fullGroupStyles]}>
        <input id="input-button-group" name="q" placeholder="Type to search..." mix={[input(), groupInputStyles]} />
        <button mix={button({ variant: 'outline' })}>Search</button>
      </div>
    </div>
  )
}

const countries = [
  { label: 'United States', value: 'us' },
  { label: 'United Kingdom', value: 'uk' },
  { label: 'Canada', value: 'ca' },
]

/** A contact form that sends its fields to action. The browser checks the required name. */
export const InputForm = clientEntry(import.meta.url, function InputForm(handle: Handle<{ action: string }>) {
  return () => (
    <form action={handle.props.action} method="get" mix={formStyles}>
      <div mix={field.group()}>
        <div mix={field()}>
          <label for="form-name" mix={field.label()}>
            Name
          </label>
          <input
            id="form-name"
            name="name"
            type="text"
            placeholder="Evil Rabbit"
            autocomplete="name"
            required
            mix={input()}
          />
        </div>
        <div mix={field()}>
          <label for="form-email" mix={field.label()}>
            Email
          </label>
          <input
            id="form-email"
            name="email"
            type="email"
            placeholder="john@example.com"
            autocomplete="email"
            aria-describedby="form-email-hint"
            mix={input()}
          />
          <p id="form-email-hint" mix={field.description()}>
            We'll never share your email with anyone.
          </p>
        </div>
        <div mix={twoColumnStyles}>
          <div mix={field()}>
            <label for="form-phone" mix={field.label()}>
              Phone
            </label>
            <input
              id="form-phone"
              name="phone"
              type="tel"
              placeholder="+1 (555) 123-4567"
              autocomplete="tel"
              mix={input()}
            />
          </div>
          <div mix={field()}>
            <label for="form-country" mix={field.label()}>
              Country
            </label>
            <select.Context name="country" items={countries} defaultValue="us" autocomplete="country">
              <button id="form-country" mix={select.trigger()}>
                <span mix={select.value()} />
              </button>
              <select.Portal>
                <div mix={select.content()}>
                  <div mix={select.scrollButton({ direction: 'up' })} />
                  <div mix={select.group()}>
                    {countries.map((country) => (
                      <div key={country.value} mix={select.item({ value: country.value })}>
                        {country.label}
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
        </div>
        <div mix={field()}>
          <label for="form-address" mix={field.label()}>
            Address
          </label>
          <input
            id="form-address"
            name="address"
            type="text"
            placeholder="123 Main St"
            autocomplete="street-address"
            mix={input()}
          />
        </div>
        <div mix={field({ orientation: 'horizontal' })}>
          <button type="reset" mix={button({ variant: 'outline' })}>
            Cancel
          </button>
          <button type="submit" mix={button()}>
            Submit
          </button>
        </div>
      </div>
    </form>
  )
})

/** The demo in Arabic, right to left. */
export function InputRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  let translations = {
    ar: {
      apiKey: 'مفتاح API',
      description: 'مفتاح API الخاص بك مشفر ومخزن بأمان.',
    },
    he: {
      apiKey: 'מפתח API',
      description: 'מפתח ה-API שלך מוצפן ונשמר בצורה מאובטחת.',
    },
    en: {
      apiKey: 'API Key',
      description: 'Your API key is encrypted and stored securely.',
    },
  }

  return () => {
    let { language = 'ar' } = handle.props
    let text = translations[language]

    return (
      <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={field()}>
        <label for="input-rtl-api-key" mix={field.label()}>
          {text.apiKey}
        </label>
        <input
          id="input-rtl-api-key"
          name="api-key"
          type="password"
          placeholder="sk-..."
          autocomplete="off"
          aria-describedby="input-rtl-api-key-hint"
          mix={input()}
        />
        <p id="input-rtl-api-key-hint" mix={field.description()}>
          {text.description}
        </p>
      </div>
    )
  }
}

/** A label above the input. */
export function InputWithLabel() {
  return () => (
    <div mix={field()}>
      <label for="input-demo-email" mix={field.label()}>
        Email
      </label>
      <input
        id="input-demo-email"
        name="email"
        type="email"
        placeholder="name@example.com"
        autocomplete="email"
        mix={input()}
      />
    </div>
  )
}

/** A description the input's aria-describedby names. */
export function InputWithDescription() {
  return () => (
    <div mix={field()}>
      <label for="input-demo-username" mix={field.label()}>
        Username
      </label>
      <input
        id="input-demo-username"
        name="username"
        placeholder="ada.lovelace"
        autocomplete="username"
        aria-describedby="input-demo-username-hint"
        mix={input()}
      />
      <p id="input-demo-username-hint" mix={field.description()}>
        Your teammates see it on shared invoices.
      </p>
    </div>
  )
}

/** A read-only input can be focused, selected and sent, but not changed. */
export function InputReadOnly() {
  return () => (
    <div mix={field()}>
      <label for="input-demo-invoice-number" mix={field.label()}>
        Invoice number
      </label>
      <input
        id="input-demo-invoice-number"
        name="number"
        defaultValue="INV-2026-0042"
        readOnly
        aria-describedby="input-demo-invoice-number-hint"
        mix={input()}
      />
      <p id="input-demo-invoice-number-hint" mix={field.description()}>
        Numbers are given out in order.
      </p>
    </div>
  )
}

const types: Array<{ type: InputType; label: string; placeholder?: string; autocomplete?: string }> = [
  { type: 'password', label: 'Password', placeholder: 'Password', autocomplete: 'current-password' },
  { type: 'tel', label: 'Phone', placeholder: '+41 44 123 45 67', autocomplete: 'tel' },
  { type: 'url', label: 'Website', placeholder: 'https://example.com', autocomplete: 'url' },
  { type: 'search', label: 'Search', placeholder: 'Search invoices' },
  { type: 'number', label: 'Quantity', placeholder: '1' },
  { type: 'date', label: 'Due date' },
  { type: 'time', label: 'Reminder time' },
  { type: 'file', label: 'Receipt' },
]

/** The native types shadcn shows, each with its own keyboard and picker. */
export function InputTypes() {
  return () => (
    <div mix={field.group()}>
      {types.map(({ type, label, placeholder, autocomplete }) => (
        <div key={type} mix={field()}>
          <label for={`input-demo-${type}`} mix={field.label()}>
            {label}
          </label>
          <input
            // Remix types an input's props by its type, so a type from a list needs the general props.
            {...({ type } as Props<'input'>)}
            id={`input-demo-${type}`}
            name={type}
            placeholder={placeholder}
            autocomplete={autocomplete}
            mix={input()}
          />
        </div>
      ))}
    </div>
  )
}

/** Suggestions from a native datalist, which the user may ignore. */
export function InputWithDatalist() {
  return () => (
    <div mix={field()}>
      <label for="input-demo-terms" mix={field.label()}>
        Payment terms
      </label>
      <input id="input-demo-terms" name="terms" list="input-demo-terms-list" placeholder="Net 30" mix={input()} />
      <datalist id="input-demo-terms-list">
        <option value="Due on receipt" />
        <option value="Net 15" />
        <option value="Net 30" />
        <option value="Net 60" />
      </datalist>
    </div>
  )
}

/** A search box beside its button. */
export function InputWithButton() {
  return () => (
    <form role="search" method="get" mix={[rowStyles, formStyles]}>
      <input type="search" name="q" aria-label="Search invoices" placeholder="Search…" mix={[input(), growStyles]} />
      <button type="submit" mix={button()}>
        Search
      </button>
    </form>
  )
}

/** A phone number beside its country code. */
export function InputWithNativeSelect() {
  return () => (
    <div mix={rowStyles}>
      <select name="dial-code" aria-label="Country code" mix={nativeSelect()}>
        <option value="+41" mix={nativeSelect.option({ selected: true })}>
          +41
        </option>
        <option value="+44">+44</option>
        <option value="+49">+49</option>
      </select>
      <input type="tel" name="phone" aria-label="Phone number" placeholder="44 123 45 67" mix={[input(), growStyles]} />
    </div>
  )
}
