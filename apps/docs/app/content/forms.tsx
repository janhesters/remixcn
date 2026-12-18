import { shadcnAddCommand } from '../install.ts'
import type { DocsPage } from '../page.ts'
import { repository } from '../site.ts'
import { A, Code, List, P, Section, Snippet } from '../ui.tsx'
import type { GuideSnippet } from './rtl.tsx'

const sections = {
  flow: { id: 'how-it-works', title: 'How it works' },
  install: { id: 'install-the-form', title: 'Install the form' },
  browser: { id: 'browser-checks', title: 'Let the browser check first' },
  server: { id: 'server-checks', title: 'Check the post on the server' },
  action: { id: 'action', title: 'Answer from the action' },
  errors: { id: 'accessible-errors', title: 'Accessible errors' },
  noScript: { id: 'without-javascript', title: 'Without JavaScript' },
  example: { id: 'try-it', title: 'Try it' },
}

/**
 * The code the guide shows, in the files of an app that `remix new` set up.
 * The field is an excerpt of registry/examples/form.tsx, and the checks and
 * the action follow test/fixtures/form/invoice.ts and server.tsx, which
 * forms.test.ts checks. test/cli.test.ts writes every module into a fresh
 * Remix 3 app with the Form recipe installed, typechecks it, and posts to its
 * action.
 */
export const snippets = {
  install: { file: 'Terminal', code: shadcnAddCommand(['form']) },
  field: {
    file: 'app/ui/public/components/form.tsx',
    code: `let control = (name: InvoiceFormField, hint?: 'hint') => ({
  id: id(name),
  name,
  // Without JavaScript, the browser focuses the first field the server rejected.
  autofocus: name === firstRejected ? true : undefined,
  'aria-invalid': state[name].invalid,
  'aria-describedby': describedBy(hint && id(\`\${name}-hint\`), state[name].invalid && id(\`\${name}-error\`)),
})

<div mix={field({ invalid: state.email.invalid })}>
  <label for={id('email')} mix={field.label()}>
    Billing email (required)
  </label>
  <input
    {...control('email', 'hint')}
    type="email"
    defaultValue={values.email}
    autocomplete="email"
    required
    mix={input()}
  />
  <p id={id('email-hint')} mix={field.description()}>
    The invoice and its reminders go here.
  </p>
  <FieldError id={id('email-error')} errors={state.email.errors} />
</div>`,
  },
  checks: {
    file: 'app/actions/invoices/invoice.ts',
    code: `import * as s from 'remix/data-schema'
import * as f from 'remix/data-schema/form-data'

import { invoiceCurrencies, invoiceFormFields } from '../../ui/public/components/form.tsx'
import type { InvoiceFormField, InvoiceFormResult } from '../../ui/public/components/form.tsx'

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

const fitsStep = (amount: number) => Math.abs(amount * 20 - Math.round(amount * 20)) < 1e-9

function isDay(value: string) {
  let match = /^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(value)
  if (!match) return false
  let [year, month, day] = match.slice(1).map(Number) as [number, number, number]
  return new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10) === value
}

const invoiceSchema = f.object({
  customer: f.field(required('Enter the customer.')),
  email: f.field(
    text().refine((value) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value), 'Enter an email address like name@example.com.'),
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
      \`Choose \${invoiceCurrencies.join(', ')}.\`,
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
        formError: \`\${invoice.customer} has a closed account, so nothing was saved. Reopen the account or choose another customer.\`,
      },
    }
  }
  return { invoice }
}`,
  },
  routes: {
    file: 'app/routes.ts',
    code: `import { form, get, route } from 'remix/routes'

export const routes = route({
  // The routes remix new wrote, such as assets and home, stay as they are.
  invoices: form('/invoices'),
})`,
  },
  page: {
    file: 'app/actions/invoices/page.tsx',
    code: `import type { Handle } from 'remix/component'

import { InvoiceForm } from '../../ui/public/components/form.tsx'
import type { InvoiceFormResult } from '../../ui/public/components/form.tsx'
import { routes } from '../../routes.ts'
import { Document } from '../document.tsx'

export interface InvoicePageProps extends InvoiceFormResult {
  notice?: string
}

export function InvoicePage(handle: Handle<InvoicePageProps>) {
  return () => {
    let { values, errors, formError, notice } = handle.props

    return (
      <Document title="New invoice">
        <main>
          <InvoiceForm
            action={routes.invoices.action.href()}
            values={values}
            errors={errors}
            formError={formError}
            notice={notice}
          />
        </main>
      </Document>
    )
  }
}`,
  },
  controller: {
    file: 'app/actions/invoices/controller.tsx',
    code: `import { createController } from 'remix/router'

import { routes } from '../../routes.ts'
import { checkInvoice } from './invoice.ts'
import type { Invoice } from './invoice.ts'
import { InvoicePage } from './page.tsx'

function describeInvoice(number: string, { customer, amount, currency, due }: Invoice) {
  return \`Invoice \${number} for \${customer} over \${currency} \${amount.toFixed(2)}, due \${due}, is ready to send.\`
}

// Invoices live in memory while the server runs. Save them in your database instead.
let invoices = new Map<string, Invoice>()

export default createController(routes.invoices, {
  actions: {
    index(context) {
      let number = new URL(context.request.url).searchParams.get('created') ?? ''
      let invoice = invoices.get(number)
      let notice = invoice ? describeInvoice(number, invoice) : undefined
      return context.render(<InvoicePage notice={notice} />)
    },
    async action(context) {
      let outcome = checkInvoice(await context.request.formData())
      if ('result' in outcome) {
        return context.render(<InvoicePage {...outcome.result} />, {
          status: outcome.status,
        })
      }

      let number = \`INV-\${1001 + invoices.size}\`
      invoices.set(number, outcome.invoice)
      // 303 makes the browser load the page with GET, so a reload doesn't post the invoice again.
      let location = \`\${routes.invoices.index.href()}?created=\${number}\`
      return new Response(null, { status: 303, headers: { Location: location } })
    },
  },
})`,
  },
  router: {
    file: 'app/router.ts',
    code: `import { createRouter, type RouterContext } from 'remix/router'
import { render } from 'remix/middleware/render'
import { staticFiles } from 'remix/middleware/static'

import controller from './actions/controller.tsx'
import invoicesController from './actions/invoices/controller.tsx'
import { assets } from './assets.ts'
import { routes } from './routes.ts'

export const router = createRouter({
  middleware: [staticFiles('./public', { index: false }), render({ assets })],
})

export type AppContext = RouterContext<typeof router>

declare module 'remix' {
  interface RouterTypes {
    context: AppContext
  }
}

router.map(routes, controller)
router.map(routes.invoices, invoicesController)`,
  },
} satisfies Record<string, GuideSnippet>

/**
 * Posts the browser refuses and the server's checks refuse too, as the guide
 * describes them. forms.test.ts runs them through the form fixture's checks.
 */
export const sharedRules = {
  amount: { value: '10.03', step: '0.05' },
  due: { value: '2026-02-30', min: '2026-01-01' },
}

const fixture = `${repository}/tree/main/test/fixtures/form`

export const page: DocsPage = {
  path: 'docs/forms/',
  title: 'Forms',
  summary:
    'Build a Remix 3 form with Field: the browser checks it first, your action checks it again, and a refused post comes back with what the user typed and errors every reader gets.',
  seo: { title: 'Remix 3 forms with Field, browser validation and server errors' },
  keywords: [
    'form',
    'forms',
    'validation',
    'constraint validation',
    'server validation',
    'action',
    'FormData',
    'data-schema',
    'aria-invalid',
    'aria-describedby',
    'FieldError',
    'errors',
    'redirect',
    '303',
    'react hook form',
    'zod',
  ],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Section {...sections.flow}>
        <P>
          A Remix 3 form is a native <Code>{'<form method="post">'}</Code> that posts to a route action. shadcn's Forms
          guide builds one with React Hook Form and Zod; RemixCN builds the same flow with what the browser and Remix
          already have. This guide follows the <A to="docs/components/form/">Form</A> recipe, an invoice form made of{' '}
          <A to="docs/components/field/">Field</A>, from start to end:
        </P>
        <List ordered>
          <li>A GET request renders the empty form.</li>
          <li>
            The browser checks the fields' HTML constraints, such as <Code>required</Code> and <Code>type="email"</Code>
            , and doesn't send the form while one fails.
          </li>
          <li>
            The form posts its fields as <Code>FormData</Code>. Your action reads them and checks every field again.
          </li>
          <li>
            A refused post renders the same form again, with status 400, the values the user sent and an error under
            each field the server rejected.
          </li>
          <li>A saved post redirects with status 303 to a page that says what was saved.</li>
        </List>
        <P>
          The code below is written for <Code>remix@3.5.0</Code>, in the files of an app that <Code>npx remix new</Code>{' '}
          set up.
        </P>
      </Section>
      <Section {...sections.install}>
        <P>
          Copy the Form recipe into your app. Open the Form page's{' '}
          <A to="docs/components/form/#installation-manual">Manual</A> installation and copy each file it shows to the
          path above its code: <Code>form.tsx</Code>, the Field, Input, Native Select, Textarea, Alert and Button it's
          made of, their helpers, the theme stylesheet and the license texts. The files already import each other by
          relative paths.
        </P>
        <P>
          Your document links the theme stylesheet, as <A to="docs/installation/#theme">Link the theme</A> shows, and
          your browser entry starts Remix's runtime, as{' '}
          <A to="docs/installation/#client-entries">Start the browser runtime</A> shows. Skip either step your app does
          already.
        </P>
        <P>
          Or let shadcn's CLI write the same files, in an app set up as{' '}
          <A to="docs/installation/#shadcn">Installation</A> shows:
        </P>
        <Snippet title={snippets.install.file} code={snippets.install.code} label="the Form install command" />
        <P>
          <Code>form.tsx</Code> lands in your components directory. It exports <Code>InvoiceForm</Code>, the names it
          sends in <Code>invoiceFormFields</Code>, and the <Code>InvoiceFormResult</Code> type your action renders it
          with. The file is yours: rename the fields and the invoice to fit your app.
        </P>
        <P>
          Your own files import it by its relative path. The paths below are the default ones, from route files in{' '}
          <Code>app/actions/invoices/</Code>.
        </P>
      </Section>
      <Section {...sections.browser}>
        <P>
          Each control carries the constraints the browser can check on its own: <Code>required</Code>,{' '}
          <Code>type</Code>, <Code>min</Code>, <Code>maxLength</Code> or <Code>pattern</Code>. This is the billing email
          field in the installed <Code>form.tsx</Code>, with the props every control gets:
        </P>
        <Snippet title={snippets.field.file} code={snippets.field.code} label="the billing email field" />
        <List>
          <li>
            The label's <Code>for</Code> names the control's <Code>id</Code>, so the label names the field and a click
            on it focuses the control.
          </li>
          <li>
            An empty field or an address without an <Code>@</Code> stops the submit. Without JavaScript, the browser
            shows its own message next to the field. Once the form's script runs, it listens for the browser's{' '}
            <Code>invalid</Code> event, shows that message in the field's <Code>FieldError</Code> instead, focuses the
            first invalid field, and clears the message as soon as the field is fixed.
          </li>
          <li>
            The browser's checks only save a round trip. A request can skip them, so the server checks every field
            again.
          </li>
        </List>
      </Section>
      <Section {...sections.server}>
        <P>
          Describe what a valid post holds with <Code>remix/data-schema</Code>, which comes with Remix. The schema reads
          each field from the <Code>FormData</Code>, trims the text, and adds a rule only the server knows: invoices
          over 10,000 need a second approver. It lives beside the action, in the server's code, so the browser never
          loads it:
        </P>
        <Snippet title={snippets.checks.file} code={snippets.checks.code} label="the server's checks" />
        <List>
          <li>
            <Code>s.parseSafe()</Code> returns the parsed invoice, or its issues. <Code>errorsByField()</Code> groups
            the issues by the field their path names, which is what the form's <Code>errors</Code> prop takes.
          </li>
          <li>
            <Code>readValues()</Code> keeps the text the user sent, as they sent it, so a refused form shows it again.
            Only the parsed invoice is saved.
          </li>
          <li>
            A failure that isn't one field's fault, such as a customer with a closed account, is a{' '}
            <Code>formError</Code> with status 409. It shows above the form and marks no field invalid.
          </li>
        </List>
        <P>
          The schema repeats the browser's own rules, so a post that skips the browser gets the same answer. Two of them
          take more than a comparison:
        </P>
        <List>
          <li>
            Amount: the field's <Code>min</Code> is 1 and its <Code>step</Code> is {sharedRules.amount.step}, so the
            browser refuses {sharedRules.amount.value}. <Code>fitsStep()</Code> refuses it too: an amount fits when 20
            times it is a whole number, within a small margin for floating point.
          </li>
          <li>
            Due date: the browser's date field sends only days that exist, from {sharedRules.due.min} on.{' '}
            <Code>isDay()</Code> refuses a day that doesn't exist, such as {sharedRules.due.value}: it builds the day in
            UTC and checks that it reads back as the same text.
          </li>
        </List>
        <P>When you change a constraint in the field, change its rule in the schema with it.</P>
      </Section>
      <Section {...sections.action}>
        <P>
          <Code>form()</Code> pairs a GET page and a POST action at one URL, here <Code>/invoices</Code>. Import it and
          add the route to your routes:
        </P>
        <Snippet title={snippets.routes.file} code={snippets.routes.code} label="the invoice routes" />
        <P>
          The page renders the form inside your app's <Code>Document</Code>, with whatever the action gives it:
        </P>
        <Snippet title={snippets.page.file} code={snippets.page.code} label="the invoice page" />
        <P>
          The controller answers both requests. <Code>index</Code> renders the form, with a notice after a save.{' '}
          <Code>action</Code> reads the post with <Code>context.request.formData()</Code> and checks it:
        </P>
        <Snippet title={snippets.controller.file} code={snippets.controller.code} label="the invoice controller" />
        <List>
          <li>
            A refused post renders the page again with status 400 or 409. Redirecting instead would load an empty form
            and lose what the user typed.
          </li>
          <li>
            A saved post answers <Code>303 See Other</Code>, so the browser loads the page with GET, and a reload
            doesn't post the invoice again.
          </li>
          <li>
            The in-memory <Code>Map</Code> only keeps the example short. Every visitor shares it, and <Code>index</Code>{' '}
            shows the notice of any saved invoice whose number is in the link, whoever created it. When you save
            invoices in your database instead, record who owns each one. Check that the user may create the invoice
            before you save it and redirect, and that the visitor may see it before <Code>index</Code> shows its notice.
          </li>
        </List>
        <P>
          Then map the controller in your router, beside the one <Code>remix new</Code> wrote:
        </P>
        <Snippet title={snippets.router.file} code={snippets.router.code} label="the router" />
      </Section>
      <Section {...sections.errors}>
        <P>
          When the action renders a refused post, <Code>InvoiceForm</Code> marks each rejected field so that every
          reader gets the error, not only those who see the red border:
        </P>
        <List>
          <li>
            The control gets <Code>aria-invalid="true"</Code>, so a screen reader announces it as invalid, and the{' '}
            <Code>Field</Code> around it turns invalid with it. The border and the label change color, and the error's
            icon and text say what's wrong, so no state relies on color alone.
          </li>
          <li>
            The error is a <Code>FieldError</Code> with its own <Code>id</Code>, such as{' '}
            <Code>invoice-form-amount-error</Code>. The control's <Code>aria-describedby</Code> names it after the
            field's help text, so a screen reader reads the message when the field takes focus.{' '}
            <Code>describedBy()</Code> from Field joins the ids and leaves out the ones that don't apply.
          </li>
          <li>
            <Code>FieldError</Code> is a <Code>role="alert"</Code>, so an error that appears while the user works is
            announced.
          </li>
          <li>
            The first rejected field gets <Code>autofocus</Code>, so focus lands on it when the page loads. When Remix's
            runtime renders the answer in place, the form focuses that field itself.
          </li>
          <li>
            A <Code>formError</Code> shows as a destructive <A to="docs/components/alert/">Alert</A> that the form's{' '}
            <Code>aria-describedby</Code> names, and a saved notice as a polite status.
          </li>
        </List>
        <P>
          The <A to="docs/components/field/">Field</A> reference lists each part and its props, and the{' '}
          <A to="docs/components/form/">Form</A> recipe's page shows the whole form and its keyboard and accessibility
          notes.
        </P>
      </Section>
      <Section {...sections.noScript}>
        <P>The whole flow works with JavaScript off, since the browser and the server do every step:</P>
        <List>
          <li>
            The browser checks the constraints and shows its own messages. Once they pass, it posts the form to{' '}
            <Code>/invoices</Code> and loads the answer as a new page.
          </li>
          <li>
            The server's answer is HTML with the values in the fields, <Code>aria-invalid="true"</Code>, the errors in
            place, their ids in <Code>aria-describedby</Code>, and <Code>autofocus</Code> on the first rejected field.
          </li>
          <li>A save redirects to the page with its notice.</li>
        </List>
        <P>
          With JavaScript, Remix's runtime posts the same form, renders the action's answer in place and follows the
          redirect, so the page doesn't reload. <Code>InvoiceForm</Code> takes the answer's errors and starts empty
          again after a save. Meanwhile, <Code>pending()</Code> from the Navigation helper marks the submit button with{' '}
          <Code>aria-busy="true"</Code> and <Code>data-pending</Code>, which your CSS may style. It disables nothing.
        </P>
        <P>A user may edit the form before its script runs. Nothing they did is lost:</P>
        <List>
          <li>
            Text typed into a field stays, since the fields are uncontrolled. Remix replays an <Code>input</Code> event
            for each field edited before hydration, so <Code>InvoiceForm</Code> counts those edits too: a fix typed
            before the script ran clears that field's server error.
          </li>
          <li>
            A choice in a <A to="docs/components/native-select/">Native Select</A>, such as the currency, stays too.
            Since Remix 3.3, hydration keeps a select's options as the server rendered them, with the choice the user
            made in the meantime, so the select doesn't jump back to its <Code>defaultValue</Code>.
          </li>
        </List>
      </Section>
      <Section {...sections.example}>
        <P>
          Start your app, open <Code>/invoices</Code>, and try each answer:
        </P>
        <List ordered>
          <li>
            Submit the empty form. The browser stops it, and Customer shows its message: a native validation error, with
            nothing sent.
          </li>
          <li>
            Fill in every required field with an amount of 20000, then submit. The server refuses it with status 400:
            the form comes back with what you typed, Amount is invalid, its error says invoices over 10,000 need a
            second approver, and focus is on Amount.
          </li>
          <li>
            Set the amount to 250 and the customer to Closed Account Ltd. The server refuses the whole invoice with
            status 409 and an alert above the form, and no field turns invalid.
          </li>
          <li>Change the customer and submit. The invoice is saved, and the page says what was created.</li>
        </List>
        <P>
          The <A to="docs/components/form/">Form</A> page runs the form live, and its submit stays on the page, since
          the site has no server. The repository's <A href={fixture}>form fixture</A> serves the same form and checks
          with <Code>bun run form-examples</Code>, and its{' '}
          <A href={`${repository}/blob/main/test/form.test.e2e.ts`}>end-to-end tests</A> run every answer above in
          Chromium, Firefox and WebKit, with and without JavaScript.
        </P>
      </Section>
    </>
  ),
}
