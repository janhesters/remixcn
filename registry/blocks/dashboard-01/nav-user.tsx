// RemixCN Dashboard 01: https://remixcn.com/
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
  CreditCardIcon,
  DotsVerticalIcon,
  LogoutIcon,
  NotificationIcon,
  UserCircleIcon,
} from '#remixcn/components/blocks/dashboard-01/icons.tsx'

export interface User {
  name: string
  email: string
  /** The URL of the person's photo. */
  avatar?: string
  /** Shown while the photo loads, if it fails or without one, such as the person's initials. */
  initials: string
}

const styles = {
  trigger: css({
    '&[aria-expanded="true"]': { backgroundColor: 'var(--muted)' },
    '& > svg:last-child': { marginInlineStart: 'auto', width: '1rem', height: '1rem' },
  }),
  avatar: css({ borderRadius: 'var(--radius-lg)' }),
  // The initials take the avatar's corners, as Sidebar 09's do.
  fallback: css({ borderRadius: 'inherit' }),
  // The trigger's photo in grays, as in shadcn.
  gray: css({ filter: 'grayscale(1)' }),
  person: css({
    display: 'grid',
    flex: '1 1 auto',
    minWidth: 0,
    textAlign: 'start',
    fontSize: 'var(--text-sm)',
    lineHeight: 1.25,
    '& > span': { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
    '& > span:first-child': { fontWeight: 500 },
    '& > span:last-child': { fontSize: 'var(--text-xs)', color: 'var(--muted-foreground)' },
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
              <span mix={[avatar(), styles.avatar, styles.gray]}>
                {user.avatar ? <img src={user.avatar} alt="" mix={avatar.image()} /> : null}
                <span mix={[avatar.fallback(), styles.fallback]}>{user.initials}</span>
              </span>
              <span mix={styles.person}>
                <span>{user.name}</span>
                <span>{user.email}</span>
              </span>
              <DotsVerticalIcon />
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
                    {user.avatar ? <img src={user.avatar} alt="" mix={avatar.image()} /> : null}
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
                  <UserCircleIcon />
                  Account
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <CreditCardIcon />
                  Billing
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <NotificationIcon />
                  Notifications
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem mix={styles.logOut}>
                <LogoutIcon />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    )
  }
}
