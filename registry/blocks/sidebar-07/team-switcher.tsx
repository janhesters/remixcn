// RemixCN Sidebar 07: https://janhesters.github.io/remixcn/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import type { IconProps } from '#remixcn/lib/icons.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  dropdownMenuTrigger,
  dropdownMenuValueChangeType,
} from '#remixcn/ui/dropdown-menu.tsx'
import { getSidebarContext, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '#remixcn/ui/sidebar.tsx'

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
export function TeamSwitcher(handle: Handle<{ teams: Team[] }>) {
  let active = handle.props.teams[0]?.name

  return () => {
    let sidebar = getSidebarContext(handle)
    let { teams } = handle.props
    let team = teams.find(({ name }) => name === active)
    if (!team) return null

    return (
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <SidebarMenuButton size="lg" mix={[styles.trigger, dropdownMenuTrigger()]}>
              <span mix={styles.logo}>
                <team.logo />
              </span>
              <span mix={styles.team}>
                <span>{team.name}</span>
                <span>{team.plan}</span>
              </span>
              <UpDownIcon />
            </SidebarMenuButton>
            <DropdownMenuContent align="start" side={sidebar.isMobile ? 'bottom' : 'inline-end'} sideOffset={4}>
              <DropdownMenuRadioGroup
                value={team.name}
                mix={on(dropdownMenuValueChangeType, (event) => {
                  active = event.value
                  void handle.update()
                })}
              >
                <DropdownMenuLabel mix={styles.heading}>Teams</DropdownMenuLabel>
                {teams.map((option) => (
                  <DropdownMenuRadioItem key={option.name} value={option.name} mix={styles.option}>
                    <span mix={styles.mark}>
                      <option.logo />
                    </span>
                    {option.name}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem mix={styles.add}>
                <span mix={styles.addMark}>
                  <PlusIcon />
                </span>
                <span mix={styles.addText}>Add team</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    )
  }
}
