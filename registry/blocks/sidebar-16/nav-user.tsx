// RemixCN Sidebar 16: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { avatar } from '#remixcn/ui/avatar.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  dropdownMenuTrigger,
} from '#remixcn/ui/dropdown-menu.tsx'
import { getSidebarContext, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '#remixcn/ui/sidebar.tsx'

import {
  BadgeIcon,
  BellIcon,
  CardIcon,
  LogOutIcon,
  SparkleIcon,
  UpDownIcon,
} from '#remixcn/components/blocks/sidebar-16/icons.tsx'

export interface User {
  name: string
  email: string
  /** Shown in place of a photo, such as the person's initials. */
  initials: string
}

const styles = {
  trigger: css({
    '&[aria-expanded="true"]': { backgroundColor: 'var(--muted)', color: 'var(--foreground)' },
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
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    fontWeight: 400,
  }),
  logOut: css({ '& > svg:dir(rtl)': { scale: '-1 1' } }),
  // As wide as its row, and at least 14rem, as Base's menu is, within the room beside it.
  menu: css({
    minWidth: 'min(max(var(--anchor-width, 0px), 14rem), var(--available-width, calc(100% - 10px)))',
    borderRadius: 'var(--radius-lg)',
  }),
}

/** The person signed in, as a button that opens a menu of their account. */
export function NavUser(handle: Handle<{ user: User }>) {
  return () => {
    let sidebar = getSidebarContext(handle)
    let { user } = handle.props

    return (
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <SidebarMenuButton size="lg" mix={[styles.trigger, dropdownMenuTrigger()]}>
              <span mix={avatar()}>
                <span mix={avatar.fallback()}>{user.initials}</span>
              </span>
              <span mix={styles.person}>
                <span>{user.name}</span>
                <span>{user.email}</span>
              </span>
              <UpDownIcon />
            </SidebarMenuButton>
            <DropdownMenuContent
              side={sidebar.isMobile ? 'bottom' : 'inline-end'}
              align="end"
              sideOffset={4}
              mix={styles.menu}
            >
              <DropdownMenuGroup>
                <DropdownMenuLabel mix={styles.label}>
                  <span mix={avatar()}>
                    <span mix={avatar.fallback()}>{user.initials}</span>
                  </span>
                  <span mix={styles.person}>
                    <span>{user.name}</span>
                    <span>{user.email}</span>
                  </span>
                </DropdownMenuLabel>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <SparkleIcon />
                  Upgrade to Pro
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <BadgeIcon />
                  Account
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <CardIcon />
                  Billing
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <BellIcon />
                  Notifications
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem mix={styles.logOut}>
                <LogOutIcon />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    )
  }
}
