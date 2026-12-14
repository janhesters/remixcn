// RemixCN Sidebar 09: https://remixcn.com/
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
} from '#remixcn/components/blocks/sidebar-09/icons.tsx'

export interface User {
  name: string
  email: string
  /** Shown in place of a photo, such as the person's initials. */
  initials: string
}

const wide = '@media (width >= 48rem)'

const styles = {
  // In the column of icons, the button is the avatar alone. In the narrow sheet it's a whole row, as shadcn's is.
  trigger: css({
    [wide]: {
      width: 'calc(var(--spacing) * 8)',
      height: 'calc(var(--spacing) * 8)',
      minHeight: 0,
      padding: 0,
      whiteSpace: 'nowrap',
    },
    '&[aria-expanded="true"]': {
      backgroundColor: 'var(--sidebar-accent)',
      color: 'var(--sidebar-accent-foreground)',
    },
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
    // shadcn's text-xs keeps its own 16px line under the row's leading-tight.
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
  logOut: css({ '& > svg:dir(rtl)': { scale: '-1 1' } }),
  avatar: css({ borderRadius: 'var(--radius-lg)' }),
  // A rule of its own, so it comes after the fallback's round one, which the avatar's would render before.
  fallback: css({ borderRadius: 'inherit' }),
  menu: css({ minWidth: '14rem', borderRadius: 'var(--radius-lg)' }),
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
              <span mix={[avatar(), styles.avatar]}>
                <span mix={[avatar.fallback(), styles.fallback]}>{user.initials}</span>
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
                  <span mix={[avatar(), styles.avatar]}>
                    <span mix={[avatar.fallback(), styles.fallback]}>{user.initials}</span>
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
