import type { Locator } from 'playwright'

const holder = 'Ada Lovelace'
export const cardNumber = '4012 8888 8888 1881'
const cvv = '739'

/** Whether a text holds any of the card details the tests enter. */
export const holdsCardDetail = (text: string) =>
  [holder, cardNumber, cvv, encodeURIComponent(holder), encodeURIComponent(cardNumber), '8888'].some((detail) =>
    text.includes(detail),
  )

/** The payment forms of the Field and Label examples, by their fixture id and their docs example. */
export const paymentForms = [
  {
    id: 'field-payment',
    docs: { path: 'docs/components/field/', example: 'FieldDemo', module: 'field-example' },
    name: 'Name on Card',
    number: 'Card Number',
    submit: 'Submit',
    kept: 'Nothing was sent.',
  },
  {
    id: 'field-payment-rtl',
    docs: { path: 'docs/components/field/', example: 'FieldRtl', module: 'field-example' },
    name: 'الاسم على البطاقة',
    number: 'رقم البطاقة',
    submit: 'إرسال',
    kept: 'لم يُرسل شيء.',
  },
  {
    id: 'label-payment',
    docs: { path: 'docs/components/label/', example: 'LabelInField', module: 'label-example' },
    name: 'Name on Card',
    number: 'Card Number',
    submit: 'Submit',
    kept: 'Nothing was sent.',
  },
]

export type PaymentForm = (typeof paymentForms)[number]

/** Types the card holder, number and CVV into a payment form. */
export async function fillCard(form: PaymentForm, within: Locator) {
  await within.getByLabel(form.name, { exact: true }).fill(holder)
  await within.getByLabel(form.number, { exact: true }).fill(cardNumber)
  await within.getByLabel('CVV', { exact: true }).fill(cvv)
}
