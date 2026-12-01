// Serves the Form recipe the way a Remix app would: the page through the
// render middleware, which resolves client entries, and the stylesheet and
// browser modules through Remix's asset server. The form posts to /invoices,
// which checks it with the rules in invoice.ts. A refused invoice renders the
// page again with its values and errors; a saved one redirects to
// /?created=<number>, which says what was saved. Invoices live in memory
// while the server runs. Run `bun run form-examples`.
import * as http from 'node:http'
import { fileURLToPath } from 'node:url'

import { createAssetServer } from 'remix/assets'
import { createRequestListener } from 'remix/node-fetch-server'
import { render } from 'remix/middleware/render'
import { createRouter } from 'remix/router'

import { checkInvoice } from './invoice.ts'
import type { Invoice } from './invoice.ts'
import { FormExamples } from './page.tsx'

const root = fileURLToPath(new URL('../../..', import.meta.url))

const stylesheets = ['registry/lib/theme.css']
const entry = 'test/fixtures/form/entry.ts'

function describeInvoice(number: string, { customer, amount, currency, due }: Invoice) {
  return `Invoice ${number} for ${customer} over ${currency} ${amount.toFixed(2)}, due ${due}, is ready to send.`
}

export async function createFormExamples() {
  let assets = createAssetServer({
    rootDir: root,
    basePath: '/assets',
    mounts: { registry: 'registry', fixture: 'test/fixtures/form', npm: 'node_modules' },
    allowFiles: [...stylesheets, entry, 'registry/**'],
    allowPackages: ['remix'],
    denyFiles: ['**/*.test.*'],
    watch: false,
  })
  let hrefs = await Promise.all(stylesheets.map((file) => assets.getHref(file)))
  let script = await assets.getScriptEntry(entry)
  let invoices = new Map<string, Invoice>()

  let router = createRouter({ middleware: [render({ assets })] })
  router.get('/', (context) => {
    let number = new URL(context.request.url).searchParams.get('created') ?? ''
    let invoice = invoices.get(number)
    let notice = invoice ? describeInvoice(number, invoice) : undefined
    return context.render(<FormExamples stylesheets={hrefs} script={script} notice={notice} />)
  })
  router.get(
    '/assets/*',
    async ({ request }) => (await assets.fetch(request)) ?? new Response('Not found', { status: 404 }),
  )
  router.post('/invoices', async (context) => {
    let outcome = checkInvoice(await context.request.formData())
    if ('result' in outcome) {
      return context.render(<FormExamples stylesheets={hrefs} script={script} {...outcome.result} />, {
        status: outcome.status,
      })
    }

    let number = `INV-${1001 + invoices.size}`
    invoices.set(number, outcome.invoice)
    // 303 makes the browser load the page with GET, so a reload doesn't post the invoice again.
    return new Response(null, { status: 303, headers: { Location: `/?created=${number}` } })
  })

  return { fetch: (request: Request) => router.fetch(request), close: () => assets.close() }
}

if (import.meta.main) {
  let port = Number(process.env.PORT ?? 4434)
  let examples = await createFormExamples()

  http.createServer(createRequestListener(examples.fetch)).listen(port, 'localhost', () => {
    process.stdout.write(`RemixCN Form recipe: http://localhost:${port}/\n`)
  })
}
