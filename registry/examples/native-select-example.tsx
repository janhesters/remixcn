// RemixCN Native Select examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { field } from '#remixcn/ui/field.tsx'
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from '#remixcn/ui/native-select.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: space(4) })

/** Statuses, after an empty option that names the choice. */
export function NativeSelectBasic() {
  return () => (
    <NativeSelect name="status" aria-label="Status">
      <NativeSelectOption value="">Select status</NativeSelectOption>
      <NativeSelectOption value="todo">Todo</NativeSelectOption>
      <NativeSelectOption value="in-progress">In Progress</NativeSelectOption>
      <NativeSelectOption value="done">Done</NativeSelectOption>
      <NativeSelectOption value="cancelled">Cancelled</NativeSelectOption>
    </NativeSelect>
  )
}

/** Departments in labelled groups. */
export function NativeSelectWithGroups() {
  return () => (
    <NativeSelect name="department" aria-label="Department">
      <NativeSelectOption value="">Select department</NativeSelectOption>
      <NativeSelectOptGroup label="Engineering">
        <NativeSelectOption value="frontend">Frontend</NativeSelectOption>
        <NativeSelectOption value="backend">Backend</NativeSelectOption>
        <NativeSelectOption value="devops">DevOps</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Sales">
        <NativeSelectOption value="sales-rep">Sales Rep</NativeSelectOption>
        <NativeSelectOption value="account-manager">Account Manager</NativeSelectOption>
        <NativeSelectOption value="sales-director">Sales Director</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Operations">
        <NativeSelectOption value="support">Customer Support</NativeSelectOption>
        <NativeSelectOption value="product-manager">Product Manager</NativeSelectOption>
        <NativeSelectOption value="ops-manager">Operations Manager</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  )
}

/** A disabled select dims and sends nothing. */
export function NativeSelectDisabled() {
  return () => (
    <NativeSelect name="fruit" aria-label="Fruit, disabled" disabled>
      <NativeSelectOption value="">Disabled</NativeSelectOption>
      <NativeSelectOption value="apple">Apple</NativeSelectOption>
      <NativeSelectOption value="banana">Banana</NativeSelectOption>
      <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
    </NativeSelect>
  )
}

/** An invalid select shows the error state. Name the message with `aria-describedby`, as the field example does. */
export function NativeSelectInvalid() {
  return () => (
    <NativeSelect name="fruit" aria-label="Fruit, invalid" aria-invalid="true">
      <NativeSelectOption value="">Error state</NativeSelectOption>
      <NativeSelectOption value="apple">Apple</NativeSelectOption>
      <NativeSelectOption value="banana">Banana</NativeSelectOption>
      <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
    </NativeSelect>
  )
}

/** Right-to-left: the chevron sits on the mirrored side. */
export function NativeSelectRtl() {
  return () => (
    <div dir="rtl" lang="ar">
      <NativeSelect name="status" aria-label="الحالة">
        <NativeSelectOption value="">اختر الحالة</NativeSelectOption>
        <NativeSelectOption value="todo">مهام</NativeSelectOption>
        <NativeSelectOption value="in-progress">قيد التنفيذ</NativeSelectOption>
        <NativeSelectOption value="done">منجز</NativeSelectOption>
        <NativeSelectOption value="cancelled">ملغي</NativeSelectOption>
      </NativeSelect>
    </div>
  )
}

/** The small and the default size. */
export function NativeSelectSizes() {
  return () => (
    <div mix={stackStyles}>
      <NativeSelect size="sm" name="small" aria-label="Small" defaultValue="apple">
        <NativeSelectOption value="apple">Apple</NativeSelectOption>
        <NativeSelectOption value="banana">Banana</NativeSelectOption>
      </NativeSelect>
      <NativeSelect name="default" aria-label="Default" defaultValue="apple">
        <NativeSelectOption value="apple">Apple</NativeSelectOption>
        <NativeSelectOption value="banana">Banana</NativeSelectOption>
      </NativeSelect>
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
      <NativeSelect
        id="native-select-demo-country"
        name="country"
        autocomplete="country"
        defaultValue="ch"
        aria-describedby="native-select-demo-country-hint"
      >
        <NativeSelectOption value="">Select a country</NativeSelectOption>
        <NativeSelectOption value="at">Austria</NativeSelectOption>
        <NativeSelectOption value="de">Germany</NativeSelectOption>
        <NativeSelectOption value="ch">Switzerland</NativeSelectOption>
      </NativeSelect>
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
      <NativeSelect
        id="native-select-demo-currency"
        name="currency"
        value={currency}
        aria-describedby="native-select-demo-currency-hint"
        mix={on('change', (event) => {
          currency = (event.target as HTMLSelectElement).value
          void handle.update()
        })}
      >
        {currencies.map((code) => (
          <NativeSelectOption key={code} value={code}>
            {code}
          </NativeSelectOption>
        ))}
      </NativeSelect>
      <p id="native-select-demo-currency-hint" data-value="currency" mix={field.description()}>
        Invoices show amounts in {currency}.
      </p>
    </div>
  )
})
