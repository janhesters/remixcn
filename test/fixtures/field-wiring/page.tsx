// The field wiring page: fields whose FieldContext the server renders without
// any client entry, a plain form whose explicit for and id link it with no
// Context, and a client entry that hydrates. ?error=1 starts the client
// entry with an error, as a server that refused a post would.
import { css } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import type { Handle } from 'remix/component'
import type { ScriptEntry } from 'remix/assets'

import { FieldContext, fieldControl, fieldDescription, fieldError, fieldLabel } from '#remixcn/lib/field-wiring.tsx'
import { CheckedEmail } from './islands.tsx'

const stack = css({ display: 'grid', gap: '0.5rem', justifyItems: 'start', maxWidth: '24rem', marginBlockEnd: '2rem' })

export function FieldWiringPage(
  handle: Handle<{ stylesheets: string[]; script?: ScriptEntry; initialError?: string }>,
) {
  return () => {
    let { stylesheets, script, initialError } = handle.props
    return (
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>Field wiring</title>
          {stylesheets.map((href) => (
            <link rel="stylesheet" href={href} />
          ))}
          {script ? <ImportMap value={script.importMap} /> : null}
          {script?.preloads.map((href) => (
            <link rel="modulepreload" href={href} />
          ))}
          {script ? <script type="module" src={script.href}></script> : null}
        </head>
        <body>
          <main>
            <h1>Field wiring</h1>

            <h2>Server fields</h2>
            <form method="post" action="/echo" data-form="server" mix={stack}>
              <FieldContext id="customer">
                <label mix={fieldLabel()}>Customer</label>
                <input name="customer" required mix={fieldControl()} />
                <p mix={fieldDescription()}>As it appears on invoices.</p>
                <p role="alert" mix={fieldError()}>
                  Enter the customer.
                </p>
              </FieldContext>
              <FieldContext>
                <label mix={fieldLabel()}>Amount</label>
                <p mix={fieldDescription()}>In francs.</p>
                <input name="amount" inputMode="decimal" mix={fieldControl()} />
                <p mix={fieldDescription()}>Before tax.</p>
              </FieldContext>
              <FieldContext>
                <label mix={fieldLabel()}>Reference</label>
                <input
                  name="reference"
                  id="reference-number"
                  aria-describedby="reference-policy"
                  mix={fieldControl()}
                />
                <p id="reference-policy">We keep it for ten years.</p>
                <p id="reference-hint" mix={fieldDescription()}>
                  Printed on the invoice.
                </p>
              </FieldContext>
              <button type="submit">Send</button>
            </form>

            <h2>Plain form</h2>
            <form method="post" action="/echo" data-form="plain" mix={stack}>
              <label for="iban">IBAN</label>
              <input id="iban" name="iban" aria-describedby="iban-hint iban-error" aria-invalid="true" />
              <p id="iban-hint">Two letters, then digits.</p>
              <p id="iban-error">Check the IBAN.</p>
              <button type="submit">Send IBAN</button>
            </form>

            <h2>Client entry</h2>
            <CheckedEmail initialError={initialError} />
          </main>
        </body>
      </html>
    )
  }
}

export function Echo(handle: Handle<{ fields: Array<[string, string]> }>) {
  return () => (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <title>Sent</title>
      </head>
      <body>
        <main>
          <h1>Sent</h1>
          <ul>
            {handle.props.fields.map(([name, value]) => (
              <li>
                {name}={value}
              </li>
            ))}
          </ul>
        </main>
      </body>
    </html>
  )
}
