// RemixCN Item examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { ChevronDownIcon, ChevronRightIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { mirrorInRtl } from '#remixcn/lib/styles.ts'
import { avatar } from '#remixcn/ui/avatar.tsx'
import { badge } from '#remixcn/ui/badge.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { menu } from '#remixcn/ui/dropdown-menu.tsx'
import { item, itemSizes, itemVariantNames } from '#remixcn/ui/item.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4) })
const onwardStyles = css({ '& svg': mirrorInRtl })
// shadcn's w-full with a max width, in a preview that centers it: a fixed width that still narrows.
const column = (width: string, gap = 6) =>
  css({ display: 'flex', flexDirection: 'column', gap: space(gap), width, maxWidth: '100%' })
const mdColumn = column('28rem')
const lgColumn = column('32rem')
const linkColumn = column('28rem', 4)
const grayscaleStyles = css({ filter: 'grayscale(1)' })
const roundStyles = css({ borderRadius: '9999px' })
// css() names a rule by its declarations, so this one must differ from roundStyles to be a rule
// of its own. After button() in the same mix, it renders after the ghost button's rule
// and wins over its corners. The value is Tailwind's rounded-full.
const roundGhostStyles = css({ borderRadius: 'calc(infinity * 1px)' })
const iconStyles = (size: number) => css({ '& svg': { width: space(size), height: space(size) } })
const smallIcon = iconStyles(4)
const mediumIcon = iconStyles(5)

export function FileIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    </Icon>
  )
}

export function BellIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M10.268 21a2 2 0 0 0 3.464 0" />
      <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
    </Icon>
  )
}

export function InboxIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
      <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    </Icon>
  )
}

export function VerifiedIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
      <path d="m9 12 2 2 4-4" />
    </Icon>
  )
}

export function ShieldAlertIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="M12 8v4" />
      <path d="M12 16h.01" />
    </Icon>
  )
}

export function PlusIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </Icon>
  )
}

export function ExternalLinkIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </Icon>
  )
}

/** An invented portrait, a head and shoulders on a colored tile, so the examples load no photo. */
const portrait = (background: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><rect width="80" height="80" fill="${background}"/><circle cx="40" cy="32" r="14" fill="#fafafa"/><path d="M14 80c2-16 12-24 26-24s24 8 26 24Z" fill="#fafafa"/></svg>`,
  )}`

/** An invented cover, a soft gradient keyed to its title, in place of shadcn's generated avatars. */
const cover = (from: string, to: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="64" height="64" fill="url(#g)"/></svg>`,
  )}`

/** An invented landscape for the header images, drawn inline. */
const landscape = (sky: string, hill: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><rect width="128" height="128" fill="${sky}"/><circle cx="92" cy="36" r="14" fill="#fafafa" opacity=".8"/><path d="M0 96 34 64 60 86 88 58 128 92V128H0Z" fill="${hill}"/></svg>`,
  )}`

const people = [
  { username: 'clara', email: 'clara@example.com', initials: 'CN', avatar: portrait('#525252') },
  { username: 'leon', email: 'leon@example.com', initials: 'LR', avatar: portrait('#3f3f46') },
  { username: 'emma', email: 'emma@example.com', initials: 'ER', avatar: portrait('#4f46e5') },
]

/** A row with a title, a description and an action, and a small row that is a link. */
export function ItemDemo() {
  return () => (
    <div mix={mdColumn}>
      <div mix={item({ variant: 'outline' })}>
        <div mix={item.content()}>
          <div mix={item.title()}>Basic Item</div>
          <p mix={item.description()}>A simple item with title and description.</p>
        </div>
        <div mix={item.actions()}>
          <button mix={button({ variant: 'outline', size: 'sm' })}>Action</button>
        </div>
      </div>
      <a href="#verified" mix={[item({ variant: 'outline', size: 'sm' }), onwardStyles]}>
        <div mix={[item.media(), mediumIcon]}>
          <VerifiedIcon />
        </div>
        <div mix={item.content()}>
          <div mix={item.title()}>Your profile has been verified.</div>
        </div>
        <div mix={[item.actions(), smallIcon]}>
          <ChevronRightIcon />
        </div>
      </a>
    </div>
  )
}

const variants = [
  { variant: 'default', title: 'Default Variant', description: 'Transparent background with no border.' },
  { variant: 'outline', title: 'Outline Variant', description: 'Outlined style with a visible border.' },
  { variant: 'muted', title: 'Muted Variant', description: 'Muted background for secondary content.' },
] as const

/** Default, outline and muted. */
export function ItemVariantExample() {
  return () => (
    <div mix={mdColumn}>
      {variants.map(({ variant, title, description }) => (
        <div key={variant} mix={item({ variant })}>
          <div mix={item.media({ variant: 'icon' })}>
            <InboxIcon />
          </div>
          <div mix={item.content()}>
            <div mix={item.title()}>{title}</div>
            <p mix={item.description()}>{description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

const sizes = [
  { size: 'default', title: 'Default Size', description: 'The standard size for most use cases.' },
  { size: 'sm', title: 'Small Size', description: 'A compact size for dense layouts.' },
  { size: 'xs', title: 'Extra Small Size', description: 'The most compact size available.' },
] as const

/** Default, small and extra small. */
export function ItemSizeExample() {
  return () => (
    <div mix={mdColumn}>
      {sizes.map(({ size, title, description }) => (
        <div key={size} mix={item({ variant: 'outline', size })}>
          <div mix={item.media({ variant: 'icon' })}>
            <InboxIcon />
          </div>
          <div mix={item.content()}>
            <div mix={item.title()}>{title}</div>
            <p mix={item.description()}>{description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

/** An icon in a tile as the media. */
export function ItemIcon() {
  return () => (
    <div mix={lgColumn}>
      <div mix={item({ variant: 'outline' })}>
        <div mix={item.media({ variant: 'icon' })}>
          <ShieldAlertIcon />
        </div>
        <div mix={item.content()}>
          <div mix={item.title()}>Security Alert</div>
          <p mix={item.description()}>New login detected from unknown device.</p>
        </div>
        <div mix={item.actions()}>
          <button mix={button({ variant: 'outline', size: 'sm' })}>Review</button>
        </div>
      </div>
    </div>
  )
}

const stackStylesTight = css({
  display: 'flex',
  '& > [data-slot="avatar"]': { boxShadow: '0 0 0 2px var(--background)', filter: 'grayscale(1)' },
  // shadcn shows only the last avatar below 40rem. The overlap sits on the hidden ones, so that one stays in place.
  '& > [data-slot="avatar"]:not(:last-child)': { display: 'none', marginInlineEnd: space(-2) },
  '@media (min-width: 40rem)': { '& > [data-slot="avatar"]:not(:last-child)': { display: 'flex' } },
})

/** An avatar, or a stack of them, as the media. */
export function ItemAvatar() {
  return () => (
    <div mix={lgColumn}>
      <div mix={item({ variant: 'outline' })}>
        <div mix={item.media()}>
          <span mix={avatar({ size: 'lg' })}>
            <img src={people[2].avatar} alt="" mix={avatar.image()} />
            <span mix={avatar.fallback()}>{people[2].initials}</span>
          </span>
        </div>
        <div mix={item.content()}>
          <div mix={item.title()}>Emma Rossi</div>
          <p mix={item.description()}>Last seen 5 months ago</p>
        </div>
        <div mix={item.actions()}>
          <button aria-label="Invite" mix={[button({ variant: 'outline', size: 'icon-sm' }), roundStyles]}>
            <PlusIcon />
          </button>
        </div>
      </div>
      <div mix={item({ variant: 'outline' })}>
        <div mix={item.media()}>
          <div mix={stackStylesTight}>
            {people.map((person) => (
              <span key={person.username} mix={avatar()}>
                <img src={person.avatar} alt={person.username} mix={avatar.image()} />
                <span mix={avatar.fallback()}>{person.initials}</span>
              </span>
            ))}
          </div>
        </div>
        <div mix={item.content()}>
          <div mix={item.title()}>No Team Members</div>
          <p mix={item.description()}>Invite your team to collaborate on this project.</p>
        </div>
        <div mix={item.actions()}>
          <button mix={button({ variant: 'outline', size: 'sm' })}>Invite</button>
        </div>
      </div>
    </div>
  )
}

const music = [
  {
    title: 'Midnight City Lights',
    artist: 'Neon Dreams',
    album: 'Electric Nights',
    duration: '3:45',
    href: '#midnight-city-lights',
    cover: cover('#a3a3a3', '#404040'),
  },
  {
    title: 'Coffee Shop Conversations',
    artist: 'The Morning Brew',
    album: 'Urban Stories',
    duration: '4:05',
    href: '#coffee-shop-conversations',
    cover: cover('#d4d4d4', '#525252'),
  },
  {
    title: 'Digital Rain',
    artist: 'Cyber Symphony',
    album: 'Binary Beats',
    duration: '3:30',
    href: '#digital-rain',
    cover: cover('#737373', '#171717'),
  },
]

const clampStyles = css({
  display: '-webkit-box',
  '--line-clamp': '1',
  WebkitLineClamp: 'var(--line-clamp)',
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
})
const mutedStyles = css({ color: 'var(--muted-foreground)' })
const durationStyles = css({ flex: 'none', textAlign: 'center' })
const songGroupStyles = css({ gap: space(4) })

/**
 * An image as the media, in rows that are links. A link can't be a list item
 * itself, so each sits in an element with role="listitem".
 */
export function ItemImage() {
  return () => (
    <div mix={mdColumn}>
      <div role="list" aria-label="Songs" mix={[item.group(), songGroupStyles]}>
        {music.map((song) => (
          <div key={song.href} role="listitem">
            <a href={song.href} mix={item({ variant: 'outline' })}>
              <div mix={item.media({ variant: 'image' })}>
                <img src={song.cover} alt="" width="32" height="32" mix={grayscaleStyles} />
              </div>
              <div mix={item.content()}>
                <div mix={[item.title(), clampStyles]}>
                  {song.title} - <span mix={mutedStyles}>{song.album}</span>
                </div>
                <p mix={item.description()}>{song.artist}</p>
              </div>
              <div mix={[item.content(), durationStyles]}>
                <p mix={item.description()}>{song.duration}</p>
              </div>
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}

const groupStyles = css({ width: space(96), maxWidth: '100%' })
const tightContent = css({ gap: space(1) })

/** Items in a group, which is a list: each person with an action. */
export function ItemGroupWithActions() {
  return () => (
    <div role="list" aria-label="People" mix={[item.group(), groupStyles]}>
      {people.map((person) => (
        <div key={person.username} role="listitem" mix={item({ variant: 'outline' })}>
          <div mix={item.media()}>
            <span mix={avatar()}>
              <img src={person.avatar} alt="" mix={[avatar.image(), grayscaleStyles]} />
              <span mix={avatar.fallback()}>{person.username.charAt(0)}</span>
            </span>
          </div>
          <div mix={[item.content(), tightContent]}>
            <div mix={item.title()}>{person.username}</div>
            <p mix={item.description()}>{person.email}</p>
          </div>
          <div mix={item.actions()}>
            <button
              type="button"
              aria-label={`Add ${person.username}`}
              mix={[button({ variant: 'ghost', size: 'icon' }), roundGhostStyles]}
            >
              <PlusIcon />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

const models = [
  { name: 'v0-1.5-sm', description: 'Everyday tasks and UI generation.', image: landscape('#d4d4d4', '#737373') },
  { name: 'v0-1.5-lg', description: 'Advanced thinking or reasoning.', image: landscape('#a3a3a3', '#404040') },
  { name: 'v0-2.0-mini', description: 'Open Source model for everyone.', image: landscape('#e5e5e5', '#525252') },
]

const modelsColumn = column('36rem')
const modelGridStyles = css({ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: space(4) })
const headerImageStyles = css({
  display: 'block',
  aspectRatio: '1 / 1',
  width: '100%',
  height: 'auto',
  borderRadius: 'var(--radius-sm)',
  objectFit: 'cover',
})

/** An image in the header, above the content, in a grid of cards. */
export function ItemHeaderExample() {
  return () => (
    <div mix={modelsColumn}>
      <div role="list" aria-label="Models" mix={[item.group(), modelGridStyles]}>
        {models.map((model) => (
          <div key={model.name} role="listitem" mix={item({ variant: 'outline' })}>
            <div mix={item.header()}>
              <img src={model.image} alt={model.name} width="128" height="128" mix={headerImageStyles} />
            </div>
            <div mix={item.content()}>
              <div mix={item.title()}>{model.name}</div>
              <p mix={item.description()}>{model.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/**
 * Whole rows that are native links, with item(). One opens in a new
 * tab, with rel="noopener noreferrer".
 */
export function ItemLink() {
  return () => (
    <div mix={linkColumn}>
      <a href="#documentation" mix={[item(), onwardStyles]}>
        <div mix={item.content()}>
          <div mix={item.title()}>Visit our documentation</div>
          <p mix={item.description()}>Learn how to get started with our components.</p>
        </div>
        <div mix={[item.actions(), smallIcon]}>
          <ChevronRightIcon />
        </div>
      </a>
      <a href="#external" target="_blank" rel="noopener noreferrer" mix={item({ variant: 'outline' })}>
        <div mix={item.content()}>
          <div mix={item.title()}>External resource</div>
          <p mix={item.description()}>Opens in a new tab with security attributes.</p>
        </div>
        <div mix={[item.actions(), smallIcon]}>
          <ExternalLinkIcon />
        </div>
      </a>
    </div>
  )
}

// shadcn's w-48 as the least width: the menu is as wide as its people, so a wider font widens it
// rather than wrapping an email, within the room the window has.
const menuStyles = css({
  width: 'max-content',
  minWidth: `min(${space(48)}, var(--available-width, calc(100% - 10px)))`,
})
// shadcn's p-2 loses to Item's own padding inside a menu, which is none. Item keeps that rule
// here too, so this sets the width alone.
const menuItemStyles = css({ width: '100%' })
const menuAvatarStyles = css({ width: space(6.5), height: space(6.5) })
// item.content() keeps 8rem so a row's text wraps below its media. A 12rem menu leaves little more
// beside an avatar, so here the text shrinks instead, and each person keeps one row.
const menuContentStyles = css({ gap: 0, minWidth: 0 })
const menuDescriptionStyles = css({ lineHeight: 1 })

/** Items as the rows of a menu. The menu runs in the browser, so this example is a client entry. */
export const ItemDropdown = clientEntry(import.meta.url, function ItemDropdown() {
  return () => (
    <menu.Context>
      <button mix={[button({ variant: 'outline' }), menu.trigger()]}>
        Select <ChevronDownIcon />
      </button>
      <div mix={[menu.content({ align: 'end' }), menuStyles]}>
        <div mix={menu.group()}>
          {people.map((person) => (
            <button key={person.username} mix={menu.item()}>
              <div mix={[item({ size: 'xs' }), menuItemStyles]}>
                <div mix={item.media()}>
                  <span mix={[avatar(), menuAvatarStyles]}>
                    <img src={person.avatar} alt="" mix={[avatar.image(), grayscaleStyles]} />
                    <span mix={avatar.fallback()}>{person.username.charAt(0)}</span>
                  </span>
                </div>
                <div mix={[item.content(), menuContentStyles]}>
                  <div mix={item.title()}>{person.username}</div>
                  <p mix={[item.description(), menuDescriptionStyles]}>{person.email}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </menu.Context>
  )
})

/** The demo in Arabic, right to left: the action and the chevron move to the left, and the chevron turns. */
export function ItemRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  let translations = {
    ar: {
      basicItem: 'عنصر أساسي',
      basicItemDesc: 'عنصر بسيط يحتوي على عنوان ووصف.',
      action: 'إجراء',
      verifiedTitle: 'تم التحقق من ملفك الشخصي.',
    },
    he: {
      basicItem: 'פריט בסיסי',
      basicItemDesc: 'פריט פשוט עם כותרת ותיאור.',
      action: 'פעולה',
      verifiedTitle: 'הפרופיל שלך אומת.',
    },
    en: {
      basicItem: 'Basic Item',
      basicItemDesc: 'A simple item with title and description.',
      action: 'Action',
      verifiedTitle: 'Your profile has been verified.',
    },
  }

  return () => {
    let { language = 'ar' } = handle.props
    let text = translations[language]

    return (
      <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={mdColumn}>
        <div mix={item({ variant: 'outline' })}>
          <div mix={item.content()}>
            <div mix={item.title()}>{text.basicItem}</div>
            <p mix={item.description()}>{text.basicItemDesc}</p>
          </div>
          <div mix={item.actions()}>
            <button mix={button({ variant: 'outline', size: 'sm' })}>{text.action}</button>
          </div>
        </div>
        <a href="#verified" mix={[item({ variant: 'outline', size: 'sm' }), onwardStyles]}>
          <div mix={[item.media(), mediumIcon]}>
            <VerifiedIcon />
          </div>
          <div mix={item.content()}>
            <div mix={item.title()}>{text.verifiedTitle}</div>
          </div>
          <div mix={[item.actions(), smallIcon]}>
            <ChevronRightIcon />
          </div>
        </a>
      </div>
    )
  }
}

const label = (value: string) => value[0].toUpperCase() + value.slice(1)

/** Every variant at every size. */
export function ItemVariantsAndSizes() {
  return () => (
    <div mix={stackStyles}>
      {itemVariantNames.map((variant) =>
        itemSizes.map((size) => (
          <div key={`${variant}-${size}`} mix={item({ variant, size })}>
            <div mix={item.content()}>
              <div mix={item.title()}>
                {label(variant)}, {size === 'default' ? 'default size' : size}
              </div>
              <p mix={item.description()}>Acme Labs has 3 open invoices.</p>
            </div>
            <div mix={item.actions()}>
              <button mix={button({ variant: 'outline', size: 'sm' })}>Remind</button>
            </div>
          </div>
        )),
      )}
    </div>
  )
}

/** An icon, an avatar or an image as the media. */
export function ItemWithMedia() {
  return () => (
    <div mix={stackStyles}>
      <div mix={item({ variant: 'outline' })}>
        <div mix={item.media({ variant: 'icon' })}>
          <BellIcon />
        </div>
        <div mix={item.content()}>
          <div mix={item.title()}>Reminders are on</div>
          <p mix={item.description()}>Customers get a reminder 3 days after the due date.</p>
        </div>
        <div mix={item.actions()}>
          <button mix={button({ variant: 'outline', size: 'sm' })}>Change</button>
        </div>
      </div>
      <div mix={item({ variant: 'outline' })}>
        <div mix={item.media()}>
          <span mix={avatar()}>
            <span mix={avatar.fallback()}>GH</span>
          </span>
        </div>
        <div mix={item.content()}>
          <div mix={item.title()}>Grace Hopper</div>
          <p mix={item.description()}>grace.hopper@globex.example</p>
        </div>
        <div mix={item.actions()}>
          <span mix={badge({ variant: 'secondary' })}>Admin</span>
        </div>
      </div>
      <div mix={item({ variant: 'muted' })}>
        <div mix={item.media({ variant: 'image' })}>
          <img src={thumbnail} alt="" width="40" height="40" />
        </div>
        <div mix={item.content()}>
          <div mix={item.title()}>Q3 revenue report</div>
          <p mix={item.description()}>PDF, 2 pages</p>
        </div>
      </div>
    </div>
  )
}

const thumbnail = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#d4d4d4"/><path d="M0 32 10 26 20 29 30 16 40 20V40H0Z" fill="#525252"/></svg>',
)}`

const customers = [
  { name: 'Acme Labs', detail: '3 open invoices', href: '#acme' },
  { name: 'Globex', detail: '1 open invoice', href: '#globex' },
  { name: 'Initech', detail: 'Paid up', href: '#initech' },
]

/**
 * A group is a list, and each row sits in a list item of its own. A whole row
 * that is a link keeps its link role inside it, and item() gives the link the look.
 */
export function ItemGroupOfLinks() {
  return () => (
    <div role="list" aria-label="Customers" mix={item.group()}>
      {customers.map((customer, index) => [
        index > 0 ? <div key={`${customer.href}-separator`} mix={item.separator()} /> : null,
        <div key={customer.href} role="listitem">
          <a href={customer.href} mix={[item({ size: 'sm' }), onwardStyles]}>
            <div mix={item.content()}>
              <div mix={item.title()}>{customer.name}</div>
              <p mix={item.description()}>{customer.detail}</p>
            </div>
            <div mix={item.actions()}>
              <ChevronRightIcon />
            </div>
          </a>
        </div>,
      ])}
    </div>
  )
}

/** A full-width header and footer around the content. */
export function ItemWithHeaderAndFooter() {
  return () => (
    <div mix={item({ variant: 'outline' })}>
      <div mix={item.header()}>
        <span mix={badge({ variant: 'outline' })}>Overdue</span>
        <span>Due 4 November</span>
      </div>
      <div mix={item.content()}>
        <h3 mix={item.title()}>INV-0042, Acme Labs</h3>
        <p mix={item.description()}>
          Design work and hosting for October. <a href="#inv-0042">Open the invoice</a>.
        </p>
      </div>
      <div mix={item.footer()}>
        <span>€1,200.00</span>
        <button mix={button({ variant: 'outline', size: 'sm' })}>Remind</button>
      </div>
    </div>
  )
}
