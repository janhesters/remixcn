// Menus for the screenshots and the end-to-end tests: client entries of the
// fixture, not examples to copy. Most are open from the start and leave the
// page usable, so several can be open at once. DropdownMenuParts shows the
// parts Dropdown Menu shares with Context Menu and Menubar: groups, labels,
// shortcuts, submenus, checkbox and link items.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { InfoIcon, SearchIcon } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuLinkItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '#remixcn/ui/dropdown-menu.tsx'
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from '#remixcn/ui/menubar.tsx'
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
      <DropdownMenu>
        <DropdownMenuTrigger mix={button({ variant: 'outline' })}>Invoice INV-2041</DropdownMenuTrigger>
        <DropdownMenuContent mix={menuWidth}>
          <DropdownMenuGroup>
            <DropdownMenuLabel>Invoice</DropdownMenuLabel>
            <DropdownMenuItem mix={choose('Edit')}>
              Edit
              <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem disabled>Duplicate</DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Send to</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem mix={choose('Send to billing contact')}>Billing contact</DropdownMenuItem>
                <DropdownMenuItem mix={choose('Send to accounts payable')}>Accounts payable</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Export</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem mix={choose('Export as PDF')}>PDF</DropdownMenuItem>
                <DropdownMenuItem mix={choose('Export as CSV')}>CSV</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem defaultChecked>Remind when overdue</DropdownMenuCheckboxItem>
          <DropdownMenuLinkItem href="#help">Help center</DropdownMenuLinkItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" mix={choose('Void invoice')}>
            Void invoice
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <p role="status" mix={status}>
        Last chosen: {chosen}
      </p>
    </div>
  )
})

export const OpenDropdownMenu = clientEntry(import.meta.url, function OpenDropdownMenu() {
  return () => (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger mix={button({ variant: 'outline' })}>Invoice INV-2041</DropdownMenuTrigger>
      <DropdownMenuContent finalFocus={false} mix={menuWidth}>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Invoice</DropdownMenuLabel>
          <DropdownMenuItem>
            Edit
            <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem disabled>Duplicate</DropdownMenuItem>
          <DropdownMenuSub defaultOpen>
            <DropdownMenuSubTrigger>Send to</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>Billing contact</DropdownMenuItem>
              <DropdownMenuItem>Accounts payable</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem defaultChecked>Remind when overdue</DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Void invoice</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
})

export const OpenMenubar = clientEntry(import.meta.url, function OpenMenubar() {
  return () => (
    <Menubar modal={false}>
      <MenubarMenu defaultOpen>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent finalFocus={false}>
          <MenubarRadioGroup defaultValue="month">
            <MenubarRadioItem value="week">By week</MenubarRadioItem>
            <MenubarRadioItem value="month">By month</MenubarRadioItem>
          </MenubarRadioGroup>
          <MenubarSeparator />
          <MenubarItem>
            Refresh <MenubarShortcut>⌘R</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Help</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Guides</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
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
