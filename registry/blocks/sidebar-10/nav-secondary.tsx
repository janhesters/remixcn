// RemixCN Sidebar 10: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { Handle } from 'remix/component'

import { sidebar } from '#remixcn/ui/sidebar.tsx'
import type { SidebarProps } from '#remixcn/ui/sidebar.tsx'

import type { NavItem } from '#remixcn/components/blocks/sidebar-10/nav-main.tsx'

/** Links to the rest of the app, such as Calendar and Settings. Pass `mix` to place the group, such as at the sidebar's foot. */
export function NavSecondary(handle: Handle<{ items: NavItem[]; mix?: SidebarProps['mix'] }>) {
  return () => (
    <div mix={[sidebar.group(), handle.props.mix]}>
      <div mix={sidebar.groupContent()}>
        <ul aria-label="More" mix={sidebar.menu()}>
          {handle.props.items.map((item) => (
            <li key={item.title} mix={sidebar.menuItem()}>
              <a href={item.url} mix={sidebar.menuButton()}>
                <item.icon />
                <span>{item.title}</span>
              </a>
              {item.badge ? <div mix={sidebar.menuBadge()}>{item.badge}</div> : null}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
