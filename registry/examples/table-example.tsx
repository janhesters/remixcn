// RemixCN Table examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// The examples of shadcn's table-example.tsx with invented billing data. Most
// are plain components: a table needs no JavaScript, and the fields in a row
// are native controls that work in a form without it. The row actions run in
// a client entry of their own, since a menu needs the browser.
import { clientEntry, css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { EllipsisIcon } from '#remixcn/lib/icons.tsx'
import { badge } from '#remixcn/ui/badge.tsx'
import type { BadgeVariant } from '#remixcn/ui/badge.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { menu } from '#remixcn/ui/dropdown-menu.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { nativeSelect } from '#remixcn/ui/native-select.tsx'
import { table } from '#remixcn/ui/table.tsx'

const endAligned = css({ textAlign: 'end' })
const strong = css({ fontWeight: 500 })
const firstColumn = css({ width: '6.25rem' })
const numeric = css({ textAlign: 'end', fontVariantNumeric: 'tabular-nums' })
const compactInput = css({ width: '5rem', minHeight: 'calc(var(--spacing) * 8)' })
const compactSelect = css({ width: '10rem' })

const invoices = [
  { invoice: 'INV001', status: 'Paid', method: 'Credit Card', amount: '$250.00' },
  { invoice: 'INV002', status: 'Pending', method: 'PayPal', amount: '$150.00' },
  { invoice: 'INV003', status: 'Unpaid', method: 'Bank Transfer', amount: '$350.00' },
  { invoice: 'INV004', status: 'Paid', method: 'Credit Card', amount: '$450.00' },
  { invoice: 'INV005', status: 'Paid', method: 'PayPal', amount: '$550.00' },
  { invoice: 'INV006', status: 'Pending', method: 'Bank Transfer', amount: '$200.00' },
  { invoice: 'INV007', status: 'Unpaid', method: 'Credit Card', amount: '$300.00' },
]

type Invoice = (typeof invoices)[number]

// shadcn's demos print $2,500.00 under every list of invoices. These totals add up.
function InvoiceFooter(handle: Handle<{ total: string }>) {
  return () => (
    <tfoot mix={table.footer()}>
      <tr mix={table.row()}>
        <th scope="row" colSpan={3} mix={table.head()}>
          Total
        </th>
        <td mix={[table.cell(), numeric]}>{handle.props.total}</td>
      </tr>
    </tfoot>
  )
}

function InvoiceHeader() {
  return () => (
    <thead mix={table.header()}>
      <tr mix={table.row()}>
        <th scope="col" mix={[table.head(), firstColumn]}>
          Invoice
        </th>
        <th scope="col" mix={table.head()}>
          Status
        </th>
        <th scope="col" mix={table.head()}>
          Method
        </th>
        <th scope="col" mix={[table.head(), endAligned]}>
          Amount
        </th>
      </tr>
    </thead>
  )
}

function InvoiceRows(handle: Handle<{ rows: readonly Invoice[] }>) {
  return () => (
    <tbody mix={table.body()}>
      {handle.props.rows.map((invoice) => (
        <tr key={invoice.invoice} mix={table.row()}>
          <th scope="row" mix={[table.head(), strong, firstColumn]}>
            {invoice.invoice}
          </th>
          <td mix={table.cell()}>{invoice.status}</td>
          <td mix={table.cell()}>{invoice.method}</td>
          <td mix={[table.cell(), numeric]}>{invoice.amount}</td>
        </tr>
      ))}
    </tbody>
  )
}

/**
 * Seven invoices with their total in the footer and a caption below them, as
 * on shadcn's Table page. In a narrow column the four columns may not fit, so
 * the container that may scroll is a region named by the caption, with a tab
 * stop, and keyboard users can scroll it.
 */
export function TableDemo(handle: Handle) {
  return () => {
    let caption = `${handle.id}-caption`
    return (
      <div role="region" aria-labelledby={caption} tabIndex={0} mix={table.container()}>
        <table mix={table()}>
          <caption id={caption} mix={table.caption()}>
            A list of your recent invoices.
          </caption>
          <InvoiceHeader />
          <InvoiceRows rows={invoices} />
          <InvoiceFooter total="$2,250.00" />
        </table>
      </div>
    )
  }
}

const firstThree = invoices.slice(0, 3)

/** The first three invoices with their total in the footer, in a region that may scroll as in `TableDemo`. */
export function TableWithFooter(handle: Handle) {
  return () => {
    let caption = `${handle.id}-caption`
    return (
      <div role="region" aria-labelledby={caption} tabIndex={0} mix={table.container()}>
        <table mix={table()}>
          <caption id={caption} mix={table.caption()}>
            A list of your recent invoices.
          </caption>
          <InvoiceHeader />
          <InvoiceRows rows={firstThree} />
          <InvoiceFooter total="$750.00" />
        </table>
      </div>
    )
  }
}

/**
 * People and their roles, without a caption: aria-label names the table. Its
 * emails are long, so the container that may scroll is a named region with a
 * tab stop, and keyboard users can scroll it.
 */
export function TableSimple() {
  return () => (
    <div role="region" aria-label="Team members" tabIndex={0} mix={table.container()}>
      <table aria-label="Team members" mix={table()}>
        <thead mix={table.header()}>
          <tr mix={table.row()}>
            <th scope="col" mix={table.head()}>
              Name
            </th>
            <th scope="col" mix={table.head()}>
              Email
            </th>
            <th scope="col" mix={[table.head(), endAligned]}>
              Role
            </th>
          </tr>
        </thead>
        <tbody mix={table.body()}>
          {[
            ['Sarah Chen', 'sarah.chen@example.com', 'Admin'],
            ['Marc Rodriguez', 'marc.rodriguez@example.com', 'User'],
            ['Emily Watson', 'emily.watson@example.com', 'User'],
          ].map(([name, email, role]) => (
            <tr key={email} mix={table.row()}>
              <td mix={[table.cell(), strong]}>{name}</td>
              <td mix={table.cell()}>{email}</td>
              <td mix={[table.cell(), endAligned]}>{role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const statusBadges: Record<string, BadgeVariant> = { Paid: 'secondary', Pending: 'outline', Overdue: 'destructive' }

/** Statuses as badges. The text of each badge says the status, so color is never the only cue. */
export function TableWithBadges() {
  return () => (
    <div mix={table.container()}>
      <table aria-label="Invoice statuses" mix={table()}>
        <thead mix={table.header()}>
          <tr mix={table.row()}>
            <th scope="col" mix={table.head()}>
              Invoice
            </th>
            <th scope="col" mix={table.head()}>
              Status
            </th>
            <th scope="col" mix={[table.head(), endAligned]}>
              Priority
            </th>
          </tr>
        </thead>
        <tbody mix={table.body()}>
          {(
            [
              ['INV101', 'Paid', 'Low'],
              ['INV102', 'Pending', 'Medium'],
              ['INV103', 'Overdue', 'High'],
            ] as const
          ).map(([invoice, status, priority]) => (
            <tr key={invoice} mix={table.row()}>
              <td mix={[table.cell(), strong]}>{invoice}</td>
              <td mix={table.cell()}>
                <span mix={badge({ variant: statusBadges[status] })}>{status}</span>
              </td>
              <td mix={[table.cell(), endAligned]}>
                <span mix={badge({ variant: 'outline' })}>{priority}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const people = [
  { value: 'sarah', label: 'Sarah Chen' },
  { value: 'marc', label: 'Marc Rodriguez' },
  { value: 'emily', label: 'Emily Watson' },
  { value: 'david', label: 'David Kim' },
]

/**
 * A native select in each row. Each select is named by its row, so a screen
 * reader hears which task it assigns. It sends `assignee-<task>` with a form.
 */
export function TableWithSelect() {
  return () => (
    <div mix={table.container()}>
      <table aria-label="Task assignments" mix={table()}>
        <thead mix={table.header()}>
          <tr mix={table.row()}>
            <th scope="col" mix={table.head()}>
              Task
            </th>
            <th scope="col" mix={table.head()}>
              Assignee
            </th>
            <th scope="col" mix={table.head()}>
              Status
            </th>
          </tr>
        </thead>
        <tbody mix={table.body()}>
          {[
            { id: 'homepage', task: 'Design the invoice page', assignee: 'sarah', status: 'In progress' },
            { id: 'api', task: 'Build the payments API', assignee: 'marc', status: 'Pending' },
            { id: 'tests', task: 'Write the tests', assignee: 'emily', status: 'Not started' },
          ].map((item) => (
            <tr key={item.id} mix={table.row()}>
              <td mix={[table.cell(), strong]}>{item.task}</td>
              <td mix={table.cell()}>
                <select
                  name={`assignee-${item.id}`}
                  aria-label={`Assignee of ${item.task}`}
                  mix={[nativeSelect({ size: 'sm' }), compactSelect]}
                >
                  {people.map((person) => (
                    <option
                      key={person.value}
                      value={person.value}
                      mix={nativeSelect.option({ selected: person.value === item.assignee })}
                    >
                      {person.label}
                    </option>
                  ))}
                </select>
              </td>
              <td mix={table.cell()}>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** A number field in each row, named by its row, that sends `quantity-<product>` with a form. */
export function TableWithInput() {
  return () => (
    <div mix={table.container()}>
      <table aria-label="Order quantities" mix={table()}>
        <thead mix={table.header()}>
          <tr mix={table.row()}>
            <th scope="col" mix={table.head()}>
              Product
            </th>
            <th scope="col" mix={table.head()}>
              Quantity
            </th>
            <th scope="col" mix={[table.head(), endAligned]}>
              Price
            </th>
          </tr>
        </thead>
        <tbody mix={table.body()}>
          {[
            { id: 'mouse', product: 'Wireless Mouse', quantity: '1', price: '$29.99' },
            { id: 'keyboard', product: 'Mechanical Keyboard', quantity: '2', price: '$129.99' },
            { id: 'hub', product: 'USB-C Hub', quantity: '1', price: '$49.99' },
          ].map((item) => (
            <tr key={item.id} mix={table.row()}>
              <td mix={[table.cell(), strong]}>{item.product}</td>
              <td mix={table.cell()}>
                <input
                  type="number"
                  name={`quantity-${item.id}`}
                  aria-label={`Quantity of ${item.product}`}
                  defaultValue={item.quantity}
                  min="0"
                  mix={[input(), compactInput]}
                />
              </td>
              <td mix={[table.cell(), numeric]}>{item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

interface Product {
  id: string
  name: string
  price: string
  /** An archived product can't be edited. */
  archived?: boolean
}

const products: Product[] = [
  { id: 'mouse', name: 'Wireless Mouse', price: '$29.99' },
  { id: 'keyboard', name: 'Mechanical Keyboard', price: '$129.99' },
  { id: 'hub', name: 'USB-C Hub', price: '$49.99', archived: true },
]

const emptyCell = css({ height: 'calc(var(--spacing) * 24)', textAlign: 'center', color: 'var(--muted-foreground)' })
const statusText = css({
  margin: 0,
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  color: 'var(--muted-foreground)',
})
const separator = css({
  flexShrink: 0,
  marginBlock: 'calc(var(--spacing) * 1)',
  marginInline: 'calc(var(--spacing) * -1)',
  border: 0,
  borderTop: '1px solid var(--border)',
  '@media (forced-colors: active)': { borderTopColor: 'CanvasText' },
})
// Hidden until the script is two seconds late, and shown at once without scripting.
const pendingNote = css({
  '@keyframes remixcn-table-actions-pending': {
    to: { position: 'static', visibility: 'visible', height: 'auto', overflow: 'visible' },
  },
  margin: 0,
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  color: 'var(--muted-foreground)',
  position: 'absolute',
  visibility: 'hidden',
  height: 0,
  overflow: 'hidden',
  animation: 'remixcn-table-actions-pending 0s 2s forwards',
  '@media (scripting: none)': { position: 'static', visibility: 'visible', height: 'auto', overflow: 'visible' },
})
const stack = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'calc(var(--spacing) * 3)' })

/**
 * Products with a menu of actions on each row: Edit, Duplicate and Delete. An
 * action names its product by id, so a duplicate or a deletion never points
 * the next action at another row. Edit is off for an archived product. The
 * menu buttons stay off until the script runs, and a note says so. Once the
 * last product is gone, focus moves to the row that says so, never the page.
 */
export const TableWithActions = clientEntry(import.meta.url, function TableWithActions(handle: Handle) {
  let rows = [...products]
  let copies = 0
  let message = ''
  let running = false
  let triggers = new Map<string, HTMLElement>()
  let empty: HTMLElement | undefined
  // A menu returns focus to its button, or to the empty row once Delete took the last one.
  let returnFocus = (id: string) => {
    let trigger = triggers.get(id)
    return trigger?.isConnected ? trigger : (empty ?? null)
  }
  handle.queueTask(() => {
    running = true
    void handle.update()
  })

  function act(action: 'edit' | 'duplicate' | 'delete', id: string) {
    let index = rows.findIndex((row) => row.id === id)
    let product = rows[index]
    if (!product) return
    if (action === 'edit') message = `Editing ${product.name}.`
    if (action === 'duplicate') {
      copies += 1
      rows = [
        ...rows.slice(0, index + 1),
        { ...product, id: `${product.id}-copy-${copies}`, name: `${product.name} (copy)` },
        ...rows.slice(index + 1),
      ]
      message = `Duplicated ${product.name}.`
    }
    if (action === 'delete') {
      rows = rows.filter((row) => row.id !== id)
      message = `Deleted ${product.name}.`
    }
    void handle.update()
  }

  return () => (
    <div mix={stack}>
      <div mix={table.container()}>
        <table aria-label="Products" mix={table()}>
          <thead mix={table.header()}>
            <tr mix={table.row()}>
              <th scope="col" mix={table.head()}>
                Product
              </th>
              <th scope="col" mix={table.head()}>
                Price
              </th>
              <th scope="col" mix={[table.head(), endAligned]}>
                Actions
              </th>
            </tr>
          </thead>
          <tbody mix={table.body()}>
            {rows.length === 0 ? (
              <tr data-slot="table-actions-empty" mix={table.row()}>
                <td
                  colSpan={3}
                  tabIndex={-1}
                  mix={[
                    table.cell(),
                    emptyCell,
                    ref((element, signal) => {
                      empty = element as HTMLElement
                      signal.addEventListener('abort', () => (empty = undefined))
                    }),
                  ]}
                >
                  No products.
                </td>
              </tr>
            ) : null}
            {rows.map((product) => (
              <tr key={product.id} data-row-id={product.id} mix={table.row()}>
                <th scope="row" mix={[table.head(), strong]}>
                  {product.name}
                </th>
                <td mix={table.cell()}>{product.price}</td>
                <td mix={[table.cell(), endAligned]}>
                  <menu.Context>
                    <button
                      aria-label={`Actions for ${product.name}`}
                      disabled={!running}
                      mix={[
                        button({ variant: 'ghost', size: 'icon' }),
                        ref((element, signal) => {
                          triggers.set(product.id, element as HTMLElement)
                          signal.addEventListener('abort', () => triggers.delete(product.id))
                        }),
                        menu.trigger(),
                      ]}
                    >
                      <EllipsisIcon />
                    </button>
                    <div mix={menu.content({ align: 'end', finalFocus: () => returnFocus(product.id) })}>
                      <button
                        disabled={product.archived}
                        mix={[menu.item(), on('click', () => act('edit', product.id))]}
                      >
                        Edit
                      </button>
                      <button mix={[menu.item(), on('click', () => act('duplicate', product.id))]}>Duplicate</button>
                      <hr mix={separator} />
                      <button
                        mix={[menu.item({ variant: 'destructive' }), on('click', () => act('delete', product.id))]}
                      >
                        Delete
                      </button>
                    </div>
                  </menu.Context>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {running ? null : <p mix={pendingNote}>The actions start once the page’s script runs.</p>}
      <p role="status" data-slot="table-actions-status" mix={statusText}>
        {message}
      </p>
    </div>
  )
})

/**
 * A wide table on a narrow screen. Its container scrolls sideways instead of
 * the page, and is a named region in the tab order, so the keyboard scrolls it
 * too.
 */
export function TableScrolling(handle: Handle) {
  return () => {
    let caption = `${handle.id}-caption`
    let months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

    return (
      <div role="region" aria-labelledby={caption} tabIndex={0} mix={table.container()}>
        <table mix={table()}>
          <caption id={caption} mix={table.caption()}>
            Invoices sent per month
          </caption>
          <thead mix={table.header()}>
            <tr mix={table.row()}>
              <th scope="col" mix={table.head()}>
                Customer
              </th>
              {months.map((month) => (
                <th key={month} scope="col" mix={[table.head(), endAligned]}>
                  {month}
                </th>
              ))}
            </tr>
          </thead>
          <tbody mix={table.body()}>
            {[
              ['Acme Labs', [4, 3, 5, 4, 6, 5, 4, 3, 5, 6, 4, 5]],
              ['Globex', [2, 2, 3, 1, 2, 4, 3, 2, 2, 3, 2, 1]],
            ].map(([customer, counts]) => (
              <tr key={String(customer)} mix={table.row()}>
                <th scope="row" mix={[table.head(), strong]}>
                  {customer}
                </th>
                {(counts as number[]).map((count, index) => (
                  <td key={months[index]} mix={[table.cell(), numeric]}>
                    {count}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
}

/**
 * The invoices in Arabic, right to left: the columns and the end alignment
 * follow the text direction. Arabic words run wide, so the table may scroll
 * in its region, which its caption names and the keyboard can reach.
 */
export function TableRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  let translations = {
    ar: {
      caption: 'قائمة بفواتيرك الأخيرة.',
      invoice: 'الفاتورة',
      status: 'الحالة',
      method: 'الطريقة',
      amount: 'المبلغ',
      total: 'المجموع',
      values: {
        Paid: 'مدفوع',
        Pending: 'قيد الانتظار',
        Unpaid: 'غير مدفوع',
        'Credit Card': 'بطاقة ائتمانية',
        PayPal: 'PayPal',
        'Bank Transfer': 'تحويل بنكي',
      } as Record<string, string>,
    },
    he: {
      caption: 'רשימת החשבוניות האחרונות שלך.',
      invoice: 'חשבונית',
      status: 'סטטוס',
      method: 'שיטה',
      amount: 'סכום',
      total: 'סה"כ',
      values: {
        Paid: 'שולם',
        Pending: 'ממתין',
        Unpaid: 'לא שולם',
        'Credit Card': 'כרטיס אשראי',
        PayPal: 'PayPal',
        'Bank Transfer': 'העברה בנקאית',
      } as Record<string, string>,
    },
    en: {
      caption: 'A list of your recent invoices.',
      invoice: 'Invoice',
      status: 'Status',
      method: 'Method',
      amount: 'Amount',
      total: 'Total',
      values: {
        Paid: 'Paid',
        Pending: 'Pending',
        Unpaid: 'Unpaid',
        'Credit Card': 'Credit Card',
        PayPal: 'PayPal',
        'Bank Transfer': 'Bank Transfer',
      } as Record<string, string>,
    },
  }

  return () => {
    let { language = 'ar' } = handle.props
    let text = translations[language]
    let caption = `${handle.id}-caption`
    return (
      <div
        dir={language === 'en' ? 'ltr' : 'rtl'}
        lang={language}
        role="region"
        aria-labelledby={caption}
        tabIndex={0}
        mix={table.container()}
      >
        <table mix={table()}>
          <caption id={caption} mix={table.caption()}>
            {text.caption}
          </caption>
          <thead mix={table.header()}>
            <tr mix={table.row()}>
              <th scope="col" mix={[table.head(), firstColumn]}>
                {text.invoice}
              </th>
              <th scope="col" mix={table.head()}>
                {text.status}
              </th>
              <th scope="col" mix={table.head()}>
                {text.method}
              </th>
              <th scope="col" mix={[table.head(), endAligned]}>
                {text.amount}
              </th>
            </tr>
          </thead>
          <tbody mix={table.body()}>
            {invoices.map((invoice) => (
              <tr key={invoice.invoice} mix={table.row()}>
                <th scope="row" mix={[table.head(), strong, firstColumn]}>
                  {invoice.invoice}
                </th>
                <td mix={table.cell()}>{text.values[invoice.status]}</td>
                <td mix={table.cell()}>{text.values[invoice.method]}</td>
                <td mix={[table.cell(), numeric]}>{invoice.amount}</td>
              </tr>
            ))}
          </tbody>
          <tfoot mix={table.footer()}>
            <tr mix={table.row()}>
              <th scope="row" colSpan={3} mix={table.head()}>
                {text.total}
              </th>
              <td mix={[table.cell(), numeric]}>$2,250.00</td>
            </tr>
          </tfoot>
        </table>
      </div>
    )
  }
}
