// RemixCN Sidebar 10: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { EllipsisIcon } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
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

import { ExternalIcon, LinkIcon, StarOffIcon, TrashIcon } from '#remixcn/components/blocks/sidebar-10/icons.tsx'

export interface Favorite {
  name: string
  url: string
  /** A symbol before the name, which screen readers skip. */
  emoji: string
}

const styles = {
  // One line each, cut short as shadcn's are: the link's title and its name keep the whole page name.
  link: css({ '& > span:last-child': { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }),
  action: css({ '&[aria-expanded="true"]': { backgroundColor: 'var(--muted)' } }),
  menu: css({ width: '14rem', borderRadius: 'var(--radius-lg)', '& svg': { color: 'var(--muted-foreground)' } }),
  more: css({ color: 'color-mix(in oklab, var(--sidebar-foreground) 70%, transparent)' }),
  hidden: css(visuallyHidden),
}

/** The pages you marked, each with a menu of actions. */
export function NavFavorites(handle: Handle<{ favorites: Favorite[] }>) {
  return () => {
    let sidebar = getSidebarContext(handle)

    return (
      <SidebarGroup>
        <SidebarGroupLabel id="nav-favorites">Favorites</SidebarGroupLabel>
        <SidebarMenu aria-labelledby="nav-favorites">
          {handle.props.favorites.map((item) => (
            <SidebarMenuItem key={item.name}>
              <SidebarMenuButton href={item.url} title={item.name} mix={styles.link}>
                <span aria-hidden="true">{item.emoji}</span>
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
                  <DropdownMenuGroup>
                    <DropdownMenuItem>
                      <StarOffIcon />
                      <span>Remove from Favorites</span>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem>
                      <LinkIcon />
                      <span>Copy Link</span>
                    </DropdownMenuItem>
                    <DropdownMenuLinkItem href={item.url} target="_blank" rel="noopener">
                      <ExternalIcon />
                      <span>Open in New Tab</span>
                    </DropdownMenuLinkItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <TrashIcon />
                      <span>Delete</span>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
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
