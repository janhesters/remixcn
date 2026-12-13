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
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '#remixcn/ui/dropdown-menu.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { NativeSelect, NativeSelectOption } from '#remixcn/ui/native-select.tsx'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '#remixcn/ui/table.tsx'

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
    <TableFooter>
      <TableRow>
        <TableHead scope="row" colSpan={3}>
          Total
        </TableHead>
        <TableCell mix={numeric}>{handle.props.total}</TableCell>
      </TableRow>
    </TableFooter>
  )
}

function InvoiceHeader() {
  return () => (
    <TableHeader>
      <TableRow>
        <TableHead scope="col" mix={firstColumn}>
          Invoice
        </TableHead>
        <TableHead scope="col">Status</TableHead>
        <TableHead scope="col">Method</TableHead>
        <TableHead scope="col" mix={endAligned}>
          Amount
        </TableHead>
      </TableRow>
    </TableHeader>
  )
}

function InvoiceRows(handle: Handle<{ rows: readonly Invoice[] }>) {
  return () => (
    <TableBody>
      {handle.props.rows.map((invoice) => (
        <TableRow key={invoice.invoice}>
          <TableHead scope="row" mix={[strong, firstColumn]}>
            {invoice.invoice}
          </TableHead>
          <TableCell>{invoice.status}</TableCell>
          <TableCell>{invoice.method}</TableCell>
          <TableCell mix={numeric}>{invoice.amount}</TableCell>
        </TableRow>
      ))}
    </TableBody>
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
      <Table containerProps={{ role: 'region', 'aria-labelledby': caption, tabIndex: 0 }}>
        <TableCaption id={caption}>A list of your recent invoices.</TableCaption>
        <InvoiceHeader />
        <InvoiceRows rows={invoices} />
        <InvoiceFooter total="$2,250.00" />
      </Table>
    )
  }
}

const firstThree = invoices.slice(0, 3)

/** The first three invoices with their total in the footer, in a region that may scroll as in `TableDemo`. */
export function TableWithFooter(handle: Handle) {
  return () => {
    let caption = `${handle.id}-caption`
    return (
      <Table containerProps={{ role: 'region', 'aria-labelledby': caption, tabIndex: 0 }}>
        <TableCaption id={caption}>A list of your recent invoices.</TableCaption>
        <InvoiceHeader />
        <InvoiceRows rows={firstThree} />
        <InvoiceFooter total="$750.00" />
      </Table>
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
    <Table aria-label="Team members" containerProps={{ role: 'region', 'aria-label': 'Team members', tabIndex: 0 }}>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Name</TableHead>
          <TableHead scope="col">Email</TableHead>
          <TableHead scope="col" mix={endAligned}>
            Role
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[
          ['Sarah Chen', 'sarah.chen@example.com', 'Admin'],
          ['Marc Rodriguez', 'marc.rodriguez@example.com', 'User'],
          ['Emily Watson', 'emily.watson@example.com', 'User'],
        ].map(([name, email, role]) => (
          <TableRow key={email}>
            <TableCell mix={strong}>{name}</TableCell>
            <TableCell>{email}</TableCell>
            <TableCell mix={endAligned}>{role}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

const statusBadges: Record<string, BadgeVariant> = { Paid: 'secondary', Pending: 'outline', Overdue: 'destructive' }

/** Statuses as badges. The text of each badge says the status, so color is never the only cue. */
export function TableWithBadges() {
  return () => (
    <Table aria-label="Invoice statuses">
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Invoice</TableHead>
          <TableHead scope="col">Status</TableHead>
          <TableHead scope="col" mix={endAligned}>
            Priority
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {(
          [
            ['INV101', 'Paid', 'Low'],
            ['INV102', 'Pending', 'Medium'],
            ['INV103', 'Overdue', 'High'],
          ] as const
        ).map(([invoice, status, priority]) => (
          <TableRow key={invoice}>
            <TableCell mix={strong}>{invoice}</TableCell>
            <TableCell>
              <span mix={badge({ variant: statusBadges[status] })}>{status}</span>
            </TableCell>
            <TableCell mix={endAligned}>
              <span mix={badge({ variant: 'outline' })}>{priority}</span>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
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
    <Table aria-label="Task assignments">
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Task</TableHead>
          <TableHead scope="col">Assignee</TableHead>
          <TableHead scope="col">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[
          { id: 'homepage', task: 'Design the invoice page', assignee: 'sarah', status: 'In progress' },
          { id: 'api', task: 'Build the payments API', assignee: 'marc', status: 'Pending' },
          { id: 'tests', task: 'Write the tests', assignee: 'emily', status: 'Not started' },
        ].map((item) => (
          <TableRow key={item.id}>
            <TableCell mix={strong}>{item.task}</TableCell>
            <TableCell>
              <NativeSelect
                size="sm"
                name={`assignee-${item.id}`}
                aria-label={`Assignee of ${item.task}`}
                defaultValue={item.assignee}
                mix={compactSelect}
              >
                {people.map((person) => (
                  <NativeSelectOption key={person.value} value={person.value}>
                    {person.label}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </TableCell>
            <TableCell>{item.status}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/** A number field in each row, named by its row, that sends `quantity-<product>` with a form. */
export function TableWithInput() {
  return () => (
    <Table aria-label="Order quantities">
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Product</TableHead>
          <TableHead scope="col">Quantity</TableHead>
          <TableHead scope="col" mix={endAligned}>
            Price
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[
          { id: 'mouse', product: 'Wireless mouse', quantity: '1', price: '$29.99' },
          { id: 'keyboard', product: 'Mechanical keyboard', quantity: '2', price: '$129.99' },
          { id: 'hub', product: 'USB-C hub', quantity: '1', price: '$49.99' },
        ].map((item) => (
          <TableRow key={item.id}>
            <TableCell mix={strong}>{item.product}</TableCell>
            <TableCell>
              <input
                type="number"
                name={`quantity-${item.id}`}
                aria-label={`Quantity of ${item.product}`}
                defaultValue={item.quantity}
                min="0"
                mix={[input(), compactInput]}
              />
            </TableCell>
            <TableCell mix={numeric}>{item.price}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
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
  { id: 'mouse', name: 'Wireless mouse', price: '$29.99' },
  { id: 'keyboard', name: 'Mechanical keyboard', price: '$129.99' },
  { id: 'hub', name: 'USB-C hub', price: '$49.99', archived: true },
]

const actionsCell = css({ width: '1%', textAlign: 'end' })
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
      <Table aria-label="Products">
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Product</TableHead>
            <TableHead scope="col">Price</TableHead>
            <TableHead scope="col" mix={endAligned}>
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow data-slot="table-actions-empty">
              <TableCell
                colSpan={3}
                tabIndex={-1}
                mix={[
                  emptyCell,
                  ref((element, signal) => {
                    empty = element as HTMLElement
                    signal.addEventListener('abort', () => (empty = undefined))
                  }),
                ]}
              >
                No products.
              </TableCell>
            </TableRow>
          ) : null}
          {rows.map((product) => (
            <TableRow key={product.id} data-row-id={product.id}>
              <TableHead scope="row" mix={strong}>
                {product.name}
              </TableHead>
              <TableCell>{product.price}</TableCell>
              <TableCell mix={actionsCell}>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    aria-label={`Actions for ${product.name}`}
                    disabled={!running}
                    mix={[
                      button({ variant: 'ghost', size: 'icon' }),
                      ref((element, signal) => {
                        triggers.set(product.id, element as HTMLElement)
                        signal.addEventListener('abort', () => triggers.delete(product.id))
                      }),
                    ]}
                  >
                    <EllipsisIcon />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" finalFocus={() => returnFocus(product.id)}>
                    <DropdownMenuItem disabled={product.archived} mix={on('click', () => act('edit', product.id))}>
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem mix={on('click', () => act('duplicate', product.id))}>Duplicate</DropdownMenuItem>
                    <hr mix={separator} />
                    <DropdownMenuItem variant="destructive" mix={on('click', () => act('delete', product.id))}>
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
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
      <Table containerProps={{ role: 'region', 'aria-labelledby': caption, tabIndex: 0 }}>
        <TableCaption id={caption}>Invoices sent per month</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Customer</TableHead>
            {months.map((month) => (
              <TableHead key={month} scope="col" mix={endAligned}>
                {month}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {[
            ['Acme Labs', [4, 3, 5, 4, 6, 5, 4, 3, 5, 6, 4, 5]],
            ['Globex', [2, 2, 3, 1, 2, 4, 3, 2, 2, 3, 2, 1]],
          ].map(([customer, counts]) => (
            <TableRow key={String(customer)}>
              <TableHead scope="row" mix={strong}>
                {customer}
              </TableHead>
              {(counts as number[]).map((count, index) => (
                <TableCell key={months[index]} mix={numeric}>
                  {count}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    )
  }
}

const arabic: Record<string, string> = {
  Paid: 'مدفوع',
  Pending: 'قيد الانتظار',
  Unpaid: 'غير مدفوع',
  'Credit Card': 'بطاقة ائتمانية',
  PayPal: 'PayPal',
  'Bank Transfer': 'تحويل بنكي',
}

/**
 * The invoices in Arabic, right to left: the columns and the end alignment
 * follow the text direction. Arabic words run wide, so the table may scroll
 * in its region, which its caption names and the keyboard can reach.
 */
export function TableRtl(handle: Handle) {
  return () => {
    let caption = `${handle.id}-caption`
    return (
      <Table containerProps={{ dir: 'rtl', lang: 'ar', role: 'region', 'aria-labelledby': caption, tabIndex: 0 }}>
        <TableCaption id={caption}>قائمة بفواتيرك الأخيرة.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col" mix={firstColumn}>
              الفاتورة
            </TableHead>
            <TableHead scope="col">الحالة</TableHead>
            <TableHead scope="col">الطريقة</TableHead>
            <TableHead scope="col" mix={endAligned}>
              المبلغ
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.invoice}>
              <TableHead scope="row" mix={[strong, firstColumn]}>
                {invoice.invoice}
              </TableHead>
              <TableCell>{arabic[invoice.status]}</TableCell>
              <TableCell>{arabic[invoice.method]}</TableCell>
              <TableCell mix={numeric}>{invoice.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableHead scope="row" colSpan={3}>
              المجموع
            </TableHead>
            <TableCell mix={numeric}>$2,250.00</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    )
  }
}
