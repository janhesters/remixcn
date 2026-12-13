// RemixCN Command examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, Fragment, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { CopyIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '#remixcn/ui/command.tsx'
import { kbd } from '#remixcn/ui/kbd.tsx'

// Every example runs in its own client entry, so its command runs in the
// browser. The server renders each list with a disabled input, and each
// button that opens a palette stays disabled until its script runs.
// Selecting an item only reports it here: Command runs nothing itself.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  justifyItems: 'start',
  gap: space(4),
})
const inlineStyles = css({ width: '100%', maxWidth: '24rem' })
const borderedStyles = css({ width: '100%', border: '1px solid var(--border)' })
const fitStyles = css({ width: 'fit-content' })
const customerStyles = css({ display: 'grid', minWidth: 0 })
const emailStyles = css({
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-xs)',
  lineHeight: 'var(--text-xs--line-height)',
  overflowWrap: 'anywhere',
})
const hiddenStyles = css(visuallyHidden)
const statusStyles = css({
  margin: 0,
  minHeight: 'var(--text-sm--line-height)',
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  overflowWrap: 'anywhere',
})

// RemixCN draws its own icons; these are the example's.
function CalendarIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M8 3v4M16 3v4M4 10h16" />
    </Icon>
  )
}

function SmileIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.5 14a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01" />
    </Icon>
  )
}

function CalculatorIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8.5 7h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01" />
    </Icon>
  )
}

function UserIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
    </Icon>
  )
}

function CreditCardIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3 10h18M7 15h3" />
    </Icon>
  )
}

function SettingsIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M18.8 10.5 21.4 10.7 21.4 13.3 18.8 13.5 17.9 15.8 19.6 17.7 17.7 19.6 15.8 17.9 13.5 18.8 13.3 21.4 10.7 21.4 10.5 18.8 8.2 17.9 6.3 19.6 4.4 17.7 6.1 15.8 5.2 13.5 2.6 13.3 2.6 10.7 5.2 10.5 6.1 8.2 4.4 6.3 6.3 4.4 8.2 6.1 10.5 5.2 10.7 2.6 13.3 2.6 13.5 5.2 15.8 6.1 17.7 4.4 19.6 6.3 17.9 8.2Z" />
      <circle cx="12" cy="12" r="3" />
    </Icon>
  )
}

function HomeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m4 11 8-7 8 7" />
      <path d="M6 9.5V20h12V9.5M10 20v-5h4v5" />
    </Icon>
  )
}

function InboxIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 13h5l1.5 3h5l1.5-3h5" />
      <path d="M5.5 5h13L21 13v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5z" />
    </Icon>
  )
}

function FileTextIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h6" />
    </Icon>
  )
}

function FolderIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 6a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </Icon>
  )
}

function PlusIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 5v14M5 12h14" />
    </Icon>
  )
}

function FolderPlusIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 6a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M12 10.5v6M9 13.5h6" />
    </Icon>
  )
}

function ScissorsIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M8.6 8.6 20 20M8.6 15.4 20 4" />
    </Icon>
  )
}

function ClipboardPasteIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="8" y="2.5" width="8" height="4" rx="1" />
      <path d="M16 4.5h2a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2h2M9 13h6M12 10v6" />
    </Icon>
  )
}

function TrashIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
    </Icon>
  )
}

function LayoutGridIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="4" y="4" width="7" height="7" rx="1" />
      <rect x="13" y="4" width="7" height="7" rx="1" />
      <rect x="4" y="13" width="7" height="7" rx="1" />
      <rect x="13" y="13" width="7" height="7" rx="1" />
    </Icon>
  )
}

function ListIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />
    </Icon>
  )
}

function ZoomInIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4M8 11h6M11 8v6" />
    </Icon>
  )
}

function ZoomOutIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4M8 11h6" />
    </Icon>
  )
}

function BellIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 8 2.5 8h-17S6 15 6 9" />
      <path d="M10 20a2 2 0 0 0 4 0" />
    </Icon>
  )
}

function HelpCircleIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01" />
    </Icon>
  )
}

function ImageIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="9.5" r="1.5" />
      <path d="m21 16-5-5-9 9" />
    </Icon>
  )
}

function CodeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
    </Icon>
  )
}

/**
 * Tells assistive technology which item ran last, since Command runs nothing itself. Like the reference, it shows
 * nothing. A palette that stays open after a pick holds it inside its dialog, since a modal dialog hides the
 * rest of the page from assistive technology.
 */
function Selected(handle: Handle<{ value: string }>) {
  return () => (
    <p role="status" data-selected-command mix={hiddenStyles}>
      {handle.props.value ? `Selected: ${handle.props.value}` : ''}
    </p>
  )
}

/** A button that opens a palette, disabled until its script runs. */
function OpenButton(handle: Handle<{ onOpen: () => void; children?: RemixNode }>) {
  let running = false

  return () => {
    if (!running) {
      handle.queueTask(() => {
        running = true
        void handle.update()
      })
    }

    return (
      <button
        disabled={!running}
        mix={[button({ variant: 'outline' }), fitStyles, on('click', () => handle.props.onOpen())]}
      >
        {handle.props.children}
      </button>
    )
  }
}

function SuggestionItems(
  handle: Handle<{ onSelect: (value: string) => void; icons?: boolean; calculatorDisabled?: boolean }>,
) {
  return () => {
    let { onSelect, icons = true, calculatorDisabled = false } = handle.props
    return (
      <CommandGroup heading="Suggestions">
        <CommandItem onSelect={onSelect}>
          {icons ? <CalendarIcon /> : null}
          <span>Calendar</span>
        </CommandItem>
        <CommandItem onSelect={onSelect} keywords={['emoji', 'smiley']}>
          {icons ? <SmileIcon /> : null}
          <span>Search Emoji</span>
        </CommandItem>
        <CommandItem onSelect={onSelect} disabled={calculatorDisabled}>
          {icons ? <CalculatorIcon /> : null}
          <span>Calculator</span>
        </CommandItem>
      </CommandGroup>
    )
  }
}

function SettingsItems(handle: Handle<{ onSelect: (value: string) => void }>) {
  return () => {
    let { onSelect } = handle.props
    return (
      <CommandGroup heading="Settings">
        <CommandItem onSelect={onSelect} keywords={['account']}>
          <UserIcon />
          <span>Profile</span>
          <CommandShortcut>⌘P</CommandShortcut>
        </CommandItem>
        <CommandItem onSelect={onSelect} keywords={['invoices', 'payment']}>
          <CreditCardIcon />
          <span>Billing</span>
          <CommandShortcut>⌘B</CommandShortcut>
        </CommandItem>
        <CommandItem onSelect={onSelect} keywords={['preferences']}>
          <SettingsIcon />
          <span>Settings</span>
          <CommandShortcut>⌘S</CommandShortcut>
        </CommandItem>
      </CommandGroup>
    )
  }
}

/** The command menu in the page, without a dialog. Calculator is disabled. */
export const CommandInline = clientEntry(import.meta.url, function CommandInline(handle: Handle) {
  let selected = ''
  let select = (value: string) => {
    selected = value
    void handle.update()
  }

  return () => (
    <div mix={[stackStyles, inlineStyles]}>
      <Command label="Search commands" mix={borderedStyles}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <SuggestionItems onSelect={select} calculatorDisabled />
          <CommandSeparator />
          <SettingsItems onSelect={select} />
        </CommandList>
      </Command>
      <Selected value={selected} />
    </div>
  )
})

/** A few commands in a dialog. A pick leaves it open, as the docs' does, says what ran inside it, and Escape closes it. */
export const CommandBasic = clientEntry(import.meta.url, function CommandBasic(handle: Handle) {
  let open = false
  let selected = ''
  let select = (value: string) => {
    selected = value
    void handle.update()
  }

  return () => (
    <div mix={stackStyles}>
      <OpenButton onOpen={() => ((open = true), void handle.update())}>Open Menu</OpenButton>
      <CommandDialog
        open={open}
        onOpenChange={(next) => {
          open = next
          void handle.update()
        }}
      >
        <Command>
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <SuggestionItems onSelect={select} icons={false} />
          </CommandList>
        </Command>
        <Selected value={selected} />
      </CommandDialog>
    </div>
  )
})

/** Shortcuts at the end of each command, as text: nothing here listens for them. */
export const CommandWithShortcuts = clientEntry(import.meta.url, function CommandWithShortcuts(handle: Handle) {
  let open = false
  let selected = ''
  let select = (value: string) => {
    selected = value
    void handle.update()
  }

  return () => (
    <div mix={stackStyles}>
      <OpenButton onOpen={() => ((open = true), void handle.update())}>Open Menu</OpenButton>
      <CommandDialog
        open={open}
        onOpenChange={(next) => {
          open = next
          void handle.update()
        }}
      >
        <Command>
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <SettingsItems onSelect={select} />
          </CommandList>
        </Command>
        <Selected value={selected} />
      </CommandDialog>
    </div>
  )
})

/** Groups with icons and a separator in a dialog. */
export const CommandWithGroups = clientEntry(import.meta.url, function CommandWithGroups(handle: Handle) {
  let open = false
  let selected = ''
  let select = (value: string) => {
    selected = value
    void handle.update()
  }

  return () => (
    <div mix={stackStyles}>
      <OpenButton onOpen={() => ((open = true), void handle.update())}>Open Menu</OpenButton>
      <CommandDialog
        open={open}
        onOpenChange={(next) => {
          open = next
          void handle.update()
        }}
      >
        <Command>
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <SuggestionItems onSelect={select} />
            <CommandSeparator />
            <SettingsItems onSelect={select} />
          </CommandList>
        </Command>
        <Selected value={selected} />
      </CommandDialog>
    </div>
  )
})

const manyGroups: Array<{
  heading: string
  items: Array<[label: string, icon: (handle: Handle<IconProps>) => () => RemixNode, shortcut?: string]>
}> = [
  {
    heading: 'Navigation',
    items: [
      ['Home', HomeIcon, '⌘H'],
      ['Inbox', InboxIcon, '⌘I'],
      ['Documents', FileTextIcon, '⌘D'],
      ['Folders', FolderIcon, '⌘F'],
    ],
  },
  {
    heading: 'Actions',
    items: [
      ['New File', PlusIcon, '⌘N'],
      ['New Folder', FolderPlusIcon, '⇧⌘N'],
      ['Copy', CopyIcon, '⌘C'],
      ['Cut', ScissorsIcon, '⌘X'],
      ['Paste', ClipboardPasteIcon, '⌘V'],
      ['Delete', TrashIcon, '⌫'],
    ],
  },
  {
    heading: 'View',
    items: [
      ['Grid View', LayoutGridIcon],
      ['List View', ListIcon],
      ['Zoom In', ZoomInIcon, '⌘+'],
      ['Zoom Out', ZoomOutIcon, '⌘-'],
    ],
  },
  {
    heading: 'Account',
    items: [
      ['Profile', UserIcon, '⌘P'],
      ['Billing', CreditCardIcon, '⌘B'],
      ['Settings', SettingsIcon, '⌘S'],
      ['Notifications', BellIcon],
      ['Help & Support', HelpCircleIcon],
    ],
  },
  {
    heading: 'Tools',
    items: [
      ['Calculator', CalculatorIcon],
      ['Calendar', CalendarIcon],
      ['Image Editor', ImageIcon],
      ['Code Editor', CodeIcon],
    ],
  },
]

/** Many groups in a dialog: the list scrolls, and the highlighted command scrolls into view. */
export const CommandManyItems = clientEntry(import.meta.url, function CommandManyItems(handle: Handle) {
  let open = false
  let selected = ''
  let select = (value: string) => {
    selected = value
    void handle.update()
  }

  return () => (
    <div mix={stackStyles}>
      <OpenButton onOpen={() => ((open = true), void handle.update())}>Open Menu</OpenButton>
      <CommandDialog
        open={open}
        onOpenChange={(next) => {
          open = next
          void handle.update()
        }}
      >
        <Command>
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            {manyGroups.map((group, index) => (
              <Fragment key={group.heading}>
                {index > 0 ? <CommandSeparator /> : null}
                <CommandGroup heading={group.heading}>
                  {group.items.map(([label, ItemIcon, shortcut]) => (
                    <CommandItem key={label} value={`${group.heading} ${label}`} onSelect={() => select(label)}>
                      <ItemIcon />
                      <span>{label}</span>
                      {shortcut ? <CommandShortcut>{shortcut}</CommandShortcut> : null}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </Fragment>
            ))}
          </CommandList>
        </Command>
        <Selected value={selected} />
      </CommandDialog>
    </div>
  )
})

/**
 * Ctrl+J, or ⌘J on a Mac, opens the palette. Command adds no shortcut of
 * its own: this example listens for the key on the document, and stops
 * listening when it leaves the page.
 */
export const CommandWithKeyboardShortcut = clientEntry(
  import.meta.url,
  function CommandWithKeyboardShortcut(handle: Handle) {
    let open = false
    let selected = ''
    let select = (value: string) => {
      selected = value
      open = false
      void handle.update()
    }

    if (typeof document !== 'undefined') {
      document.addEventListener(
        'keydown',
        (event) => {
          // A key the palette used, such as Ctrl+J to move down, stays with it.
          if (event.defaultPrevented || event.altKey || !(event.metaKey || event.ctrlKey)) return
          if (event.key.toLowerCase() !== 'j') return
          event.preventDefault()
          open = !open
          void handle.update()
        },
        { signal: handle.signal },
      )
    }

    return () => (
      <div mix={stackStyles}>
        <p mix={statusStyles}>
          Press{' '}
          <kbd mix={kbd.group()}>
            <kbd mix={kbd()}>Ctrl</kbd>
            <span>+</span>
            <kbd mix={kbd()}>J</kbd>
          </kbd>{' '}
          or{' '}
          <kbd mix={kbd.group()}>
            <kbd mix={kbd()}>⌘</kbd>
            <kbd mix={kbd()}>J</kbd>
          </kbd>
        </p>
        <CommandDialog
          open={open}
          onOpenChange={(next) => {
            open = next
            void handle.update()
          }}
        >
          <Command>
            <CommandInput placeholder="Type a command or search..." />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <SuggestionItems onSelect={select} />
              <CommandSeparator />
              <SettingsItems onSelect={select} />
            </CommandList>
          </Command>
        </CommandDialog>
        <Selected value={selected} />
      </div>
    )
  },
)

const customers = [
  { id: 'cus_1042', name: 'Acme Labs', email: 'billing@acme.example' },
  { id: 'cus_1043', name: 'Globex Corporation', email: 'accounts@globex.example' },
  { id: 'cus_1044', name: 'Initech', email: 'ap@initech.example' },
  { id: 'cus_1045', name: 'Umbrella Health', email: 'finance@umbrella.example' },
  { id: 'cus_1046', name: 'Stark Industries', email: 'invoices@stark.example' },
  { id: 'cus_1047', name: 'Wayne Enterprises', email: 'payables@wayne.example' },
]

/**
 * Your own filtering with shouldFilter={false}: the example renders only the
 * customers whose name or email contains the search, in its own order, from
 * invented data in the page. It sends no request.
 */
export const CommandYourFilter = clientEntry(import.meta.url, function CommandYourFilter(handle: Handle) {
  let search = ''
  let selected = ''

  return () => {
    let query = search.trim().toLowerCase()
    let matches = customers.filter(
      (customer) => customer.name.toLowerCase().includes(query) || customer.email.includes(query),
    )

    return (
      <div mix={[stackStyles, inlineStyles]}>
        <Command label="Search customers" shouldFilter={false} mix={borderedStyles}>
          <CommandInput
            placeholder="Search customers…"
            value={search}
            onValueChange={(next) => {
              search = next
              void handle.update()
            }}
          />
          <CommandList label="Customers">
            <CommandEmpty>No customer matches “{search}”.</CommandEmpty>
            {matches.map((customer) => (
              <CommandItem
                key={customer.id}
                value={customer.id}
                onSelect={() => {
                  selected = customer.name
                  void handle.update()
                }}
              >
                <span mix={customerStyles}>
                  <span>{customer.name}</span>
                  <span mix={emailStyles}>{customer.email}</span>
                </span>
              </CommandItem>
            ))}
          </CommandList>
        </Command>
        <Selected value={selected} />
      </div>
    )
  }
})

const statuses = ['Draft', 'Sent', 'Paid', 'Overdue', 'Void'] as const

/** Checked items, a disabled one, and a status the selection changes. */
export const CommandChecked = clientEntry(import.meta.url, function CommandChecked(handle: Handle) {
  let status: (typeof statuses)[number] = 'Sent'

  return () => (
    <div mix={[stackStyles, inlineStyles]}>
      <Command label="Invoice status" mix={borderedStyles}>
        <CommandInput placeholder="Change the status…" />
        <CommandList label="Statuses">
          <CommandEmpty>No status found.</CommandEmpty>
          <CommandGroup heading="Status of INV-0042">
            {statuses.map((option) => (
              <CommandItem
                key={option}
                checked={option === status}
                disabled={option === 'Void'}
                onSelect={() => {
                  status = option
                  void handle.update()
                }}
              >
                {option}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
      <p role="status" mix={statusStyles}>
        INV-0042 is {status.toLowerCase()}. A void invoice can't change.
      </p>
    </div>
  )
})

/** Right-to-left: the icon and the shortcuts sit on the mirrored side. */
export const CommandRtl = clientEntry(import.meta.url, function CommandRtl(handle: Handle) {
  let selected = ''
  let select = (value: string) => {
    selected = value
    void handle.update()
  }

  return () => (
    <div dir="rtl" lang="ar" mix={[stackStyles, inlineStyles]}>
      <Command label="البحث في الأوامر" mix={borderedStyles}>
        <CommandInput placeholder="اكتب أمرًا أو ابحث..." />
        <CommandList label="اقتراحات">
          <CommandEmpty>لم يتم العثور على نتائج.</CommandEmpty>
          <CommandGroup heading="اقتراحات">
            <CommandItem onSelect={select}>
              <CalendarIcon />
              <span>التقويم</span>
            </CommandItem>
            <CommandItem onSelect={select}>
              <SmileIcon />
              <span>البحث عن الرموز التعبيرية</span>
            </CommandItem>
            <CommandItem onSelect={select} disabled>
              <CalculatorIcon />
              <span>الآلة الحاسبة</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="الإعدادات">
            <CommandItem onSelect={select}>
              <UserIcon />
              <span>الملف الشخصي</span>
              <CommandShortcut>⌘P</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={select}>
              <CreditCardIcon />
              <span>الفوترة</span>
              <CommandShortcut>⌘B</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={select}>
              <SettingsIcon />
              <span>الإعدادات</span>
              <CommandShortcut>⌘S</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
      <Selected value={selected} />
    </div>
  )
})
