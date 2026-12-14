// RemixCN Sidebar 15: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { ChevronRightIcon, EllipsisIcon } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  sidebarMenuActionVariants,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '#remixcn/ui/sidebar.tsx'

import { PlusIcon } from '#remixcn/components/blocks/sidebar-15/icons.tsx'

export interface Workspace {
  name: string
  /** A symbol before the name, which screen readers skip. */
  emoji: string
  pages: Array<{ name: string; emoji: string }>
}

// The collapsible sits between the row and its parts, so the row keeps room
// for the add button, and both buttons show while the row is hovered or
// focused, as the sidebar does for the actions of a row.
const reveal = {
  '@media (width >= 48rem) and (hover: hover)': {
    ':where([data-slot="sidebar-menu-item"]:is(:hover, :focus-within)) &': { opacity: 1 },
  },
}

const styles = {
  row: css({ paddingInlineEnd: 'calc(var(--spacing) * 8)' }),
  // It covers the workspace's symbol, and points down while the pages show.
  toggle: css({
    ...reveal,
    insetInlineStart: 'calc(var(--spacing) * 2)',
    insetInlineEnd: 'auto',
    backgroundColor: 'var(--sidebar-accent)',
    color: 'var(--sidebar-accent-foreground)',
    '& > svg': { transition: 'rotate var(--duration-fast) var(--ease-in-out)' },
    '& > svg:dir(rtl)': { scale: '-1 1' },
    '&[aria-expanded="true"] > svg': { rotate: '90deg' },
    '&[aria-expanded="true"] > svg:dir(rtl)': { rotate: '-90deg' },
  }),
  add: css(reveal),
  more: css({ color: 'color-mix(in oklab, var(--sidebar-foreground) 70%, transparent)' }),
  hidden: css(visuallyHidden),
}

/** Workspaces whose pages open under them, each with a button that adds a page. */
export function NavWorkspaces(handle: Handle<{ workspaces: Workspace[] }>) {
  return () => (
    <SidebarGroup>
      <SidebarGroupLabel id="nav-workspaces">Workspaces</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu aria-labelledby="nav-workspaces">
          {handle.props.workspaces.map((workspace) => (
            <SidebarMenuItem key={workspace.name}>
              <collapsible.Context>
                <div data-slot="collapsible">
                  <SidebarMenuButton href="#" mix={styles.row}>
                    <span aria-hidden="true">{workspace.emoji}</span>
                    <span>{workspace.name}</span>
                  </SidebarMenuButton>
                  <button
                    mix={[sidebarMenuActionVariants({ showOnHover: true }), styles.toggle, collapsible.trigger()]}
                  >
                    <ChevronRightIcon />
                    <span mix={styles.hidden}>{workspace.name} pages</span>
                  </button>
                  <SidebarMenuAction showOnHover mix={styles.add}>
                    <PlusIcon />
                    <span mix={styles.hidden}>Add a page to {workspace.name}</span>
                  </SidebarMenuAction>
                  <div mix={collapsible.panel()}>
                    <SidebarMenuSub>
                      {workspace.pages.map((page) => (
                        <SidebarMenuSubItem key={page.name}>
                          <SidebarMenuSubButton href="#">
                            <span aria-hidden="true">{page.emoji}</span>
                            <span>{page.name}</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </div>
                </div>
              </collapsible.Context>
            </SidebarMenuItem>
          ))}
          <SidebarMenuItem>
            <SidebarMenuButton mix={styles.more}>
              <EllipsisIcon />
              <span>More</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
