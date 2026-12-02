// RemixCN Sidebar 06: https://janhesters.github.io/remixcn/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { EllipsisIcon } from '#remixcn/lib/icons.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  dropdownMenuTrigger,
} from '#remixcn/ui/dropdown-menu.tsx'
import {
  getSidebarContext,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '#remixcn/ui/sidebar.tsx'

export interface NavMainItem {
  title: string
  url: string
  items?: Array<{ title: string; url: string }>
}

const styles = {
  trigger: css({
    '& > svg': { marginInlineStart: 'auto' },
    '&[aria-expanded="true"]': { backgroundColor: 'var(--muted)' },
  }),
  menu: css({ minWidth: '14rem', borderRadius: 'var(--radius-lg)' }),
}

/**
 * Each section as a button that opens a menu of its pages: beside the
 * sidebar on a wide screen, and below the button in the narrow screen's sheet.
 */
export function NavMain(handle: Handle<{ items: NavMainItem[] }>) {
  return () => {
    let sidebar = getSidebarContext(handle)

    return (
      <SidebarGroup>
        <nav aria-label="Documentation">
          <SidebarMenu>
            {handle.props.items.map((item) => (
              <SidebarMenuItem key={item.title}>
                <DropdownMenu>
                  <SidebarMenuButton mix={[styles.trigger, dropdownMenuTrigger()]}>
                    {item.title}
                    <EllipsisIcon />
                  </SidebarMenuButton>
                  {item.items?.length ? (
                    <DropdownMenuContent
                      side={sidebar.isMobile ? 'bottom' : 'inline-end'}
                      align={sidebar.isMobile ? 'end' : 'start'}
                      aria-label={item.title}
                      mix={styles.menu}
                    >
                      {item.items.map((sub) => (
                        <DropdownMenuLinkItem key={sub.title} href={sub.url}>
                          {sub.title}
                        </DropdownMenuLinkItem>
                      ))}
                    </DropdownMenuContent>
                  ) : null}
                </DropdownMenu>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </nav>
      </SidebarGroup>
    )
  }
}
