// RemixCN Sidebar examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on, ref } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { CheckIcon, ChevronRightIcon, EllipsisIcon, Icon, SearchIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { avatar } from '#remixcn/ui/avatar.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { menu, onMenuValueChange } from '#remixcn/ui/dropdown-menu.tsx'
import { popover } from '#remixcn/ui/popover.tsx'
import { separator } from '#remixcn/ui/separator.tsx'
import { getSidebarContext, onSidebarChange, Sidebar, sidebar } from '#remixcn/ui/sidebar.tsx'
import type { SidebarChangeReason } from '#remixcn/ui/sidebar.tsx'
import { switchControl } from '#remixcn/ui/switch.tsx'
import { tooltip } from '#remixcn/ui/tooltip.tsx'

// Each example is a whole page: a sidebar beside a <main>. Each is a client
// entry, so the sidebar runs in the browser. Every link is a native link to
// `?page=…`, so navigation works before any script runs, and the page you
// render marks the current one with `current`.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const hidden = css(visuallyHidden)

const styles = {
  header: css({
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: space(2),
    minHeight: space(16),
    paddingInline: space(4),
    borderBottom: '1px solid var(--border)',
  }),
  separator: css({ alignSelf: 'center', height: space(4) }),
  title: css({
    margin: 0,
    fontSize: 'var(--text-base)',
    lineHeight: 'var(--text-base--line-height)',
    fontWeight: 500,
    overflowWrap: 'anywhere',
  }),
  body: css({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: space(4),
    padding: space(4),
    '& > p': { margin: 0, maxWidth: '40rem', color: 'var(--muted-foreground)', overflowWrap: 'anywhere' },
  }),
  tiles: css({
    display: 'grid',
    gap: space(4),
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 12rem), 1fr))',
  }),
  tile: css({
    minHeight: space(24),
    borderRadius: 'var(--radius-xl)',
    backgroundColor: 'color-mix(in oklab, var(--muted) 50%, transparent)',
  }),
  menuButtonText: css({ display: 'grid', flex: '1 1 auto', minWidth: 0, lineHeight: 1.25 }),
  muted: css({ color: 'var(--muted-foreground)', fontSize: 'var(--text-xs)' }),
  endIcon: css({ marginInlineStart: 'auto' }),
  // Display only while open: the browser hides a closed popover with display: none, which any display here would beat.
  versions: css({ '&:popover-open': { display: 'grid' }, gap: space(1), padding: space(1), minWidth: '12rem' }),
  version: css({
    display: 'flex',
    alignItems: 'center',
    gap: space(2),
    paddingBlock: space(1.5),
    paddingInline: space(2),
    borderRadius: 'var(--radius-md)',
    color: 'inherit',
    fontSize: 'var(--text-sm)',
    textDecoration: 'none',
    '&:hover': { backgroundColor: 'var(--accent)' },
    '& svg': { marginInlineStart: 'auto', width: '1rem', height: '1rem' },
  }),
  search: css({
    position: 'relative',
    '& > svg': {
      position: 'absolute',
      insetInlineStart: space(2),
      top: '50%',
      translate: '0 -50%',
      width: '1rem',
      height: '1rem',
      opacity: 0.5,
      pointerEvents: 'none',
    },
  }),
  searchInput: css({ paddingInlineStart: space(8) }),
  grow: css({ flex: '1 1 auto' }),
  // The chevron points onward, and down while the disclosure is open.
  details: css({
    '& > summary > svg:last-child': { transition: 'rotate var(--duration-fast)' },
    '& > summary > svg:last-child:dir(rtl)': { scale: '-1 1' },
    '&[open] > summary > svg:last-child': { rotate: '90deg' },
    '&[open] > summary > svg:last-child:dir(rtl)': { rotate: '-90deg' },
  }),
  status: css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(3) }),
  label: css({ fontSize: 'var(--text-sm)', fontWeight: 500 }),
  card: css({
    display: 'flex',
    flexWrap: 'wrap',
    gap: space(6),
    maxWidth: '48rem',
    margin: space(6),
    padding: space(2),
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-xl)',
    '& > [data-slot="sidebar"]': { flex: '0 1 14rem', height: 'auto', borderRadius: 'var(--radius-lg)' },
  }),
  cardBody: css({
    flex: '1 1 16rem',
    minWidth: 0,
    padding: space(2),
    '& > h1': { marginTop: 0 },
    '& > p': { color: 'var(--muted-foreground)' },
  }),
}

function pageHref(page: string) {
  return `?page=${encodeURIComponent(page)}`
}

function PanelIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
      <path d="M3.5 9.5h17" />
    </Icon>
  )
}

function InboxIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3.5 13.5 6 5h12l2.5 8.5V19h-17v-5.5Z" />
      <path d="M3.5 13.5h5l1 2h5l1-2h5" />
    </Icon>
  )
}

function ReceiptIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5.5 3.5h13v17l-3-2-3.5 2-3.5-2-3 2v-17Z" />
      <path d="M9 8.5h6M9 12h6" />
    </Icon>
  )
}

function UsersIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.5-3.5 3-5.5 6.5-5.5s6 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2 .5 3.2 2.5 3.5 5.5" />
    </Icon>
  )
}

function ChartIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3.5 20.5h17M7 16.5v-5M12 16.5v-10M17 16.5v-7" />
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

function FolderIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3.5 6.5a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-11Z" />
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

function UpDownIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m7.5 9 4.5-4.5L16.5 9M7.5 15l4.5 4.5 4.5-4.5" />
    </Icon>
  )
}

/** The bar at the top of the page: the trigger, a line and the page's title. */
function PageHeader(handle: Handle<{ title: string; children?: RemixNode }>) {
  return () => (
    <header mix={styles.header}>
      <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), sidebar.trigger()]} />
      <div mix={[separator({ orientation: 'vertical' }), styles.separator]} />
      <h1 mix={styles.title}>{handle.props.title}</h1>
      {handle.props.children}
    </header>
  )
}

/** Placeholder content for the page. */
function PageBody(handle: Handle<{ children?: RemixNode }>) {
  return () => (
    <div mix={styles.body}>
      {handle.props.children}
      <div mix={styles.tiles} aria-hidden="true">
        <div mix={styles.tile} />
        <div mix={styles.tile} />
        <div mix={styles.tile} />
      </div>
    </div>
  )
}

// The demo's own icons, drawn for RemixCN on Icon's 24 by 24 grid.

function DemoAudioIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M3 11v2M7 7v10M11 4v16M15 8v8M19 10v4" />
    </Icon>
  )
}

function DemoBadgeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M12 3.5 14.2 5l2.6-.1.9 2.5 2.1 1.6-.8 2.5.8 2.5-2.1 1.6-.9 2.5-2.6-.1L12 20.5 9.8 19l-2.6.1-.9-2.5-2.1-1.6.8-2.5-.8-2.5 2.1-1.6.9-2.5 2.6.1L12 3.5Z" />
      <path d="m9 12 2 2 4-4" />
    </Icon>
  )
}

function DemoBellIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15l1.5-2Z" />
      <path d="M10 20.5a2.2 2.2 0 0 0 4 0" />
    </Icon>
  )
}

function DemoBookIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M3.5 5.5c3-1 6-1 8.5 1v13c-2.5-2-5.5-2-8.5-1v-13Z" />
      <path d="M20.5 5.5c-3-1-6-1-8.5 1v13c2.5-2 5.5-2 8.5-1v-13Z" />
    </Icon>
  )
}

function DemoCardIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3 10h18M7 15h3" />
    </Icon>
  )
}

function DemoConsoleIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <rect x="3.5" y="4" width="17" height="16" rx="2" />
      <path d="m7.5 9.5 3 2.5-3 2.5M12.5 15h4" />
    </Icon>
  )
}

function DemoFolderIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M3.5 6.5a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-11Z" />
    </Icon>
  )
}

/** Points onward. Mirror it in right-to-left text. */
function DemoForwardIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Icon>
  )
}

function DemoFrameIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M8 3v18M16 3v18M3 8h18M3 16h18" />
    </Icon>
  )
}

/** Rows of a gallery, the logo of a made-up company. */
function DemoGalleryIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <rect x="4" y="9" width="16" height="6" rx="1.5" />
      <path d="M6 4.5h12M6 19.5h12" />
    </Icon>
  )
}

/** Points out of a door. Mirror it in right-to-left text. */
function DemoLogOutIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M9.5 20H5.5a1.5 1.5 0 0 1-1.5-1.5v-13A1.5 1.5 0 0 1 5.5 4h4" />
      <path d="M10 12h10M16 8l4 4-4 4" />
    </Icon>
  )
}

function DemoMapIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M3.5 6.5 9 4l6 2.5L20.5 4v13.5L15 20l-6-2.5-5.5 2.5v-13.5Z" />
      <path d="M9 4v13.5M15 6.5V20" />
    </Icon>
  )
}

function DemoPieIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5H12V3.5Z" />
      <path d="M15 3.8A8.5 8.5 0 0 1 20.2 9H15V3.8Z" />
    </Icon>
  )
}

function DemoPlusIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M12 5v14M5 12h14" />
    </Icon>
  )
}

function DemoRobotIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <rect x="4.5" y="8" width="15" height="11" rx="2" />
      <path d="M12 8V4.5M9.5 13v1.5M14.5 13v1.5M2.5 13h2M19.5 13h2" />
    </Icon>
  )
}

function DemoSlidersIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
      <circle cx="15" cy="7" r="2" />
      <circle cx="9" cy="17" r="2" />
    </Icon>
  )
}

function DemoSparkleIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M12 3.5c.6 4.2 2.3 5.9 6.5 6.5-4.2.6-5.9 2.3-6.5 6.5-.6-4.2-2.3-5.9-6.5-6.5 4.2-.6 5.9-2.3 6.5-6.5Z" />
      <path d="M18.5 15.5v4M16.5 17.5h4" />
    </Icon>
  )
}

function DemoTerminalIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="m5 7 5 5-5 5M12.5 17.5H19" />
    </Icon>
  )
}

function DemoTrashIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M4 6.5h16M9.5 6.5V4h5v2.5M6 6.5l1 13.5h10l1-13.5M10 10.5v6M14 10.5v6" />
    </Icon>
  )
}

/** Opens a list of choices. */
function DemoUpDownIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="m7.5 9 4.5-4.5L16.5 9M7.5 15l4.5 4.5 4.5-4.5" />
    </Icon>
  )
}

interface DemoTeam {
  name: string
  logo: (handle: Handle<IconProps>) => () => RemixNode
  plan: string
}

const square = {
  display: 'flex',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  aspectRatio: '1',
}

// shadcn's demo sizes its team and account menus with Radix's trigger-width variable, which Base UI doesn't set, so they
// take their 14rem minimum. These menus do the same while the window has room.
const fittedMenu = css({ minWidth: 'min(calc(var(--spacing) * 56), var(--available-width, 100%))' })

const teamStyles = {
  trigger: css({
    '&[aria-expanded="true"]': {
      backgroundColor: 'var(--sidebar-accent)',
      color: 'var(--sidebar-accent-foreground)',
    },
    '& > svg:last-child': { marginInlineStart: 'auto' },
  }),
  logo: css({
    ...square,
    width: 'calc(var(--spacing) * 8)',
    borderRadius: 'var(--radius-lg)',
    backgroundColor: 'var(--sidebar-primary)',
    color: 'var(--sidebar-primary-foreground)',
    '& > svg': { width: '1rem', height: '1rem' },
  }),
  team: css({
    display: 'grid',
    flex: '1 1 auto',
    minWidth: 0,
    textAlign: 'start',
    fontSize: 'var(--text-sm)',
    lineHeight: 1.25,
    '& > span': { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
    '& > span:first-child': { fontWeight: 500 },
    '& > span:last-child': { fontSize: 'var(--text-xs)' },
  }),
  heading: css({ color: 'var(--muted-foreground)', fontSize: 'var(--text-xs)' }),
  option: css({ gap: 'calc(var(--spacing) * 2)', padding: 'calc(var(--spacing) * 2)' }),
  mark: css({
    ...square,
    width: 'calc(var(--spacing) * 6)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-md)',
  }),
  add: css({ gap: 'calc(var(--spacing) * 2)', padding: 'calc(var(--spacing) * 2)' }),
  addMark: css({
    ...square,
    width: 'calc(var(--spacing) * 6)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-md)',
  }),
  addText: css({ color: 'var(--muted-foreground)', fontWeight: 500 }),
}

/** The team you work in, as a button that opens a menu to switch to another one. */
function DemoTeamSwitcher(handle: Handle<{ teams: DemoTeam[] }>) {
  let active = handle.props.teams[0]?.name

  return () => {
    let state = getSidebarContext(handle)
    let { teams } = handle.props
    let team = teams.find(({ name }) => name === active)
    if (!team) return null

    return (
      <ul mix={sidebar.menu()}>
        <li mix={sidebar.menuItem()}>
          <menu.Context>
            <button mix={[sidebar.menuButton({ size: 'lg' }), teamStyles.trigger, menu.trigger()]}>
              <span mix={teamStyles.logo}>
                <team.logo />
              </span>
              <span mix={teamStyles.team}>
                <span>{team.name}</span>
                <span>{team.plan}</span>
              </span>
              <DemoUpDownIcon />
            </button>
            <div
              mix={[
                menu.content({ align: 'start', side: state.isMobile ? 'bottom' : 'inline-end', sideOffset: 4 }),
                fittedMenu,
              ]}
            >
              <menu.RadioContext value={team.name}>
                <div
                  mix={[
                    menu.radioGroup(),
                    onMenuValueChange((event) => {
                      active = event.value
                      void handle.update()
                    }),
                  ]}
                >
                  <div mix={[menu.label(), teamStyles.heading]}>Teams</div>
                  {teams.map((option) => (
                    <button key={option.name} mix={[menu.radioItem({ value: option.name }), teamStyles.option]}>
                      <span mix={teamStyles.mark}>
                        <option.logo />
                      </span>
                      {option.name}
                    </button>
                  ))}
                </div>
              </menu.RadioContext>
              <hr mix={menu.separator()} />
              <button mix={[menu.item(), teamStyles.add]}>
                <span mix={teamStyles.addMark}>
                  <DemoPlusIcon />
                </span>
                <span mix={teamStyles.addText}>Add team</span>
              </button>
            </div>
          </menu.Context>
        </li>
      </ul>
    )
  }
}

interface DemoNavItem {
  title: string
  icon: (handle: Handle<IconProps>) => () => RemixNode
  /** Whether its pages show from the start. */
  isActive?: boolean
  items: Array<{ title: string; url: string }>
}

const navMainStyles = {
  // A native disclosure, so its pages open also before the script runs. The
  // chevron points onward, and down while it's open.
  section: css({
    '& > summary': { listStyle: 'none', '&::-webkit-details-marker': { display: 'none' } },
    '& > summary > svg:last-child': { marginInlineStart: 'auto', transition: 'rotate var(--duration-normal)' },
    '& > summary > svg:last-child:dir(rtl)': { scale: '-1 1' },
    '&[open] > summary > svg:last-child': { rotate: '90deg' },
    '&[open] > summary > svg:last-child:dir(rtl)': { rotate: '-90deg' },
  }),
}

/**
 * The app's sections, each a disclosure of its pages. While the sidebar is
 * collapsed to icons, a section's name shows in a tooltip.
 */
function DemoNavMain(handle: Handle<{ items: DemoNavItem[] }>) {
  return () => {
    return (
      <div mix={sidebar.group()}>
        <div id={`${handle.id}-platform`} mix={sidebar.groupLabel()}>
          Platform
        </div>
        <ul aria-labelledby={`${handle.id}-platform`} mix={sidebar.menu()}>
          {handle.props.items.map((item) => (
            <li key={item.title} mix={sidebar.menuItem()}>
              <sidebar.TooltipContext>
                <details open={item.isActive} mix={navMainStyles.section}>
                  <summary mix={[sidebar.menuButton(), tooltip.trigger({ describe: false })]}>
                    <item.icon />
                    <span>{item.title}</span>
                    <ChevronRightIcon />
                  </summary>
                  <ul mix={sidebar.menuSub()}>
                    {item.items.map((sub) => (
                      <li key={sub.title} mix={sidebar.menuSubItem()}>
                        <a href={sub.url} mix={sidebar.menuSubButton()}>
                          <span>{sub.title}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
                <tooltip.Portal>
                  <div mix={sidebar.tooltip()}>{item.title}</div>
                </tooltip.Portal>
              </sidebar.TooltipContext>
            </li>
          ))}
        </ul>
      </div>
    )
  }
}

interface DemoProject {
  name: string
  url: string
  icon: (handle: Handle<IconProps>) => () => RemixNode
}

const projectStyles = {
  // Hidden while the sidebar is collapsed to icons, on a wide screen with scripting.
  group: css({
    '@media (width >= 48rem) and (scripting: enabled)': {
      ':where([data-slot="sidebar"][data-collapsible="icon"]) &': { display: 'none' },
    },
  }),
  action: css({ '&[aria-expanded="true"]': { backgroundColor: 'var(--muted)' } }),
  item: css({ '& > svg:dir(rtl)': { scale: '-1 1' } }),
  more: css({ color: 'color-mix(in oklab, var(--sidebar-foreground) 70%, transparent)' }),
  // 12rem wide, as shadcn's demo's `w-48`, while the window has room.
  menu: css({ width: 'min(calc(var(--spacing) * 48), var(--available-width, 100%))' }),
}

/** The projects, each with a menu of actions beside it. */
function DemoNavProjects(handle: Handle<{ projects: DemoProject[] }>) {
  return () => {
    let state = getSidebarContext(handle)

    return (
      <div mix={[sidebar.group(), projectStyles.group]}>
        <div id={`${handle.id}-projects`} mix={sidebar.groupLabel()}>
          Projects
        </div>
        <ul aria-labelledby={`${handle.id}-projects`} mix={sidebar.menu()}>
          {handle.props.projects.map((project) => (
            <li key={project.name} mix={sidebar.menuItem()}>
              <a href={project.url} mix={sidebar.menuButton()}>
                <project.icon />
                <span>{project.name}</span>
              </a>
              <menu.Context>
                <button mix={[sidebar.menuAction({ showOnHover: true }), projectStyles.action, menu.trigger()]}>
                  <EllipsisIcon />
                  <span mix={hidden}>More for {project.name}</span>
                </button>
                <div
                  aria-label={project.name}
                  mix={[
                    menu.content({
                      side: state.isMobile ? 'bottom' : 'inline-end',
                      align: state.isMobile ? 'end' : 'start',
                    }),
                    projectStyles.menu,
                  ]}
                >
                  <a href={project.url} mix={menu.item()}>
                    <DemoFolderIcon />
                    <span>View Project</span>
                  </a>
                  <button mix={[menu.item(), projectStyles.item]}>
                    <DemoForwardIcon />
                    <span>Share Project</span>
                  </button>
                  <hr mix={menu.separator()} />
                  <button mix={menu.item({ variant: 'destructive' })}>
                    <DemoTrashIcon />
                    <span>Delete Project</span>
                  </button>
                </div>
              </menu.Context>
            </li>
          ))}
          <li mix={sidebar.menuItem()}>
            <button mix={[sidebar.menuButton(), projectStyles.more]}>
              <EllipsisIcon />
              <span>More</span>
            </button>
          </li>
        </ul>
      </div>
    )
  }
}

interface DemoUser {
  name: string
  email: string
  /** Shown in place of a photo, such as the person's initials. */
  initials: string
}

const userStyles = {
  trigger: css({
    '&[aria-expanded="true"]': { backgroundColor: 'var(--muted)' },
    '& > svg:last-child': { marginInlineStart: 'auto', width: '1rem', height: '1rem' },
  }),
  person: css({
    display: 'grid',
    flex: '1 1 auto',
    minWidth: 0,
    textAlign: 'start',
    fontSize: 'var(--text-sm)',
    lineHeight: 1.25,
    '& > span': { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
    '& > span:first-child': { fontWeight: 500 },
    '& > span:last-child': { fontSize: 'var(--text-xs)' },
  }),
  label: css({
    display: 'flex',
    alignItems: 'center',
    gap: 'calc(var(--spacing) * 2)',
    padding: 'calc(var(--spacing) * 1.5) calc(var(--spacing) * 1)',
    color: 'inherit',
    fontWeight: 400,
  }),
  avatar: css({ borderRadius: 'var(--radius-lg)', '& > *': { borderRadius: 'inherit' } }),
  logOut: css({ '& > svg:dir(rtl)': { scale: '-1 1' } }),
}

/** The person signed in, as a button that opens a menu of their account. */
function DemoNavUser(handle: Handle<{ user: DemoUser }>) {
  return () => {
    let state = getSidebarContext(handle)
    let { user } = handle.props

    return (
      <ul mix={sidebar.menu()}>
        <li mix={sidebar.menuItem()}>
          <menu.Context>
            <button mix={[sidebar.menuButton({ size: 'lg' }), userStyles.trigger, menu.trigger()]}>
              <span mix={[avatar(), userStyles.avatar]}>
                <span mix={avatar.fallback()}>{user.initials}</span>
              </span>
              <span mix={userStyles.person}>
                <span>{user.name}</span>
                <span>{user.email}</span>
              </span>
              <DemoUpDownIcon />
            </button>
            <div
              mix={[
                menu.content({ side: state.isMobile ? 'bottom' : 'inline-end', align: 'end', sideOffset: 4 }),
                fittedMenu,
              ]}
            >
              <div mix={menu.group()}>
                <div mix={[menu.label(), userStyles.label]}>
                  <span mix={[avatar(), userStyles.avatar]}>
                    <span mix={avatar.fallback()}>{user.initials}</span>
                  </span>
                  <span mix={userStyles.person}>
                    <span>{user.name}</span>
                    <span>{user.email}</span>
                  </span>
                </div>
              </div>
              <hr mix={menu.separator()} />
              <div mix={menu.group()}>
                <button mix={menu.item()}>
                  <DemoSparkleIcon />
                  Upgrade to Pro
                </button>
              </div>
              <hr mix={menu.separator()} />
              <div mix={menu.group()}>
                <button mix={menu.item()}>
                  <DemoBadgeIcon />
                  Account
                </button>
                <button mix={menu.item()}>
                  <DemoCardIcon />
                  Billing
                </button>
                <button mix={menu.item()}>
                  <DemoBellIcon />
                  Notifications
                </button>
              </div>
              <hr mix={menu.separator()} />
              <button mix={[menu.item(), userStyles.logOut]}>
                <DemoLogOutIcon />
                Log out
              </button>
            </div>
          </menu.Context>
        </li>
      </ul>
    )
  }
}

const demoData = {
  user: { name: 'shadcn', email: 'm@example.com', initials: 'CN' },
  teams: [
    { name: 'Acme Inc', logo: DemoGalleryIcon, plan: 'Enterprise' },
    { name: 'Acme Corp.', logo: DemoAudioIcon, plan: 'Startup' },
    { name: 'Evil Corp.', logo: DemoTerminalIcon, plan: 'Free' },
  ],
  navMain: [
    {
      title: 'Playground',
      icon: DemoConsoleIcon,
      isActive: true,
      items: [
        { title: 'History', url: '#' },
        { title: 'Starred', url: '#' },
        { title: 'Settings', url: '#' },
      ],
    },
    {
      title: 'Models',
      icon: DemoRobotIcon,
      items: [
        { title: 'Genesis', url: '#' },
        { title: 'Explorer', url: '#' },
        { title: 'Quantum', url: '#' },
      ],
    },
    {
      title: 'Documentation',
      icon: DemoBookIcon,
      items: [
        { title: 'Introduction', url: '#' },
        { title: 'Get Started', url: '#' },
        { title: 'Tutorials', url: '#' },
        { title: 'Changelog', url: '#' },
      ],
    },
    {
      title: 'Settings',
      icon: DemoSlidersIcon,
      items: [
        { title: 'General', url: '#' },
        { title: 'Team', url: '#' },
        { title: 'Billing', url: '#' },
        { title: 'Limits', url: '#' },
      ],
    },
  ],
  projects: [
    { name: 'Design Engineering', url: '#', icon: DemoFrameIcon },
    { name: 'Sales & Marketing', url: '#', icon: DemoPieIcon },
    { name: 'Travel', url: '#', icon: DemoMapIcon },
  ],
}

// The demo's page bar: 64px tall, 48px once the sidebar collapses to icons.
const demoStyles = {
  header: css({
    display: 'flex',
    flexShrink: 0,
    alignItems: 'center',
    gap: space(2),
    minHeight: space(16),
    paddingInline: space(4),
    transition: 'min-height var(--duration-normal) linear',
    '@media (width >= 48rem) and (scripting: enabled)': {
      ':where([data-slot="sidebar-wrapper"]:has(> [data-collapsible="icon"])) &': { minHeight: space(12) },
    },
  }),
  trigger: css({ marginInlineStart: space(-1) }),
}

/**
 * shadcn's sidebar demo: an app's sidebar that collapses to icons, whose
 * names then show in tooltips. A team switcher, the sections with their
 * pages, the projects with their actions, the account's menu, and the rail.
 */
export const SidebarDemo = clientEntry(import.meta.url, function SidebarDemo() {
  return () => (
    <sidebar.Context>
      <div mix={sidebar.wrapper()}>
        <Sidebar collapsible="icon">
          <div mix={sidebar.header()}>
            <DemoTeamSwitcher teams={demoData.teams} />
          </div>
          <div mix={sidebar.content()}>
            <nav aria-label="Main">
              <DemoNavMain items={demoData.navMain} />
              <DemoNavProjects projects={demoData.projects} />
            </nav>
          </div>
          <div mix={sidebar.footer()}>
            <DemoNavUser user={demoData.user} />
          </div>
          <button mix={sidebar.rail()} />
        </Sidebar>
        <main mix={sidebar.inset()}>
          <header mix={demoStyles.header}>
            <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), sidebar.trigger(), demoStyles.trigger]} />
          </header>
        </main>
      </div>
    </sidebar.Context>
  )
})

const docs = [
  { title: 'Getting Started', items: ['Installation', 'Project Structure'] },
  {
    title: 'Build Your Application',
    items: [
      'Routing',
      'Data Fetching',
      'Rendering',
      'Caching',
      'Styling',
      'Optimizing',
      'Configuring',
      'Testing',
      'Authentication',
      'Deploying',
      'Upgrading',
      'Examples',
    ],
  },
  {
    title: 'API Reference',
    items: ['Components', 'File Conventions', 'Functions', 'remix.config.ts Options', 'CLI', 'Edge Runtime'],
  },
  { title: 'Architecture', items: ['Accessibility', 'Fast Refresh', 'Remix Compiler', 'Supported Browsers'] },
]
const versions = ['1.0.1', '1.1.0-alpha', '2.0.0-beta1']
const slug = (title: string) => title.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-')

export interface SidebarDocsProps {
  /** The slug of the page on screen, such as `data-fetching`. */
  current?: string
  /** The documentation version on screen. */
  version?: string
  /** Whether the sidebar starts expanded on a wide screen (defaults to `true`). */
  defaultOpen?: boolean
}

/**
 * shadcn's sidebar example: documentation with a version switcher, a search
 * form and long groups of links. The sidebar slides off the screen.
 */
export const SidebarDocs = clientEntry(import.meta.url, function SidebarDocs(handle: Handle<SidebarDocsProps>) {
  return () => {
    let { current = 'data-fetching', version = versions[0]!, defaultOpen = true } = handle.props
    let title = docs.flatMap((group) => group.items).find((item) => slug(item) === current) ?? 'Documentation'
    let withVersion = (page: string, next = version) => `${pageHref(page)}&version=${encodeURIComponent(next)}`

    return (
      <sidebar.Context defaultOpen={defaultOpen}>
        <div mix={sidebar.wrapper()}>
          <Sidebar>
            <div mix={sidebar.header()}>
              <ul mix={sidebar.menu()}>
                <li mix={sidebar.menuItem()}>
                  <popover.Context>
                    <button type="button" mix={[sidebar.menuButton({ size: 'lg' }), popover.trigger()]}>
                      <span mix={styles.menuButtonText}>
                        <span>Documentation</span>
                        <span mix={styles.muted}>v{version}</span>
                      </span>
                      <UpDownIcon />
                    </button>
                    <popover.Portal>
                      <div aria-label="Versions" mix={[popover.content({ align: 'start' }), styles.versions]}>
                        {versions.map((option) => (
                          <a
                            href={withVersion(current, option)}
                            aria-current={option === version ? 'true' : undefined}
                            mix={styles.version}
                          >
                            v{option}
                            {option === version ? <CheckIcon /> : null}
                          </a>
                        ))}
                      </div>
                    </popover.Portal>
                  </popover.Context>
                </li>
              </ul>
              <form role="search" mix={styles.search}>
                <input type="hidden" name="page" value={current} />
                <input
                  type="search"
                  name="q"
                  aria-label="Search the docs"
                  placeholder="Search the docs…"
                  mix={[sidebar.input(), styles.searchInput]}
                />
                <SearchIcon />
              </form>
            </div>
            <div mix={sidebar.content()}>
              <nav aria-label="Documentation">
                {docs.map((group) => (
                  <div key={group.title} mix={sidebar.group()}>
                    <div id={`docs-${slug(group.title)}`} mix={sidebar.groupLabel()}>
                      {group.title}
                    </div>
                    <div mix={sidebar.groupContent()}>
                      <ul aria-labelledby={`docs-${slug(group.title)}`} mix={sidebar.menu()}>
                        {group.items.map((item) => (
                          <li key={item} mix={sidebar.menuItem()}>
                            <a
                              href={withVersion(slug(item))}
                              data-rmx-prefetch="intent"
                              mix={sidebar.menuButton({ isActive: slug(item) === current })}
                            >
                              {item}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </nav>
            </div>
            <button mix={sidebar.rail()} />
          </Sidebar>
          <main mix={sidebar.inset()}>
            <PageHeader title={title} />
            <PageBody>
              <p>
                Version {version}. Show or hide the sidebar with the button above, a click on its edge, or Ctrl+B (⌘B on
                a Mac).
              </p>
            </PageBody>
          </main>
        </div>
      </sidebar.Context>
    )
  }
})

const mainNav = [
  { page: 'inbox', title: 'Inbox', icon: InboxIcon, badge: '24' },
  { page: 'invoices', title: 'Invoices', icon: ReceiptIcon },
  { page: 'customers', title: 'Customers', icon: UsersIcon },
  { page: 'reports', title: 'Reports', icon: ChartIcon },
]
const settingsPages = ['General', 'Team', 'Billing', 'Limits']

/**
 * A native disclosure as a menu item: the <summary> takes the menu button's
 * look, and its label shows in a tooltip while the sidebar is collapsed to
 * icons, as the menu's other rows' labels do.
 */
function DisclosureItem(handle: Handle<{ title: string; open?: boolean; icon: RemixNode; children?: RemixNode }>) {
  return () => {
    let { title, open = false, icon, children } = handle.props

    return (
      <li mix={sidebar.menuItem()}>
        <sidebar.TooltipContext>
          <details open={open} mix={styles.details}>
            <summary mix={[sidebar.menuButton(), tooltip.trigger({ describe: false })]}>
              {icon}
              <span mix={styles.grow}>{title}</span>
              <ChevronRightIcon />
            </summary>
            {children}
          </details>
          <tooltip.Portal>
            <div mix={sidebar.tooltip()}>{title}</div>
          </tooltip.Portal>
        </sidebar.TooltipContext>
      </li>
    )
  }
}

export interface SidebarIconsProps {
  /** The page on screen, such as `invoices` or `settings/billing`. */
  current?: string
  /** Whether the sidebar starts expanded on a wide screen (defaults to `true`). */
  defaultOpen?: boolean
}

/**
 * An app's sidebar that collapses to icons, whose labels then show in
 * tooltips: a badge, a submenu in a native disclosure, projects you add and
 * remove with actions beside their rows, and the account in the footer.
 */
export const SidebarIcons = clientEntry(import.meta.url, function SidebarIcons(handle: Handle<SidebarIconsProps>) {
  let projects = ['Atlas', 'Borealis', 'Cygnus']
  let status = ''
  let list: HTMLElement | null = null

  // The first free number from the list's next place on, so every name stays unique.
  function nextName() {
    let number = projects.length + 1
    while (projects.includes(`Project ${number}`)) number++
    return `Project ${number}`
  }

  async function addProject() {
    let name = nextName()
    projects = [...projects, name]
    status = `Added ${name}.`
    await handle.update()
  }

  // The row that took the removed one's place, else the one before it, else the add button, gets focus.
  async function removeProject(index: number) {
    let name = projects[index]
    projects = projects.filter((_, at) => at !== index)
    status = `Removed ${name}.`
    await handle.update()
    let rows = list?.querySelectorAll<HTMLElement>('[data-sidebar="menu-button"]') ?? []
    let next =
      rows[Math.min(index, rows.length - 1)] ??
      list?.closest('[data-slot="sidebar-group"]')?.querySelector<HTMLElement>('[data-slot="sidebar-group-action"]')
    next?.focus()
  }

  return () => {
    let { current = 'inbox', defaultOpen = true } = handle.props
    let title =
      mainNav.find((item) => item.page === current)?.title ??
      settingsPages.find((page) => `settings/${slug(page)}` === current) ??
      projects.find((project) => `projects/${slug(project)}` === current) ??
      'Inbox'

    return (
      <sidebar.Context defaultOpen={defaultOpen}>
        <div mix={sidebar.wrapper()}>
          <Sidebar collapsible="icon">
            <div mix={sidebar.header()}>
              <ul mix={sidebar.menu()}>
                <li mix={sidebar.menuItem()}>
                  <sidebar.TooltipContext>
                    <a
                      href={pageHref('inbox')}
                      data-rmx-prefetch="intent"
                      mix={[sidebar.menuButton({ size: 'lg' }), tooltip.trigger({ describe: false })]}
                    >
                      <span mix={avatar()}>
                        <span mix={avatar.fallback()}>NB</span>
                      </span>
                      <span mix={styles.menuButtonText}>
                        <span>Northwind Billing</span>
                        <span mix={styles.muted}>Team plan</span>
                      </span>
                    </a>
                    <tooltip.Portal>
                      <div mix={sidebar.tooltip()}>Northwind Billing</div>
                    </tooltip.Portal>
                  </sidebar.TooltipContext>
                </li>
              </ul>
            </div>
            <div mix={sidebar.content()}>
              <nav aria-label="Main">
                <div mix={sidebar.group()}>
                  <div id="northwind-platform" mix={sidebar.groupLabel()}>
                    Platform
                  </div>
                  <ul aria-labelledby="northwind-platform" mix={sidebar.menu()}>
                    {mainNav.map((item) => (
                      <li key={item.page} mix={sidebar.menuItem()}>
                        <sidebar.TooltipContext>
                          <a
                            href={pageHref(item.page)}
                            data-rmx-prefetch="intent"
                            mix={[
                              sidebar.menuButton({ isActive: item.page === current }),
                              tooltip.trigger({ describe: false }),
                            ]}
                          >
                            <item.icon />
                            <span>{item.title}</span>
                          </a>
                          <tooltip.Portal>
                            <div mix={sidebar.tooltip()}>{item.title}</div>
                          </tooltip.Portal>
                        </sidebar.TooltipContext>
                        {item.badge ? (
                          <div mix={sidebar.menuBadge()}>
                            {item.badge}
                            <span mix={hidden}> unread</span>
                          </div>
                        ) : null}
                      </li>
                    ))}
                    <DisclosureItem title="Settings" icon={<SettingsIcon />} open={current.startsWith('settings/')}>
                      <ul mix={sidebar.menuSub()}>
                        {settingsPages.map((page) => (
                          <li key={page} mix={sidebar.menuSubItem()}>
                            <a
                              href={pageHref(`settings/${slug(page)}`)}
                              data-rmx-prefetch="intent"
                              mix={sidebar.menuSubButton({ isActive: current === `settings/${slug(page)}` })}
                            >
                              {page}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </DisclosureItem>
                  </ul>
                </div>
                <div mix={sidebar.group()}>
                  <div id="northwind-projects" mix={sidebar.groupLabel()}>
                    Projects
                  </div>
                  <button mix={[sidebar.groupAction(), on('click', () => void addProject())]}>
                    <PlusIcon />
                    <span mix={hidden}>Add project</span>
                  </button>
                  <ul aria-labelledby="northwind-projects" mix={[sidebar.menu(), ref((node) => (list = node))]}>
                    {projects.map((project, index) => (
                      <li key={project} mix={sidebar.menuItem()}>
                        <sidebar.TooltipContext>
                          <a
                            href={pageHref(`projects/${slug(project)}`)}
                            data-rmx-prefetch="intent"
                            mix={[
                              sidebar.menuButton({ isActive: current === `projects/${slug(project)}` }),
                              tooltip.trigger({ describe: false }),
                            ]}
                          >
                            <FolderIcon />
                            <span>{project}</span>
                          </a>
                          <tooltip.Portal>
                            <div mix={sidebar.tooltip()}>{project}</div>
                          </tooltip.Portal>
                        </sidebar.TooltipContext>
                        <button
                          mix={[
                            sidebar.menuAction({ showOnHover: true }),
                            on('click', () => void removeProject(index)),
                          ]}
                        >
                          <EllipsisIcon />
                          <span mix={hidden}>Remove {project}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </nav>
              <p role="status" mix={hidden}>
                {status}
              </p>
            </div>
            <div mix={sidebar.footer()}>
              <ul mix={sidebar.menu()}>
                <li mix={sidebar.menuItem()}>
                  <sidebar.TooltipContext>
                    <a
                      href={pageHref('account')}
                      data-rmx-prefetch="intent"
                      mix={[sidebar.menuButton({ size: 'lg' }), tooltip.trigger({ describe: false })]}
                    >
                      <span mix={avatar()}>
                        <span mix={avatar.fallback()}>MC</span>
                      </span>
                      <span mix={styles.menuButtonText}>
                        <span>Mia Chen</span>
                        <span mix={styles.muted}>mia.chen@northwind.example</span>
                      </span>
                    </a>
                    <tooltip.Portal>
                      <div mix={sidebar.tooltip()}>Mia Chen</div>
                    </tooltip.Portal>
                  </sidebar.TooltipContext>
                </li>
              </ul>
            </div>
            <button mix={sidebar.rail()} />
          </Sidebar>
          <main mix={sidebar.inset()}>
            <PageHeader title={title} />
            <PageBody>
              <p>
                Collapse the sidebar to icons with the button or Ctrl+B. Each icon then shows its label in a tooltip.
              </p>
            </PageBody>
          </main>
        </div>
      </sidebar.Context>
    )
  }
})

/** A short menu for the variant examples. */
function ShortMenu(handle: Handle<{ current: string; label: string }>) {
  return () => (
    <div mix={sidebar.group()}>
      <div mix={sidebar.groupLabel()}>{handle.props.label}</div>
      <div mix={sidebar.groupContent()}>
        <ul mix={sidebar.menu()}>
          {mainNav.map((item) => (
            <li key={item.page} mix={sidebar.menuItem()}>
              <sidebar.TooltipContext>
                <a
                  href={pageHref(item.page)}
                  data-rmx-prefetch="intent"
                  mix={[
                    sidebar.menuButton({ isActive: item.page === handle.props.current }),
                    tooltip.trigger({ describe: false }),
                  ]}
                >
                  <item.icon />
                  <span>{item.title}</span>
                </a>
                <tooltip.Portal>
                  <div mix={sidebar.tooltip()}>{item.title}</div>
                </tooltip.Portal>
              </sidebar.TooltipContext>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** A floating sidebar on the right, which collapses to icons. */
export const SidebarFloatingRight = clientEntry(
  import.meta.url,
  function SidebarFloatingRight(handle: Handle<{ current?: string }>) {
    return () => {
      let { current = 'inbox' } = handle.props
      return (
        <sidebar.Context>
          <div mix={sidebar.wrapper()}>
            <main mix={sidebar.inset()}>
              <PageHeader title="Floating on the right" />
              <PageBody>
                <p>
                  The sidebar floats on the right edge and collapses to icons. On a narrow screen its sheet opens from
                  the right.
                </p>
              </PageBody>
            </main>
            <Sidebar side="right" variant="floating" collapsible="icon">
              <div mix={sidebar.content()}>
                <nav aria-label="Main">
                  <ShortMenu current={current} label="Billing" />
                </nav>
              </div>
              <button mix={sidebar.rail()} />
            </Sidebar>
          </div>
        </sidebar.Context>
      )
    }
  },
)

/** The inset variant: the page sits in a rounded panel beside the sidebar. */
export const SidebarInsetLayout = clientEntry(
  import.meta.url,
  function SidebarInsetLayout(handle: Handle<{ current?: string }>) {
    return () => {
      let { current = 'invoices' } = handle.props
      return (
        <sidebar.Context>
          <div mix={sidebar.wrapper()}>
            <Sidebar variant="inset">
              <div mix={sidebar.header()}>
                <ul mix={sidebar.menu()}>
                  <li mix={sidebar.menuItem()}>
                    <a href={pageHref('inbox')} data-rmx-prefetch="intent" mix={sidebar.menuButton({ size: 'lg' })}>
                      <PanelIcon />
                      <span>Northwind Billing</span>
                    </a>
                  </li>
                </ul>
              </div>
              <div mix={sidebar.content()}>
                <nav aria-label="Main">
                  <ShortMenu current={current} label="Billing" />
                </nav>
              </div>
              <hr mix={sidebar.separator()} />
              <div mix={sidebar.footer()}>
                <ul mix={sidebar.menu()}>
                  <li mix={sidebar.menuItem()}>
                    <a
                      href={pageHref('settings/general')}
                      data-rmx-prefetch="intent"
                      mix={sidebar.menuButton({ size: 'sm' })}
                    >
                      <SettingsIcon />
                      <span>Settings</span>
                    </a>
                  </li>
                </ul>
              </div>
            </Sidebar>
            <main mix={sidebar.inset()}>
              <PageHeader title="Inset" />
              <PageBody>
                <p>
                  The page sits in a rounded panel. Collapsed, the sidebar slides away and the panel takes the room.
                </p>
              </PageBody>
            </main>
          </div>
        </sidebar.Context>
      )
    }
  },
)

/**
 * A sidebar you control: a switch in the page shows and hides it, the
 * page says what changed it last, and the keyboard shortcut is off. It's
 * 20rem wide. The Context saves the state in its cookie once the page renders
 * a change it asked for, never one the switch makes.
 */
export const SidebarControlled = clientEntry(
  import.meta.url,
  function SidebarControlled(handle: Handle<{ current?: string; defaultOpen?: boolean }>) {
    let open = handle.props.defaultOpen ?? true
    let reason: SidebarChangeReason | 'switch' | undefined

    return () => {
      let { current = 'reports' } = handle.props
      return (
        <sidebar.Context open={open} keyboardShortcut={false}>
          <div
            style={{ '--sidebar-width': '20rem' }}
            mix={[
              sidebar.wrapper(),
              onSidebarChange((event) => {
                open = event.open
                reason = event.reason
                void handle.update()
              }),
            ]}
          >
            <Sidebar>
              <div mix={sidebar.content()}>
                <nav aria-label="Main">
                  <ShortMenu current={current} label="Billing" />
                </nav>
              </div>
              <button mix={sidebar.rail()} />
            </Sidebar>
            <main mix={sidebar.inset()}>
              <PageHeader title="Controlled">
                <span mix={styles.status}>
                  <input
                    type="checkbox"
                    role="switch"
                    id="sidebar-controlled-switch"
                    checked={open}
                    mix={[
                      switchControl(),
                      on('change', (event) => {
                        open = event.currentTarget.checked
                        reason = 'switch'
                        void handle.update()
                      }),
                    ]}
                  />
                  <label for="sidebar-controlled-switch" mix={styles.label}>
                    Show sidebar
                  </label>
                </span>
              </PageHeader>
              <PageBody>
                <p role="status">
                  The sidebar is {open ? 'expanded' : 'collapsed'}
                  {reason ? `, changed by ${reason}` : ''}. Ctrl+B does nothing here: the shortcut is off.
                </p>
              </PageBody>
            </main>
          </div>
        </sidebar.Context>
      )
    }
  },
)

const settingsNav = ['Profile', 'Billing', 'Notifications', 'Security']

/**
 * A sidebar that never collapses, as a settings page's navigation inside a
 * card, with a group whose items still load.
 */
export const SidebarSettings = clientEntry(
  import.meta.url,
  function SidebarSettings(handle: Handle<{ current?: string }>) {
    return () => {
      let { current = 'profile' } = handle.props
      let title = settingsNav.find((item) => slug(item) === current) ?? 'Profile'
      return (
        <sidebar.Context>
          <div mix={sidebar.wrapper()}>
            <div mix={styles.card}>
              <Sidebar collapsible="none" aria-label="Settings">
                <div mix={sidebar.content()}>
                  <div mix={sidebar.group()}>
                    <div mix={sidebar.groupLabel()}>Account</div>
                    <ul mix={sidebar.menu()}>
                      {settingsNav.map((item) => (
                        <li key={item} mix={sidebar.menuItem()}>
                          <a
                            href={pageHref(slug(item))}
                            data-rmx-prefetch="intent"
                            mix={sidebar.menuButton({ isActive: slug(item) === current })}
                          >
                            {item}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div mix={sidebar.group()}>
                    <div id="settings-teams" mix={sidebar.groupLabel()}>
                      Teams
                    </div>
                    <ul aria-labelledby="settings-teams" aria-busy="true" mix={sidebar.menu()}>
                      {[0, 1, 2].map((index) => (
                        <li key={index} mix={sidebar.menuItem()}>
                          <div mix={sidebar.menuSkeleton()}>
                            <div mix={sidebar.menuSkeletonIcon()} />
                            <div mix={sidebar.menuSkeletonText()} />
                          </div>
                        </li>
                      ))}
                    </ul>
                    <p mix={hidden}>Loading teams</p>
                  </div>
                </div>
              </Sidebar>
              <div mix={styles.cardBody}>
                <h1 mix={styles.title}>{title}</h1>
                <p>
                  A sidebar that never collapses keeps its width, also on a narrow screen, so it sits beside the content
                  until the card wraps.
                </p>
              </div>
            </div>
          </div>
        </sidebar.Context>
      )
    }
  },
)
