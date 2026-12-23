// RemixCN Dropdown Menu examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// shadcn's Base UI examples, in its order, then a theme picker after its
// Radio Group example. Each is a client entry, so its menu runs in the
// browser. Until then, and without JavaScript, the trigger opens the menu
// natively in the middle of the screen, where the items do nothing.
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { EllipsisIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { avatar } from '#remixcn/ui/avatar.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { menu, onMenuValueChange } from '#remixcn/ui/dropdown-menu.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const styles = {
  stack: css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', justifyItems: 'start', gap: space(2) }),
  width: (rem: number) => css({ width: `${rem}rem` }),
  minWidth: css({ minWidth: '14rem' }),
  avatarTrigger: css({ borderRadius: '9999px' }),
  status: css({
    margin: 0,
    color: 'var(--muted-foreground)',
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
  }),
}

function SunIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </Icon>
  )
}

function MoonIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label}>
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </Icon>
  )
}

function ScreenIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label}>
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <line x1="8" x2="16" y1="21" y2="21" />
      <line x1="12" x2="12" y1="17" y2="21" />
    </Icon>
  )
}

function UserIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
    </Icon>
  )
}

function CreditCardIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="M2.5 10h19" />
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

function LogOutIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
    </Icon>
  )
}

function BadgeCheckIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 2.5 14.6 4.4 17.8 4.3 18.8 7.4 21.5 9.3 20.5 12.4 21.5 15.5 18.8 17.4 17.8 20.5 14.6 20.4 12 22.3 9.4 20.4 6.2 20.5 5.2 17.4 2.5 15.5 3.5 12.4 2.5 9.3 5.2 7.4 6.2 4.3 9.4 4.4Z" />
      <path d="m8.5 12.5 2.5 2.5 4.5-5" />
    </Icon>
  )
}

function BellIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 8 2.5 8h-17S6 15 6 9M10 20.5a2 2 0 0 0 4 0" />
    </Icon>
  )
}

function MailIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="m3 6 9 7 9-7" />
    </Icon>
  )
}

function MessageSquareIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />
    </Icon>
  )
}

function FileIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5Z" />
      <path d="M14 2.5v6h6" />
    </Icon>
  )
}

function FileCodeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5Z" />
      <path d="M14 2.5v6h6M10 13l-2 2 2 2M14 13l2 2-2 2" />
    </Icon>
  )
}

function FileTextIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5Z" />
      <path d="M14 2.5v6h6M8 13h8M8 17h8" />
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

function FolderOpenIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 18.5v-12a2 2 0 0 1 2-2h4l2 2.5h6a2 2 0 0 1 2 2v1.5M3 18.5l2.6-7a2 2 0 0 1 1.9-1.5H21l-3 8.5a2 2 0 0 1-1.9 1.5H5a2 2 0 0 1-2-1.5" />
    </Icon>
  )
}

function FolderSearchIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M10.5 19.5H5a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2v2.5" />
      <circle cx="16.5" cy="15.5" r="3" />
      <path d="m21 20-2.3-2.3" />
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

function DownloadIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 3.5v12M7 10.5l5 5 5-5M4 20.5h16" />
    </Icon>
  )
}

function EyeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
      <circle cx="12" cy="12" r="3" />
    </Icon>
  )
}

function LayoutIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </Icon>
  )
}

function PaletteIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 21.5a9.5 9.5 0 1 1 9.5-9.5c0 2.5-2 4-4.5 4H15a2 2 0 0 0-1.5 3.3 1.3 1.3 0 0 1-1 2.2Z" />
      <circle cx="7.5" cy="11" r="1" />
      <circle cx="10.5" cy="7" r="1" />
      <circle cx="15.5" cy="8" r="1" />
    </Icon>
  )
}

function KeyboardIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="2" />
      <path d="M6 9.5h.01M10 9.5h.01M14 9.5h.01M18 9.5h.01M6 12.5h.01M18 12.5h.01M8 15.5h8" />
    </Icon>
  )
}

function LanguagesIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 5.5h10M8 3.5v2M5 5.5c1 4 4 7 7.5 8.5M11 5.5c-1 4-3.5 7-7 9M13 20.5l4-9 4 9M14.5 17.5h5" />
    </Icon>
  )
}

function ShieldIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 21.5s8-3.5 8-10V5l-8-2.5L4 5v6.5c0 6.5 8 10 8 10Z" />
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

function WalletIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M19 7.5V5.5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5.5" />
      <path d="M16.5 14h.01" />
    </Icon>
  )
}

function BuildingIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5 21.5V4.5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v17M15 9.5h3a2 2 0 0 1 2 2v10M3 21.5h18M9 6.5h2M9 10.5h2M9 14.5h2" />
    </Icon>
  )
}

function PencilIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M15 5.5 18.5 9M4 20l1-4.5L16.5 4a1.4 1.4 0 0 1 2 0l1.5 1.5a1.4 1.4 0 0 1 0 2L8.5 19Z" />
    </Icon>
  )
}

function ShareIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4" />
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

const themes = [
  { value: 'light', label: 'Light', icon: SunIcon },
  { value: 'dark', label: 'Dark', icon: MoonIcon },
  { value: 'system', label: 'System', icon: ScreenIcon },
] as const

const outline = button({ variant: 'outline' })
// An invented portrait, drawn inline, so the example loads no photo.
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><rect width="80" height="80" fill="#525252"/><circle cx="40" cy="32" r="14" fill="#fafafa"/><path d="M14 80c2-16 12-24 26-24s24 8 26 24Z" fill="#fafafa"/></svg>',
)}`
/** The reference's demo: a labeled group with shortcuts, a submenu, a disabled item and Log out. */
export const DropdownMenuDemo = clientEntry(import.meta.url, function DropdownMenuDemo() {
  return () => (
    <menu.Context>
      <button mix={[outline, menu.trigger()]}>Open</button>
      <div mix={[menu.content({ align: 'start' }), styles.width(10)]}>
        <div mix={menu.group()}>
          <div mix={menu.label()}>My Account</div>
          <button mix={menu.item()}>
            Profile
            <span mix={menu.shortcut()}>⇧⌘P</span>
          </button>
          <button mix={menu.item()}>
            Billing
            <span mix={menu.shortcut()}>⌘B</span>
          </button>
          <button mix={menu.item()}>
            Settings
            <span mix={menu.shortcut()}>⌘S</span>
          </button>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <button mix={menu.item()}>Team</button>
          <menu.Context>
            <button mix={menu.subTrigger()}>Invite users</button>
            <div mix={menu.content()}>
              <button mix={menu.item()}>Email</button>
              <button mix={menu.item()}>Message</button>
              <hr mix={menu.separator()} />
              <button mix={menu.item()}>More...</button>
            </div>
          </menu.Context>
          <button mix={menu.item()}>
            New Team
            <span mix={menu.shortcut()}>⌘+T</span>
          </button>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <button mix={menu.item()}>GitHub</button>
          <button mix={menu.item()}>Support</button>
          <button disabled mix={menu.item()}>
            API
          </button>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <button mix={menu.item()}>
            Log out
            <span mix={menu.shortcut()}>⇧⌘Q</span>
          </button>
        </div>
      </div>
    </menu.Context>
  )
})

/** A label, items, a separator and a disabled item. */
export const DropdownMenuBasic = clientEntry(import.meta.url, function DropdownMenuBasic() {
  return () => (
    <menu.Context>
      <button mix={[outline, menu.trigger()]}>Open</button>
      <div mix={menu.content()}>
        <div mix={menu.group()}>
          <div mix={menu.label()}>My Account</div>
          <button mix={menu.item()}>Profile</button>
          <button mix={menu.item()}>Billing</button>
          <button mix={menu.item()}>Settings</button>
        </div>
        <hr mix={menu.separator()} />
        <button mix={menu.item()}>GitHub</button>
        <button mix={menu.item()}>Support</button>
        <button disabled mix={menu.item()}>
          API
        </button>
      </div>
    </menu.Context>
  )
})

/** A submenu inside a submenu. Hover, a click or Arrow Right opens one; Arrow Left closes it. */
export const DropdownMenuSubmenu = clientEntry(import.meta.url, function DropdownMenuSubmenu() {
  return () => (
    <menu.Context>
      <button mix={[outline, menu.trigger()]}>Open</button>
      <div mix={menu.content()}>
        <div mix={menu.group()}>
          <button mix={menu.item()}>Team</button>
          <menu.Context>
            <button mix={menu.subTrigger()}>Invite users</button>
            <div mix={menu.content()}>
              <button mix={menu.item()}>Email</button>
              <button mix={menu.item()}>Message</button>
              <menu.Context>
                <button mix={menu.subTrigger()}>More options</button>
                <div mix={menu.content()}>
                  <button mix={menu.item()}>Calendly</button>
                  <button mix={menu.item()}>Slack</button>
                  <hr mix={menu.separator()} />
                  <button mix={menu.item()}>Webhook</button>
                </div>
              </menu.Context>
              <hr mix={menu.separator()} />
              <button mix={menu.item()}>Advanced...</button>
            </div>
          </menu.Context>
          <button mix={menu.item()}>
            New Team
            <span mix={menu.shortcut()}>⌘+T</span>
          </button>
        </div>
      </div>
    </menu.Context>
  )
})

/** Keyboard shortcuts at the end of each item. They only show the keys: the app binds them. */
export const DropdownMenuShortcuts = clientEntry(import.meta.url, function DropdownMenuShortcuts() {
  return () => (
    <menu.Context>
      <button mix={[outline, menu.trigger()]}>Open</button>
      <div mix={menu.content()}>
        <div mix={menu.group()}>
          <div mix={menu.label()}>My Account</div>
          <button mix={menu.item()}>
            Profile
            <span mix={menu.shortcut()}>⇧⌘P</span>
          </button>
          <button mix={menu.item()}>
            Billing
            <span mix={menu.shortcut()}>⌘B</span>
          </button>
          <button mix={menu.item()}>
            Settings
            <span mix={menu.shortcut()}>⌘S</span>
          </button>
        </div>
        <hr mix={menu.separator()} />
        <button mix={menu.item()}>
          Log out
          <span mix={menu.shortcut()}>⇧⌘Q</span>
        </button>
      </div>
    </menu.Context>
  )
})

/** An icon at the start of each item. */
export const DropdownMenuIcons = clientEntry(import.meta.url, function DropdownMenuIcons() {
  return () => (
    <menu.Context>
      <button mix={[outline, menu.trigger()]}>Open</button>
      <div mix={menu.content()}>
        <button mix={menu.item()}>
          <UserIcon />
          Profile
        </button>
        <button mix={menu.item()}>
          <CreditCardIcon />
          Billing
        </button>
        <button mix={menu.item()}>
          <SettingsIcon />
          Settings
        </button>
        <hr mix={menu.separator()} />
        <button mix={menu.item({ variant: 'destructive' })}>
          <LogOutIcon />
          Log out
        </button>
      </div>
    </menu.Context>
  )
})

/** Options that turn on and off and keep the menu open. A disabled one can't change. */
export const DropdownMenuCheckboxes = clientEntry(import.meta.url, function DropdownMenuCheckboxes() {
  return () => (
    <menu.Context>
      <button mix={[outline, menu.trigger()]}>Open</button>
      <div mix={[menu.content(), styles.width(10)]}>
        <div mix={menu.group()}>
          <div mix={menu.label()}>Appearance</div>
          <button mix={menu.checkboxItem({ defaultChecked: true })}>Status Bar</button>
          <button disabled mix={menu.checkboxItem()}>
            Activity Bar
          </button>
          <button mix={menu.checkboxItem()}>Panel</button>
        </div>
      </div>
    </menu.Context>
  )
})

/** Checkbox items with an icon before their text. */
export const DropdownMenuCheckboxesIcons = clientEntry(import.meta.url, function DropdownMenuCheckboxesIcons() {
  return () => (
    <menu.Context>
      <button mix={[outline, menu.trigger()]}>Notifications</button>
      <div mix={[menu.content(), styles.width(12)]}>
        <div mix={menu.group()}>
          <div mix={menu.label()}>Notification Preferences</div>
          <button mix={menu.checkboxItem({ defaultChecked: true })}>
            <MailIcon />
            Email notifications
          </button>
          <button mix={menu.checkboxItem()}>
            <MessageSquareIcon />
            SMS notifications
          </button>
          <button mix={menu.checkboxItem({ defaultChecked: true })}>
            <BellIcon />
            Push notifications
          </button>
        </div>
      </div>
    </menu.Context>
  )
})

/** One choice of several, with a mark on the chosen one. */
export const DropdownMenuRadioGroupDemo = clientEntry(
  import.meta.url,
  function DropdownMenuRadioGroupDemo(handle: Handle) {
    let position = 'bottom'

    return () => (
      <menu.Context>
        <button mix={[outline, menu.trigger()]}>Open</button>
        <div mix={[menu.content(), styles.width(8)]}>
          <div mix={menu.group()}>
            <div mix={menu.label()}>Panel Position</div>
            <menu.RadioContext value={position}>
              <div
                mix={[
                  menu.radioGroup(),
                  onMenuValueChange((event) => {
                    position = event.value
                    void handle.update()
                  }),
                ]}
              >
                <button mix={menu.radioItem({ value: 'top' })}>Top</button>
                <button mix={menu.radioItem({ value: 'bottom' })}>Bottom</button>
                <button mix={menu.radioItem({ value: 'right' })}>Right</button>
              </div>
            </menu.RadioContext>
          </div>
        </div>
      </menu.Context>
    )
  },
)

/** Radio items with an icon before their text. */
export const DropdownMenuRadioIcons = clientEntry(import.meta.url, function DropdownMenuRadioIcons() {
  return () => (
    <menu.Context>
      <button mix={[outline, menu.trigger()]}>Payment Method</button>
      <div mix={[menu.content(), styles.minWidth]}>
        <div mix={menu.group()}>
          <div mix={menu.label()}>Select Payment Method</div>
          <menu.RadioContext defaultValue="card">
            <div mix={menu.radioGroup()}>
              <button mix={menu.radioItem({ value: 'card' })}>
                <CreditCardIcon />
                Credit Card
              </button>
              <button mix={menu.radioItem({ value: 'paypal' })}>
                <WalletIcon />
                PayPal
              </button>
              <button mix={menu.radioItem({ value: 'bank' })}>
                <BuildingIcon />
                Bank Transfer
              </button>
            </div>
          </menu.RadioContext>
        </div>
      </div>
    </menu.Context>
  )
})

/** A destructive item, for an action that deletes or can't be undone. */
export const DropdownMenuDestructive = clientEntry(import.meta.url, function DropdownMenuDestructive() {
  return () => (
    <menu.Context>
      <button mix={[outline, menu.trigger()]}>Actions</button>
      <div mix={menu.content()}>
        <div mix={menu.group()}>
          <button mix={menu.item()}>
            <PencilIcon />
            Edit
          </button>
          <button mix={menu.item()}>
            <ShareIcon />
            Share
          </button>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <button mix={menu.item({ variant: 'destructive' })}>
            <TrashIcon />
            Delete
          </button>
        </div>
      </div>
    </menu.Context>
  )
})

/** An avatar as the trigger of an account menu, aligned with its end. */
export const DropdownMenuAvatar = clientEntry(import.meta.url, function DropdownMenuAvatar() {
  return () => (
    <menu.Context>
      <button
        aria-label="Account"
        mix={[button({ variant: 'ghost', size: 'icon' }), styles.avatarTrigger, menu.trigger()]}
      >
        <span mix={avatar()}>
          <img src={portrait} alt="" mix={avatar.image()} />
          <span mix={avatar.fallback()}>LR</span>
        </span>
      </button>
      <div mix={menu.content({ align: 'end' })}>
        <div mix={menu.group()}>
          <button mix={menu.item()}>
            <BadgeCheckIcon />
            Account
          </button>
          <button mix={menu.item()}>
            <CreditCardIcon />
            Billing
          </button>
          <button mix={menu.item()}>
            <BellIcon />
            Notifications
          </button>
        </div>
        <hr mix={menu.separator()} />
        <button mix={menu.item()}>
          <LogOutIcon />
          Sign Out
        </button>
      </div>
    </menu.Context>
  )
})

/** Every part together: groups, icons, shortcuts, checkbox and radio items, and submenus three deep. */
export const DropdownMenuComplex = clientEntry(import.meta.url, function DropdownMenuComplex() {
  return () => (
    <menu.Context>
      <button mix={[outline, menu.trigger()]}>Complex Menu</button>
      <div mix={[menu.content(), styles.width(11)]}>
        <div mix={menu.group()}>
          <div mix={menu.label()}>File</div>
          <button mix={menu.item()}>
            <FileIcon />
            New File
            <span mix={menu.shortcut()}>⌘N</span>
          </button>
          <button mix={menu.item()}>
            <FolderIcon />
            New Folder
            <span mix={menu.shortcut()}>⇧⌘N</span>
          </button>
          <menu.Context>
            <button mix={menu.subTrigger()}>
              <FolderOpenIcon />
              Open Recent
            </button>
            <div mix={menu.content()}>
              <div mix={menu.group()}>
                <div mix={menu.label()}>Recent Projects</div>
                <button mix={menu.item()}>
                  <FileCodeIcon />
                  Project Alpha
                </button>
                <button mix={menu.item()}>
                  <FileCodeIcon />
                  Project Beta
                </button>
                <menu.Context>
                  <button mix={menu.subTrigger()}>
                    <EllipsisIcon />
                    More Projects
                  </button>
                  <div mix={menu.content()}>
                    <button mix={menu.item()}>
                      <FileCodeIcon />
                      Project Gamma
                    </button>
                    <button mix={menu.item()}>
                      <FileCodeIcon />
                      Project Delta
                    </button>
                  </div>
                </menu.Context>
              </div>
              <hr mix={menu.separator()} />
              <div mix={menu.group()}>
                <button mix={menu.item()}>
                  <FolderSearchIcon />
                  Browse...
                </button>
              </div>
            </div>
          </menu.Context>
          <hr mix={menu.separator()} />
          <button mix={menu.item()}>
            <SaveIcon />
            Save
            <span mix={menu.shortcut()}>⌘S</span>
          </button>
          <button mix={menu.item()}>
            <DownloadIcon />
            Export
            <span mix={menu.shortcut()}>⇧⌘E</span>
          </button>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <div mix={menu.label()}>View</div>
          <button mix={menu.checkboxItem({ defaultChecked: true })}>
            <EyeIcon />
            Show Sidebar
          </button>
          <button mix={menu.checkboxItem()}>
            <LayoutIcon />
            Show Status Bar
          </button>
          <menu.Context>
            <button mix={menu.subTrigger()}>
              <PaletteIcon />
              Theme
            </button>
            <div mix={menu.content()}>
              <div mix={menu.group()}>
                <div mix={menu.label()}>Appearance</div>
                <menu.RadioContext defaultValue="light">
                  <div mix={menu.radioGroup()}>
                    <button mix={menu.radioItem({ value: 'light' })}>
                      <SunIcon />
                      Light
                    </button>
                    <button mix={menu.radioItem({ value: 'dark' })}>
                      <MoonIcon />
                      Dark
                    </button>
                    <button mix={menu.radioItem({ value: 'system' })}>
                      <ScreenIcon />
                      System
                    </button>
                  </div>
                </menu.RadioContext>
              </div>
            </div>
          </menu.Context>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <div mix={menu.label()}>Account</div>
          <button mix={menu.item()}>
            <UserIcon />
            Profile
            <span mix={menu.shortcut()}>⇧⌘P</span>
          </button>
          <button mix={menu.item()}>
            <CreditCardIcon />
            Billing
          </button>
          <menu.Context>
            <button mix={menu.subTrigger()}>
              <SettingsIcon />
              Settings
            </button>
            <div mix={menu.content()}>
              <div mix={menu.group()}>
                <div mix={menu.label()}>Preferences</div>
                <button mix={menu.item()}>
                  <KeyboardIcon />
                  Keyboard Shortcuts
                </button>
                <button mix={menu.item()}>
                  <LanguagesIcon />
                  Language
                </button>
                <menu.Context>
                  <button mix={menu.subTrigger()}>
                    <BellIcon />
                    Notifications
                  </button>
                  <div mix={menu.content()}>
                    <div mix={menu.group()}>
                      <div mix={menu.label()}>Notification Types</div>
                      <button mix={menu.checkboxItem({ defaultChecked: true })}>
                        <BellIcon />
                        Push Notifications
                      </button>
                      <button mix={menu.checkboxItem({ defaultChecked: true })}>
                        <MailIcon />
                        Email Notifications
                      </button>
                    </div>
                  </div>
                </menu.Context>
              </div>
              <hr mix={menu.separator()} />
              <div mix={menu.group()}>
                <button mix={menu.item()}>
                  <ShieldIcon />
                  Privacy & Security
                </button>
              </div>
            </div>
          </menu.Context>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <button mix={menu.item()}>
            <HelpCircleIcon />
            Help & Support
          </button>
          <button mix={menu.item()}>
            <FileTextIcon />
            Documentation
          </button>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <button mix={menu.item({ variant: 'destructive' })}>
            <LogOutIcon />
            Sign Out
            <span mix={menu.shortcut()}>⇧⌘Q</span>
          </button>
        </div>
      </div>
    </menu.Context>
  )
})

/** Right-to-left text: the menu lines up with the trigger's right edge, its start, and submenus open to the left. */
export const DropdownMenuRtl = clientEntry(
  import.meta.url,
  function DropdownMenuRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: {
        open: 'افتح القائمة',
        account: 'الحساب',
        profile: 'الملف الشخصي',
        billing: 'الفوترة',
        settings: 'الإعدادات',
        team: 'الفريق',
        inviteUsers: 'دعوة المستخدمين',
        email: 'البريد الإلكتروني',
        message: 'رسالة',
        more: 'المزيد',
        calendar: 'تقويم',
        chat: 'دردشة',
        webhook: 'خطاف ويب',
        advanced: 'متقدم...',
        newTeam: 'فريق جديد',
        view: 'عرض',
        statusBar: 'شريط الحالة',
        activityBar: 'شريط النشاط',
        panel: 'اللوحة',
        position: 'الموضع',
        top: 'أعلى',
        bottom: 'أسفل',
        right: 'يمين',
        left: 'يسار',
        logout: 'تسجيل الخروج',
      },
      he: {
        open: 'פתח תפריט',
        account: 'חשבון',
        profile: 'פרופיל',
        billing: 'חיוב',
        settings: 'הגדרות',
        team: 'הצוות',
        inviteUsers: 'הזמן משתמשים',
        email: 'אימייל',
        message: 'הודעה',
        more: 'עוד',
        calendar: 'יומן',
        chat: "צ'אט",
        webhook: 'Webhook',
        advanced: 'מתקדם...',
        newTeam: 'צוות חדש',
        view: 'תצוגה',
        statusBar: 'שורת סטטוס',
        activityBar: 'שורת פעילות',
        panel: 'לוח',
        position: 'מיקום',
        top: 'למעלה',
        bottom: 'למטה',
        right: 'ימין',
        left: 'שמאל',
        logout: 'התנתק',
      },
      en: {
        open: 'Open',
        account: 'Account',
        profile: 'Profile',
        billing: 'Billing',
        settings: 'Settings',
        team: 'Team',
        inviteUsers: 'Invite users',
        email: 'Email',
        message: 'Message',
        more: 'More',
        calendar: 'Calendar',
        chat: 'Chat',
        webhook: 'Webhook',
        advanced: 'Advanced...',
        newTeam: 'New Team',
        view: 'View',
        statusBar: 'Status Bar',
        activityBar: 'Activity Bar',
        panel: 'Panel',
        position: 'Position',
        top: 'Top',
        bottom: 'Bottom',
        right: 'Right',
        left: 'Left',
        logout: 'Log out',
      },
    }

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]

      return (
        <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language}>
          <menu.Context>
            <button mix={[outline, menu.trigger()]}>{text.open}</button>
            <div mix={[menu.content(), styles.width(9)]}>
              <div mix={menu.group()}>
                <menu.Context>
                  <button mix={menu.subTrigger()}>{text.account}</button>
                  <div mix={menu.content()}>
                    <div mix={menu.group()}>
                      <button mix={menu.item()}>
                        <UserIcon />
                        {text.profile}
                      </button>
                      <button mix={menu.item()}>
                        <CreditCardIcon />
                        {text.billing}
                      </button>
                      <button mix={menu.item()}>
                        <SettingsIcon />
                        {text.settings}
                      </button>
                    </div>
                  </div>
                </menu.Context>
              </div>
              <hr mix={menu.separator()} />
              <div mix={menu.group()}>
                <div mix={menu.label()}>{text.team}</div>
                <button mix={menu.item()}>{text.team}</button>
                <menu.Context>
                  <button mix={menu.subTrigger()}>{text.inviteUsers}</button>
                  <div mix={menu.content()}>
                    <button mix={menu.item()}>{text.email}</button>
                    <button mix={menu.item()}>{text.message}</button>
                    <menu.Context>
                      <button mix={menu.subTrigger()}>{text.more}</button>
                      <div mix={menu.content()}>
                        <button mix={menu.item()}>{text.calendar}</button>
                        <button mix={menu.item()}>{text.chat}</button>
                        <hr mix={menu.separator()} />
                        <button mix={menu.item()}>{text.webhook}</button>
                      </div>
                    </menu.Context>
                    <hr mix={menu.separator()} />
                    <button mix={menu.item()}>{text.advanced}</button>
                  </div>
                </menu.Context>
                <button mix={menu.item()}>
                  {text.newTeam}
                  <span mix={menu.shortcut()}>⌘+T</span>
                </button>
              </div>
              <hr mix={menu.separator()} />
              <div mix={menu.group()}>
                <div mix={menu.label()}>{text.view}</div>
                <button mix={menu.checkboxItem({ defaultChecked: true })}>{text.statusBar}</button>
                <button mix={menu.checkboxItem()}>{text.activityBar}</button>
                <button mix={menu.checkboxItem()}>{text.panel}</button>
              </div>
              <hr mix={menu.separator()} />
              <div mix={menu.group()}>
                <div mix={menu.label()}>{text.position}</div>
                <menu.RadioContext defaultValue="bottom">
                  <div mix={menu.radioGroup()}>
                    <button mix={menu.radioItem({ value: 'top' })}>{text.top}</button>
                    <button mix={menu.radioItem({ value: 'bottom' })}>{text.bottom}</button>
                    <button mix={menu.radioItem({ value: 'right' })}>{text.right}</button>
                    <button mix={menu.radioItem({ value: 'left' })}>{text.left}</button>
                  </div>
                </menu.RadioContext>
              </div>
              <hr mix={menu.separator()} />
              <div mix={menu.group()}>
                <button mix={menu.item({ variant: 'destructive' })}>{text.logout}</button>
              </div>
            </div>
          </menu.Context>
        </div>
      )
    }
  },
)

/**
 * A theme picker on an icon button: Light, Dark or System, with a check mark
 * on the current one. Choosing one closes the menu and returns focus to the
 * button. An app would save the choice and set the theme; this one only
 * shows it.
 */
export const DropdownMenuThemePicker = clientEntry(import.meta.url, function DropdownMenuThemePicker(handle: Handle) {
  let theme = 'system'

  return () => {
    let current = themes.find((option) => option.value === theme) ?? themes[2]
    let CurrentIcon = current.icon

    return (
      <div mix={styles.stack}>
        <menu.Context>
          <button
            aria-label={`Theme: ${current.label}`}
            mix={[button({ variant: 'outline', size: 'icon' }), menu.trigger()]}
          >
            <CurrentIcon />
          </button>
          <div mix={menu.content({ align: 'end' })}>
            <menu.RadioContext value={theme}>
              <div
                aria-label="Theme"
                mix={[
                  menu.radioGroup(),
                  onMenuValueChange((event) => {
                    theme = event.value
                    void handle.update()
                  }),
                ]}
              >
                {themes.map(({ value, label, icon: ThemeIcon }) => (
                  <button key={value} mix={menu.radioItem({ value: value, closeOnClick: true })}>
                    <ThemeIcon />
                    {label}
                  </button>
                ))}
              </div>
            </menu.RadioContext>
          </div>
        </menu.Context>
        <p mix={styles.status}>Theme: {current.label}</p>
      </div>
    )
  }
})
