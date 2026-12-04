// RemixCN Menubar examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'

import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
  dropdownMenuCheckedChangeType,
  dropdownMenuValueChangeType,
} from '#remixcn/ui/menubar.tsx'

// Each example is a client entry, so its menus run in the browser. Until
// then, and without JavaScript, a button opens its menu natively.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })
const width = (rem: number) => css({ width: `${rem}rem` })
const hintStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})

// The reference's bar is 18rem wide.
const barWidth = css({ width: '18rem', maxWidth: '100%' })

function FileIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5Z" />
      <path d="M14 2.5v6h6" />
    </Icon>
  )
}

function FolderIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 6.5a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    </Icon>
  )
}

function SaveIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5 3.5h11.5l4 4V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V5A1.5 1.5 0 0 1 5 3.5Z" />
      <path d="M7.5 3.5V8h8V3.5M7.5 20.5V14h9v6.5" />
    </Icon>
  )
}

function SettingsIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
    </Icon>
  )
}

function HelpCircleIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M9.3 9a2.8 2.8 0 0 1 5.4 1c0 2-2.7 2.5-2.7 4M12 17.5h.01" />
    </Icon>
  )
}

function TrashIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M4 6.5h16M9.5 6.5V4h5v2.5M6 6.5l1 14h10l1-14M10 10.5v6M14 10.5v6" />
    </Icon>
  )
}

/** The reference's demo: File, Edit, View and Profiles menus, with shortcuts, submenus, checkbox and radio items. */
export const MenubarDemo = clientEntry(import.meta.url, function MenubarDemo() {
  return () => (
    <Menubar mix={barWidth}>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarItem>
              New Tab <MenubarShortcut>⌘T</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              New Window <MenubarShortcut>⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarItem disabled>New Incognito Window</MenubarItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarSub>
              <MenubarSubTrigger>Share</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarGroup>
                  <MenubarItem>Email link</MenubarItem>
                  <MenubarItem>Messages</MenubarItem>
                  <MenubarItem>Notes</MenubarItem>
                </MenubarGroup>
              </MenubarSubContent>
            </MenubarSub>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarItem>
              Print... <MenubarShortcut>⌘P</MenubarShortcut>
            </MenubarItem>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarItem>
              Undo <MenubarShortcut>⌘Z</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut>
            </MenubarItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarSub>
              <MenubarSubTrigger>Find</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarGroup>
                  <MenubarItem>Search the web</MenubarItem>
                </MenubarGroup>
                <MenubarSeparator />
                <MenubarGroup>
                  <MenubarItem>Find...</MenubarItem>
                  <MenubarItem>Find Next</MenubarItem>
                  <MenubarItem>Find Previous</MenubarItem>
                </MenubarGroup>
              </MenubarSubContent>
            </MenubarSub>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarItem>Cut</MenubarItem>
            <MenubarItem>Copy</MenubarItem>
            <MenubarItem>Paste</MenubarItem>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent mix={width(11)}>
          <MenubarGroup>
            <MenubarCheckboxItem>Bookmarks Bar</MenubarCheckboxItem>
            <MenubarCheckboxItem defaultChecked>Full URLs</MenubarCheckboxItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarItem inset>
              Reload <MenubarShortcut>⌘R</MenubarShortcut>
            </MenubarItem>
            <MenubarItem disabled inset>
              Force Reload <MenubarShortcut>⇧⌘R</MenubarShortcut>
            </MenubarItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarItem inset>Toggle Fullscreen</MenubarItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarItem inset>Hide Sidebar</MenubarItem>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Profiles</MenubarTrigger>
        <MenubarContent>
          <MenubarRadioGroup defaultValue="benoit">
            <MenubarRadioItem closeOnClick={false} value="andy">
              Andy
            </MenubarRadioItem>
            <MenubarRadioItem closeOnClick={false} value="benoit">
              Benoit
            </MenubarRadioItem>
            <MenubarRadioItem closeOnClick={false} value="luis">
              Luis
            </MenubarRadioItem>
          </MenubarRadioGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarItem inset>Edit...</MenubarItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarItem inset>Add Profile...</MenubarItem>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
})

/** Checkbox items, and inset items that line up with their text. */
export const MenubarCheckbox = clientEntry(import.meta.url, function MenubarCheckbox() {
  return () => (
    <Menubar mix={barWidth}>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent mix={width(16)}>
          <MenubarCheckboxItem>Always Show Bookmarks Bar</MenubarCheckboxItem>
          <MenubarCheckboxItem defaultChecked>Always Show Full URLs</MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarItem inset>
            Reload <MenubarShortcut>⌘R</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled inset>
            Force Reload <MenubarShortcut>⇧⌘R</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Format</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem defaultChecked>Strikethrough</MenubarCheckboxItem>
          <MenubarCheckboxItem>Code</MenubarCheckboxItem>
          <MenubarCheckboxItem>Superscript</MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
})

/** Radio groups, one choice each. */
export const MenubarRadio = clientEntry(import.meta.url, function MenubarRadio(handle: Handle) {
  let user = 'benoit'
  let theme = 'system'

  return () => (
    <Menubar mix={barWidth}>
      <MenubarMenu>
        <MenubarTrigger>Profiles</MenubarTrigger>
        <MenubarContent>
          <MenubarRadioGroup
            value={user}
            mix={on(dropdownMenuValueChangeType, (event) => {
              user = event.value
              void handle.update()
            })}
          >
            <MenubarRadioItem closeOnClick={false} value="andy">
              Andy
            </MenubarRadioItem>
            <MenubarRadioItem closeOnClick={false} value="benoit">
              Benoit
            </MenubarRadioItem>
            <MenubarRadioItem closeOnClick={false} value="luis">
              Luis
            </MenubarRadioItem>
          </MenubarRadioGroup>
          <MenubarSeparator />
          <MenubarItem inset>Edit...</MenubarItem>
          <MenubarItem inset>Add Profile...</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Theme</MenubarTrigger>
        <MenubarContent>
          <MenubarRadioGroup
            value={theme}
            mix={on(dropdownMenuValueChangeType, (event) => {
              theme = event.value
              void handle.update()
            })}
          >
            <MenubarRadioItem closeOnClick={false} value="light">
              Light
            </MenubarRadioItem>
            <MenubarRadioItem closeOnClick={false} value="dark">
              Dark
            </MenubarRadioItem>
            <MenubarRadioItem closeOnClick={false} value="system">
              System
            </MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
})

/** Submenus open beside their item, on hover, a click or Arrow Right. */
export const MenubarSubmenu = clientEntry(import.meta.url, function MenubarSubmenu() {
  return () => (
    <Menubar mix={barWidth}>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarSub>
            <MenubarSubTrigger>Share</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Email link</MenubarItem>
              <MenubarItem>Messages</MenubarItem>
              <MenubarItem>Notes</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem>
            Print... <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Undo <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Find</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Find...</MenubarItem>
              <MenubarItem>Find Next</MenubarItem>
              <MenubarItem>Find Previous</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem>Cut</MenubarItem>
          <MenubarItem>Copy</MenubarItem>
          <MenubarItem>Paste</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
})

/** An icon at the start of each item, and a destructive item. */
export const MenubarWithIcons = clientEntry(import.meta.url, function MenubarWithIcons() {
  return () => (
    <Menubar mix={barWidth}>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            <FileIcon />
            New File <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            <FolderIcon />
            Open Folder
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            <SaveIcon />
            Save <MenubarShortcut>⌘S</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>More</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarItem>
              <SettingsIcon />
              Settings
            </MenubarItem>
            <MenubarItem>
              <HelpCircleIcon />
              Help
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem variant="destructive">
              <TrashIcon />
              Delete
            </MenubarItem>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
})

/** Right-to-left text: the buttons run from the right, the arrows swap, and menus line up with their button's right edge, its start. */
export const MenubarRtl = clientEntry(import.meta.url, function MenubarRtl() {
  return () => (
    <div dir="rtl" lang="ar">
      <Menubar mix={barWidth}>
        <MenubarMenu>
          <MenubarTrigger>ملف</MenubarTrigger>
          <MenubarContent>
            <MenubarGroup>
              <MenubarItem>
                علامة تبويب جديدة <MenubarShortcut>⌘T</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                نافذة جديدة <MenubarShortcut>⌘N</MenubarShortcut>
              </MenubarItem>
              <MenubarItem disabled>نافذة التصفح المتخفي الجديدة</MenubarItem>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarGroup>
              <MenubarSub>
                <MenubarSubTrigger>مشاركة</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarGroup>
                    <MenubarItem>رابط البريد الإلكتروني</MenubarItem>
                    <MenubarItem>الرسائل</MenubarItem>
                    <MenubarItem>الملاحظات</MenubarItem>
                  </MenubarGroup>
                </MenubarSubContent>
              </MenubarSub>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarGroup>
              <MenubarItem>
                طباعة... <MenubarShortcut>⌘P</MenubarShortcut>
              </MenubarItem>
            </MenubarGroup>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>تعديل</MenubarTrigger>
          <MenubarContent>
            <MenubarGroup>
              <MenubarItem>
                تراجع <MenubarShortcut>⌘Z</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                إعادة <MenubarShortcut>⇧⌘Z</MenubarShortcut>
              </MenubarItem>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarGroup>
              <MenubarSub>
                <MenubarSubTrigger>بحث</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarGroup>
                    <MenubarItem>البحث على الويب</MenubarItem>
                  </MenubarGroup>
                  <MenubarSeparator />
                  <MenubarGroup>
                    <MenubarItem>بحث...</MenubarItem>
                    <MenubarItem>البحث التالي</MenubarItem>
                    <MenubarItem>البحث السابق</MenubarItem>
                  </MenubarGroup>
                </MenubarSubContent>
              </MenubarSub>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarGroup>
              <MenubarItem>قص</MenubarItem>
              <MenubarItem>نسخ</MenubarItem>
              <MenubarItem>لصق</MenubarItem>
            </MenubarGroup>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>عرض</MenubarTrigger>
          <MenubarContent mix={width(11)}>
            <MenubarGroup>
              <MenubarCheckboxItem>شريط الإشارات المرجعية</MenubarCheckboxItem>
              <MenubarCheckboxItem defaultChecked>عناوين URL الكاملة</MenubarCheckboxItem>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarGroup>
              <MenubarItem inset>
                إعادة تحميل <MenubarShortcut>⌘R</MenubarShortcut>
              </MenubarItem>
              <MenubarItem disabled inset>
                إعادة تحميل قسري <MenubarShortcut>⇧⌘R</MenubarShortcut>
              </MenubarItem>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarGroup>
              <MenubarItem inset>تبديل وضع ملء الشاشة</MenubarItem>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarGroup>
              <MenubarItem inset>إخفاء الشريط الجانبي</MenubarItem>
            </MenubarGroup>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>الملفات الشخصية</MenubarTrigger>
          <MenubarContent>
            <MenubarRadioGroup defaultValue="benoit">
              <MenubarRadioItem closeOnClick={false} value="andy">
                Andy
              </MenubarRadioItem>
              <MenubarRadioItem closeOnClick={false} value="benoit">
                Benoit
              </MenubarRadioItem>
              <MenubarRadioItem closeOnClick={false} value="luis">
                Luis
              </MenubarRadioItem>
            </MenubarRadioGroup>
            <MenubarSeparator />
            <MenubarGroup>
              <MenubarItem inset>تعديل...</MenubarItem>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarGroup>
              <MenubarItem inset>إضافة ملف شخصي...</MenubarItem>
            </MenubarGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </div>
  )
})

/** File, Edit and View menus, with shortcuts, a submenu, checkbox and radio items. */
export const MenubarBasic = clientEntry(import.meta.url, function MenubarBasic(handle: Handle) {
  let currency = 'eur'
  let last = 'nothing yet'
  let ran = (name: string) =>
    on<HTMLElement>('click', () => {
      last = name
      void handle.update()
    })

  return () => (
    <div>
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent mix={width(14)}>
            <MenubarItem mix={ran('New invoice')}>
              New invoice <MenubarShortcut>⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarItem mix={ran('New customer')}>
              New customer <MenubarShortcut>⇧⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarItem disabled>New credit note</MenubarItem>
            <MenubarSeparator />
            <MenubarSub>
              <MenubarSubTrigger>Export</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem mix={ran('Export as PDF')}>PDF</MenubarItem>
                <MenubarItem mix={ran('Export as CSV')}>CSV</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
            <MenubarSeparator />
            <MenubarItem mix={ran('Print')}>
              Print… <MenubarShortcut>⌘P</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem mix={ran('Undo')}>
              Undo <MenubarShortcut>⌘Z</MenubarShortcut>
            </MenubarItem>
            <MenubarItem mix={ran('Redo')}>
              Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem mix={ran('Cut')}>Cut</MenubarItem>
            <MenubarItem mix={ran('Copy')}>Copy</MenubarItem>
            <MenubarItem mix={ran('Paste')}>Paste</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent mix={width(13)}>
            <MenubarGroup>
              <MenubarLabel>Columns</MenubarLabel>
              <MenubarCheckboxItem defaultChecked>Due date</MenubarCheckboxItem>
              <MenubarCheckboxItem>Tax</MenubarCheckboxItem>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarGroup>
              <MenubarLabel>Currency</MenubarLabel>
              <MenubarRadioGroup
                value={currency}
                mix={on(dropdownMenuValueChangeType, (event) => {
                  currency = event.value
                  void handle.update()
                })}
              >
                <MenubarRadioItem value="eur">Euro</MenubarRadioItem>
                <MenubarRadioItem value="chf">Swiss franc</MenubarRadioItem>
                <MenubarRadioItem value="usd">US dollar</MenubarRadioItem>
              </MenubarRadioGroup>
            </MenubarGroup>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu disabled>
          <MenubarTrigger>Share</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>Email</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <p mix={hintStyles} role="status">
        Last chosen: {last}. Currency: {currency.toUpperCase()}.
      </p>
    </div>
  )
})

const sides = ['inline-start', 'left', 'top', 'bottom', 'right', 'inline-end'] as const

/** Every side of the button a menu can open on. */
export const MenubarSides = clientEntry(import.meta.url, function MenubarSides() {
  return () => (
    <div mix={rowStyles}>
      {sides.map((side) => (
        <Menubar key={side}>
          <MenubarMenu>
            <MenubarTrigger>{side.replace('-', ' ')}</MenubarTrigger>
            <MenubarContent side={side}>
              <MenubarItem>New invoice</MenubarItem>
              <MenubarItem>New customer</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      ))}
    </div>
  )
})

/** A vertical menubar opens its menus beside it, with Arrow Right, or Arrow Left in right-to-left text. */
export const MenubarVertical = clientEntry(import.meta.url, function MenubarVertical() {
  return () => (
    <Menubar orientation="vertical" aria-label="Workspace">
      <MenubarMenu>
        <MenubarTrigger>Invoices</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Drafts</MenubarItem>
          <MenubarItem>Sent</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Customers</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>All customers</MenubarItem>
          <MenubarItem>New customer</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
})

/**
 * Menus whose open state the app holds, one boolean each. A pinned Invoices
 * menu refuses to close for another menu, so Invoices stays the only open
 * menu, and Reports hears `'sibling-close-refused'` and resets its state.
 */
export const MenubarControlled = clientEntry(import.meta.url, function MenubarControlled(handle: Handle) {
  let invoicesOpen = false
  let reportsOpen = false
  let pinned = false
  let note = ''
  let set = (change: () => void) => {
    change()
    void handle.update()
  }

  return () => (
    <div>
      <Menubar>
        <MenubarMenu
          open={invoicesOpen}
          onOpenChange={(open, details) => {
            if (!open && pinned && details.reason === 'sibling-open') return details.cancel()
            set(() => (invoicesOpen = open))
          }}
        >
          <MenubarTrigger>Invoices</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>Drafts</MenubarItem>
            <MenubarItem>Sent</MenubarItem>
            <MenubarSeparator />
            <MenubarCheckboxItem
              checked={pinned}
              mix={on(dropdownMenuCheckedChangeType, (event) => set(() => (pinned = event.checked)))}
            >
              Keep open
            </MenubarCheckboxItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu
          open={reportsOpen}
          onOpenChange={(open, details) =>
            set(() => {
              reportsOpen = open
              note = details.reason === 'sibling-close-refused' ? ' Reports stayed closed: Invoices is kept open.' : ''
            })
          }
        >
          <MenubarTrigger>Reports</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>Revenue</MenubarItem>
            <MenubarItem>Tax</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <p mix={hintStyles} role="status">
        Open menu: {invoicesOpen ? 'Invoices' : reportsOpen ? 'Reports' : 'none'}.{note}
      </p>
    </div>
  )
})
