// RemixCN Empty examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon, SearchIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { avatar } from '#remixcn/ui/avatar.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { card } from '#remixcn/ui/card.tsx'
import { empty } from '#remixcn/ui/empty.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'
import { kbd } from '#remixcn/ui/kbd.tsx'
import { Spinner } from '#remixcn/ui/spinner.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: space(2) })
const mutedStyles = css({ backgroundColor: 'var(--muted)' })
const borderStyles = css({ borderWidth: '1px' })
const searchStyles = css({
  width: '100%',
  minHeight: space(9),
  paddingInline: space(2.5),
  border: '1px solid var(--input)',
  borderRadius: 'var(--radius-md)',
  backgroundColor: 'var(--background)',
})
const hiddenStyles = css(visuallyHidden)

export function InboxIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
      <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    </Icon>
  )
}

export function FolderIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
    </Icon>
  )
}

function FolderCodeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M10 10.5 8 13l2 2.5" />
      <path d="m14 10.5 2 2.5-2 2.5" />
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z" />
    </Icon>
  )
}

function CloudIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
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

function RefreshIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
      <path d="M16 16h5v5" />
    </Icon>
  )
}

function ArrowUpRightIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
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

const actionsRowStyles = css({ flexDirection: 'row', justifyContent: 'center', gap: space(2) })
const learnMoreStyles = css({
  position: 'relative',
  color: 'var(--muted-foreground)',
  '&:dir(rtl) svg': { transform: 'rotate(270deg)' },
  '&::before': { content: '""', position: 'absolute', insetInline: 0, insetBlock: space(-1) },
  '&:active::before': { insetBlockStart: space(-1.25) },
})
const outlineStyles = css({ borderWidth: '1px' })
const backgroundStyles = css({
  height: '100%',
  backgroundColor: 'color-mix(in oklab, var(--muted) 30%, transparent)',
})
const prettyStyles = css({ maxWidth: '20rem', textWrap: 'pretty' })
const avatarStyles = css({ width: space(12), height: space(12), filter: 'grayscale(1)' })
const avatarStackStyles = css({
  display: 'flex',
  '& > [data-slot="avatar"]': {
    width: space(12),
    height: space(12),
    boxShadow: '0 0 0 2px var(--background)',
    filter: 'grayscale(1)',
  },
  '& > [data-slot="avatar"] + [data-slot="avatar"]': { marginInlineStart: space(-2) },
})
const searchGroupStyles = css({ '@media (min-width: 40rem)': { width: '75%' } })

interface ProjectsText {
  title: string
  description: string
  createProject: string
  importProject: string
  learnMore: string
}

const projectsText: ProjectsText = {
  title: 'No Projects Yet',
  description: "You haven't created any projects yet. Get started by creating your first project.",
  createProject: 'Create Project',
  importProject: 'Import Project',
  learnMore: 'Learn More',
}

/** The empty projects state the demos share: an icon, two actions and a link under them. */
function EmptyProjects(
  handle: Handle<{ text: ProjectsText; iconPosition?: IconProps['data-icon']; dir?: 'ltr' | 'rtl'; lang?: string }>,
) {
  return () => {
    let { text, iconPosition, dir, lang } = handle.props

    return (
      <div dir={dir} lang={lang} mix={empty()}>
        <div mix={empty.header()}>
          <div mix={empty.media({ variant: 'icon' })}>
            <FolderCodeIcon />
          </div>
          <div mix={empty.title()}>{text.title}</div>
          <div mix={empty.description()}>{text.description}</div>
        </div>
        <div mix={[empty.content(), actionsRowStyles]}>
          <button mix={button()}>{text.createProject}</button>
          <button mix={button({ variant: 'outline' })}>{text.importProject}</button>
        </div>
        <a href="#" mix={[button({ variant: 'link', size: 'sm' }), learnMoreStyles]}>
          {text.learnMore} <ArrowUpRightIcon data-icon={iconPosition} />
        </a>
      </div>
    )
  }
}

/** An icon on a muted tile, a title, a description, two actions and a link to learn more. */
export function EmptyDemo() {
  return () => <EmptyProjects text={projectsText} />
}

/** A dashed outline from a border width you pass with mix. */
export function EmptyOutline() {
  return () => (
    <div mix={[empty(), outlineStyles]}>
      <div mix={empty.header()}>
        <div mix={empty.media({ variant: 'icon' })}>
          <CloudIcon />
        </div>
        <div mix={empty.title()}>Cloud Storage Empty</div>
        <div mix={empty.description()}>Upload files to your cloud storage to access them anywhere.</div>
      </div>
      <div mix={empty.content()}>
        <button mix={button({ variant: 'outline', size: 'sm' })}>Upload Files</button>
      </div>
    </div>
  )
}

/** A muted background from a css() you pass with mix. */
export function EmptyBackground() {
  return () => (
    <div mix={[empty(), backgroundStyles]}>
      <div mix={empty.header()}>
        <div mix={empty.media({ variant: 'icon' })}>
          <BellIcon />
        </div>
        <div mix={empty.title()}>No Notifications</div>
        <div mix={[empty.description(), prettyStyles]}>You're all caught up. New notifications will appear here.</div>
      </div>
      <div mix={empty.content()}>
        <button mix={button({ variant: 'outline' })}>
          <RefreshIcon data-icon="inline-start" />
          Refresh
        </button>
      </div>
    </div>
  )
}

/** An avatar as the media, for a person who isn't there. */
export function EmptyAvatar() {
  return () => (
    <div mix={empty()}>
      <div mix={empty.header()}>
        <div mix={empty.media({ variant: 'default' })}>
          <span mix={[avatar(), avatarStyles]}>
            <span mix={avatar.fallback()}>LR</span>
          </span>
        </div>
        <div mix={empty.title()}>User Offline</div>
        <div mix={empty.description()}>
          This user is currently offline. You can leave a message to notify them or try again later.
        </div>
      </div>
      <div mix={empty.content()}>
        <button mix={button({ size: 'sm' })}>Leave Message</button>
      </div>
    </div>
  )
}

/** Overlapping avatars as the media, for a team without members. */
export function EmptyAvatarGroup() {
  return () => (
    <div mix={empty()}>
      <div mix={empty.header()}>
        <div mix={empty.media()}>
          <div mix={avatarStackStyles}>
            {['CN', 'LR', 'ER'].map((initials) => (
              <span key={initials} mix={avatar()}>
                <span mix={avatar.fallback()}>{initials}</span>
              </span>
            ))}
          </div>
        </div>
        <div mix={empty.title()}>No Team Members</div>
        <div mix={empty.description()}>Invite your team to collaborate on this project.</div>
      </div>
      <div mix={empty.content()}>
        <button mix={button({ size: 'sm' })}>
          <PlusIcon />
          Invite Members
        </button>
      </div>
    </div>
  )
}

/** A search field in an Input Group as the action, for a page that doesn't exist. */
export function EmptyInputGroup() {
  return () => (
    <div mix={empty()}>
      <div mix={empty.header()}>
        <div mix={empty.title()}>404 - Not Found</div>
        <div mix={empty.description()}>
          The page you're looking for doesn't exist. Try searching for what you need below.
        </div>
      </div>
      <div mix={empty.content()}>
        <div mix={[inputGroup(), searchGroupStyles]}>
          <input placeholder="Try searching for pages..." aria-label="Search pages" mix={inputGroup.control()} />
          <div mix={inputGroup.addon()}>
            <SearchIcon />
          </div>
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <kbd mix={kbd()}>/</kbd>
          </div>
        </div>
        <div mix={empty.description()}>
          Need help? <a href="#">Contact support</a>
        </div>
      </div>
    </div>
  )
}

const arabicProjectsText: ProjectsText = {
  title: 'لا توجد مشاريع بعد',
  description: 'لم تقم بإنشاء أي مشاريع بعد. ابدأ بإنشاء مشروعك الأول.',
  createProject: 'إنشاء مشروع',
  importProject: 'استيراد مشروع',
  learnMore: 'تعرف على المزيد',
}

const hebrewProjectsText: ProjectsText = {
  title: 'אין פרויקטים עדיין',
  description: 'עדיין לא יצרת פרויקטים. התחל על ידי יצירת הפרויקט הראשון שלך.',
  createProject: 'צור פרויקט',
  importProject: 'ייבא פרויקט',
  learnMore: 'למד עוד',
}

/** The demo in Arabic, right to left: dir="rtl" on the empty state mirrors its actions, and lang="ar" lets a screen reader read it in Arabic. */
export function EmptyRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  let texts = { ar: arabicProjectsText, he: hebrewProjectsText, en: projectsText }

  return () => {
    let { language = 'ar' } = handle.props

    return (
      <EmptyProjects
        text={texts[language]}
        iconPosition="inline-end"
        dir={language === 'en' ? 'ltr' : 'rtl'}
        lang={language}
      />
    )
  }
}

/** An icon on a muted tile, a title, a description, and the actions. */
export function EmptyBasic() {
  return () => (
    <div mix={empty()}>
      <div mix={empty.header()}>
        <div mix={empty.media({ variant: 'icon' })}>
          <InboxIcon />
        </div>
        <h3 mix={empty.title()}>No invoices yet</h3>
        <div mix={empty.description()}>
          Create your first invoice, or <a href="#import">import them from a spreadsheet</a>.
        </div>
      </div>
      <div mix={empty.content()}>
        <div mix={rowStyles}>
          <button mix={button()}>New invoice</button>
          <a href="#import" mix={button({ variant: 'outline' })}>
            Import
          </a>
        </div>
      </div>
    </div>
  )
}

/** A muted background and a dashed border, each from a css() you pass with mix. */
export function EmptyOutlineAndBackground() {
  return () => (
    <div style={{ display: 'grid', gap: space(4) }}>
      <div mix={[empty(), borderStyles]}>
        <div mix={empty.header()}>
          <div mix={empty.media({ variant: 'icon' })}>
            <FolderIcon />
          </div>
          <h3 mix={empty.title()}>No files</h3>
          <div mix={empty.description()}>Attach a contract or a purchase order to this customer.</div>
        </div>
        <div mix={empty.content()}>
          <button mix={button({ variant: 'outline', size: 'sm' })}>Upload a file</button>
        </div>
      </div>
      <div mix={[empty(), mutedStyles]}>
        <div mix={empty.header()}>
          <h3 mix={empty.title()}>No reminders scheduled</h3>
          <div mix={empty.description()}>Reminders appear here once an invoice is overdue.</div>
        </div>
      </div>
    </div>
  )
}

/** An avatar or a group of avatars as the media, such as for a team without members. */
export function EmptyWithAvatars() {
  return () => (
    <div mix={[empty(), borderStyles]}>
      <div mix={empty.header()}>
        <div mix={empty.media()}>
          <div mix={avatar.group()}>
            {['AL', 'GH', 'KJ'].map((initials) => (
              <span key={initials} mix={avatar({ size: 'lg' })}>
                <span mix={avatar.fallback()}>{initials}</span>
              </span>
            ))}
          </div>
        </div>
        <h3 mix={empty.title()}>No one is on the billing team</h3>
        <div mix={empty.description()}>Invite people to send invoices and see payments.</div>
      </div>
      <div mix={empty.content()}>
        <button mix={button({ size: 'sm' })}>Invite people</button>
      </div>
    </div>
  )
}

/** A search field as the action, for a search without results. */
export function EmptyWithSearch(handle: Handle) {
  return () => {
    let search = `${handle.id}-search`

    return (
      <div mix={[empty(), borderStyles]}>
        <div mix={empty.header()}>
          <h3 mix={empty.title()}>No customers match “Initech”</h3>
          <div mix={empty.description()}>Check the spelling, or search by email instead.</div>
        </div>
        <div mix={empty.content()}>
          <form role="search" action="#customers" style={{ width: '100%' }}>
            <label for={search} mix={hiddenStyles}>
              Search customers
            </label>
            <input id={search} name="q" type="search" defaultValue="Initech" mix={searchStyles} />
          </form>
        </div>
      </div>
    )
  }
}

/** A pending state: a named spinner says what loads. */
export function EmptyLoading() {
  return () => (
    <div mix={card()}>
      <div aria-busy="true" mix={empty()}>
        <div mix={empty.header()}>
          <div mix={empty.media()}>
            <Spinner label="Loading payments" />
          </div>
          <h3 mix={empty.title()}>Loading payments</h3>
          <div mix={empty.description()}>This takes a few seconds for a year of payments.</div>
        </div>
      </div>
    </div>
  )
}
