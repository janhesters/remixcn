import * as examples from '../../../../../registry/examples/form.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'form',
  keywords: ['validation', 'server validation', 'react hook form', 'zod', 'data-schema', 'errors', 'recipe', 'action'],
  usage: `// remixcn add form installs it in your components directory.
import { InvoiceForm } from '#remixcn/components/form.tsx'

// GET: an empty form, or the notice of the last save.
<InvoiceForm action="/invoices" notice={notice} />

// A refused POST: the values the user sent, the field errors, or an error for the whole form.
<InvoiceForm action="/invoices" values={values} errors={errors} formError={formError} />`,
  usageNotes: () => (
    <>
      <P>
        Form is a companion recipe to shadcn's Forms guide, which builds a form from{' '}
        <A to="docs/components/field/">Field</A> with React Hook Form and Zod. RemixCN's recipe builds the same flows
        with what the browser and Remix already have: <Code>{'<form method="post">'}</Code>, HTML constraints,{' '}
        <Code>FormData</Code>, and an action that checks the post again on the server.
      </P>
      <P>Three places hold the form. Change them together:</P>
      <List ordered>
        <li>
          The fields, in the installed <Code>form.tsx</Code>. Add a name to <Code>invoiceFormFields</Code>, render it
          like its neighbors, and give the browser what it can check: <Code>required</Code>, <Code>type</Code>,{' '}
          <Code>min</Code>, <Code>maxLength</Code> or <Code>pattern</Code>.
        </li>
        <li>
          The server's checks, in your app, such as a <Code>remix/data-schema</Code> schema. Check every field again,
          since a request can skip the browser's checks.
        </li>
        <li>
          The action, in your route: render a refused post with status 400 and its values and errors, and redirect a
          saved one with 303, so a reload doesn't post again.
        </li>
      </List>
    </>
  ),
  examples: {
    module: examples,
    include: ['InvoiceForm'],
    props: { InvoiceForm: { action: '/invoices' } },
    titles: { InvoiceForm: 'Invoice form' },
  },
  keyboard: [
    ['Tab', 'Moves through the fields and the buttons, natively.'],
    ['Enter in a field', 'Submits the form, natively; the browser checks it first.'],
  ],
  accessibility: () => (
    <List>
      <li>
        A field error is a <Code>FieldError</Code>, a <Code>role="alert"</Code> with an icon and text, named in the
        control's <Code>aria-describedby</Code>, and the field and control are invalid together.
      </li>
      <li>
        An error for the whole form is a destructive Alert named in the form's <Code>aria-describedby</Code>, and no
        field turns invalid. A saved notice is a <Code>role="status"</Code> Alert.
      </li>
      <li>
        Once hydrated, the form shows the browser's messages in <Code>FieldError</Code> instead of the browser's
        bubbles, and focuses the first invalid field.
      </li>
    </List>
  ),
  forms: () => (
    <P>
      <Code>InvoiceForm</Code> is a client entry with plain JSON props: <Code>action</Code>, and from your action{' '}
      <Code>values</Code>, <Code>errors</Code> by field name, <Code>formError</Code>, and <Code>notice</Code>. The
      server renders it with the errors in place, and the browser hydrates it with the same props. With JavaScript,
      Remix's runtime posts the form and renders the action's answer in place.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      The browser checks the required fields, the email type, the minimum amount, the date and the note's length before
      it sends. The server renders a refused post with the values, <Code>aria-invalid="true"</Code>, the error ids in{' '}
      <Code>aria-describedby</Code>, and <Code>autofocus</Code> on the first field it rejected. A save redirects to the
      page with its notice.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>What the user typed before hydration stays, and a fix typed then also clears that field's server error.</li>
      <li>
        A failure that isn't one field's fault, such as a closed account, goes in <Code>formError</Code>.
      </li>
      <li>
        The example on this page has no server, so its submit stays here and says what it would send. The repository's
        form fixture shows the action and the schema.
      </li>
    </List>
  ),
  replaces: [
    ['react-hook-form', 'A native form, the browser’s constraint validation, and the recipe’s `invalid` listener.'],
    ['zod', 'Your server’s checks, such as `remix/data-schema`, which RemixCN doesn’t install.'],
    ['@hookform/resolvers', 'Your action, which groups the schema’s issues by field for `errors`.'],
  ],
  related: ['field', 'input', 'native-select', 'textarea', 'alert'],
})
