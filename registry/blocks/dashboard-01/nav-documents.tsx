// RemixCN Dashboard 01: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { EllipsisIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLinkItem,
  DropdownMenuSeparator,
  dropdownMenuTrigger,
} from '#remixcn/ui/dropdown-menu.tsx'
import {
  getSidebarContext,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
} from '#remixcn/ui/sidebar.tsx'

import { FolderIcon, ShareIcon, TrashIcon } from '#remixcn/components/blocks/dashboard-01/icons.tsx'

export interface DocumentLink {
  name: string
  url: string
  icon: (handle: Handle<IconProps>) => () => RemixNode
}

const styles = {
  // Hidden while the sidebar is collapsed to icons, on a wide screen with scripting.
  group: css({
    '@media (width >= 48rem) and (scripting: enabled)': {
      ':where([data-slot="sidebar"][data-collapsible="icon"]) &': { display: 'none' },
    },
  }),
  action: css({ '&[aria-expanded="true"]': { backgroundColor: 'var(--muted)' } }),
  hidden: css(visuallyHidden),
  menu: css({ minWidth: '8rem' }),
  more: css({ color: 'color-mix(in oklab, var(--sidebar-foreground) 70%, transparent)' }),
}

/** The documents, each with a menu of actions beside it. */
export function NavDocuments(handle: Handle<{ items: DocumentLink[] }>) {
  return () => {
    let sidebar = getSidebarContext(handle)

    return (
      <SidebarGroup mix={styles.group}>
        <SidebarGroupLabel id="nav-documents">Documents</SidebarGroupLabel>
        <SidebarMenu aria-labelledby="nav-documents">
          {handle.props.items.map((item) => (
            <SidebarMenuItem key={item.name}>
              <SidebarMenuButton href={item.url}>
                <item.icon />
                <span>{item.name}</span>
              </SidebarMenuButton>
              <DropdownMenu>
                <SidebarMenuAction showOnHover mix={[styles.action, dropdownMenuTrigger()]}>
                  <EllipsisIcon />
                  <span mix={styles.hidden}>More for {item.name}</span>
                </SidebarMenuAction>
                <DropdownMenuContent
                  side={sidebar.isMobile ? 'bottom' : 'inline-end'}
                  align={sidebar.isMobile ? 'end' : 'start'}
                  aria-label={item.name}
                  mix={styles.menu}
                >
                  <DropdownMenuLinkItem href={item.url}>
                    <FolderIcon />
                    <span>Open</span>
                  </DropdownMenuLinkItem>
                  <DropdownMenuItem>
                    <ShareIcon />
                    <span>Share</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive">
                    <TrashIcon />
                    <span>Delete</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          ))}
          <SidebarMenuItem>
            <SidebarMenuButton mix={styles.more}>
              <EllipsisIcon />
              <span>More</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    )
  }
}
