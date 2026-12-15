// RemixCN Sidebar 16: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { Handle, RemixNode } from 'remix/component'

import type { IconProps } from '#remixcn/lib/icons.tsx'
import { sidebar } from '#remixcn/ui/sidebar.tsx'
import type { SidebarProps } from '#remixcn/ui/sidebar.tsx'

export interface NavSecondaryItem {
  title: string
  url: string
  icon: (handle: Handle<IconProps>) => () => RemixNode
}

/** Smaller links, such as Support and Feedback. Pass `mix` to place the group, such as at the sidebar's foot. */
export function NavSecondary(handle: Handle<{ items: NavSecondaryItem[]; mix?: SidebarProps['mix'] }>) {
  return () => (
    <div mix={[sidebar.group(), handle.props.mix]}>
      <div mix={sidebar.groupContent()}>
        <ul aria-label="Help" mix={sidebar.menu()}>
          {handle.props.items.map((item) => (
            <li key={item.title} mix={sidebar.menuItem()}>
              <a href={item.url} mix={sidebar.menuButton({ size: 'sm' })}>
                <item.icon />
                <span>{item.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
