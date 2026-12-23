// RemixCN Avatar examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { avatar, onAvatarStatus } from '#remixcn/ui/avatar.tsx'
import type { ImageStatus } from '#remixcn/ui/avatar.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { menu } from '#remixcn/ui/dropdown-menu.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(4) })
const sizesStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })
// shadcn's demo row: gap-6, and gap-12 from 48rem.
const demoStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: space(6),
  '@media (min-width: 48rem)': { gap: space(12) },
})
const grayscaleStyles = css({ filter: 'grayscale(1)' })
const roundStyles = css({ borderRadius: '9999px' })
const menuStyles = css({ width: space(32) })
const stackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4) })
const hiddenStyles = css(visuallyHidden)
const hintStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})
// Tailwind's green-600, and green-800 in the dark theme, as shadcn's badge uses them.
const onlineStyles = css({ backgroundColor: 'light-dark(oklch(0.627 0.194 149.214), oklch(0.448 0.119 151.328))' })

/** Draws an invented portrait inline, a head and shoulders on a colored tile, so the examples load no photo. */
export function portrait(background: string) {
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><rect width="80" height="80" fill="${background}"/><circle cx="40" cy="32" r="14" fill="#fafafa"/><path d="M14 80c2-16 12-24 26-24s24 8 26 24Z" fill="#fafafa"/></svg>`,
  )}`
}

// A source that never loads, for the failure examples.
export const brokenImage = 'data:image/png;base64,AAAA'

// Invented people, with the initials of shadcn's examples.
const people = [
  { name: 'Clara Nilsson', initials: 'CN', photo: portrait('#525252') },
  { name: 'Leon Richter', initials: 'LR', photo: portrait('#3f3f46') },
  { name: 'Emma Rossi', initials: 'ER', photo: portrait('#4f46e5') },
  { name: 'Priya Patel', initials: 'PP', photo: portrait('#0f766e') },
]
const [clara, leon, emma, priya] = people

export function PlusIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 4.5v15M4.5 12h15" />
    </Icon>
  )
}

function Person(handle: Handle<{ person: (typeof people)[number]; size?: 'sm' | 'default' | 'lg' }>) {
  return () => {
    let { person, size } = handle.props
    return (
      <span mix={avatar({ size })}>
        <img src={person.photo} alt={person.name} mix={avatar.image()} />
        <span mix={avatar.fallback()}>{person.initials}</span>
      </span>
    )
  }
}

/** A photo in grayscale, someone online and a group with a count. */
export function AvatarDemo() {
  return () => (
    <div mix={demoStyles}>
      <span mix={avatar()}>
        <img src={clara.photo} alt={clara.name} mix={[avatar.image(), grayscaleStyles]} />
        <span mix={avatar.fallback()}>{clara.initials}</span>
      </span>
      <span mix={avatar()}>
        <img src={emma.photo} alt={emma.name} mix={avatar.image()} />
        <span mix={avatar.fallback()}>{emma.initials}</span>
        <span role="img" aria-label="Online" mix={[avatar.badge(), onlineStyles]} />
      </span>
      <div mix={[avatar.group(), grayscaleStyles]}>
        <Person person={clara} />
        <Person person={leon} />
        <Person person={emma} />
        <div mix={avatar.groupCount()}>
          <span aria-hidden="true">+3</span>
          <span mix={hiddenStyles}>and 3 more people</span>
        </div>
      </div>
    </div>
  )
}

/** An image with a fallback. */
export function AvatarBasic() {
  return () => (
    <span mix={avatar()}>
      <img src={clara.photo} alt={clara.name} mix={[avatar.image(), grayscaleStyles]} />
      <span mix={avatar.fallback()}>{clara.initials}</span>
    </span>
  )
}

/** A dot in the corner, such as an online status. role="img" and a name say it in text too. */
export function AvatarWithBadge() {
  return () => (
    <span mix={avatar()}>
      <img src={clara.photo} alt={clara.name} mix={avatar.image()} />
      <span mix={avatar.fallback()}>{clara.initials}</span>
      <span role="img" aria-label="Online" mix={[avatar.badge(), onlineStyles]} />
    </span>
  )
}

/** A badge with an icon, named in text. */
export function AvatarBadgeWithIcon() {
  return () => (
    <span mix={[avatar(), grayscaleStyles]}>
      <img src={priya.photo} alt={priya.name} mix={avatar.image()} />
      <span mix={avatar.fallback()}>{priya.initials}</span>
      <span role="img" aria-label="Add" mix={avatar.badge()}>
        <PlusIcon />
      </span>
    </span>
  )
}

/** Overlapping avatars, each with a ring in the page color. */
export function AvatarGroupExample() {
  return () => (
    <div mix={[avatar.group(), grayscaleStyles]}>
      <Person person={clara} />
      <Person person={leon} />
      <Person person={emma} />
    </div>
  )
}

/** A count of the people the group leaves out, with the full sentence for screen readers. */
export function AvatarGroupCountExample() {
  return () => (
    <div mix={[avatar.group(), grayscaleStyles]}>
      <Person person={clara} />
      <Person person={leon} />
      <Person person={emma} />
      <div mix={avatar.groupCount()}>
        <span aria-hidden="true">+3</span>
        <span mix={hiddenStyles}>and 3 more people</span>
      </div>
    </div>
  )
}

/** An icon in place of the count. */
export function AvatarGroupWithIcon() {
  return () => (
    <div mix={[avatar.group(), grayscaleStyles]}>
      <Person person={clara} />
      <Person person={leon} />
      <Person person={emma} />
      <div mix={avatar.groupCount()}>
        <PlusIcon />
        <span mix={hiddenStyles}>and more people</span>
      </div>
    </div>
  )
}

/** Small, default and large. */
export function AvatarSizes() {
  return () => (
    <div mix={[sizesStyles, grayscaleStyles]}>
      <Person person={clara} size="sm" />
      <Person person={clara} />
      <Person person={clara} size="lg" />
    </div>
  )
}

/**
 * An avatar as the trigger of an account menu, on a round ghost button. The
 * menu runs in the browser, so this example is a client entry.
 */
export const AvatarDropdown = clientEntry(import.meta.url, function AvatarDropdown() {
  return () => (
    <menu.Context>
      <button mix={[button({ variant: 'ghost', size: 'icon' }), roundStyles, menu.trigger()]}>
        <span mix={avatar()}>
          <img src={clara.photo} alt={clara.name} mix={avatar.image()} />
          <span mix={avatar.fallback()}>{clara.initials}</span>
        </span>
      </button>
      <div mix={[menu.content(), menuStyles]}>
        <div mix={menu.group()}>
          <button mix={menu.item()}>Profile</button>
          <button mix={menu.item()}>Billing</button>
          <button mix={menu.item()}>Settings</button>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <button mix={menu.item({ variant: 'destructive' })}>Log out</button>
        </div>
      </div>
    </menu.Context>
  )
})

/** The demo in right-to-left text: the badge moves to the start corner, and the count is in Arabic digits. */
export function AvatarRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  let translations = {
    ar: {
      online: 'متصل',
      moreUsers: '+٣',
      others: 'و٣ أشخاص آخرين',
    },
    he: {
      online: 'מחובר',
      moreUsers: '+3',
      others: 'ועוד 3 אנשים',
    },
    en: {
      online: 'Online',
      moreUsers: '+3',
      others: 'and 3 more people',
    },
  }

  return () => {
    let { language = 'ar' } = handle.props
    let text = translations[language]

    return (
      <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={demoStyles}>
        <span mix={avatar()}>
          <img src={clara.photo} alt={clara.name} mix={[avatar.image(), grayscaleStyles]} />
          <span mix={avatar.fallback()}>{clara.initials}</span>
        </span>
        <span mix={avatar()}>
          <img src={emma.photo} alt={emma.name} mix={avatar.image()} />
          <span mix={avatar.fallback()}>{emma.initials}</span>
          <span role="img" aria-label={text.online} mix={[avatar.badge(), onlineStyles]} />
        </span>
        <div mix={[avatar.group(), grayscaleStyles]}>
          <Person person={clara} />
          <Person person={leon} />
          <Person person={emma} />
          <div mix={avatar.groupCount()}>
            <span aria-hidden="true">{text.moreUsers}</span>
            <span mix={hiddenStyles}>{text.others}</span>
          </div>
        </div>
      </div>
    )
  }
}

/**
 * The fallback shows when an image fails, when there is none, and after a
 * delay while one loads. Swapping a failed image for the fallback runs in
 * the browser, so this example is a client entry.
 */
export const AvatarFallbacks = clientEntry(import.meta.url, function AvatarFallbacks() {
  return () => (
    <div mix={rowStyles}>
      <span data-example-avatar="broken" mix={avatar()}>
        <img src={brokenImage} alt={clara.name} mix={avatar.image()} />
        <span mix={avatar.fallback()}>CN</span>
      </span>
      <span data-example-avatar="none" mix={avatar()}>
        <span mix={avatar.fallback()}>LR</span>
      </span>
      <span data-example-avatar="delayed" mix={avatar()}>
        <img src={emma.photo} alt={emma.name} mix={avatar.image()} />
        <span mix={avatar.fallback({ delay: 600 })}>ER</span>
      </span>
    </div>
  )
})

const sources = { photo: clara.photo, broken: brokenImage, none: undefined }

/**
 * Swaps the image, as a profile form does after an upload. A failed or
 * removed image shows the fallback, and a late result for an image it
 * replaced can't bring that image back. onAvatarStatus() on the avatar hears
 * each status its image reports.
 */
export const AvatarPicker = clientEntry(import.meta.url, function AvatarPicker(handle: Handle) {
  let source: keyof typeof sources = 'photo'
  let status: ImageStatus | 'unknown' = 'unknown'

  let pick = (next: keyof typeof sources) =>
    on<HTMLButtonElement, 'click'>('click', () => {
      source = next
      void handle.update()
    })

  return () => (
    <div mix={stackStyles}>
      <div mix={rowStyles}>
        <span
          mix={[
            avatar({ size: 'lg' }),
            onAvatarStatus((event) => {
              status = event.status
              void handle.update()
            }),
          ]}
        >
          {sources[source] ? <img src={sources[source]} alt={clara.name} mix={avatar.image()} /> : null}
          <span mix={avatar.fallback()}>CN</span>
        </span>
        <p mix={hintStyles} data-avatar-status>
          {source === 'none' ? 'No photo.' : `Photo: ${status}.`}
        </p>
      </div>
      <div mix={rowStyles} role="group" aria-label="Photo">
        <button
          aria-pressed={source === 'photo' ? 'true' : 'false'}
          mix={[button({ variant: 'outline', size: 'sm' }), pick('photo')]}
        >
          Use photo
        </button>
        <button
          aria-pressed={source === 'broken' ? 'true' : 'false'}
          mix={[button({ variant: 'outline', size: 'sm' }), pick('broken')]}
        >
          Use a broken link
        </button>
        <button
          aria-pressed={source === 'none' ? 'true' : 'false'}
          mix={[button({ variant: 'outline', size: 'sm' }), pick('none')]}
        >
          Remove photo
        </button>
      </div>
    </div>
  )
})
