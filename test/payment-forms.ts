// The card details and payment forms test/payment-forms.test.e2e.ts and test/site-payment-forms.test.e2e.ts
// enter, and the Field examples' setup that the first and its cleanup fixture, in
// test/fixtures/payment-forms-cleanup/, share.
import type { BrowserContext, Locator } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'
import type { TestContext } from 'remix/test'

import { createFieldExamples } from './fixtures/field/server.tsx'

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

/**
 * Opens the Field examples, hydrated, or in a context of their own without JavaScript. Records what the
 * page sends and every page and console error.
 */
export async function openPaymentForms(t: TestContext, { javaScriptEnabled = true } = {}) {
  let examples = await createFieldExamples()
  t.after(() => void examples.close())
  let server = await createTestServer((request) => examples.fetch(request))
  // The runner runs cleanups in the order they were added, and t.serve() adds the close of its page and
  // server. So the context without JavaScript closes first: on Node 24.3.0 a connection it keeps open,
  // even one that never sent a request, holds the server's close, and this file never reported in CI
  // (#495). A test that ends before the context exists has nothing to close.
  let context: BrowserContext | undefined
  t.after(() => context?.close())
  // t.serve() adds its cleanup only once it opened its page, so a server it never took closes here.
  let page = await t.serve(server).catch(async (error: unknown) => {
    await server.close()
    throw error
  })
  if (!javaScriptEnabled) {
    context = await page.context().browser()!.newContext({ javaScriptEnabled: false, baseURL: server.baseUrl })
    page = await context.newPage()
  }

  let errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
  let sent: string[] = []
  page.on('request', (request) => sent.push(`${request.url()} ${request.postData() ?? ''}`))

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  if (javaScriptEnabled) await page.locator('html[data-ready]').waitFor({ state: 'attached' })
  return { page, server, context, errors, sent }
}
