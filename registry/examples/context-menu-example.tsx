// RemixCN Context Menu examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { CopyIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
  contextMenuTrigger,
  dropdownMenuValueChangeType,
} from '#remixcn/ui/context-menu.tsx'

// Each example is a client entry, so its menu runs in the browser. Without
// JavaScript, a right click shows the browser's own menu.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const areaStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: space(32),
  padding: space(4),
  border: '1px dashed var(--border)',
  borderRadius: 'var(--radius-lg)',
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  textAlign: 'center',
  '@media (forced-colors: active)': { borderColor: 'CanvasText' },
})
const width = (rem: number) => css({ width: `${rem}rem` })
const hint = 'Right-click here, press Shift+F10, or touch and hold'

// The reference's area: a dashed 16:9 box up to 20rem wide. It's focusable,
// so Shift+F10 and the Context Menu key open the menu from the keyboard too.
const referenceAreaStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  aspectRatio: '16 / 9',
  width: '20rem',
  maxWidth: '100%',
  border: '1px dashed var(--border)',
  borderRadius: 'var(--radius-xl)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  textAlign: 'center',
  '@media (forced-colors: active)': { borderColor: 'CanvasText' },
})
const sidesGridStyles = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: space(4),
  width: '24rem',
  maxWidth: '100%',
})
const rtlStyles = css({ display: 'flex', justifyContent: 'center', width: '100%' })
// A coarse pointer, such as a finger, reads "Long press"; every other device, the mouse's words.
const fineHintStyles = css({ '@media (pointer: coarse)': { display: 'none' } })
const coarseHintStyles = css({ display: 'none', '@media (pointer: coarse)': { display: 'inline' } })

/** What opens the menu, in the words for the device's pointer. */
function AreaHint(handle: Handle<{ fine?: string; coarse?: string }>) {
  return () => (
    <>
      <span mix={fineHintStyles}>{handle.props.fine ?? 'Right click here'}</span>
      <span mix={coarseHintStyles}>{handle.props.coarse ?? 'Long press here'}</span>
    </>
  )
}

/** The reference's More Tools submenu, with a destructive Delete at its end. */
function MoreTools(handle: Handle<{ narrow?: boolean }>) {
  return () => (
    <ContextMenuSub>
      <ContextMenuSubTrigger>More Tools</ContextMenuSubTrigger>
      <ContextMenuSubContent mix={handle.props.narrow === false ? undefined : width(11)}>
        <ContextMenuGroup>
          <ContextMenuItem>Save Page...</ContextMenuItem>
          <ContextMenuItem>Create Shortcut...</ContextMenuItem>
          <ContextMenuItem>Name Window...</ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuItem>Developer Tools</ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
        </ContextMenuGroup>
      </ContextMenuSubContent>
    </ContextMenuSub>
  )
}

export function ShareIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4" />
    </Icon>
  )
}

export function ArrowLeftIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M19 12H5m6-6-6 6 6 6" />
    </Icon>
  )
}

export function ArrowRightIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </Icon>
  )
}

export function RotateIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M20 12a8 8 0 1 1-2.3-5.6L20 8.5M20 4v4.5h-4.5" />
    </Icon>
  )
}

export function PencilIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M15 5.5 18.5 9M4 20l1-4.5L16.5 4a1.4 1.4 0 0 1 2 0l1.5 1.5a1.4 1.4 0 0 1 0 2L8.5 19Z" />
    </Icon>
  )
}

export function ScissorsIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <path d="M8 7.5 20 17M8 16.5 20 7" />
    </Icon>
  )
}

export function ClipboardIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="5" y="4.5" width="14" height="16" rx="2" />
      <path d="M9 4.5V3h6v1.5" />
    </Icon>
  )
}

export function TrashIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M4 6.5h16M9.5 6.5V4h5v2.5M6 6.5l1 14h10l1-14M10 10.5v6M14 10.5v6" />
    </Icon>
  )
}

/**
 * The reference's demo: shortcuts, a disabled item, a submenu with a
 * destructive item, checkbox items and a labeled radio group.
 */
export const ContextMenuDemo = clientEntry(import.meta.url, function ContextMenuDemo() {
  return () => (
    <ContextMenu>
      <ContextMenuTrigger tabIndex={0} mix={referenceAreaStyles}>
        <AreaHint />
      </ContextMenuTrigger>
      <ContextMenuContent mix={width(12)}>
        <ContextMenuGroup>
          <ContextMenuItem>
            Back
            <ContextMenuShortcut>⌘[</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem disabled>
            Forward
            <ContextMenuShortcut>⌘]</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem>
            Reload
            <ContextMenuShortcut>⌘R</ContextMenuShortcut>
          </ContextMenuItem>
          <MoreTools />
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuCheckboxItem defaultChecked>Show Bookmarks</ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem>Show Full URLs</ContextMenuCheckboxItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuRadioGroup defaultValue="pedro">
            <ContextMenuLabel>People</ContextMenuLabel>
            <ContextMenuRadioItem closeOnClick={false} value="pedro">
              Pedro Duarte
            </ContextMenuRadioItem>
            <ContextMenuRadioItem closeOnClick={false} value="colm">
              Colm Tuite
            </ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
})

/** A right click, Shift+F10 or a held touch inside the area opens the menu at that spot. */
export const ContextMenuBasic = clientEntry(import.meta.url, function ContextMenuBasic() {
  return () => (
    <ContextMenu>
      <ContextMenuTrigger tabIndex={0} mix={referenceAreaStyles}>
        <AreaHint />
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuItem>Back</ContextMenuItem>
          <ContextMenuItem disabled>Forward</ContextMenuItem>
          <ContextMenuItem>Reload</ContextMenuItem>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
})

/** A submenu opens beside its item, on hover, a click or Arrow Right. */
export const ContextMenuSubmenu = clientEntry(import.meta.url, function ContextMenuSubmenu() {
  return () => (
    <ContextMenu>
      <ContextMenuTrigger tabIndex={0} mix={referenceAreaStyles}>
        <AreaHint />
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuItem>
            Copy
            <ContextMenuShortcut>⌘C</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem>
            Cut
            <ContextMenuShortcut>⌘X</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuGroup>
        <MoreTools narrow={false} />
      </ContextMenuContent>
    </ContextMenu>
  )
})

/** Keyboard shortcuts at the end of each item. They only show the keys: the app binds them. */
export const ContextMenuShortcuts = clientEntry(import.meta.url, function ContextMenuShortcuts() {
  return () => (
    <ContextMenu>
      <ContextMenuTrigger tabIndex={0} mix={referenceAreaStyles}>
        <AreaHint />
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuItem>
            Back
            <ContextMenuShortcut>⌘[</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem disabled>
            Forward
            <ContextMenuShortcut>⌘]</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem>
            Reload
            <ContextMenuShortcut>⌘R</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuItem>
            Save
            <ContextMenuShortcut>⌘S</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem>
            Save As...
            <ContextMenuShortcut>⇧⌘S</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
})

/** Labeled groups between separators. */
export const ContextMenuGroups = clientEntry(import.meta.url, function ContextMenuGroups() {
  return () => (
    <ContextMenu>
      <ContextMenuTrigger tabIndex={0} mix={referenceAreaStyles}>
        <AreaHint />
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuLabel>File</ContextMenuLabel>
          <ContextMenuItem>
            New File
            <ContextMenuShortcut>⌘N</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem>
            Open File
            <ContextMenuShortcut>⌘O</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem>
            Save
            <ContextMenuShortcut>⌘S</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuLabel>Edit</ContextMenuLabel>
          <ContextMenuItem>
            Undo
            <ContextMenuShortcut>⌘Z</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem>
            Redo
            <ContextMenuShortcut>⇧⌘Z</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuItem>
            Cut
            <ContextMenuShortcut>⌘X</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem>
            Copy
            <ContextMenuShortcut>⌘C</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem>
            Paste
            <ContextMenuShortcut>⌘V</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuItem variant="destructive">
            Delete
            <ContextMenuShortcut>⌫</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
})

/** An icon at the start of each item. */
export const ContextMenuIcons = clientEntry(import.meta.url, function ContextMenuIcons() {
  return () => (
    <ContextMenu>
      <ContextMenuTrigger tabIndex={0} mix={referenceAreaStyles}>
        <AreaHint />
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuItem>
            <CopyIcon />
            Copy
          </ContextMenuItem>
          <ContextMenuItem>
            <ScissorsIcon />
            Cut
          </ContextMenuItem>
          <ContextMenuItem>
            <ClipboardIcon />
            Paste
          </ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuItem variant="destructive">
            <TrashIcon />
            Delete
          </ContextMenuItem>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
})

/** Options that turn on and off and keep the menu open. */
export const ContextMenuCheckboxes = clientEntry(import.meta.url, function ContextMenuCheckboxes() {
  return () => (
    <ContextMenu>
      <ContextMenuTrigger tabIndex={0} mix={referenceAreaStyles}>
        <AreaHint />
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuCheckboxItem defaultChecked>Show Bookmarks Bar</ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem>Show Full URLs</ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem defaultChecked>Show Developer Tools</ContextMenuCheckboxItem>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
})

/** Two labeled radio groups, each with one choice. */
export const ContextMenuRadio = clientEntry(import.meta.url, function ContextMenuRadio(handle: Handle) {
  let user = 'pedro'
  let theme = 'light'

  return () => (
    <ContextMenu>
      <ContextMenuTrigger tabIndex={0} mix={referenceAreaStyles}>
        <AreaHint />
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuLabel>People</ContextMenuLabel>
          <ContextMenuRadioGroup
            value={user}
            mix={on(dropdownMenuValueChangeType, (event) => {
              user = event.value
              void handle.update()
            })}
          >
            <ContextMenuRadioItem closeOnClick={false} value="pedro">
              Pedro Duarte
            </ContextMenuRadioItem>
            <ContextMenuRadioItem closeOnClick={false} value="colm">
              Colm Tuite
            </ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuLabel>Theme</ContextMenuLabel>
          <ContextMenuRadioGroup
            value={theme}
            mix={on(dropdownMenuValueChangeType, (event) => {
              theme = event.value
              void handle.update()
            })}
          >
            <ContextMenuRadioItem closeOnClick={false} value="light">
              Light
            </ContextMenuRadioItem>
            <ContextMenuRadioItem closeOnClick={false} value="dark">
              Dark
            </ContextMenuRadioItem>
            <ContextMenuRadioItem closeOnClick={false} value="system">
              System
            </ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
})

/** A destructive item, for an action that deletes or can't be undone. */
export const ContextMenuDestructive = clientEntry(import.meta.url, function ContextMenuDestructive() {
  return () => (
    <ContextMenu>
      <ContextMenuTrigger tabIndex={0} mix={referenceAreaStyles}>
        <AreaHint />
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuItem>
            <PencilIcon />
            Edit
          </ContextMenuItem>
          <ContextMenuItem>
            <ShareIcon />
            Share
          </ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuItem variant="destructive">
            <TrashIcon />
            Delete
          </ContextMenuItem>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
})

const sides = ['top', 'right', 'bottom', 'left'] as const

/** The side of the pointer the menu opens on, when it fits. */
export const ContextMenuSides = clientEntry(import.meta.url, function ContextMenuSides() {
  return () => (
    <div mix={sidesGridStyles}>
      {sides.map((side) => (
        <ContextMenu key={side}>
          <ContextMenuTrigger tabIndex={0} mix={referenceAreaStyles}>
            <AreaHint fine={`Right click (${side})`} coarse={`Long press (${side})`} />
          </ContextMenuTrigger>
          <ContextMenuContent side={side}>
            <ContextMenuGroup>
              <ContextMenuItem>Back</ContextMenuItem>
              <ContextMenuItem>Forward</ContextMenuItem>
              <ContextMenuItem>Reload</ContextMenuItem>
            </ContextMenuGroup>
          </ContextMenuContent>
        </ContextMenu>
      ))}
    </div>
  )
})

/** Right-to-left text: the submenus open to the left, and their arrows and the marks sit on the mirrored side. */
export const ContextMenuRtl = clientEntry(import.meta.url, function ContextMenuRtl() {
  return () => (
    <div dir="rtl" lang="ar" mix={rtlStyles}>
      <ContextMenu>
        <ContextMenuTrigger tabIndex={0} mix={referenceAreaStyles}>
          <AreaHint fine="انقر بزر الماوس الأيمن هنا" coarse="اضغط مطولاً هنا" />
        </ContextMenuTrigger>
        <ContextMenuContent mix={width(12)}>
          <ContextMenuGroup>
            <ContextMenuSub>
              <ContextMenuSubTrigger>التنقل</ContextMenuSubTrigger>
              <ContextMenuSubContent mix={width(11)}>
                <ContextMenuGroup>
                  <ContextMenuItem>
                    <ArrowLeftIcon />
                    رجوع
                    <ContextMenuShortcut>⌘[</ContextMenuShortcut>
                  </ContextMenuItem>
                  <ContextMenuItem disabled>
                    <ArrowRightIcon />
                    تقدم
                    <ContextMenuShortcut>⌘]</ContextMenuShortcut>
                  </ContextMenuItem>
                  <ContextMenuItem>
                    <RotateIcon />
                    إعادة تحميل
                    <ContextMenuShortcut>⌘R</ContextMenuShortcut>
                  </ContextMenuItem>
                </ContextMenuGroup>
              </ContextMenuSubContent>
            </ContextMenuSub>
            <ContextMenuSub>
              <ContextMenuSubTrigger>المزيد من الأدوات</ContextMenuSubTrigger>
              <ContextMenuSubContent mix={width(11)}>
                <ContextMenuGroup>
                  <ContextMenuItem>حفظ الصفحة...</ContextMenuItem>
                  <ContextMenuItem>إنشاء اختصار...</ContextMenuItem>
                  <ContextMenuItem>تسمية النافذة...</ContextMenuItem>
                </ContextMenuGroup>
                <ContextMenuSeparator />
                <ContextMenuGroup>
                  <ContextMenuItem>أدوات المطور</ContextMenuItem>
                </ContextMenuGroup>
                <ContextMenuSeparator />
                <ContextMenuGroup>
                  <ContextMenuItem variant="destructive">حذف</ContextMenuItem>
                </ContextMenuGroup>
              </ContextMenuSubContent>
            </ContextMenuSub>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuCheckboxItem defaultChecked>إظهار الإشارات المرجعية</ContextMenuCheckboxItem>
            <ContextMenuCheckboxItem>إظهار عناوين URL الكاملة</ContextMenuCheckboxItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuRadioGroup defaultValue="pedro">
              <ContextMenuLabel>الأشخاص</ContextMenuLabel>
              <ContextMenuRadioItem closeOnClick={false} value="pedro">
                Pedro Duarte
              </ContextMenuRadioItem>
              <ContextMenuRadioItem closeOnClick={false} value="colm">
                Colm Tuite
              </ContextMenuRadioItem>
            </ContextMenuRadioGroup>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
    </div>
  )
})

/** Icons, shortcuts and a destructive item. */
export const ContextMenuWithIcons = clientEntry(import.meta.url, function ContextMenuWithIcons() {
  return () => (
    <ContextMenu>
      <ContextMenuTrigger tabIndex={0} mix={areaStyles}>
        {hint}
      </ContextMenuTrigger>
      <ContextMenuContent mix={width(12)}>
        <ContextMenuItem>
          <ScissorsIcon />
          Cut
          <ContextMenuShortcut>⌘X</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <CopyIcon />
          Copy
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <ClipboardIcon />
          Paste
          <ContextMenuShortcut>⌘V</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">
          <TrashIcon />
          Delete
          <ContextMenuShortcut>⌫</ContextMenuShortcut>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
})

/** Groups with labels, a submenu, checkbox items and radio items. */
export const ContextMenuWithGroups = clientEntry(import.meta.url, function ContextMenuWithGroups(handle: Handle) {
  let sort = 'date'

  return () => (
    <ContextMenu>
      <ContextMenuTrigger tabIndex={0} mix={areaStyles}>
        {hint}
      </ContextMenuTrigger>
      <ContextMenuContent mix={width(13)}>
        <ContextMenuGroup>
          <ContextMenuLabel>Invoice</ContextMenuLabel>
          <ContextMenuItem>
            <PencilIcon />
            Edit
          </ContextMenuItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger inset>Move to</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem>Drafts</ContextMenuItem>
              <ContextMenuItem>Sent</ContextMenuItem>
              <ContextMenuItem>Archive</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuLabel inset>Show</ContextMenuLabel>
          <ContextMenuCheckboxItem inset defaultChecked>
            Paid invoices
          </ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem inset>Void invoices</ContextMenuCheckboxItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuLabel inset>Sort by</ContextMenuLabel>
          <ContextMenuRadioGroup
            value={sort}
            mix={on(dropdownMenuValueChangeType, (event) => {
              sort = event.value
              void handle.update()
            })}
          >
            <ContextMenuRadioItem inset value="date">
              Date
            </ContextMenuRadioItem>
            <ContextMenuRadioItem inset value="amount">
              Amount
            </ContextMenuRadioItem>
            <ContextMenuRadioItem inset value="customer">
              Customer
            </ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
})

const tableStyles = css({
  width: '100%',
  borderCollapse: 'collapse',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '& th, & td': { paddingBlock: space(2), paddingInline: space(3), textAlign: 'start' },
  '& th': { color: 'var(--muted-foreground)', fontWeight: 500 },
  '& tbody tr': { borderBlockStart: '1px solid var(--border)' },
  '& tbody tr[data-popup-open]': { backgroundColor: 'var(--muted)' },
  '& tbody tr:focus-visible': { outlineOffset: '-2px' },
})

const scrollStyles = css({ maxWidth: '100%', overflowX: 'auto' })

const invoices = [
  { number: 'INV-2041', customer: 'Lindqvist & Partner', amount: '€1,240.00' },
  { number: 'INV-2042', customer: 'Nordhafen Logistik', amount: '€380.50' },
]

/** contextMenuTrigger() makes any element the area, such as each row of a table. */
export const ContextMenuOnRows = clientEntry(import.meta.url, function ContextMenuOnRows(handle: Handle) {
  let last = 'nothing yet'

  return () => (
    <div>
      {/* A table needs its columns side by side, so on a narrow screen it scrolls in its own box. */}
      <div mix={scrollStyles}>
        <table mix={tableStyles}>
          <thead>
            <tr>
              <th scope="col">Invoice</th>
              <th scope="col">Customer</th>
              <th scope="col">Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <ContextMenu key={invoice.number}>
                <tr tabIndex={0} mix={contextMenuTrigger()}>
                  <td>{invoice.number}</td>
                  <td>{invoice.customer}</td>
                  <td>
                    {invoice.amount}
                    {/* A table row holds only cells, so the menu sits in one. */}
                    <ContextMenuContent>
                      {['Open', 'Send reminder', 'Mark as paid'].map((action) => (
                        <ContextMenuItem
                          key={action}
                          mix={on('click', () => {
                            last = `${action}: ${invoice.number}`
                            void handle.update()
                          })}
                        >
                          {action}
                        </ContextMenuItem>
                      ))}
                    </ContextMenuContent>
                  </td>
                </tr>
              </ContextMenu>
            ))}
          </tbody>
        </table>
      </div>
      <p role="status">Last chosen: {last}</p>
    </div>
  )
})
