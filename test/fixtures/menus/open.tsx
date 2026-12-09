// Menus for the screenshots and the end-to-end tests: client entries of the
// fixture, not examples to copy. Most are open from the start and leave the
// page usable, so several can be open at once. DropdownMenuParts shows the
// parts Dropdown Menu shares with Context Menu and Menubar: groups, labels,
// shortcuts, submenus, checkbox and link items.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { InfoIcon, SearchIcon } from '#remixcn/lib/icons.tsx'
import { buttonVariants } from '#remixcn/ui/button.tsx'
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
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '#remixcn/ui/navigation-menu.tsx'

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
        <DropdownMenuTrigger mix={buttonVariants({ variant: 'outline' })}>Invoice INV-2041</DropdownMenuTrigger>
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
      <DropdownMenuTrigger mix={buttonVariants({ variant: 'outline' })}>Invoice INV-2041</DropdownMenuTrigger>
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
    <NavigationMenu aria-label="Open example" defaultValue="reports">
      <NavigationMenuList>
        <NavigationMenuItem value="reports">
          <NavigationMenuTrigger>Reports</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#revenue" active>
              Revenue
            </NavigationMenuLink>
            <NavigationMenuLink href="#outstanding">Outstanding</NavigationMenuLink>
            <NavigationMenuLink href="#tax">Tax</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#settings">Settings</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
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
      <NavigationMenu aria-labelledby="navigation-names-heading">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger aria-label="Help">
              <InfoIcon />
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#guides">Guides</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Archive</NavigationMenuTrigger>
            <NavigationMenuContent aria-label="Archived invoices">
              <NavigationMenuLink href="#archived">Archived</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Export</NavigationMenuTrigger>
            <NavigationMenuContent aria-labelledby="navigation-names-export">
              <p id="navigation-names-export" mix={status}>
                Export formats
              </p>
              <NavigationMenuLink href="#csv">CSV</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <span id="navigation-names-monthly" hidden>
        Monthly
      </span>
      <NavigationMenu aria-label="Ledger">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger id="navigation-names-reports">Reports</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#revenue">Revenue</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger aria-labelledby="navigation-names-missing">Drafts</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#all-drafts">All drafts</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger aria-label="Search" aria-labelledby="navigation-names-missing navigation-names-gone">
              <SearchIcon />
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#find-invoice">Find an invoice</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger
              id="navigation-names-totals"
              aria-labelledby="navigation-names-missing navigation-names-monthly navigation-names-totals"
            >
              Totals
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#by-month">By month</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <NavigationMenu aria-label="Payments">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Customers</NavigationMenuTrigger>
            <NavigationMenuContent aria-label={undefined} aria-labelledby={undefined}>
              <NavigationMenuLink href="#customer-list">Customer list</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Vendors</NavigationMenuTrigger>
            <NavigationMenuContent aria-label="" aria-labelledby="">
              <NavigationMenuLink href="#vendor-list">Vendor list</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Taxes</NavigationMenuTrigger>
            <NavigationMenuContent aria-label="  " aria-labelledby=" ">
              <NavigationMenuLink href="#tax-rates">Tax rates</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Refunds</NavigationMenuTrigger>
            <NavigationMenuContent aria-label="Refund history" aria-labelledby=" ">
              <NavigationMenuLink href="#refunds">Past refunds</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Payouts</NavigationMenuTrigger>
            <NavigationMenuContent aria-label="" aria-labelledby="navigation-names-payouts">
              <p id="navigation-names-payouts" mix={status}>
                Payout schedule
              </p>
              <NavigationMenuLink href="#payout-dates">Payout dates</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Support</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#contact">Contact</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  )
})
