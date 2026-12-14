// RemixCN Sidebar 09: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import type { IconProps } from '#remixcn/lib/icons.tsx'
import { label } from '#remixcn/ui/label.tsx'
import { getSidebarContext, Sidebar, sidebar } from '#remixcn/ui/sidebar.tsx'
import type { SidebarProps } from '#remixcn/ui/sidebar.tsx'
import { switchControl } from '#remixcn/ui/switch.tsx'
import { tooltip } from '#remixcn/ui/tooltip.tsx'

import {
  ArchiveIcon,
  FileIcon,
  InboxIcon,
  SendIcon,
  TerminalIcon,
  TrashIcon,
} from '#remixcn/components/blocks/sidebar-09/icons.tsx'
import { NavUser } from '#remixcn/components/blocks/sidebar-09/nav-user.tsx'

interface Folder {
  title: string
  icon: (handle: Handle<IconProps>) => () => RemixNode
  /** The messages it holds, by their place in `mails`. */
  mails: number[]
}

interface Mail {
  /** What the mail's link puts in the URL, as `?mail=<id>`. */
  id: string
  name: string
  email: string
  subject: string
  date: string
  teaser: string
  unread: boolean
}

// Sample data. A real app reads the folders and messages from its server.
const data = {
  user: { name: 'Alex Morgan', email: 'alex@example.com', initials: 'AM' },
  folders: [
    { title: 'Inbox', icon: InboxIcon, mails: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    { title: 'Drafts', icon: FileIcon, mails: [1, 6, 8] },
    { title: 'Sent', icon: SendIcon, mails: [3, 5, 9, 2, 0] },
    { title: 'Junk', icon: ArchiveIcon, mails: [7, 4] },
    { title: 'Trash', icon: TrashIcon, mails: [2, 8, 5, 1] },
  ] satisfies Folder[],
  mails: [
    {
      id: 'meeting-tomorrow',
      name: 'William Smith',
      email: 'williamsmith@example.com',
      subject: 'Meeting Tomorrow',
      date: '09:34 AM',
      teaser:
        'Hi team, just a reminder about our meeting tomorrow at 10 AM.\nPlease come prepared with your project updates.',
      unread: true,
    },
    {
      id: 'project-update',
      name: 'Alice Smith',
      email: 'alicesmith@example.com',
      subject: 'Re: Project Update',
      date: 'Yesterday',
      teaser:
        "Thanks for the update. The progress looks great so far.\nLet's schedule a call to discuss the next steps.",
      unread: true,
    },
    {
      id: 'weekend-plans',
      name: 'Bob Johnson',
      email: 'bobjohnson@example.com',
      subject: 'Weekend Plans',
      date: '2 days ago',
      teaser:
        "Hey everyone! I'm thinking of organizing a team outing this weekend.\nWould you be interested in a hiking trip or a beach day?",
      unread: false,
    },
    {
      id: 'budget-question',
      name: 'Emily Davis',
      email: 'emilydavis@example.com',
      subject: 'Re: Question about Budget',
      date: '2 days ago',
      teaser:
        "I've reviewed the budget numbers you sent over.\nCan we set up a quick call to discuss some potential adjustments?",
      unread: true,
    },
    {
      id: 'announcement',
      name: 'Michael Wilson',
      email: 'michaelwilson@example.com',
      subject: 'Important Announcement',
      date: '1 week ago',
      teaser:
        "Please join us for an all-hands meeting this Friday at 3 PM.\nWe have some exciting news to share about the company's future.",
      unread: false,
    },
    {
      id: 'proposal-feedback',
      name: 'Sarah Brown',
      email: 'sarahbrown@example.com',
      subject: 'Re: Feedback on Proposal',
      date: '1 week ago',
      teaser:
        "Thank you for sending over the proposal. I've reviewed it and have some thoughts.\nCould we schedule a meeting to discuss my feedback in detail?",
      unread: false,
    },
    {
      id: 'project-idea',
      name: 'David Lee',
      email: 'davidlee@example.com',
      subject: 'New Project Idea',
      date: '1 week ago',
      teaser:
        "I've been brainstorming and came up with an interesting project concept.\nDo you have time this week to discuss its potential impact and feasibility?",
      unread: true,
    },
    {
      id: 'vacation-plans',
      name: 'Olivia Wilson',
      email: 'oliviawilson@example.com',
      subject: 'Vacation Plans',
      date: '1 week ago',
      teaser:
        "Just a heads up that I'll be taking a two-week vacation next month.\nI'll make sure all my projects are up to date before I leave.",
      unread: false,
    },
    {
      id: 'conference-registration',
      name: 'James Martin',
      email: 'jamesmartin@example.com',
      subject: 'Re: Conference Registration',
      date: '1 week ago',
      teaser:
        "I've completed the registration for the upcoming tech conference.\nLet me know if you need any additional information from my end.",
      unread: false,
    },
    {
      id: 'team-dinner',
      name: 'Sophia White',
      email: 'sophiawhite@example.com',
      subject: 'Team Dinner',
      date: '1 week ago',
      teaser:
        "To celebrate our recent project success, I'd like to organize a team dinner.\nAre you available next Friday evening? Please let me know your preferences.",
      unread: true,
    },
  ] satisfies Mail[],
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const wide = '@media (width >= 48rem)'

const styles = {
  // The two sidebars sit side by side inside the outer one, which clips the second while it's collapsed to icons.
  pair: css({ display: 'flex', flex: '1 1 auto', minHeight: 0, overflow: 'clip' }),
  // Wide, the first sidebar is a column as wide as an icon. In the narrow sheet it fills the sheet, with its labels,
  // as shadcn's does.
  icons: css({
    '--sidebar-width': 'auto',
    flex: '1 1 auto',
    borderInlineEnd: '1px solid var(--sidebar-border)',
    [wide]: { '--sidebar-width': 'calc(var(--sidebar-width-icon) + 1px)', flex: '0 0 auto', maxWidth: 'none' },
  }),
  // The column is as wide as an icon, so its rows are squares that clip their labels, as when a sidebar collapses to icons.
  logo: css({ [wide]: { width: space(8), height: space(8), minHeight: 0, padding: 0, whiteSpace: 'nowrap' } }),
  folders: css({ paddingInline: space(1.5), [wide]: { paddingInline: 0 } }),
  folder: css({
    paddingInline: space(2.5),
    [wide]: { width: space(8), height: space(8), minHeight: 0, padding: space(2), whiteSpace: 'nowrap' },
  }),
  mark: css({
    display: 'flex',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    width: space(8),
    aspectRatio: '1',
    borderRadius: 'var(--radius-lg)',
    backgroundColor: 'var(--sidebar-primary)',
    color: 'var(--sidebar-primary-foreground)',
    '& > svg': { width: '1rem', height: '1rem' },
  }),
  company: css({
    display: 'grid',
    flex: '1 1 auto',
    minWidth: 0,
    textAlign: 'start',
    fontSize: 'var(--text-sm)',
    lineHeight: 1.25,
    '& > span': { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
    '& > span:first-child': { fontWeight: 500 },
    // shadcn's text-xs keeps its own 16px line under the row's leading-tight.
    '& > span:last-child': { fontSize: 'var(--text-xs)', lineHeight: 'var(--text-xs--line-height)' },
  }),
  // It keeps its width while the sidebar collapses, so the outer one clips it rather than squeezing its text.
  list: css({
    display: 'none',
    flex: '1 1 0',
    minWidth: 'calc(var(--sidebar-width) - var(--sidebar-width-icon) - 2px)',
    [wide]: { display: 'flex' },
  }),
  listHeader: css({ gap: space(3.5), padding: space(4), borderBottom: '1px solid var(--sidebar-border)' }),
  titleRow: css({ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }),
  title: css({ margin: 0, color: 'var(--foreground)', fontSize: 'var(--text-base)', fontWeight: 500 }),
  unreads: css({
    display: 'flex',
    alignItems: 'center',
    gap: space(2),
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
  }),
  mails: css({ paddingInline: 0 }),
  // A mail is a menu button laid out as shadcn's mail row: this rule renders after the button's, so it wins, also
  // over the square the button takes while the sidebar collapses to icons, which here only clips the messages.
  mail: css({
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: space(2),
    width: '100%',
    height: 'auto',
    minHeight: 0,
    padding: space(4),
    borderBottom: '1px solid var(--sidebar-border)',
    borderRadius: 0,
    fontSize: 'var(--text-sm)',
    lineHeight: 1.25,
    fontWeight: 'inherit',
    whiteSpace: 'nowrap',
    overflowWrap: 'normal',
    transitionProperty: 'background-color, color',
    '&:last-child': { borderBottom: 0 },
  }),
  from: css({ display: 'flex', alignItems: 'center', gap: space(2), width: '100%' }),
  date: css({ marginInlineStart: 'auto', fontSize: 'var(--text-xs)', lineHeight: 'var(--text-xs--line-height)' }),
  subject: css({ fontWeight: 500 }),
  teaser: css({
    display: '-webkit-box',
    width: '16.25rem',
    maxWidth: '100%',
    overflow: 'hidden',
    fontSize: 'var(--text-xs)',
    lineHeight: 'var(--text-xs--line-height)',
    whiteSpace: 'break-spaces',
    WebkitBoxOrient: 'vertical',
    '--line-clamp': '2',
    WebkitLineClamp: 'var(--line-clamp)',
  }),
  empty: css({ margin: 0, padding: space(4), color: 'var(--muted-foreground)', fontSize: 'var(--text-sm)' }),
}

/**
 * An app's sidebar made of two: a column of folders that stays while the
 * sidebar is collapsed to icons, and the open folder's messages, which a
 * search and an unread switch filter. Choosing a folder expands the sidebar.
 * Each message links to `?mail=<id>` for your route to open, and a click
 * marks it as the current one on the page.
 */
export function AppSidebar(handle: Handle<SidebarProps>) {
  let active: Folder = data.folders[0]!
  let selected: string | undefined
  let query = ''
  let unreadOnly = false

  return () => {
    let state = getSidebarContext(handle)
    let words = query.trim().toLowerCase()
    let mails = active.mails
      .flatMap((index) => data.mails[index] ?? [])
      .filter((mail) => !unreadOnly || mail.unread)
      .filter((mail) => !words || `${mail.name} ${mail.subject} ${mail.teaser}`.toLowerCase().includes(words))

    return (
      <Sidebar collapsible="icon" {...handle.props}>
        <div mix={styles.pair}>
          <Sidebar collapsible="none" mix={styles.icons}>
            <div mix={sidebar.header()}>
              <ul mix={sidebar.menu()}>
                <li mix={sidebar.menuItem()}>
                  <a href="#" mix={[sidebar.menuButton({ size: 'lg' }), styles.logo]}>
                    <span mix={styles.mark}>
                      <TerminalIcon />
                    </span>
                    <span mix={styles.company}>
                      <span>Acme Inc</span>
                      <span>Enterprise</span>
                    </span>
                  </a>
                </li>
              </ul>
            </div>
            <div mix={sidebar.content()}>
              <div mix={sidebar.group()}>
                <div mix={[sidebar.groupContent(), styles.folders]}>
                  <ul aria-label="Folders" mix={sidebar.menu()}>
                    {data.folders.map((folder) => (
                      <li key={folder.title} mix={sidebar.menuItem()}>
                        <tooltip.Context disabled={state.isMobile}>
                          <button
                            aria-current={folder === active ? 'true' : undefined}
                            mix={[
                              sidebar.menuButton({ isActive: folder === active }),
                              styles.folder,
                              tooltip.trigger({ describe: false }),
                              on('click', () => {
                                active = folder
                                handle.update()
                                state.setOpen(true)
                              }),
                            ]}
                          >
                            <folder.icon />
                            <span>{folder.title}</span>
                          </button>
                          <tooltip.Portal>
                            <div aria-hidden="true" mix={tooltip.content({ side: 'right', align: 'center' })}>
                              {folder.title}
                            </div>
                          </tooltip.Portal>
                        </tooltip.Context>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div mix={sidebar.footer()}>
              <NavUser user={data.user} />
            </div>
          </Sidebar>

          {/* Collapsed, the messages are out of view, so Tab skips them rather than scrolling them into the column of icons. */}
          <Sidebar collapsible="none" inert={state.state === 'collapsed' ? true : undefined} mix={styles.list}>
            <div mix={[sidebar.header(), styles.listHeader]}>
              <div mix={styles.titleRow}>
                <h2 id="mail-folder" mix={styles.title}>
                  {active.title}
                </h2>
                <label mix={[label(), styles.unreads]}>
                  <span>Unreads</span>
                  <input
                    type="checkbox"
                    role="switch"
                    name="unread"
                    checked={unreadOnly}
                    mix={[
                      switchControl(),
                      on('change', (event) => {
                        unreadOnly = event.currentTarget.checked
                        handle.update()
                      }),
                    ]}
                  />
                </label>
              </div>
              <form role="search" mix={on('submit', (event) => event.preventDefault())}>
                <input
                  type="search"
                  name="q"
                  aria-label={`Search ${active.title}`}
                  placeholder="Type to search..."
                  value={query}
                  mix={[
                    sidebar.input(),
                    on('input', (event) => {
                      query = event.currentTarget.value
                      handle.update()
                    }),
                  ]}
                />
              </form>
            </div>
            <div mix={sidebar.content()}>
              <div mix={[sidebar.group(), styles.mails]}>
                <div aria-labelledby="mail-folder" role="region" mix={sidebar.groupContent()}>
                  {mails.length ? (
                    mails.map((mail) => (
                      <a
                        key={mail.id}
                        href={`?mail=${mail.id}`}
                        mix={[
                          sidebar.menuButton({ isActive: mail.id === selected }),
                          styles.mail,
                          on('click', (event) => {
                            if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
                              return
                            event.preventDefault()
                            selected = mail.id
                            handle.update()
                          }),
                        ]}
                      >
                        <span mix={styles.from}>
                          <span>{mail.name}</span>
                          <span mix={styles.date}>{mail.date}</span>
                        </span>
                        <span mix={styles.subject}>{mail.subject}</span>
                        <span mix={styles.teaser}>{mail.teaser}</span>
                      </a>
                    ))
                  ) : (
                    <p mix={styles.empty}>No messages match.</p>
                  )}
                </div>
              </div>
            </div>
          </Sidebar>
        </div>
      </Sidebar>
    )
  }
}
