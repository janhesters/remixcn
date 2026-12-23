// RemixCN Sidebar examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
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
    minWidth: 0,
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
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M3 9h18" />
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

function ReceiptIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
      <path d="M14 8H8" />
      <path d="M16 12H8" />
      <path d="M13 16H8" />
    </Icon>
  )
}

function UsersIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </Icon>
  )
}

function ChartIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path d="M18 17V9" />
      <path d="M13 17V5" />
      <path d="M8 17v-3" />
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

function UpDownIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m7 15 5 5 5-5" />
      <path d="m7 9 5-5 5 5" />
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

// The demo's icons: the Lucide icons shadcn's demo names, on Icon's 24 by 24 grid.

function DemoAudioIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M2 10v3" />
      <path d="M6 6v11" />
      <path d="M10 3v18" />
      <path d="M14 8v7" />
      <path d="M18 5v13" />
      <path d="M22 10v3" />
    </Icon>
  )
}

function DemoBadgeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
      <path d="m9 12 2 2 4-4" />
    </Icon>
  )
}

function DemoBellIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M10.268 21a2 2 0 0 0 3.464 0" />
      <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
    </Icon>
  )
}

function DemoBookIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M12 7v14" />
      <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
    </Icon>
  )
}

function DemoCardIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </Icon>
  )
}

function DemoConsoleIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="m7 11 2-2-2-2" />
      <path d="M11 13h4" />
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
    </Icon>
  )
}

function DemoFolderIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
    </Icon>
  )
}

function DemoForwardIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <polyline points="15 17 20 12 15 7" />
      <path d="M4 18v-2a4 4 0 0 1 4-4h12" />
    </Icon>
  )
}

function DemoFrameIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <line x1="22" x2="2" y1="6" y2="6" />
      <line x1="22" x2="2" y1="18" y2="18" />
      <line x1="6" x2="6" y1="2" y2="22" />
      <line x1="18" x2="18" y1="2" y2="22" />
    </Icon>
  )
}

/** Rows of a gallery, the logo of a made-up company. */
function DemoGalleryIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M7 2h10" />
      <path d="M5 6h14" />
      <rect width="18" height="12" x="3" y="10" rx="2" />
    </Icon>
  )
}

/** Points out of a door. Mirror it in right-to-left text. */
function DemoLogOutIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" x2="9" y1="12" y2="12" />
    </Icon>
  )
}

function DemoMapIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
      <path d="M15 5.764v15" />
      <path d="M9 3.236v15" />
    </Icon>
  )
}

function DemoPieIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" />
      <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
    </Icon>
  )
}

function DemoPlusIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </Icon>
  )
}

function DemoRobotIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M12 8V4H8" />
      <rect width="16" height="12" x="4" y="8" rx="2" />
      <path d="M2 14h2" />
      <path d="M20 14h2" />
      <path d="M15 13v2" />
      <path d="M9 13v2" />
    </Icon>
  )
}

function DemoSlidersIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M20 7h-9" />
      <path d="M14 17H5" />
      <circle cx="17" cy="17" r="3" />
      <circle cx="7" cy="7" r="3" />
    </Icon>
  )
}

function DemoSparkleIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
      <path d="M20 3v4" />
      <path d="M22 5h-4" />
      <path d="M4 17v2" />
      <path d="M5 18H3" />
    </Icon>
  )
}

function DemoCommandIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
    </Icon>
  )
}

function DemoTrashIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
      <line x1="10" x2="10" y1="11" y2="17" />
      <line x1="14" x2="14" y1="11" y2="17" />
    </Icon>
  )
}

/** Opens a list of choices. */
function DemoUpDownIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="m7 15 5 5 5-5" />
      <path d="m7 9 5-5 5 5" />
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
const fittedMenu = css({
  width: 'fit-content',
  minWidth: 'min(calc(var(--spacing) * 56), var(--available-width, 100%))',
})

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
    '& > span:last-child': { fontSize: 'var(--text-xs)', lineHeight: 'var(--text-xs--line-height)' },
  }),
  heading: css({ color: 'var(--muted-foreground)', fontSize: 'var(--text-xs)' }),
  // The picked team shows in the trigger, so its shortcut takes the check's place, as in shadcn's menu.
  option: css({
    gap: 'calc(var(--spacing) * 2)',
    padding: 'calc(var(--spacing) * 2)',
    '&[aria-checked="true"]::after': { display: 'none' },
  }),
  mark: css({
    ...square,
    width: 'calc(var(--spacing) * 6)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-md)',
    '& > svg': { width: '0.875rem', height: '0.875rem' },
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
                  {teams.map((option, index) => (
                    <button
                      key={option.name}
                      mix={[menu.radioItem({ value: option.name, closeOnClick: true }), teamStyles.option]}
                    >
                      <span mix={teamStyles.mark}>
                        <option.logo />
                      </span>
                      {option.name}
                      {/* As in shadcn's demo, a label only: your app binds the key. */}
                      <span mix={menu.shortcut()}>⌘{index + 1}</span>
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

/** The words the demo's parts add around your data. */
interface DemoWords {
  platform: string
  projects: string
  viewProject: string
  shareProject: string
  deleteProject: string
  /** The name of a project's actions, such as "More for Travel". */
  moreFor: (project: string) => string
  more: string
  upgradeToPro: string
  account: string
  billing: string
  notifications: string
  logOut: string
}

const demoWords: DemoWords = {
  platform: 'Platform',
  projects: 'Projects',
  viewProject: 'View Project',
  shareProject: 'Share Project',
  deleteProject: 'Delete Project',
  moreFor: (project) => `More for ${project}`,
  more: 'More',
  upgradeToPro: 'Upgrade to Pro',
  account: 'Account',
  billing: 'Billing',
  notifications: 'Notifications',
  logOut: 'Log out',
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
function DemoNavMain(handle: Handle<{ items: DemoNavItem[]; words?: DemoWords }>) {
  return () => {
    let { items, words = demoWords } = handle.props

    return (
      <div mix={sidebar.group()}>
        <div id={`${handle.id}-platform`} mix={sidebar.groupLabel()}>
          {words.platform}
        </div>
        <ul aria-labelledby={`${handle.id}-platform`} mix={sidebar.menu()}>
          {items.map((item, index) => (
            <li key={index} mix={sidebar.menuItem()}>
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
function DemoNavProjects(handle: Handle<{ projects: DemoProject[]; words?: DemoWords }>) {
  return () => {
    let state = getSidebarContext(handle)
    let { projects, words = demoWords } = handle.props

    return (
      <div mix={[sidebar.group(), projectStyles.group]}>
        <div id={`${handle.id}-projects`} mix={sidebar.groupLabel()}>
          {words.projects}
        </div>
        <ul aria-labelledby={`${handle.id}-projects`} mix={sidebar.menu()}>
          {projects.map((project, index) => (
            <li key={index} mix={sidebar.menuItem()}>
              <a href={project.url} mix={sidebar.menuButton()}>
                <project.icon />
                <span>{project.name}</span>
              </a>
              <menu.Context>
                <button mix={[sidebar.menuAction({ showOnHover: true }), projectStyles.action, menu.trigger()]}>
                  <EllipsisIcon />
                  <span mix={hidden}>{words.moreFor(project.name)}</span>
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
                    <span>{words.viewProject}</span>
                  </a>
                  <button mix={[menu.item(), projectStyles.item]}>
                    <DemoForwardIcon />
                    <span>{words.shareProject}</span>
                  </button>
                  <hr mix={menu.separator()} />
                  <button mix={menu.item({ variant: 'destructive' })}>
                    <DemoTrashIcon />
                    <span>{words.deleteProject}</span>
                  </button>
                </div>
              </menu.Context>
            </li>
          ))}
          <li mix={sidebar.menuItem()}>
            <button mix={[sidebar.menuButton(), projectStyles.more]}>
              <EllipsisIcon />
              <span>{words.more}</span>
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
    '& > span:last-child': { fontSize: 'var(--text-xs)', lineHeight: 'var(--text-xs--line-height)' },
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
function DemoNavUser(handle: Handle<{ user: DemoUser; words?: DemoWords }>) {
  return () => {
    let state = getSidebarContext(handle)
    let { user, words = demoWords } = handle.props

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
                  {words.upgradeToPro}
                </button>
              </div>
              <hr mix={menu.separator()} />
              <div mix={menu.group()}>
                <button mix={menu.item()}>
                  <DemoBadgeIcon />
                  {words.account}
                </button>
                <button mix={menu.item()}>
                  <DemoCardIcon />
                  {words.billing}
                </button>
                <button mix={menu.item()}>
                  <DemoBellIcon />
                  {words.notifications}
                </button>
              </div>
              <hr mix={menu.separator()} />
              <button mix={[menu.item(), userStyles.logOut]}>
                <DemoLogOutIcon />
                {words.logOut}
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
    { name: 'Evil Corp.', logo: DemoCommandIcon, plan: 'Free' },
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

interface DemoTranslation {
  toggle: string
  navigation: string
  team: string
  plan: string
  words: DemoWords
  navMain: DemoNavItem[]
  projects: DemoProject[]
}

const demoTranslations: Record<'ar' | 'he' | 'en', DemoTranslation> = {
  ar: {
    toggle: 'تبديل الشريط الجانبي',
    navigation: 'الرئيسية',
    team: 'شركة أكمي',
    plan: 'المؤسسة',
    words: {
      platform: 'المنصة',
      projects: 'المشاريع',
      viewProject: 'عرض المشروع',
      shareProject: 'مشاركة المشروع',
      deleteProject: 'حذف المشروع',
      moreFor: (project) => `المزيد عن ${project}`,
      more: 'المزيد',
      upgradeToPro: 'ترقية إلى Pro',
      account: 'الحساب',
      billing: 'الفوترة',
      notifications: 'الإشعارات',
      logOut: 'تسجيل الخروج',
    },
    navMain: [
      {
        title: 'ملعب',
        icon: DemoConsoleIcon,
        isActive: true,
        items: [
          { title: 'السجل', url: '#' },
          { title: 'المميز', url: '#' },
          { title: 'الإعدادات', url: '#' },
        ],
      },
      {
        title: 'النماذج',
        icon: DemoRobotIcon,
        items: [
          { title: 'جينيسيس', url: '#' },
          { title: 'إكسبلورر', url: '#' },
          { title: 'كوانتوم', url: '#' },
        ],
      },
      {
        title: 'التوثيق',
        icon: DemoBookIcon,
        items: [
          { title: 'مقدمة', url: '#' },
          { title: 'ابدأ', url: '#' },
          { title: 'الدروس', url: '#' },
          { title: 'سجل التغييرات', url: '#' },
        ],
      },
      {
        title: 'الإعدادات',
        icon: DemoSlidersIcon,
        items: [
          { title: 'عام', url: '#' },
          { title: 'الفريق', url: '#' },
          { title: 'الفوترة', url: '#' },
          { title: 'الحدود', url: '#' },
        ],
      },
    ],
    projects: [
      { name: 'هندسة التصميم', url: '#', icon: DemoFrameIcon },
      { name: 'المبيعات والتسويق', url: '#', icon: DemoPieIcon },
      { name: 'السفر', url: '#', icon: DemoMapIcon },
    ],
  },
  he: {
    toggle: 'הצג או הסתר את סרגל הצד',
    navigation: 'ראשי',
    team: 'אקמי בע״מ',
    plan: 'ארגוני',
    words: {
      platform: 'פלטפורמה',
      projects: 'פרויקטים',
      viewProject: 'הצג פרויקט',
      shareProject: 'שתף פרויקט',
      deleteProject: 'מחק פרויקט',
      moreFor: (project) => `עוד עבור ${project}`,
      more: 'עוד',
      upgradeToPro: 'שדרג ל-Pro',
      account: 'חשבון',
      billing: 'חיוב',
      notifications: 'התראות',
      logOut: 'התנתק',
    },
    navMain: [
      {
        title: 'מגרש משחקים',
        icon: DemoConsoleIcon,
        isActive: true,
        items: [
          { title: 'היסטוריה', url: '#' },
          { title: 'מועדפים', url: '#' },
          { title: 'הגדרות', url: '#' },
        ],
      },
      {
        title: 'מודלים',
        icon: DemoRobotIcon,
        items: [
          { title: "ג'נסיס", url: '#' },
          { title: 'אקספלורר', url: '#' },
          { title: 'קוונטום', url: '#' },
        ],
      },
      {
        title: 'תיעוד',
        icon: DemoBookIcon,
        items: [
          { title: 'מבוא', url: '#' },
          { title: 'התחל', url: '#' },
          { title: 'מדריכים', url: '#' },
          { title: 'יומן שינויים', url: '#' },
        ],
      },
      {
        title: 'הגדרות',
        icon: DemoSlidersIcon,
        items: [
          { title: 'כללי', url: '#' },
          { title: 'צוות', url: '#' },
          { title: 'חיוב', url: '#' },
          { title: 'מגבלות', url: '#' },
        ],
      },
    ],
    projects: [
      { name: 'הנדסת עיצוב', url: '#', icon: DemoFrameIcon },
      { name: 'מכירות ושיווק', url: '#', icon: DemoPieIcon },
      { name: 'נסיעות', url: '#', icon: DemoMapIcon },
    ],
  },
  en: {
    toggle: 'Toggle Sidebar',
    navigation: 'Main',
    team: 'Acme Inc',
    plan: 'Enterprise',
    words: demoWords,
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
  },
}

/**
 * shadcn's sidebar in right-to-left text, in Arabic or Hebrew: a floating
 * sidebar on the right, whose submenus and menus open to the left. In
 * English, it reads left to right and sits on the left.
 */
export const SidebarRtl = clientEntry(
  import.meta.url,
  function SidebarRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    return () => {
      let { language = 'ar' } = handle.props
      let text = demoTranslations[language]

      return (
        <sidebar.Context>
          <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={sidebar.wrapper()}>
            <Sidebar collapsible="icon" variant="floating" side={language === 'en' ? 'left' : 'right'}>
              <div mix={sidebar.header()}>
                <ul mix={sidebar.menu()}>
                  <li mix={sidebar.menuItem()}>
                    <a href="#" mix={sidebar.menuButton({ size: 'lg' })}>
                      <span mix={teamStyles.logo}>
                        <DemoGalleryIcon />
                      </span>
                      <span mix={teamStyles.team}>
                        <span>{text.team}</span>
                        <span>{text.plan}</span>
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
              <div mix={sidebar.content()}>
                <nav aria-label={text.navigation}>
                  <DemoNavMain items={text.navMain} words={text.words} />
                  <DemoNavProjects projects={text.projects} words={text.words} />
                </nav>
              </div>
              <div mix={sidebar.footer()}>
                <DemoNavUser user={demoData.user} words={text.words} />
              </div>
              <button aria-label={text.toggle} mix={sidebar.rail()} />
            </Sidebar>
            <main mix={sidebar.inset()}>
              <header mix={demoStyles.header}>
                <button
                  aria-label={text.toggle}
                  mix={[button({ variant: 'ghost', size: 'icon-sm' }), sidebar.trigger(), demoStyles.trigger]}
                />
              </header>
            </main>
          </div>
        </sidebar.Context>
      )
    }
  },
)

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
