// Serves the Table examples and the Data Table recipe the way a Remix app
// would: the page through the render middleware, which resolves client
// entries, and the stylesheets and browser modules through Remix's asset
// server. `?page=N` starts the paged, controlled and server data tables on
// page N, as an app's server would read it, so the page links work without
// JavaScript. The
// table form sends to /echo, which lists what it received. /payments keeps
// a data table's sort, filter and page in its URL: the page renders the
// table in a frame named payments from /payments/table, and answers a
// request for that frame with the table alone. Run `bun run table-examples`.
import * as http from 'node:http'
import { fileURLToPath } from 'node:url'

import { createAssetServer } from 'remix/assets'
import { createRequestListener } from 'remix/node-fetch-server'
import { render } from 'remix/middleware/render'
import { createRouter } from 'remix/router'

import {
  dataTableModel,
  defaultDataTableState,
  paymentColumns,
  paymentPageSizes,
  queryPayments,
  readDataTableSearch,
} from '../../../registry/examples/data-table.tsx'
import { Echo, manyPayments, PaymentsPage, PaymentsTable, TableExamples } from './page.tsx'

const root = fileURLToPath(new URL('../../..', import.meta.url))

// theme.css comes first, so its @layer statement orders the layers.
const stylesheets = ['registry/lib/theme.css']
const entry = 'test/fixtures/table/entry.ts'

async function fieldsOf(request: Request) {
  let data = request.method === 'GET' ? new URL(request.url).searchParams : await request.formData()
  return [...data].map(([name, value]) => [name, String(value)] as [string, string])
}

export async function createTableExamples() {
  let assets = createAssetServer({
    rootDir: root,
    basePath: '/assets',
    mounts: { registry: 'registry', fixture: 'test/fixtures/table', npm: 'node_modules' },
    allowFiles: [...stylesheets, entry, 'registry/**'],
    allowPackages: ['remix'],
    denyFiles: ['**/*.test.*'],
    watch: false,
  })
  let hrefs = await Promise.all(stylesheets.map((file) => assets.getHref(file)))
  let script = await assets.getScriptEntry(entry)

  let router = createRouter({ middleware: [render({ assets })] })
  router.get('/', (context) => {
    let page = Number(new URL(context.request.url).searchParams.get('page') ?? '1')
    return context.render(
      <TableExamples stylesheets={hrefs} script={script} page={Number.isInteger(page) && page > 0 ? page - 1 : 0} />,
    )
  })
  // Answers the URL's query as a server would: the page it names, kept inside the pages there are.
  let paymentsTable = (url: URL) => {
    let columns = paymentColumns()
    let read = readDataTableSearch(url.searchParams, columns, { filterColumn: 'email', pageSizes: paymentPageSizes })
    let answer = queryPayments(manyPayments, { ...defaultDataTableState, ...read })
    let { page } = dataTableModel(
      answer.rows,
      columns,
      { ...defaultDataTableState, ...read },
      {
        getRowId: (payment) => payment.id,
        rowCount: answer.rowCount,
      },
    )
    return <PaymentsTable rows={answer.rows} rowCount={answer.rowCount} state={{ ...read, page }} />
  }
  router.get('/payments/table', (context) => context.render(paymentsTable(new URL(context.request.url))))
  router.get('/payments', (context) => {
    let url = new URL(context.request.url)
    if (context.request.headers.get('X-Remix-Target') === 'payments') return context.render(paymentsTable(url))
    return context.render(<PaymentsPage stylesheets={hrefs} script={script} search={url.search} />)
  })
  router.get(
    '/assets/*',
    async ({ request }) => (await assets.fetch(request)) ?? new Response('Not found', { status: 404 }),
  )
  router.get('/echo', async (context) =>
    context.render(<Echo stylesheets={hrefs} fields={await fieldsOf(context.request)} />),
  )
  router.post('/echo', async (context) =>
    context.render(<Echo stylesheets={hrefs} fields={await fieldsOf(context.request)} />),
  )

  return { fetch: (request: Request) => router.fetch(request), close: () => assets.close() }
}

if (import.meta.main) {
  let port = Number(process.env.PORT ?? 4421)
  let examples = await createTableExamples()

  http.createServer(createRequestListener(examples.fetch)).listen(port, 'localhost', () => {
    process.stdout.write(`RemixCN Table examples: http://localhost:${port}/\n`)
  })
}
