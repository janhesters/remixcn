// RemixCN Native Select examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { field } from '#remixcn/ui/field.tsx'
import { nativeSelect } from '#remixcn/ui/native-select.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: space(4) })

/** Statuses, after an empty option that names the choice. */
export function NativeSelectBasic() {
  return () => (
    <select name="status" aria-label="Status" mix={nativeSelect()}>
      <option value="">Select status</option>
      <option value="todo">Todo</option>
      <option value="in-progress">In Progress</option>
      <option value="done">Done</option>
      <option value="cancelled">Cancelled</option>
    </select>
  )
}

/** Departments in labelled groups. */
export function NativeSelectWithGroups() {
  return () => (
    <select name="department" aria-label="Department" mix={nativeSelect()}>
      <option value="">Select department</option>
      <optgroup label="Engineering">
        <option value="frontend">Frontend</option>
        <option value="backend">Backend</option>
        <option value="devops">DevOps</option>
      </optgroup>
      <optgroup label="Sales">
        <option value="sales-rep">Sales Rep</option>
        <option value="account-manager">Account Manager</option>
        <option value="sales-director">Sales Director</option>
      </optgroup>
      <optgroup label="Operations">
        <option value="support">Customer Support</option>
        <option value="product-manager">Product Manager</option>
        <option value="ops-manager">Operations Manager</option>
      </optgroup>
    </select>
  )
}

/** A disabled select dims and sends nothing. */
export function NativeSelectDisabled() {
  return () => (
    <select name="fruit" aria-label="Fruit, disabled" disabled mix={nativeSelect()}>
      <option value="">Disabled</option>
      <option value="apple">Apple</option>
      <option value="banana">Banana</option>
      <option value="blueberry">Blueberry</option>
    </select>
  )
}

/** An invalid select shows the error state. Name the message with `aria-describedby`, as the field example does. */
export function NativeSelectInvalid() {
  return () => (
    <select name="fruit" aria-label="Fruit, invalid" aria-invalid="true" mix={nativeSelect()}>
      <option value="">Error state</option>
      <option value="apple">Apple</option>
      <option value="banana">Banana</option>
      <option value="blueberry">Blueberry</option>
    </select>
  )
}

/** Right-to-left: the chevron sits on the mirrored side. */
export function NativeSelectRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  let translations = {
    ar: {
      status: 'الحالة',
      placeholder: 'اختر الحالة',
      todo: 'مهام',
      inProgress: 'قيد التنفيذ',
      done: 'منجز',
      cancelled: 'ملغي',
    },
    he: {
      status: 'סטטוס',
      placeholder: 'בחר סטטוס',
      todo: 'לעשות',
      inProgress: 'בתהליך',
      done: 'הושלם',
      cancelled: 'בוטל',
    },
    en: {
      status: 'Status',
      placeholder: 'Select status',
      todo: 'Todo',
      inProgress: 'In Progress',
      done: 'Done',
      cancelled: 'Cancelled',
    },
  }

  return () => {
    let { language = 'ar' } = handle.props
    let text = translations[language]

    return (
      <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language}>
        <select name="status" aria-label={text.status} mix={nativeSelect()}>
          <option value="">{text.placeholder}</option>
          <option value="todo">{text.todo}</option>
          <option value="in-progress">{text.inProgress}</option>
          <option value="done">{text.done}</option>
          <option value="cancelled">{text.cancelled}</option>
        </select>
      </div>
    )
  }
}

/** The small and the default size. */
export function NativeSelectSizes() {
  return () => (
    <div mix={stackStyles}>
      <select name="small" aria-label="Small" mix={nativeSelect({ size: 'sm' })}>
        <option value="apple" mix={nativeSelect.option({ selected: true })}>
          Apple
        </option>
        <option value="banana">Banana</option>
      </select>
      <select name="default" aria-label="Default" mix={nativeSelect()}>
        <option value="apple" mix={nativeSelect.option({ selected: true })}>
          Apple
        </option>
        <option value="banana">Banana</option>
      </select>
    </div>
  )
}

/** In a field, the select fills the width and its label and description name it. */
export function NativeSelectWithField() {
  return () => (
    <div mix={field()}>
      <label for="native-select-demo-country" mix={field.label()}>
        Country
      </label>
      <select
        id="native-select-demo-country"
        name="country"
        autocomplete="country"
        aria-describedby="native-select-demo-country-hint"
        mix={nativeSelect()}
      >
        <option value="">Select a country</option>
        <option value="at">Austria</option>
        <option value="de">Germany</option>
        <option value="ch" mix={nativeSelect.option({ selected: true })}>
          Switzerland
        </option>
      </select>
      <p id="native-select-demo-country-hint" mix={field.description()}>
        Where the company is registered.
      </p>
    </div>
  )
}

const currencies = ['CHF', 'EUR', 'USD']

/**
 * A controlled currency. The client entry keeps the value, and the text
 * under the select follows each change.
 */
export const NativeSelectControlled = clientEntry(import.meta.url, function NativeSelectControlled(handle: Handle) {
  let currency = 'CHF'

  return () => (
    <div mix={field()}>
      <label for="native-select-demo-currency" mix={field.label()}>
        Currency
      </label>
      <select
        id="native-select-demo-currency"
        name="currency"
        value={currency}
        aria-describedby="native-select-demo-currency-hint"
        mix={[
          nativeSelect(),
          on('change', (event) => {
            currency = event.currentTarget.value
            void handle.update()
          }),
        ]}
      >
        {currencies.map((code) => (
          <option key={code} value={code}>
            {code}
          </option>
        ))}
      </select>
      <p id="native-select-demo-currency-hint" data-value="currency" mix={field.description()}>
        Invoices show amounts in {currency}.
      </p>
    </div>
  )
})
