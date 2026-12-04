// RemixCN Sidebar 15: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { ChevronDownIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  dropdownMenuTrigger,
} from '#remixcn/ui/dropdown-menu.tsx'
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '#remixcn/ui/sidebar.tsx'

import { PlusIcon } from '#remixcn/components/blocks/sidebar-15/icons.tsx'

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
  // As wide as the team's name, not the sidebar.
  trigger: css({
    width: 'fit-content',
    maxWidth: '100%',
    paddingInline: 'calc(var(--spacing) * 1.5)',
    '&[aria-expanded="true"]': { backgroundColor: 'var(--muted)', color: 'var(--foreground)' },
    '& > svg:last-child': { opacity: 0.5 },
  }),
  logo: css({
    ...square,
    width: 'calc(var(--spacing) * 5)',
    borderRadius: 'var(--radius-md)',
    backgroundColor: 'var(--sidebar-primary)',
    color: 'var(--sidebar-primary-foreground)',
    '& > svg': { width: '0.75rem', height: '0.75rem' },
  }),
  team: css({ overflow: 'hidden', fontWeight: 500, textOverflow: 'ellipsis', whiteSpace: 'nowrap' }),
  menu: css({ width: '16rem', borderRadius: 'var(--radius-lg)' }),
  heading: css({ color: 'var(--muted-foreground)', fontSize: 'var(--text-xs)' }),
  option: css({ gap: 'calc(var(--spacing) * 2)', padding: 'calc(var(--spacing) * 2)' }),
  mark: css({
    ...square,
    width: 'calc(var(--spacing) * 6)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-xs)',
  }),
  add: css({ gap: 'calc(var(--spacing) * 2)', padding: 'calc(var(--spacing) * 2)' }),
  addMark: css({
    ...square,
    width: 'calc(var(--spacing) * 6)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-md)',
    backgroundColor: 'var(--background)',
  }),
  addText: css({ color: 'var(--muted-foreground)', fontWeight: 500 }),
}

/** The team you work in, as a button that opens a menu to switch to another one. */
export function TeamSwitcher(handle: Handle<{ teams: Team[] }>) {
  let active = handle.props.teams[0]?.name

  return () => {
    let { teams } = handle.props
    let team = teams.find(({ name }) => name === active)
    if (!team) return null

    return (
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <SidebarMenuButton mix={[styles.trigger, dropdownMenuTrigger()]}>
              <span mix={styles.logo}>
                <team.logo />
              </span>
              <span mix={styles.team}>{team.name}</span>
              <ChevronDownIcon />
            </SidebarMenuButton>
            <DropdownMenuContent align="start" side="bottom" sideOffset={4} mix={styles.menu}>
              <DropdownMenuGroup>
                <DropdownMenuLabel mix={styles.heading}>Teams</DropdownMenuLabel>
                {teams.map((option, index) => (
                  <DropdownMenuItem
                    key={option.name}
                    mix={[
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
                    <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem mix={styles.add}>
                  <span mix={styles.addMark}>
                    <PlusIcon />
                  </span>
                  <span mix={styles.addText}>Add team</span>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    )
  }
}
