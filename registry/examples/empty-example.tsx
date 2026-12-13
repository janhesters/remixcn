// RemixCN Empty examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { avatar } from '#remixcn/ui/avatar.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { card } from '#remixcn/ui/card.tsx'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '#remixcn/ui/empty.tsx'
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
      <path d="M3.5 13.5h5l1.5 2.5h4l1.5-2.5h5" />
      <path d="M6 5h12l2.5 8.5V19h-17v-5.5L6 5Z" />
    </Icon>
  )
}

export function FolderIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3.5 6.5v12h17V8.5h-8l-2-2h-7Z" />
    </Icon>
  )
}

function FolderCodeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3.5 6.5v12h17V8.5h-8l-2-2h-7Z" />
      <path d="m10 11.5-2 2 2 2M14 11.5l2 2-2 2" />
    </Icon>
  )
}

function CloudIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M7 19h10.5a4 4 0 0 0 .5-7.97A6 6 0 0 0 6.34 10.1 4.5 4.5 0 0 0 7 19Z" />
    </Icon>
  )
}

function BellIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15L6 16.5Z" />
      <path d="M10 21h4" />
    </Icon>
  )
}

function RefreshIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M20 12a8 8 0 0 1-14.3 4.9M4 12a8 8 0 0 1 14.3-4.9" />
      <path d="M18.5 3v4.5H14M5.5 21v-4.5H10" />
    </Icon>
  )
}

function ArrowUpRightIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M7 17 17 7M8 7h9v9" />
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

function SearchIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </Icon>
  )
}

const actionsRowStyles = css({ flexDirection: 'row', justifyContent: 'center', gap: space(2) })
const learnMoreStyles = css({ color: 'var(--muted-foreground)', '&:dir(rtl) svg': { transform: 'rotate(270deg)' } })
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
function EmptyProjects(handle: Handle<{ text: ProjectsText; dir?: 'ltr' | 'rtl'; lang?: string }>) {
  return () => {
    let { text, dir, lang } = handle.props

    return (
      <Empty dir={dir} lang={lang}>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FolderCodeIcon />
          </EmptyMedia>
          <EmptyTitle>{text.title}</EmptyTitle>
          <EmptyDescription>{text.description}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent mix={actionsRowStyles}>
          <button mix={button()}>{text.createProject}</button>
          <button mix={button({ variant: 'outline' })}>{text.importProject}</button>
        </EmptyContent>
        <a href="#" mix={[button({ variant: 'link', size: 'sm' }), learnMoreStyles]}>
          {text.learnMore} <ArrowUpRightIcon data-icon="inline-end" />
        </a>
      </Empty>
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
    <Empty mix={outlineStyles}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <CloudIcon />
        </EmptyMedia>
        <EmptyTitle>Cloud Storage Empty</EmptyTitle>
        <EmptyDescription>Upload files to your cloud storage to access them anywhere.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <button mix={button({ variant: 'outline', size: 'sm' })}>Upload Files</button>
      </EmptyContent>
    </Empty>
  )
}

/** A muted background from a css() you pass with mix. */
export function EmptyBackground() {
  return () => (
    <Empty mix={backgroundStyles}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <BellIcon />
        </EmptyMedia>
        <EmptyTitle>No Notifications</EmptyTitle>
        <EmptyDescription mix={prettyStyles}>
          You're all caught up. New notifications will appear here.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <button mix={button({ variant: 'outline' })}>
          <RefreshIcon data-icon="inline-start" />
          Refresh
        </button>
      </EmptyContent>
    </Empty>
  )
}

/** An avatar as the media, for a person who isn't there. */
export function EmptyAvatar() {
  return () => (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="default">
          <span mix={[avatar(), avatarStyles]}>
            <span mix={avatar.fallback()}>LR</span>
          </span>
        </EmptyMedia>
        <EmptyTitle>User Offline</EmptyTitle>
        <EmptyDescription>
          This user is currently offline. You can leave a message to notify them or try again later.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <button mix={button({ size: 'sm' })}>Leave Message</button>
      </EmptyContent>
    </Empty>
  )
}

/** Overlapping avatars as the media, for a team without members. */
export function EmptyAvatarGroup() {
  return () => (
    <Empty>
      <EmptyHeader>
        <EmptyMedia>
          <div mix={avatarStackStyles}>
            {['CN', 'LR', 'ER'].map((initials) => (
              <span key={initials} mix={avatar()}>
                <span mix={avatar.fallback()}>{initials}</span>
              </span>
            ))}
          </div>
        </EmptyMedia>
        <EmptyTitle>No Team Members</EmptyTitle>
        <EmptyDescription>Invite your team to collaborate on this project.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <button mix={button({ size: 'sm' })}>
          <PlusIcon />
          Invite Members
        </button>
      </EmptyContent>
    </Empty>
  )
}

/** A search field in an Input Group as the action, for a page that doesn't exist. */
export function EmptyInputGroup() {
  return () => (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>404 - Not Found</EmptyTitle>
        <EmptyDescription>
          The page you're looking for doesn't exist. Try searching for what you need below.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div mix={[inputGroup(), searchGroupStyles]}>
          <input placeholder="Try searching for pages..." aria-label="Search pages" mix={inputGroup.control()} />
          <div mix={inputGroup.addon()}>
            <SearchIcon />
          </div>
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <kbd mix={kbd()}>/</kbd>
          </div>
        </div>
        <EmptyDescription>
          Need help? <a href="#">Contact support</a>
        </EmptyDescription>
      </EmptyContent>
    </Empty>
  )
}

const arabicProjectsText: ProjectsText = {
  title: 'لا توجد مشاريع بعد',
  description: 'لم تقم بإنشاء أي مشاريع بعد. ابدأ بإنشاء مشروعك الأول.',
  createProject: 'إنشاء مشروع',
  importProject: 'استيراد مشروع',
  learnMore: 'تعرف على المزيد',
}

/** The demo in Arabic, right to left: dir="rtl" on the empty state mirrors its actions, and lang="ar" lets a screen reader read it in Arabic. */
export function EmptyRtl() {
  return () => <EmptyProjects text={arabicProjectsText} dir="rtl" lang="ar" />
}

/** An icon on a muted tile, a title, a description, and the actions. */
export function EmptyBasic() {
  return () => (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <InboxIcon />
        </EmptyMedia>
        <EmptyTitle level={3}>No invoices yet</EmptyTitle>
        <EmptyDescription>
          Create your first invoice, or <a href="#import">import them from a spreadsheet</a>.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div mix={rowStyles}>
          <button mix={button()}>New invoice</button>
          <a href="#import" mix={button({ variant: 'outline' })}>
            Import
          </a>
        </div>
      </EmptyContent>
    </Empty>
  )
}

/** A muted background and a dashed border, each from a css() you pass with mix. */
export function EmptyOutlineAndBackground() {
  return () => (
    <div style={{ display: 'grid', gap: space(4) }}>
      <Empty mix={borderStyles}>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FolderIcon />
          </EmptyMedia>
          <EmptyTitle level={3}>No files</EmptyTitle>
          <EmptyDescription>Attach a contract or a purchase order to this customer.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <button mix={button({ variant: 'outline', size: 'sm' })}>Upload a file</button>
        </EmptyContent>
      </Empty>
      <Empty mix={mutedStyles}>
        <EmptyHeader>
          <EmptyTitle level={3}>No reminders scheduled</EmptyTitle>
          <EmptyDescription>Reminders appear here once an invoice is overdue.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  )
}

/** An avatar or a group of avatars as the media, such as for a team without members. */
export function EmptyWithAvatars() {
  return () => (
    <Empty mix={borderStyles}>
      <EmptyHeader>
        <EmptyMedia>
          <div mix={avatar.group()}>
            {['AL', 'GH', 'KJ'].map((initials) => (
              <span key={initials} mix={avatar({ size: 'lg' })}>
                <span mix={avatar.fallback()}>{initials}</span>
              </span>
            ))}
          </div>
        </EmptyMedia>
        <EmptyTitle level={3}>No one is on the billing team</EmptyTitle>
        <EmptyDescription>Invite people to send invoices and see payments.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <button mix={button({ size: 'sm' })}>Invite people</button>
      </EmptyContent>
    </Empty>
  )
}

/** A search field as the action, for a search without results. */
export function EmptyWithSearch(handle: Handle) {
  return () => {
    let search = `${handle.id}-search`

    return (
      <Empty mix={borderStyles}>
        <EmptyHeader>
          <EmptyTitle level={3}>No customers match “Initech”</EmptyTitle>
          <EmptyDescription>Check the spelling, or search by email instead.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <form role="search" action="#customers" style={{ width: '100%' }}>
            <label for={search} mix={hiddenStyles}>
              Search customers
            </label>
            <input id={search} name="q" type="search" defaultValue="Initech" mix={searchStyles} />
          </form>
        </EmptyContent>
      </Empty>
    )
  }
}

/** A pending state: a named spinner says what loads. */
export function EmptyLoading() {
  return () => (
    <div mix={card()}>
      <Empty aria-busy="true">
        <EmptyHeader>
          <EmptyMedia>
            <Spinner label="Loading payments" />
          </EmptyMedia>
          <EmptyTitle level={3}>Loading payments</EmptyTitle>
          <EmptyDescription>This takes a few seconds for a year of payments.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  )
}
