// The server's side of the Form recipe: the rules an invoice must meet, as
// a Remix app's action would check them with remix/data-schema. It runs only
// on the server, so it stays out of the registry files users install.
import * as s from 'remix/data-schema'
import * as f from 'remix/data-schema/form-data'

import { invoiceCurrencies, invoiceFormFields } from '../../../registry/examples/form.tsx'
import type { InvoiceFormField, InvoiceFormResult } from '../../../registry/examples/form.tsx'

export interface Invoice {
  customer: string
  email: string
  amount: number
  currency: (typeof invoiceCurrencies)[number]
  due: string
  note: string
}

const text = () => s.defaulted(s.string(), '').transform((value) => value.trim())
const required = (message: string) => text().refine((value) => value.length > 0, message)

/** Whether the amount is 1 plus a whole number of 0.05 steps, as the amount field's min and step allow. */
const fitsStep = (amount: number) => Math.abs(amount * 20 - Math.round(amount * 20)) < 1e-9

/** Whether the text is a YYYY-MM-DD day that exists, as a date field sends it. */
function isDay(value: string) {
  let match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return false
  let [year, month, day] = match.slice(1).map(Number) as [number, number, number]
  return new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10) === value
}

/**
 * The browser checks the required fields, the email type, the amount's
 * minimum and step, the day and the note's length before it sends the form.
 * A request can skip those checks, so the server checks them again and adds
 * what only it knows: the approval limit.
 */
const invoiceSchema = f.object({
  customer: f.field(required('Enter the customer.')),
  email: f.field(
    text().refine((value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), 'Enter an email address like name@example.com.'),
  ),
  amount: f.field(
    text()
      .refine((value) => value !== '' && Number(value) >= 1, 'Enter an amount of at least 1.')
      .transform(Number)
      .refine(fitsStep, 'Enter an amount in steps of 0.05, such as 10.05.')
      .refine((amount) => amount <= 10_000, 'Invoices over 10,000 need a second approver.'),
  ),
  currency: f.field(
    text().refine(
      (value): value is Invoice['currency'] => (invoiceCurrencies as readonly string[]).includes(value),
      `Choose ${invoiceCurrencies.join(', ')}.`,
    ),
  ),
  due: f.field(
    text().refine((value) => isDay(value) && value >= '2026-01-01', 'Enter a due date that exists, in 2026 or later.'),
  ),
  note: f.field(text().refine((value) => value.length <= 500, 'Keep the note to 500 characters.')),
})

/** The submitted text of each field, to render a refused form with. Files and missing fields become ''. */
export function readValues(data: FormData): Record<InvoiceFormField, string> {
  return Object.fromEntries(
    invoiceFormFields.map((name) => {
      let value = data.get(name)
      return [name, typeof value === 'string' ? value : '']
    }),
  ) as Record<InvoiceFormField, string>
}

/** Groups Standard Schema issues by the field their path starts with. */
export function errorsByField(issues: ReadonlyArray<{ message: string; path?: ReadonlyArray<unknown> }>) {
  let errors: InvoiceFormResult['errors'] = {}
  for (let issue of issues) {
    let name = issue.path?.[0]
    if (typeof name !== 'string' || !(invoiceFormFields as readonly string[]).includes(name)) continue
    let field = name as InvoiceFormField
    errors[field] = [...(errors[field] ?? []), { message: issue.message }]
  }
  return errors
}

export type InvoiceOutcome = { invoice: Invoice } | { status: 400 | 409; result: InvoiceFormResult }

/**
 * Checks a posted invoice. A field that breaks a rule is that field's error,
 * with a 400. A customer with a closed account refuses the whole operation,
 * with a 409, and marks no field invalid.
 */
export function checkInvoice(data: FormData): InvoiceOutcome {
  let values = readValues(data)
  let parsed = s.parseSafe(invoiceSchema, data)
  if (!parsed.success) return { status: 400, result: { values, errors: errorsByField(parsed.issues) } }

  let invoice = parsed.value as Invoice
  if (/closed/i.test(invoice.customer)) {
    return {
      status: 409,
      result: {
        values,
        formError: `${invoice.customer} has a closed account, so nothing was saved. Reopen the account or choose another customer.`,
      },
    }
  }
  return { invoice }
}
