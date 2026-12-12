// The forms the pending mixin marks, in a client entry, since a mixin runs
// only inside one. Each submit posts natively; with JavaScript, Remix sends
// it as a frame navigation and the mixin marks what started it.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { pending } from '#remixcn/lib/navigation.ts'

export const InvoiceForms = clientEntry(import.meta.url, function InvoiceForms(_handle: Handle<{}>) {
  return () => (
    <div>
      <form id="invoice-form" action="/invoices" method="post">
        <label>
          Customer
          <input name="customer" defaultValue="Globex AG" />
        </label>
        <button type="submit" name="intent" value="save" mix={pending()}>
          Save draft
        </button>
        <button type="submit" name="intent" value="archive" mix={pending()}>
          Archive
        </button>
      </form>
      <form id="reminder-form" action="/reminders" method="post" mix={pending()}>
        <input type="hidden" name="invoice" value="INV-1001" />
        <button type="submit">Send reminder</button>
        <button type="submit" name="everyone" value="yes" disabled mix={pending()}>
          Remind every customer
        </button>
        <a href="/invoices/INV-1001">View invoice</a>
      </form>
    </div>
  )
})
