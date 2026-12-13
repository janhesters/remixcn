// RemixCN Input examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle, Props } from 'remix/component'

import { InfoIcon } from '#remixcn/lib/icons.tsx'
import { Badge } from '#remixcn/ui/badge.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { ButtonGroup } from '#remixcn/ui/button-group.tsx'
import { Field, FieldDescription, FieldGroup, FieldLabel } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'
import type { InputType } from '#remixcn/ui/input.tsx'
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '#remixcn/ui/input-group.tsx'
import { NativeSelect, NativeSelectOption } from '#remixcn/ui/native-select.tsx'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '#remixcn/ui/select.tsx'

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
    <Field>
      <FieldLabel for="input-demo-api-key">API Key</FieldLabel>
      <input
        id="input-demo-api-key"
        name="api-key"
        type="password"
        placeholder="sk-..."
        autocomplete="off"
        aria-describedby="input-demo-api-key-hint"
        mix={input()}
      />
      <FieldDescription id="input-demo-api-key-hint">Your API key is encrypted and stored securely.</FieldDescription>
    </Field>
  )
}

/** A text input on its own. Without a visible label, aria-label names it. */
export function InputBasic() {
  return () => <input name="text" aria-label="Text" placeholder="Enter text" mix={input()} />
}

/** A label, the input and a description, as a field lays them out. */
export function InputField() {
  return () => (
    <Field>
      <FieldLabel for="input-field-username">Username</FieldLabel>
      <input
        id="input-field-username"
        name="username"
        type="text"
        placeholder="Enter your username"
        autocomplete="username"
        aria-describedby="input-field-username-hint"
        mix={input()}
      />
      <FieldDescription id="input-field-username-hint">Choose a unique username for your account.</FieldDescription>
    </Field>
  )
}

/** Fields stacked in a group, with the buttons of their form. */
export function InputFieldGroup(handle: Handle<{ action: string }>) {
  return () => (
    <form action={handle.props.action} method="get" mix={formStyles}>
      <FieldGroup>
        <Field>
          <FieldLabel for="fieldgroup-name">Name</FieldLabel>
          <input id="fieldgroup-name" name="name" placeholder="Jordan Lee" autocomplete="name" mix={input()} />
        </Field>
        <Field>
          <FieldLabel for="fieldgroup-email">Email</FieldLabel>
          <input
            id="fieldgroup-email"
            name="email"
            type="email"
            placeholder="name@example.com"
            autocomplete="email"
            aria-describedby="fieldgroup-email-hint"
            mix={input()}
          />
          <FieldDescription id="fieldgroup-email-hint">We'll send updates to this address.</FieldDescription>
        </Field>
        <Field orientation="horizontal">
          <button type="reset" mix={button({ variant: 'outline' })}>
            Reset
          </button>
          <button type="submit" mix={button()}>
            Submit
          </button>
        </Field>
      </FieldGroup>
    </form>
  )
}

/** A disabled input dims, is skipped by the keyboard and sends nothing. */
export function InputDisabled() {
  return () => (
    <Field disabled>
      <FieldLabel for="input-demo-disabled">Email</FieldLabel>
      <input
        id="input-demo-disabled"
        name="email"
        type="email"
        placeholder="Email"
        disabled
        aria-describedby="input-demo-disabled-hint"
        mix={input()}
      />
      <FieldDescription id="input-demo-disabled-hint">This field is currently disabled.</FieldDescription>
    </Field>
  )
}

/** An invalid input in its invalid field, with a description that says what's wrong. */
export function InputInvalid() {
  return () => (
    <Field invalid>
      <FieldLabel for="input-invalid">Invalid Input</FieldLabel>
      <input
        id="input-invalid"
        name="invalid"
        placeholder="Error"
        aria-invalid={true}
        aria-describedby="input-invalid-hint"
        mix={input()}
      />
      <FieldDescription id="input-invalid-hint">This field contains validation errors.</FieldDescription>
    </Field>
  )
}

/** A file input, whose button opens the system's file picker. */
export function InputFile() {
  return () => (
    <Field>
      <FieldLabel for="input-file-picture">Picture</FieldLabel>
      <input
        id="input-file-picture"
        name="picture"
        type="file"
        aria-describedby="input-file-picture-hint"
        mix={input()}
      />
      <FieldDescription id="input-file-picture-hint">Select a picture to upload.</FieldDescription>
    </Field>
  )
}

/** A search input and its button in one row. */
export function InputInline() {
  return () => (
    <Field orientation="horizontal">
      <input type="search" name="q" aria-label="Search" placeholder="Search..." mix={input()} />
      <button mix={button()}>Search</button>
    </Field>
  )
}

/** Two fields side by side, which stack when the room runs out. */
export function InputGrid() {
  return () => (
    <FieldGroup mix={twoColumnStyles}>
      <Field>
        <FieldLabel for="input-grid-first-name">First Name</FieldLabel>
        <input
          id="input-grid-first-name"
          name="first-name"
          placeholder="Jordan"
          autocomplete="given-name"
          mix={input()}
        />
      </Field>
      <Field>
        <FieldLabel for="input-grid-last-name">Last Name</FieldLabel>
        <input id="input-grid-last-name" name="last-name" placeholder="Lee" autocomplete="family-name" mix={input()} />
      </Field>
    </FieldGroup>
  )
}

/** A required input. The asterisk shows it, and the required attribute tells assistive technology. */
export function InputRequired() {
  return () => (
    <Field>
      <FieldLabel for="input-required">
        Required Field{' '}
        <span aria-hidden="true" mix={requiredMarkStyles}>
          *
        </span>
      </FieldLabel>
      <input
        id="input-required"
        name="required"
        placeholder="This field is required"
        required
        aria-describedby="input-required-hint"
        mix={input()}
      />
      <FieldDescription id="input-required-hint">This field must be filled out.</FieldDescription>
    </Field>
  )
}

/** A badge at the end of the label. */
export function InputBadge() {
  return () => (
    <Field>
      <FieldLabel for="input-badge">
        Webhook URL{' '}
        <Badge variant="secondary" mix={badgeEndStyles}>
          Beta
        </Badge>
      </FieldLabel>
      <input id="input-badge" name="webhook" type="url" placeholder="https://api.example.com/webhook" mix={input()} />
    </Field>
  )
}

/** An input group in a field: a prefix before the input and an icon after it. */
export const InputInputGroup = clientEntry(import.meta.url, function InputInputGroup() {
  return () => (
    <Field>
      <FieldLabel for="input-group-url">Website URL</FieldLabel>
      <InputGroup>
        <InputGroupInput id="input-group-url" name="website" placeholder="example.com" />
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InfoIcon />
        </InputGroupAddon>
      </InputGroup>
    </Field>
  )
})

/** An input joined to its button in a button group. */
export function InputButtonGroup() {
  return () => (
    <Field>
      <FieldLabel for="input-button-group">Search</FieldLabel>
      <ButtonGroup mix={fullGroupStyles}>
        <input id="input-button-group" name="q" placeholder="Type to search..." mix={[input(), groupInputStyles]} />
        <button mix={button({ variant: 'outline' })}>Search</button>
      </ButtonGroup>
    </Field>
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
      <FieldGroup>
        <Field>
          <FieldLabel for="form-name">Name</FieldLabel>
          <input
            id="form-name"
            name="name"
            type="text"
            placeholder="Evil Rabbit"
            autocomplete="name"
            required
            mix={input()}
          />
        </Field>
        <Field>
          <FieldLabel for="form-email">Email</FieldLabel>
          <input
            id="form-email"
            name="email"
            type="email"
            placeholder="john@example.com"
            autocomplete="email"
            aria-describedby="form-email-hint"
            mix={input()}
          />
          <FieldDescription id="form-email-hint">We'll never share your email with anyone.</FieldDescription>
        </Field>
        <div mix={twoColumnStyles}>
          <Field>
            <FieldLabel for="form-phone">Phone</FieldLabel>
            <input
              id="form-phone"
              name="phone"
              type="tel"
              placeholder="+1 (555) 123-4567"
              autocomplete="tel"
              mix={input()}
            />
          </Field>
          <Field>
            <FieldLabel for="form-country">Country</FieldLabel>
            <Select name="country" items={countries} defaultValue="us" autocomplete="country">
              <SelectTrigger id="form-country">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {countries.map((country) => (
                    <SelectItem key={country.value} value={country.value}>
                      {country.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
        </div>
        <Field>
          <FieldLabel for="form-address">Address</FieldLabel>
          <input
            id="form-address"
            name="address"
            type="text"
            placeholder="123 Main St"
            autocomplete="street-address"
            mix={input()}
          />
        </Field>
        <Field orientation="horizontal">
          <button type="reset" mix={button({ variant: 'outline' })}>
            Cancel
          </button>
          <button type="submit" mix={button()}>
            Submit
          </button>
        </Field>
      </FieldGroup>
    </form>
  )
})

/** The demo in Arabic, right to left. */
export function InputRtl() {
  return () => (
    <Field dir="rtl" lang="ar">
      <FieldLabel for="input-rtl-api-key">مفتاح API</FieldLabel>
      <input
        id="input-rtl-api-key"
        name="api-key"
        type="password"
        placeholder="sk-..."
        autocomplete="off"
        aria-describedby="input-rtl-api-key-hint"
        mix={input()}
      />
      <FieldDescription id="input-rtl-api-key-hint">مفتاح API الخاص بك مشفر ومخزن بأمان.</FieldDescription>
    </Field>
  )
}

/** A label above the input. */
export function InputWithLabel() {
  return () => (
    <Field>
      <FieldLabel for="input-demo-email">Email</FieldLabel>
      <input
        id="input-demo-email"
        name="email"
        type="email"
        placeholder="name@example.com"
        autocomplete="email"
        mix={input()}
      />
    </Field>
  )
}

/** A description the input's aria-describedby names. */
export function InputWithDescription() {
  return () => (
    <Field>
      <FieldLabel for="input-demo-username">Username</FieldLabel>
      <input
        id="input-demo-username"
        name="username"
        placeholder="ada.lovelace"
        autocomplete="username"
        aria-describedby="input-demo-username-hint"
        mix={input()}
      />
      <FieldDescription id="input-demo-username-hint">Your teammates see it on shared invoices.</FieldDescription>
    </Field>
  )
}

/** A read-only input can be focused, selected and sent, but not changed. */
export function InputReadOnly() {
  return () => (
    <Field>
      <FieldLabel for="input-demo-invoice-number">Invoice number</FieldLabel>
      <input
        id="input-demo-invoice-number"
        name="number"
        defaultValue="INV-2026-0042"
        readOnly
        aria-describedby="input-demo-invoice-number-hint"
        mix={input()}
      />
      <FieldDescription id="input-demo-invoice-number-hint">Numbers are given out in order.</FieldDescription>
    </Field>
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
    <FieldGroup>
      {types.map(({ type, label, placeholder, autocomplete }) => (
        <Field key={type}>
          <FieldLabel for={`input-demo-${type}`}>{label}</FieldLabel>
          <input
            // Remix types an input's props by its type, so a type from a list needs the general props.
            {...({ type } as Props<'input'>)}
            id={`input-demo-${type}`}
            name={type}
            placeholder={placeholder}
            autocomplete={autocomplete}
            mix={input()}
          />
        </Field>
      ))}
    </FieldGroup>
  )
}

/** Suggestions from a native datalist, which the user may ignore. */
export function InputWithDatalist() {
  return () => (
    <Field>
      <FieldLabel for="input-demo-terms">Payment terms</FieldLabel>
      <input id="input-demo-terms" name="terms" list="input-demo-terms-list" placeholder="Net 30" mix={input()} />
      <datalist id="input-demo-terms-list">
        <option value="Due on receipt" />
        <option value="Net 15" />
        <option value="Net 30" />
        <option value="Net 60" />
      </datalist>
    </Field>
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
      <NativeSelect name="dial-code" aria-label="Country code" defaultValue="+41">
        <NativeSelectOption value="+41">+41</NativeSelectOption>
        <NativeSelectOption value="+44">+44</NativeSelectOption>
        <NativeSelectOption value="+49">+49</NativeSelectOption>
      </NativeSelect>
      <input type="tel" name="phone" aria-label="Phone number" placeholder="44 123 45 67" mix={[input(), growStyles]} />
    </div>
  )
}
