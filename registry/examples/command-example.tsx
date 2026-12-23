// RemixCN Command examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, Fragment, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { CalendarIcon, CopyIcon, Icon, SearchIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import { command, onCommandSelect } from '#remixcn/ui/command.tsx'
import { dialog, onDialogChange } from '#remixcn/ui/dialog.tsx'
import { kbd } from '#remixcn/ui/kbd.tsx'

// Every example runs in its own client entry, so its command runs in the
// browser. The server renders each list with a disabled input, and a palette's
// trigger opens its native dialog before the script runs, so its commands show.
// Selecting an item only reports it here: Command runs nothing itself.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  justifyItems: 'start',
  gap: space(4),
})
const inlineStyles = css({ gridTemplateRows: 'minmax(0, 1fr)', width: '100%', maxWidth: '24rem' })
const borderedStyles = css({ width: '100%', border: '1px solid var(--border)' })
// Button stays still for a trigger that opens a popup. shadcn's buttons here
// are plain ones, which move down a pixel while pressed.
const outline = [
  button({ variant: 'outline' }),
  css({ width: 'fit-content', '&:active': { transform: 'translateY(1px)' } }),
]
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

// Lucide's icons for these commands, from lucide-react 0.474.0's paths, the version shadcn pins.
function SmileIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" y1="9" x2="9.01" y2="9" />
      <line x1="15" y1="9" x2="15.01" y2="9" />
    </Icon>
  )
}

function CalculatorIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <line x1="8" y1="6" x2="16" y2="6" />
      <line x1="16" y1="14" x2="16" y2="18" />
      <path d="M16 10h.01" />
      <path d="M12 10h.01" />
      <path d="M8 10h.01" />
      <path d="M12 14h.01" />
      <path d="M8 14h.01" />
      <path d="M12 18h.01" />
      <path d="M8 18h.01" />
    </Icon>
  )
}

function UserIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </Icon>
  )
}

function CreditCardIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <line x1="2" y1="10" x2="22" y2="10" />
    </Icon>
  )
}

function SettingsIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </Icon>
  )
}

function HomeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </Icon>
  )
}

function InboxIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
      <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    </Icon>
  )
}

function FileTextIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </Icon>
  )
}

function FolderIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
    </Icon>
  )
}

function PlusIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </Icon>
  )
}

function FolderPlusIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 10v6" />
      <path d="M9 13h6" />
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
    </Icon>
  )
}

function ScissorsIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="6" cy="6" r="3" />
      <path d="M8.12 8.12 12 12" />
      <path d="M20 4 8.12 15.88" />
      <circle cx="6" cy="18" r="3" />
      <path d="M14.8 14.8 20 20" />
    </Icon>
  )
}

function ClipboardPasteIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M15 2H9a1 1 0 0 0-1 1v2c0 .6.4 1 1 1h6c.6 0 1-.4 1-1V3c0-.6-.4-1-1-1Z" />
      <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2M16 4h2a2 2 0 0 1 2 2v2M11 14h10" />
      <path d="m17 10 4 4-4 4" />
    </Icon>
  )
}

function TrashIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    </Icon>
  )
}

function LayoutGridIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
    </Icon>
  )
}

function ListIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 12h.01" />
      <path d="M3 18h.01" />
      <path d="M3 6h.01" />
      <path d="M8 12h13" />
      <path d="M8 18h13" />
      <path d="M8 6h13" />
    </Icon>
  )
}

function ZoomInIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <line x1="11" y1="8" x2="11" y2="14" />
      <line x1="8" y1="11" x2="14" y2="11" />
    </Icon>
  )
}

function ZoomOutIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <line x1="8" y1="11" x2="14" y2="11" />
    </Icon>
  )
}

function BellIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M10.268 21a2 2 0 0 0 3.464 0" />
      <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
    </Icon>
  )
}

function HelpCircleIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </Icon>
  )
}

function ImageIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </Icon>
  )
}

function CodeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </Icon>
  )
}

/**
 * Tells assistive technology which item ran last, since Command runs nothing itself. Like the reference, it shows
 * nothing. A palette that stays open after a pick holds it inside its dialog, since a modal dialog hides the
 * rest of the page from assistive technology.
 */
function Selected(handle: Handle<{ value: string; label?: string }>) {
  return () => (
    <p role="status" data-selected-command mix={hiddenStyles}>
      {handle.props.value ? `${handle.props.label ?? 'Selected'}: ${handle.props.value}` : ''}
    </p>
  )
}

/** The search field with its icon, as each example's command starts. */
function SearchField(handle: Handle<{ placeholder: string }>) {
  return () => (
    <div mix={command.inputGroup()}>
      <SearchIcon />
      <input placeholder={handle.props.placeholder} mix={command.input()} />
    </div>
  )
}

/** The hidden title and description that name a palette's dialog and its input, as the reference's do. */
function PaletteTitle() {
  return () => (
    <Fragment>
      <h2 mix={[dialog.title(), hiddenStyles]}>Command Palette</h2>
      <p mix={[dialog.description(), hiddenStyles]}>Search for a command to run...</p>
    </Fragment>
  )
}

function SuggestionItems(handle: Handle<{ icons?: boolean; calculatorDisabled?: boolean }>) {
  return () => {
    let { icons = true, calculatorDisabled = false } = handle.props
    return (
      <div mix={command.group({ heading: 'Suggestions' })}>
        <div mix={command.item()}>
          {icons ? <CalendarIcon /> : null}
          <span>Calendar</span>
        </div>
        <div mix={command.item({ keywords: ['emoji', 'smiley'] })}>
          {icons ? <SmileIcon /> : null}
          <span>Search Emoji</span>
        </div>
        <div mix={command.item({ disabled: calculatorDisabled })}>
          {icons ? <CalculatorIcon /> : null}
          <span>Calculator</span>
        </div>
      </div>
    )
  }
}

function SettingsItems() {
  return () => (
    <div mix={command.group({ heading: 'Settings' })}>
      <div mix={command.item({ keywords: ['account'] })}>
        <UserIcon />
        <span>Profile</span>
        <span mix={command.shortcut()}>⌘P</span>
      </div>
      <div mix={command.item({ keywords: ['invoices', 'payment'] })}>
        <CreditCardIcon />
        <span>Billing</span>
        <span mix={command.shortcut()}>⌘B</span>
      </div>
      <div mix={command.item({ keywords: ['preferences'] })}>
        <SettingsIcon />
        <span>Settings</span>
        <span mix={command.shortcut()}>⌘S</span>
      </div>
    </div>
  )
}

/** The command menu in the page, without a dialog. Calculator is disabled. */
export const CommandInline = clientEntry(import.meta.url, function CommandInline(handle: Handle) {
  let selected = ''

  return () => (
    <div mix={[stackStyles, inlineStyles]}>
      <command.Context label="Search commands">
        <div
          mix={[
            command.root(),
            borderedStyles,
            onCommandSelect((event) => {
              selected = event.value
              void handle.update()
            }),
          ]}
        >
          <SearchField placeholder="Type a command or search..." />
          <div mix={command.list()}>
            <p mix={command.empty()}>No results found.</p>
            <SuggestionItems calculatorDisabled />
            <div mix={command.separator()} />
            <SettingsItems />
          </div>
        </div>
      </command.Context>
      <Selected value={selected} />
    </div>
  )
})

/** A few commands in a dialog. A pick leaves it open, as the docs' does, says what ran inside it, and Escape closes it. */
export const CommandBasic = clientEntry(import.meta.url, function CommandBasic(handle: Handle) {
  let selected = ''

  return () => (
    <dialog.Context>
      <button mix={[outline, dialog.trigger()]}>Open Menu</button>
      <dialog mix={command.dialog()}>
        <PaletteTitle />
        <command.Context>
          <div
            mix={[
              command.root(),
              onCommandSelect((event) => {
                selected = event.value
                void handle.update()
              }),
            ]}
          >
            <SearchField placeholder="Type a command or search..." />
            <div mix={command.list()}>
              <p mix={command.empty()}>No results found.</p>
              <SuggestionItems icons={false} />
            </div>
          </div>
        </command.Context>
        <Selected value={selected} />
      </dialog>
    </dialog.Context>
  )
})

/** Shortcuts at the end of each command, as text: nothing here listens for them. */
export const CommandWithShortcuts = clientEntry(import.meta.url, function CommandWithShortcuts(handle: Handle) {
  let selected = ''

  return () => (
    <dialog.Context>
      <button mix={[outline, dialog.trigger()]}>Open Menu</button>
      <dialog mix={command.dialog()}>
        <PaletteTitle />
        <command.Context>
          <div
            mix={[
              command.root(),
              onCommandSelect((event) => {
                selected = event.value
                void handle.update()
              }),
            ]}
          >
            <SearchField placeholder="Type a command or search..." />
            <div mix={command.list()}>
              <p mix={command.empty()}>No results found.</p>
              <SettingsItems />
            </div>
          </div>
        </command.Context>
        <Selected value={selected} />
      </dialog>
    </dialog.Context>
  )
})

/** Groups with icons and a separator in a dialog. */
export const CommandWithGroups = clientEntry(import.meta.url, function CommandWithGroups(handle: Handle) {
  let selected = ''

  return () => (
    <dialog.Context>
      <button mix={[outline, dialog.trigger()]}>Open Menu</button>
      <dialog mix={command.dialog()}>
        <PaletteTitle />
        <command.Context>
          <div
            mix={[
              command.root(),
              onCommandSelect((event) => {
                selected = event.value
                void handle.update()
              }),
            ]}
          >
            <SearchField placeholder="Type a command or search..." />
            <div mix={command.list()}>
              <p mix={command.empty()}>No results found.</p>
              <SuggestionItems />
              <div mix={command.separator()} />
              <SettingsItems />
            </div>
          </div>
        </command.Context>
        <Selected value={selected} />
      </dialog>
    </dialog.Context>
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
  let selected = ''

  return () => (
    <dialog.Context>
      <button mix={[outline, dialog.trigger()]}>Open Menu</button>
      <dialog mix={command.dialog()}>
        <PaletteTitle />
        <command.Context>
          <div
            mix={[
              command.root(),
              onCommandSelect((event) => {
                selected = event.value
                void handle.update()
              }),
            ]}
          >
            <SearchField placeholder="Type a command or search..." />
            <div mix={command.list()}>
              <p mix={command.empty()}>No results found.</p>
              {manyGroups.map((group, index) => (
                <Fragment key={group.heading}>
                  {index > 0 ? <div mix={command.separator()} /> : null}
                  <div mix={command.group({ heading: group.heading })}>
                    {group.items.map(([label, ItemIcon, shortcut]) => (
                      <div key={label} mix={command.item()}>
                        <ItemIcon />
                        <span>{label}</span>
                        {shortcut ? <span mix={command.shortcut()}>{shortcut}</span> : null}
                      </div>
                    ))}
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
        </command.Context>
        <Selected value={selected} />
      </dialog>
    </dialog.Context>
  )
})

/**
 * Ctrl+J, or ⌘J on a Mac, opens the palette. Command adds no shortcut of
 * its own: this example listens for the key on the document, and stops
 * listening when it leaves the page. A pick closes the palette.
 */
export const CommandWithKeyboardShortcut = clientEntry(
  import.meta.url,
  function CommandWithKeyboardShortcut(handle: Handle) {
    let open = false
    let selected = ''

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
        <dialog.Context open={open}>
          <dialog
            mix={[
              command.dialog(),
              onDialogChange((event) => {
                open = event.open
                void handle.update()
              }),
            ]}
          >
            <PaletteTitle />
            <command.Context>
              <div
                mix={[
                  command.root(),
                  onCommandSelect((event) => {
                    selected = event.value
                    open = false
                    void handle.update()
                  }),
                ]}
              >
                <SearchField placeholder="Type a command or search..." />
                <div mix={command.list()}>
                  <p mix={command.empty()}>No results found.</p>
                  <SuggestionItems />
                  <div mix={command.separator()} />
                  <SettingsItems />
                </div>
              </div>
            </command.Context>
          </dialog>
        </dialog.Context>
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
        <command.Context label="Search customers" shouldFilter={false}>
          <div
            mix={[
              command.root(),
              borderedStyles,
              onCommandSelect((event) => {
                selected = customers.find((customer) => customer.id === event.value)?.name ?? ''
                void handle.update()
              }),
            ]}
          >
            <div mix={command.inputGroup()}>
              <SearchIcon />
              <input
                placeholder="Search customers…"
                value={search}
                mix={[
                  command.input(),
                  on('input', (event) => {
                    search = event.currentTarget.value
                    void handle.update()
                  }),
                ]}
              />
            </div>
            <div aria-label="Customers" mix={command.list()}>
              <p mix={command.empty()}>No customer matches “{search}”.</p>
              {matches.map((customer) => (
                <div key={customer.id} mix={command.item({ value: customer.id })}>
                  <span mix={customerStyles}>
                    <span>{customer.name}</span>
                    <span mix={emailStyles}>{customer.email}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </command.Context>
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
      <command.Context label="Invoice status">
        <div
          mix={[
            command.root(),
            borderedStyles,
            onCommandSelect((event) => {
              status = event.value as (typeof statuses)[number]
              void handle.update()
            }),
          ]}
        >
          <SearchField placeholder="Change the status…" />
          <div aria-label="Statuses" mix={command.list()}>
            <p mix={command.empty()}>No status found.</p>
            <div mix={command.group({ heading: 'Status of INV-0042' })}>
              {statuses.map((option) => (
                <div
                  key={option}
                  mix={command.item({ value: option, checked: option === status, disabled: option === 'Void' })}
                >
                  {option}
                </div>
              ))}
            </div>
          </div>
        </div>
      </command.Context>
      <p role="status" mix={statusStyles}>
        INV-0042 is {status.toLowerCase()}. A void invoice can't change.
      </p>
    </div>
  )
})

/** Right-to-left: the icon and the shortcuts sit on the mirrored side. */
export const CommandRtl = clientEntry(
  import.meta.url,
  function CommandRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: {
        label: 'البحث في الأوامر',
        selected: 'الأمر المختار',
        placeholder: 'اكتب أمرًا أو ابحث...',
        suggestions: 'اقتراحات',
        settings: 'الإعدادات',
        empty: 'لم يتم العثور على نتائج.',
        calendar: 'التقويم',
        searchEmoji: 'البحث عن الرموز التعبيرية',
        calculator: 'الآلة الحاسبة',
        profile: 'الملف الشخصي',
        billing: 'الفوترة',
      },
      he: {
        label: 'חיפוש פקודות',
        selected: 'הפקודה שנבחרה',
        placeholder: 'הקלד פקודה או חפש...',
        suggestions: 'הצעות',
        settings: 'הגדרות',
        empty: 'לא נמצאו תוצאות.',
        calendar: 'לוח שנה',
        searchEmoji: "חפש אמוג'י",
        calculator: 'מחשבון',
        profile: 'פרופיל',
        billing: 'חיוב',
      },
      en: {
        label: 'Search commands',
        selected: 'Selected',
        placeholder: 'Type a command or search...',
        suggestions: 'Suggestions',
        settings: 'Settings',
        empty: 'No results found.',
        calendar: 'Calendar',
        searchEmoji: 'Search Emoji',
        calculator: 'Calculator',
        profile: 'Profile',
        billing: 'Billing',
      },
    }
    // The command that ran, by its key, so the status reads in the language shown.
    let commands = ['calendar', 'searchEmoji', 'calculator', 'profile', 'billing', 'settings'] as const
    let selected: (typeof commands)[number] | undefined

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]

      return (
        <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={[stackStyles, inlineStyles]}>
          <command.Context label={text.label}>
            <div
              mix={[
                command.root(),
                borderedStyles,
                onCommandSelect((event) => {
                  selected = commands.find((name) => text[name] === event.value)
                  void handle.update()
                }),
              ]}
            >
              <SearchField placeholder={text.placeholder} />
              <div aria-label={text.suggestions} mix={command.list()}>
                <p mix={command.empty()}>{text.empty}</p>
                <div mix={command.group({ heading: text.suggestions })}>
                  <div mix={command.item()}>
                    <CalendarIcon />
                    <span>{text.calendar}</span>
                  </div>
                  <div mix={command.item()}>
                    <SmileIcon />
                    <span>{text.searchEmoji}</span>
                  </div>
                  <div mix={command.item({ disabled: true })}>
                    <CalculatorIcon />
                    <span>{text.calculator}</span>
                  </div>
                </div>
                <div mix={command.separator()} />
                <div mix={command.group({ heading: text.settings })}>
                  <div mix={command.item()}>
                    <UserIcon />
                    <span>{text.profile}</span>
                    <span mix={command.shortcut()}>⌘P</span>
                  </div>
                  <div mix={command.item()}>
                    <CreditCardIcon />
                    <span>{text.billing}</span>
                    <span mix={command.shortcut()}>⌘B</span>
                  </div>
                  <div mix={command.item()}>
                    <SettingsIcon />
                    <span>{text.settings}</span>
                    <span mix={command.shortcut()}>⌘S</span>
                  </div>
                </div>
              </div>
            </div>
          </command.Context>
          <Selected label={text.selected} value={selected ? text[selected] : ''} />
        </div>
      )
    }
  },
)
