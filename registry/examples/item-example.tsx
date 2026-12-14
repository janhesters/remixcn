// RemixCN Item examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { ChevronDownIcon, ChevronRightIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { mirrorInRtl } from '#remixcn/lib/styles.ts'
import { avatar } from '#remixcn/ui/avatar.tsx'
import { badge } from '#remixcn/ui/badge.tsx'
import { button } from '#remixcn/ui/button.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '#remixcn/ui/dropdown-menu.tsx'
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
  itemSizes,
  itemVariantNames,
  itemVariants,
} from '#remixcn/ui/item.tsx'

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
      <path d="M6 3.5h8l4 4V20.5H6Z" />
      <path d="M13.5 3.5v4.5H18" />
    </Icon>
  )
}

export function BellIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15Z" />
      <path d="M10 20.5h4" />
    </Icon>
  )
}

export function InboxIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3.5 13.5h5l1.5 2.5h4l1.5-2.5h5" />
      <path d="M6 5h12l2.5 8.5v5.5h-17v-5.5Z" />
    </Icon>
  )
}

export function VerifiedIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 2.8 14.3 4.6 17.2 4.4 18.1 7.2 20.5 8.9 19.6 11.6 20.5 14.4 18.1 16 17.2 18.8 14.3 18.6 12 20.4 9.7 18.6 6.8 18.8 5.9 16 3.5 14.4 4.4 11.6 3.5 8.9 5.9 7.2 6.8 4.4 9.7 4.6Z" />
      <path d="m8.8 11.8 2.2 2.2 4.2-4.4" />
    </Icon>
  )
}

export function ShieldAlertIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 3 19.5 6v5.5c0 4.5-3.2 7.8-7.5 9.5-4.3-1.7-7.5-5-7.5-9.5V6Z" />
      <path d="M12 8v4.5M12 16h.01" />
    </Icon>
  )
}

export function PlusIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 4.5v15M4.5 12h15" />
    </Icon>
  )
}

export function ExternalLinkIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M14 4h6v6M20 4l-9 9" />
      <path d="M18 14v5.5H4.5V6H10" />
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
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>Basic Item</ItemTitle>
          <ItemDescription>A simple item with title and description.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <button mix={button({ variant: 'outline', size: 'sm' })}>Action</button>
        </ItemActions>
      </Item>
      <a href="#verified" mix={[itemVariants({ variant: 'outline', size: 'sm' }), onwardStyles]}>
        <ItemMedia mix={mediumIcon}>
          <VerifiedIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Your profile has been verified.</ItemTitle>
        </ItemContent>
        <ItemActions mix={smallIcon}>
          <ChevronRightIcon />
        </ItemActions>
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
        <Item key={variant} variant={variant}>
          <ItemMedia variant="icon">
            <InboxIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{title}</ItemTitle>
            <ItemDescription>{description}</ItemDescription>
          </ItemContent>
        </Item>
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
        <Item key={size} variant="outline" size={size}>
          <ItemMedia variant="icon">
            <InboxIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{title}</ItemTitle>
            <ItemDescription>{description}</ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </div>
  )
}

/** An icon in a tile as the media. */
export function ItemIcon() {
  return () => (
    <div mix={lgColumn}>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <ShieldAlertIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Security Alert</ItemTitle>
          <ItemDescription>New login detected from unknown device.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <button mix={button({ variant: 'outline', size: 'sm' })}>Review</button>
        </ItemActions>
      </Item>
    </div>
  )
}

const stackStylesTight = css({
  display: 'flex',
  '& > [data-slot="avatar"]': { boxShadow: '0 0 0 2px var(--background)', filter: 'grayscale(1)' },
  '& > [data-slot="avatar"]:not(:first-child)': { marginInlineStart: space(-2) },
  // shadcn shows only the last avatar below 40rem.
  '& > [data-slot="avatar"]:not(:last-child)': { display: 'none' },
  '@media (min-width: 40rem)': { '& > [data-slot="avatar"]:not(:last-child)': { display: 'flex' } },
})

/** An avatar, or a stack of them, as the media. */
export function ItemAvatar() {
  return () => (
    <div mix={lgColumn}>
      <Item variant="outline">
        <ItemMedia>
          <span mix={avatar({ size: 'lg' })}>
            <img src={people[2].avatar} alt="" mix={avatar.image()} />
            <span mix={avatar.fallback()}>{people[2].initials}</span>
          </span>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Emma Rossi</ItemTitle>
          <ItemDescription>Last seen 5 months ago</ItemDescription>
        </ItemContent>
        <ItemActions>
          <button aria-label="Invite" mix={[button({ variant: 'outline', size: 'icon-sm' }), roundStyles]}>
            <PlusIcon />
          </button>
        </ItemActions>
      </Item>
      <Item variant="outline">
        <ItemMedia>
          <div mix={stackStylesTight}>
            {people.map((person) => (
              <span key={person.username} mix={avatar()}>
                <img src={person.avatar} alt={person.username} mix={avatar.image()} />
                <span mix={avatar.fallback()}>{person.initials}</span>
              </span>
            ))}
          </div>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>No Team Members</ItemTitle>
          <ItemDescription>Invite your team to collaborate on this project.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <button mix={button({ variant: 'outline', size: 'sm' })}>Invite</button>
        </ItemActions>
      </Item>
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

const clampStyles = css({ display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' })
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
      <ItemGroup aria-label="Songs" mix={songGroupStyles}>
        {music.map((song) => (
          <div key={song.href} role="listitem">
            <a href={song.href} mix={itemVariants({ variant: 'outline' })}>
              <ItemMedia variant="image">
                <img src={song.cover} alt="" width="32" height="32" mix={grayscaleStyles} />
              </ItemMedia>
              <ItemContent>
                <ItemTitle mix={clampStyles}>
                  {song.title} - <span mix={mutedStyles}>{song.album}</span>
                </ItemTitle>
                <ItemDescription>{song.artist}</ItemDescription>
              </ItemContent>
              <ItemContent mix={durationStyles}>
                <ItemDescription>{song.duration}</ItemDescription>
              </ItemContent>
            </a>
          </div>
        ))}
      </ItemGroup>
    </div>
  )
}

const groupStyles = css({ width: space(96), maxWidth: '100%' })
const tightContent = css({ gap: space(1) })

/** Items in a group, which is a list: each person with an action. */
export function ItemGroupWithActions() {
  return () => (
    <ItemGroup aria-label="People" mix={groupStyles}>
      {people.map((person) => (
        <Item key={person.username} variant="outline">
          <ItemMedia>
            <span mix={avatar()}>
              <img src={person.avatar} alt="" mix={[avatar.image(), grayscaleStyles]} />
              <span mix={avatar.fallback()}>{person.username.charAt(0)}</span>
            </span>
          </ItemMedia>
          <ItemContent mix={tightContent}>
            <ItemTitle>{person.username}</ItemTitle>
            <ItemDescription>{person.email}</ItemDescription>
          </ItemContent>
          <ItemActions>
            <button
              type="button"
              aria-label={`Add ${person.username}`}
              mix={[button({ variant: 'ghost', size: 'icon' }), roundGhostStyles]}
            >
              <PlusIcon />
            </button>
          </ItemActions>
        </Item>
      ))}
    </ItemGroup>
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
      <ItemGroup aria-label="Models" mix={modelGridStyles}>
        {models.map((model) => (
          <Item key={model.name} variant="outline">
            <ItemHeader>
              <img src={model.image} alt={model.name} width="128" height="128" mix={headerImageStyles} />
            </ItemHeader>
            <ItemContent>
              <ItemTitle>{model.name}</ItemTitle>
              <ItemDescription>{model.description}</ItemDescription>
            </ItemContent>
          </Item>
        ))}
      </ItemGroup>
    </div>
  )
}

/**
 * Whole rows that are native links, with itemVariants(). One opens in a new
 * tab, with rel="noopener noreferrer".
 */
export function ItemLink() {
  return () => (
    <div mix={linkColumn}>
      <a href="#documentation" mix={[itemVariants(), onwardStyles]}>
        <ItemContent>
          <ItemTitle>Visit our documentation</ItemTitle>
          <ItemDescription>Learn how to get started with our components.</ItemDescription>
        </ItemContent>
        <ItemActions mix={smallIcon}>
          <ChevronRightIcon />
        </ItemActions>
      </a>
      <a href="#external" target="_blank" rel="noopener noreferrer" mix={itemVariants({ variant: 'outline' })}>
        <ItemContent>
          <ItemTitle>External resource</ItemTitle>
          <ItemDescription>Opens in a new tab with security attributes.</ItemDescription>
        </ItemContent>
        <ItemActions mix={smallIcon}>
          <ExternalLinkIcon />
        </ItemActions>
      </a>
    </div>
  )
}

// shadcn's w-48 as the least width: the menu keeps its own max-content width, so a wider font
// widens it rather than wrapping an email, within the room the window has.
const menuStyles = css({ minWidth: `min(${space(48)}, var(--available-width, calc(100% - 10px)))` })
// shadcn's p-2 loses to Item's own padding inside a menu, which is none. Item keeps that rule
// here too, so this sets the width alone.
const menuItemStyles = css({ width: '100%' })
const menuAvatarStyles = css({ width: space(6.5), height: space(6.5) })
// ItemContent keeps 8rem so a row's text wraps below its media. A 12rem menu leaves little more
// beside an avatar, so here the text shrinks instead, and each person keeps one row.
const menuContentStyles = css({ gap: 0, minWidth: 0 })
const menuDescriptionStyles = css({ lineHeight: 1 })

/** Items as the rows of a menu. The menu runs in the browser, so this example is a client entry. */
export const ItemDropdown = clientEntry(import.meta.url, function ItemDropdown() {
  return () => (
    <DropdownMenu>
      <DropdownMenuTrigger mix={button({ variant: 'outline' })}>
        Select <ChevronDownIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" mix={menuStyles}>
        <DropdownMenuGroup>
          {people.map((person) => (
            <DropdownMenuItem key={person.username}>
              <Item size="xs" mix={menuItemStyles}>
                <ItemMedia>
                  <span mix={[avatar(), menuAvatarStyles]}>
                    <img src={person.avatar} alt="" mix={[avatar.image(), grayscaleStyles]} />
                    <span mix={avatar.fallback()}>{person.username.charAt(0)}</span>
                  </span>
                </ItemMedia>
                <ItemContent mix={menuContentStyles}>
                  <ItemTitle>{person.username}</ItemTitle>
                  <ItemDescription mix={menuDescriptionStyles}>{person.email}</ItemDescription>
                </ItemContent>
              </Item>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
})

/** The demo in Arabic, right to left: the action and the chevron move to the left, and the chevron turns. */
export function ItemRtl() {
  return () => (
    <div dir="rtl" lang="ar" mix={mdColumn}>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>عنصر أساسي</ItemTitle>
          <ItemDescription>عنصر بسيط يحتوي على عنوان ووصف.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <button mix={button({ variant: 'outline', size: 'sm' })}>إجراء</button>
        </ItemActions>
      </Item>
      <a href="#verified" mix={[itemVariants({ variant: 'outline', size: 'sm' }), onwardStyles]}>
        <ItemMedia mix={mediumIcon}>
          <VerifiedIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>تم التحقق من ملفك الشخصي.</ItemTitle>
        </ItemContent>
        <ItemActions mix={smallIcon}>
          <ChevronRightIcon />
        </ItemActions>
      </a>
    </div>
  )
}

const label = (value: string) => value[0].toUpperCase() + value.slice(1)

/** Every variant at every size. */
export function ItemVariantsAndSizes() {
  return () => (
    <div mix={stackStyles}>
      {itemVariantNames.map((variant) =>
        itemSizes.map((size) => (
          <Item key={`${variant}-${size}`} variant={variant} size={size}>
            <ItemContent>
              <ItemTitle>
                {label(variant)}, {size === 'default' ? 'default size' : size}
              </ItemTitle>
              <ItemDescription>Acme Labs has 3 open invoices.</ItemDescription>
            </ItemContent>
            <ItemActions>
              <button mix={button({ variant: 'outline', size: 'sm' })}>Remind</button>
            </ItemActions>
          </Item>
        )),
      )}
    </div>
  )
}

/** An icon, an avatar or an image as the media. */
export function ItemWithMedia() {
  return () => (
    <div mix={stackStyles}>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <BellIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Reminders are on</ItemTitle>
          <ItemDescription>Customers get a reminder 3 days after the due date.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <button mix={button({ variant: 'outline', size: 'sm' })}>Change</button>
        </ItemActions>
      </Item>
      <Item variant="outline">
        <ItemMedia>
          <span mix={avatar()}>
            <span mix={avatar.fallback()}>GH</span>
          </span>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Grace Hopper</ItemTitle>
          <ItemDescription>grace.hopper@globex.example</ItemDescription>
        </ItemContent>
        <ItemActions>
          <span mix={badge({ variant: 'secondary' })}>Admin</span>
        </ItemActions>
      </Item>
      <Item variant="muted">
        <ItemMedia variant="image">
          <img src={thumbnail} alt="" width="40" height="40" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Q3 revenue report</ItemTitle>
          <ItemDescription>PDF, 2 pages</ItemDescription>
        </ItemContent>
      </Item>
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
 * A group is a list. Each Item is a list item. A whole row that is a link
 * sits in its own list item, and itemVariants() gives the link the look.
 */
export function ItemGroupOfLinks() {
  return () => (
    <ItemGroup aria-label="Customers">
      {customers.map((customer, index) => [
        index > 0 ? <ItemSeparator key={`${customer.href}-separator`} /> : null,
        <div key={customer.href} role="listitem">
          <a href={customer.href} mix={[itemVariants({ size: 'sm' }), onwardStyles]}>
            <ItemContent>
              <ItemTitle>{customer.name}</ItemTitle>
              <ItemDescription>{customer.detail}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <ChevronRightIcon />
            </ItemActions>
          </a>
        </div>,
      ])}
    </ItemGroup>
  )
}

/** A full-width header and footer around the content. */
export function ItemWithHeaderAndFooter() {
  return () => (
    <Item variant="outline">
      <ItemHeader>
        <span mix={badge({ variant: 'outline' })}>Overdue</span>
        <span>Due 4 November</span>
      </ItemHeader>
      <ItemContent>
        <ItemTitle level={3}>INV-0042, Acme Labs</ItemTitle>
        <ItemDescription>
          Design work and hosting for October. <a href="#inv-0042">Open the invoice</a>.
        </ItemDescription>
      </ItemContent>
      <ItemFooter>
        <span>€1,200.00</span>
        <button mix={button({ variant: 'outline', size: 'sm' })}>Remind</button>
      </ItemFooter>
    </Item>
  )
}
