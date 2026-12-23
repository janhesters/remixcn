// Menus for the screenshots and the end-to-end tests: client entries of the
// fixture, not examples to copy. Most are open from the start and leave the
// page usable, so several can be open at once. DropdownMenuParts shows the
// parts Dropdown Menu shares with Context Menu and Menubar: groups, labels,
// shortcuts, submenus, checkbox and link items.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { InfoIcon, SearchIcon } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { menu } from '#remixcn/ui/dropdown-menu.tsx'
import { menubar } from '#remixcn/ui/menubar.tsx'
import { navMenu } from '#remixcn/ui/navigation-menu.tsx'

const menuWidth = css({ width: '14rem' })
const stack = css({ display: 'grid', justifyItems: 'start', gap: 'calc(var(--spacing) * 2)' })
const status = css({ margin: 0, color: 'var(--muted-foreground)', fontSize: 'var(--text-sm)' })

/** An invoice's actions, with a submenu of each kind and a line that names the last one chosen. */
export const DropdownMenuParts = clientEntry(import.meta.url, function DropdownMenuParts(handle: Handle) {
  let chosen = 'nothing yet'
  let choose = (name: string) =>
    on<HTMLButtonElement>('click', () => {
      chosen = name
      void handle.update()
    })

  return () => (
    <div mix={stack}>
      <menu.Context>
        <button mix={[button({ variant: 'outline' }), menu.trigger()]}>Invoice INV-2041</button>
        <div mix={[menu.content(), menuWidth]}>
          <div mix={menu.group()}>
            <div mix={menu.label()}>Invoice</div>
            <button mix={[menu.item(), choose('Edit')]}>
              Edit
              <span mix={menu.shortcut()}>⌘E</span>
            </button>
            <button disabled mix={[menu.item(), choose('Duplicate')]}>
              Duplicate
            </button>
            <menu.Context>
              <button mix={menu.subTrigger()}>Send to</button>
              <div mix={menu.content()}>
                <button mix={[menu.item(), choose('Send to billing contact')]}>Billing contact</button>
                <button mix={[menu.item(), choose('Send to accounts payable')]}>Accounts payable</button>
              </div>
            </menu.Context>
            <menu.Context>
              <button mix={menu.subTrigger()}>Export</button>
              <div mix={menu.content()}>
                <button mix={[menu.item(), choose('Export as PDF')]}>PDF</button>
                <button mix={[menu.item(), choose('Export as CSV')]}>CSV</button>
              </div>
            </menu.Context>
          </div>
          <hr mix={menu.separator()} />
          <button mix={menu.checkboxItem({ defaultChecked: true })}>Remind when overdue</button>
          <a href="#help" mix={menu.item()}>
            Help center
          </a>
          <hr mix={menu.separator()} />
          <button mix={[menu.item({ variant: 'destructive' }), choose('Void invoice')]}>Void invoice</button>
        </div>
      </menu.Context>
      <p role="status" mix={status}>
        Last chosen: {chosen}
      </p>
    </div>
  )
})

export const OpenDropdownMenu = clientEntry(import.meta.url, function OpenDropdownMenu() {
  return () => (
    <menu.Context defaultOpen modal={false}>
      <button mix={[button({ variant: 'outline' }), menu.trigger()]}>Invoice INV-2041</button>
      <div mix={[menu.content({ finalFocus: false }), menuWidth]}>
        <div mix={menu.group()}>
          <div mix={menu.label()}>Invoice</div>
          <button mix={menu.item()}>
            Edit
            <span mix={menu.shortcut()}>⌘E</span>
          </button>
          <button disabled mix={menu.item()}>
            Duplicate
          </button>
          <menu.Context defaultOpen>
            <button mix={menu.subTrigger()}>Send to</button>
            <div mix={menu.content()}>
              <button mix={menu.item()}>Billing contact</button>
              <button mix={menu.item()}>Accounts payable</button>
            </div>
          </menu.Context>
        </div>
        <hr mix={menu.separator()} />
        <button mix={menu.checkboxItem({ defaultChecked: true })}>Remind when overdue</button>
        <hr mix={menu.separator()} />
        <button mix={menu.item({ variant: 'destructive' })}>Void invoice</button>
      </div>
    </menu.Context>
  )
})

export const OpenMenubar = clientEntry(import.meta.url, function OpenMenubar() {
  return () => (
    <menubar.Context modal={false}>
      <div mix={menubar.root()}>
        <menu.Context defaultOpen>
          <button mix={menubar.trigger()}>View</button>
          <div mix={menu.content({ finalFocus: false })}>
            <menu.RadioContext defaultValue="month">
              <div mix={menu.radioGroup()}>
                <button mix={menu.radioItem({ value: 'week' })}>By week</button>
                <button mix={menu.radioItem({ value: 'month' })}>By month</button>
              </div>
            </menu.RadioContext>
            <hr mix={menu.separator()} />
            <button mix={menu.item()}>
              Refresh <span mix={menu.shortcut()}>⌘R</span>
            </button>
          </div>
        </menu.Context>
        <menu.Context>
          <button mix={menubar.trigger()}>Help</button>
          <div mix={menu.content()}>
            <button mix={menu.item()}>Guides</button>
          </div>
        </menu.Context>
      </div>
    </menubar.Context>
  )
})

export const OpenNavigationMenu = clientEntry(import.meta.url, function OpenNavigationMenu() {
  return () => (
    <navMenu.Context defaultValue="reports">
      <nav aria-label="Open example" mix={navMenu.root()}>
        <ul mix={navMenu.list()}>
          <li>
            <button mix={navMenu.trigger({ value: 'reports' })}>Reports</button>
            <navMenu.Portal>
              <div mix={navMenu.content({ value: 'reports' })}>
                <a href="#revenue" mix={navMenu.link({ active: true })}>
                  Revenue
                </a>
                <a href="#outstanding" mix={navMenu.link()}>
                  Outstanding
                </a>
                <a href="#tax" mix={navMenu.link()}>
                  Tax
                </a>
              </div>
            </navMenu.Portal>
          </li>
          <li>
            <a href="#settings" mix={navMenu.link()}>
              Settings
            </a>
          </li>
        </ul>
        <div mix={navMenu.viewport()} />
      </nav>
    </navMenu.Context>
  )
})

/**
 * A panel's landmark names, in every way a menu, a button or the panel takes
 * a name: a menu named by a heading, an icon button with a label, panels the
 * app names itself, and a menu without a name. Ledger's buttons have their own
 * id, or label references that are all or partly missing; Payments' panels
 * have blank names beside or without a name of their own.
 */
export const NavigationMenuNames = clientEntry(import.meta.url, function NavigationMenuNames() {
  return () => (
    <div mix={stack}>
      <p id="navigation-names-heading" mix={status}>
        Invoices
      </p>
      <navMenu.Context>
        <nav aria-labelledby="navigation-names-heading" mix={navMenu.root()}>
          <ul mix={navMenu.list()}>
            <li>
              <button aria-label="Help" mix={navMenu.trigger({ value: 'item-2' })}>
                <InfoIcon />
              </button>
              <navMenu.Portal>
                <div mix={navMenu.content({ value: 'item-2' })}>
                  <a href="#guides" mix={navMenu.link()}>
                    Guides
                  </a>
                </div>
              </navMenu.Portal>
            </li>
            <li>
              <button mix={navMenu.trigger({ value: 'item-3' })}>Archive</button>
              <navMenu.Portal>
                <div aria-label="Archived invoices" mix={navMenu.content({ value: 'item-3' })}>
                  <a href="#archived" mix={navMenu.link()}>
                    Archived
                  </a>
                </div>
              </navMenu.Portal>
            </li>
            <li>
              <button mix={navMenu.trigger({ value: 'item-4' })}>Export</button>
              <navMenu.Portal>
                <div aria-labelledby="navigation-names-export" mix={navMenu.content({ value: 'item-4' })}>
                  <p id="navigation-names-export" mix={status}>
                    Export formats
                  </p>
                  <a href="#csv" mix={navMenu.link()}>
                    CSV
                  </a>
                </div>
              </navMenu.Portal>
            </li>
          </ul>
          <div mix={navMenu.viewport()} />
        </nav>
      </navMenu.Context>
      <span id="navigation-names-monthly" hidden>
        Monthly
      </span>
      <navMenu.Context>
        <nav aria-label="Ledger" mix={navMenu.root()}>
          <ul mix={navMenu.list()}>
            <li>
              <button id="navigation-names-reports" mix={navMenu.trigger({ value: 'item-5' })}>
                Reports
              </button>
              <navMenu.Portal>
                <div mix={navMenu.content({ value: 'item-5' })}>
                  <a href="#revenue" mix={navMenu.link()}>
                    Revenue
                  </a>
                </div>
              </navMenu.Portal>
            </li>
            <li>
              <button aria-labelledby="navigation-names-missing" mix={navMenu.trigger({ value: 'item-6' })}>
                Drafts
              </button>
              <navMenu.Portal>
                <div mix={navMenu.content({ value: 'item-6' })}>
                  <a href="#all-drafts" mix={navMenu.link()}>
                    All drafts
                  </a>
                </div>
              </navMenu.Portal>
            </li>
            <li>
              <button
                aria-label="Search"
                aria-labelledby="navigation-names-missing navigation-names-gone"
                mix={navMenu.trigger({ value: 'item-7' })}
              >
                <SearchIcon />
              </button>
              <navMenu.Portal>
                <div mix={navMenu.content({ value: 'item-7' })}>
                  <a href="#find-invoice" mix={navMenu.link()}>
                    Find an invoice
                  </a>
                </div>
              </navMenu.Portal>
            </li>
            <li>
              <button
                id="navigation-names-totals"
                aria-labelledby="navigation-names-missing navigation-names-monthly navigation-names-totals"
                mix={navMenu.trigger({ value: 'item-8' })}
              >
                Totals
              </button>
              <navMenu.Portal>
                <div mix={navMenu.content({ value: 'item-8' })}>
                  <a href="#by-month" mix={navMenu.link()}>
                    By month
                  </a>
                </div>
              </navMenu.Portal>
            </li>
          </ul>
          <div mix={navMenu.viewport()} />
        </nav>
      </navMenu.Context>
      <navMenu.Context>
        <nav aria-label="Payments" mix={navMenu.root()}>
          <ul mix={navMenu.list()}>
            <li>
              <button mix={navMenu.trigger({ value: 'item-9' })}>Customers</button>
              <navMenu.Portal>
                <div aria-label={undefined} aria-labelledby={undefined} mix={navMenu.content({ value: 'item-9' })}>
                  <a href="#customer-list" mix={navMenu.link()}>
                    Customer list
                  </a>
                </div>
              </navMenu.Portal>
            </li>
            <li>
              <button mix={navMenu.trigger({ value: 'item-10' })}>Vendors</button>
              <navMenu.Portal>
                <div aria-label="" aria-labelledby="" mix={navMenu.content({ value: 'item-10' })}>
                  <a href="#vendor-list" mix={navMenu.link()}>
                    Vendor list
                  </a>
                </div>
              </navMenu.Portal>
            </li>
            <li>
              <button mix={navMenu.trigger({ value: 'item-11' })}>Taxes</button>
              <navMenu.Portal>
                <div aria-label="  " aria-labelledby=" " mix={navMenu.content({ value: 'item-11' })}>
                  <a href="#tax-rates" mix={navMenu.link()}>
                    Tax rates
                  </a>
                </div>
              </navMenu.Portal>
            </li>
            <li>
              <button mix={navMenu.trigger({ value: 'item-12' })}>Refunds</button>
              <navMenu.Portal>
                <div aria-label="Refund history" aria-labelledby=" " mix={navMenu.content({ value: 'item-12' })}>
                  <a href="#refunds" mix={navMenu.link()}>
                    Past refunds
                  </a>
                </div>
              </navMenu.Portal>
            </li>
            <li>
              <button mix={navMenu.trigger({ value: 'item-13' })}>Payouts</button>
              <navMenu.Portal>
                <div
                  aria-label=""
                  aria-labelledby="navigation-names-payouts"
                  mix={navMenu.content({ value: 'item-13' })}
                >
                  <p id="navigation-names-payouts" mix={status}>
                    Payout schedule
                  </p>
                  <a href="#payout-dates" mix={navMenu.link()}>
                    Payout dates
                  </a>
                </div>
              </navMenu.Portal>
            </li>
          </ul>
          <div mix={navMenu.viewport()} />
        </nav>
      </navMenu.Context>
      <navMenu.Context>
        <nav mix={navMenu.root()}>
          <ul mix={navMenu.list()}>
            <li>
              <button mix={navMenu.trigger({ value: 'item-14' })}>Support</button>
              <navMenu.Portal>
                <div mix={navMenu.content({ value: 'item-14' })}>
                  <a href="#contact" mix={navMenu.link()}>
                    Contact
                  </a>
                </div>
              </navMenu.Portal>
            </li>
          </ul>
          <div mix={navMenu.viewport()} />
        </nav>
      </navMenu.Context>
    </div>
  )
})
