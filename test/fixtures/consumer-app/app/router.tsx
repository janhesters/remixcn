import { render } from 'remix/middleware/render'
import { createRouter } from 'remix/router'

import { assets } from './assets.ts'
import { Document } from './document.tsx'
import { invoices } from './invoices.ts'
import { Disclosure } from './public/disclosure.tsx'

// A Remix 3.3.0 app as `remix new` sets it up, reduced to one page: the
// end-to-end tests serve it locally and install components into it.
function InvoicesPage() {
  return () => (
    <Document title="Invoices · Fixture Co.">
      <main>
        <h1>Invoices</h1>
        <table>
          <caption>Open invoices</caption>
          <thead>
            <tr>
              <th scope="col">Invoice</th>
              <th scope="col">Customer</th>
              <th scope="col">Total</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.number}>
                <td>{invoice.number}</td>
                <td>{invoice.customer}</td>
                <td>{invoice.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <Disclosure id="payment-terms" summary="Payment terms" details="Due within 30 days." />
      </main>
    </Document>
  )
}

export let router = createRouter({ middleware: [render({ assets })] })

router.get(
  '/assets/*path',
  async ({ request }) => (await assets.fetch(request)) ?? new Response('Not Found', { status: 404 }),
)
router.get('/', (context) => context.render(<InvoicesPage />))
