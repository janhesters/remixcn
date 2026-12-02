// RemixCN Sidebar 15: https://janhesters.github.io/remixcn/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { Handle } from 'remix/component'

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from '#remixcn/ui/sidebar.tsx'
import type { SidebarProps } from '#remixcn/ui/sidebar.tsx'

import type { NavItem } from '#remixcn/components/blocks/sidebar-15/nav-main.tsx'

/** Links to the rest of the app, such as Calendar and Settings. Pass `mix` to place the group, such as at the sidebar's foot. */
export function NavSecondary(handle: Handle<{ items: NavItem[]; mix?: SidebarProps['mix'] }>) {
  return () => (
    <SidebarGroup mix={handle.props.mix}>
      <SidebarGroupContent>
        <SidebarMenu aria-label="More">
          {handle.props.items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton href={item.url}>
                <item.icon />
                <span>{item.title}</span>
              </SidebarMenuButton>
              {item.badge ? <SidebarMenuBadge>{item.badge}</SidebarMenuBadge> : null}
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
