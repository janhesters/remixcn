import { readFileSync } from 'node:fs'

import * as assert from 'remix/assert'
import { jsx } from 'remix/component/jsx-runtime'
import { renderToString } from 'remix/component/server'
import { describe, it } from 'remix/test'

import { InvoiceForm } from '../../../../registry/examples/form.tsx'
import { installedFiles } from '../reference.ts'
import { tags } from '../../../../test/html.ts'
import { checkInvoice } from '../../../../test/fixtures/form/invoice.ts'
import { sharedRules, snippets } from './forms.tsx'

const read = (file: string) =>
  readFileSync(new URL(`../../../../${file}`, import.meta.url), 'utf8')
    .split('\n')
    .map((line) => line.trim())

/** The snippet's code lines, without imports, which differ between the app and the repository. */
function codeLines(code: string) {
  return code
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '' && !line.startsWith('import ') && !line.startsWith('} from '))
}

/** Whether the lines appear in the file in the same order, one right after the other or with other lines between. */
function followsInOrder(file: string[], lines: string[]) {
  let at = 0
  for (let line of lines) {
    at = file.indexOf(line, at)
    if (at === -1) return false
    at += 1
  }
  return true
}

/** The steps the guide's controller keeps from the fixture's routes, in their order. */
const actionSteps = [
  'function describeInvoice(number: string, { customer, amount, currency, due }: Invoice) {',
  'return `Invoice ${number} for ${customer} over ${currency} ${amount.toFixed(2)}, due ${due}, is ready to send.`',
  'let invoices = new Map<string, Invoice>()',
  "let number = new URL(context.request.url).searchParams.get('created') ?? ''",
  'let invoice = invoices.get(number)',
  'let notice = invoice ? describeInvoice(number, invoice) : undefined',
  'let outcome = checkInvoice(await context.request.formData())',
  "if ('result' in outcome) {",
  'status: outcome.status,',
  'let number = `INV-${1001 + invoices.size}`',
  'invoices.set(number, outcome.invoice)',
  "// 303 makes the browser load the page with GET, so a reload doesn't post the invoice again.",
]

describe('the forms guide', () => {
  it('shows the billing email field as the installed Form recipe has it', () => {
    assert.ok(
      followsInOrder(read('registry/examples/form.tsx'), codeLines(snippets.field.code)),
      `registry/examples/form.tsx doesn't have:\n${snippets.field.code}`,
    )
  })

  it("shows the server's checks the form fixture runs", () => {
    assert.ok(
      followsInOrder(read('test/fixtures/form/invoice.ts'), codeLines(snippets.checks.code)),
      `test/fixtures/form/invoice.ts doesn't follow:\n${snippets.checks.code}`,
    )
  })

  it("keeps the form fixture's action steps in its controller", () => {
    assert.ok(followsInOrder(codeLines(snippets.controller.code), actionSteps), snippets.controller.code)
    assert.ok(followsInOrder(read('test/fixtures/form/server.tsx'), actionSteps), 'test/fixtures/form/server.tsx')
  })

  it("imports the fixture's modules, and the recipe from where the app installs it", () => {
    let imports = (code: string) =>
      new Set(
        [...code.matchAll(/from '([^']+)'/g)].map(([, source]) =>
          source!.replace(/^.*\/(registry\/examples|ui\/public\/components)\//, 'components/'),
        ),
      )
    let fixture = (file: string) =>
      readFileSync(new URL(`../../../../test/fixtures/form/${file}`, import.meta.url), 'utf8')

    assert.deepEqual(imports(snippets.checks.code), imports(fixture('invoice.ts')))
    let fixtureModules = new Set([...imports(fixture('server.tsx')), ...imports(fixture('page.tsx'))])
    for (let source of [...imports(snippets.controller.code), ...imports(snippets.page.code)]) {
      if (source.startsWith('remix/') || source.startsWith('components/')) {
        assert.ok(fixtureModules.has(source), `${source} isn't imported by the form fixture`)
      }
    }
  })

  it("describes the amount and date posts the browser refuses, which the fixture's server checks refuse too", async () => {
    let html = await renderToString(jsx(InvoiceForm, { action: '/invoices' }))
    let control = (name: string) => tags(html, 'input').find((tag) => tag.attributes.get('name') === name)?.attributes
    assert.equal(control('amount')?.get('step'), sharedRules.amount.step)
    assert.equal(control('amount')?.get('min'), '1')
    assert.equal(control('due')?.get('type'), 'date')
    assert.equal(control('due')?.get('min'), sharedRules.due.min)

    let post = (fields: Record<string, string>) => {
      let data = new FormData()
      let valid = {
        customer: 'Fixture Co.',
        email: 'billing@example.com',
        amount: '250',
        currency: 'CHF',
        due: '2026-12-31',
      }
      for (let [name, value] of Object.entries({ ...valid, ...fields })) data.set(name, value)
      return checkInvoice(data)
    }
    let refused = (fields: Record<string, string>) => {
      let outcome = post(fields)
      return 'result' in outcome ? outcome.result.errors : undefined
    }
    assert.ok('invoice' in post({}))
    assert.ok('invoice' in post({ amount: '10.05', due: '2028-02-29' }))
    assert.deepEqual(refused({ amount: sharedRules.amount.value }), {
      amount: [{ message: 'Enter an amount in steps of 0.05, such as 10.05.' }],
    })
    assert.deepEqual(refused({ due: sharedRules.due.value }), {
      due: [{ message: 'Enter a due date that exists, in 2026 or later.' }],
    })
    assert.ok(refused({ amount: '0.5' })?.amount)
    assert.ok(refused({ due: '2025-12-31' })?.due)
  })
})

describe('the Form reference', () => {
  it('lists every file the Manual installation copies, the theme and license texts too, at the same paths', () => {
    let reference = readFileSync(new URL('../../../../docs/components/form.md', import.meta.url), 'utf8')
    let rows = [...reference.matchAll(/^\| `([^`]+)` \| `([^`]+)` \|$/gm)].map(([, from, to]) => `${from} -> ${to}`)
    let manual = installedFiles(['form']).map((file) => `${file.path} -> ${file.installsTo}`)
    assert.deepEqual([...rows].sort(), [...manual].sort())
  })
})
