// RemixCN Sidebar 15: https://janhesters.github.io/remixcn/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import type { CivilDate } from '#remixcn/lib/civil-date.ts'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from '#remixcn/ui/sidebar.tsx'
import type { SidebarProps } from '#remixcn/ui/sidebar.tsx'

import { Calendars } from '#remixcn/components/blocks/sidebar-15/calendars.tsx'
import { DatePicker } from '#remixcn/components/blocks/sidebar-15/date-picker.tsx'
import { PlusIcon } from '#remixcn/components/blocks/sidebar-15/icons.tsx'
import { NavUser } from '#remixcn/components/blocks/sidebar-15/nav-user.tsx'

// Sample data. A real app reads it from its server.
const data = {
  user: { name: 'Alex Morgan', email: 'alex@example.com', initials: 'AM' },
  calendars: [
    { name: 'My Calendars', items: ['Personal', 'Work', 'Family'] },
    { name: 'Favorites', items: ['Holidays', 'Birthdays'] },
    { name: 'Other', items: ['Travel', 'Reminders', 'Deadlines'] },
  ],
}

const styles = {
  header: css({
    justifyContent: 'center',
    minHeight: 'calc(var(--spacing) * 16)',
    borderBottom: '1px solid var(--sidebar-border)',
  }),
  separator: css({ marginInline: 0 }),
  // It stays in view while the page scrolls, and shows only from 64rem.
  sidebar: css({
    position: 'sticky',
    insetBlockStart: 0,
    display: 'none',
    height: '100svh',
    borderInlineStart: '1px solid var(--sidebar-border)',
    '@media (width >= 64rem)': { display: 'flex' },
  }),
}

/** The right sidebar, which doesn't collapse: the account, a month to pick a day in, and lists of calendars. */
export function SidebarRight(handle: Handle<SidebarProps & { today?: CivilDate }>) {
  return () => {
    let { today, mix, ...props } = handle.props

    return (
      <Sidebar collapsible="none" {...props} mix={[styles.sidebar, mix]}>
        <SidebarHeader mix={styles.header}>
          <NavUser user={data.user} />
        </SidebarHeader>
        <SidebarContent>
          <DatePicker today={today} />
          <SidebarSeparator mix={styles.separator} />
          <Calendars calendars={data.calendars} />
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <PlusIcon />
                <span>New Calendar</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
    )
  }
}
