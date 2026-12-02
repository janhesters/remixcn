// RemixCN Sidebar 16: https://janhesters.github.io/remixcn/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { Handle, RemixNode } from 'remix/component'

import type { IconProps } from '#remixcn/lib/icons.tsx'
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '#remixcn/ui/sidebar.tsx'
import type { SidebarProps } from '#remixcn/ui/sidebar.tsx'

export interface NavSecondaryItem {
  title: string
  url: string
  icon: (handle: Handle<IconProps>) => () => RemixNode
}

/** Smaller links, such as Support and Feedback. Pass `mix` to place the group, such as at the sidebar's foot. */
export function NavSecondary(handle: Handle<{ items: NavSecondaryItem[]; mix?: SidebarProps['mix'] }>) {
  return () => (
    <SidebarGroup mix={handle.props.mix}>
      <SidebarGroupContent>
        <SidebarMenu aria-label="Help">
          {handle.props.items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton size="sm" href={item.url}>
                <item.icon />
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
