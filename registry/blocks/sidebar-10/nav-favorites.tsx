// RemixCN Sidebar 10: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { EllipsisIcon } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { menu } from '#remixcn/ui/dropdown-menu.tsx'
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
              <menu.Context>
                <SidebarMenuAction showOnHover mix={[styles.action, menu.trigger()]}>
                  <EllipsisIcon />
                  <span mix={styles.hidden}>More for {item.name}</span>
                </SidebarMenuAction>
                <div
                  aria-label={item.name}
                  mix={[
                    menu.content({
                      side: sidebar.isMobile ? 'bottom' : 'inline-end',
                      align: sidebar.isMobile ? 'end' : 'start',
                    }),
                    styles.menu,
                  ]}
                >
                  <div mix={menu.group()}>
                    <button mix={menu.item()}>
                      <StarOffIcon />
                      <span>Remove from Favorites</span>
                    </button>
                  </div>
                  <hr mix={menu.separator()} />
                  <div mix={menu.group()}>
                    <button mix={menu.item()}>
                      <LinkIcon />
                      <span>Copy Link</span>
                    </button>
                    <a href={item.url} target="_blank" rel="noopener" mix={menu.item()}>
                      <ExternalIcon />
                      <span>Open in New Tab</span>
                    </a>
                    <hr mix={menu.separator()} />
                    <button mix={menu.item()}>
                      <TrashIcon />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </menu.Context>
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
