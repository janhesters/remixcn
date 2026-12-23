// RemixCN Sidebar 07: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import type { IconProps } from '#remixcn/lib/icons.tsx'
import { menu } from '#remixcn/ui/dropdown-menu.tsx'
import { getSidebarContext, sidebar } from '#remixcn/ui/sidebar.tsx'

import { PlusIcon, UpDownIcon } from '#remixcn/components/blocks/sidebar-07/icons.tsx'

export interface Team {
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

const styles = {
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
  // As wide as its row, or as its text from the icon rail, within the room beside it.
  menu: css({
    width: 'max-content',
    minWidth: 'min(max(var(--anchor-width, 0px), 8rem), var(--available-width, calc(100% - 10px)))',
  }),
  heading: css({ color: 'var(--muted-foreground)', fontSize: 'var(--text-xs)' }),
  // Each team and Add team are actions, 40px tall with their mark.
  option: css({ gap: 'calc(var(--spacing) * 2)', padding: 'calc(var(--spacing) * 2)' }),
  mark: css({
    ...square,
    width: 'calc(var(--spacing) * 6)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-md)',
  }),
  addText: css({ color: 'var(--muted-foreground)', fontWeight: 500 }),
}

/** The team you work in, as a button that opens a menu to switch to another one. */
export function TeamSwitcher(handle: Handle<{ teams: Team[] }>) {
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
            <button mix={[sidebar.menuButton({ size: 'lg' }), styles.trigger, menu.trigger()]}>
              <span mix={styles.logo}>
                <team.logo />
              </span>
              <span mix={styles.team}>
                <span>{team.name}</span>
                <span>{team.plan}</span>
              </span>
              <UpDownIcon />
            </button>
            <div
              mix={[
                menu.content({ align: 'start', side: state.isMobile ? 'bottom' : 'inline-end', sideOffset: 4 }),
                styles.menu,
              ]}
            >
              <div mix={menu.group()}>
                <div mix={[menu.label(), styles.heading]}>Teams</div>
                {teams.map((option, index) => (
                  <button
                    key={option.name}
                    mix={[
                      menu.item(),
                      styles.option,
                      on('click', () => {
                        active = option.name
                        void handle.update()
                      }),
                    ]}
                  >
                    <span mix={styles.mark}>
                      <option.logo />
                    </span>
                    {option.name}
                    <span mix={menu.shortcut()}>⌘{index + 1}</span>
                  </button>
                ))}
              </div>
              <hr mix={menu.separator()} />
              <div mix={menu.group()}>
                <button mix={[menu.item(), styles.option]}>
                  <span mix={styles.mark}>
                    <PlusIcon />
                  </span>
                  <span mix={styles.addText}>Add team</span>
                </button>
              </div>
            </div>
          </menu.Context>
        </li>
      </ul>
    )
  }
}
