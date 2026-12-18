// The alert and empty mixins on elements the page itself renders, as in the
// Alert and Empty briefs: a destructive alert on a div with role="alert", an
// h5 title and a paragraph, and an empty state with its media and an h3.
// The server renders them outside any client entry.
import { CircleAlertIcon, SearchIcon } from '../../../registry/lib/icons.tsx'
import { alert } from '../../../registry/ui/alert.tsx'
import { empty } from '../../../registry/ui/empty.tsx'

export function AlertOnHosts() {
  return () => (
    <div role="alert" mix={alert({ variant: 'destructive' })}>
      <CircleAlertIcon />
      <h5 mix={alert.title()}>Payment failed</h5>
      <p mix={alert.description()}>The card ending in 4242 was declined.</p>
    </div>
  )
}

export function EmptyOnHosts() {
  return () => (
    <div mix={empty()}>
      <div mix={empty.media({ variant: 'icon' })}>
        <SearchIcon />
      </div>
      <h3 mix={empty.title()}>No invoices</h3>
    </div>
  )
}
