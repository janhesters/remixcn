// RemixCN Sidebar 10: https://janhesters.github.io/remixcn/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { Handle, RemixNode } from 'remix/component'

import type { IconProps } from '#remixcn/lib/icons.tsx'
import { SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem } from '#remixcn/ui/sidebar.tsx'

export interface NavItem {
  title: string
  url: string
  icon: (handle: Handle<IconProps>) => () => RemixNode
  /** Marks the current page. */
  isActive?: boolean
  /** A count at the row's end, such as unread messages. */
  badge?: string
}

/** The app's main places, such as Search, Home and Inbox. */
export function NavMain(handle: Handle<{ items: NavItem[] }>) {
  return () => (
    <SidebarMenu aria-label="Main">
      {handle.props.items.map((item) => (
        <SidebarMenuItem key={item.title}>
          <SidebarMenuButton href={item.url} isActive={item.isActive}>
            <item.icon />
            <span>{item.title}</span>
          </SidebarMenuButton>
          {item.badge ? <SidebarMenuBadge>{item.badge}</SidebarMenuBadge> : null}
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  )
}
