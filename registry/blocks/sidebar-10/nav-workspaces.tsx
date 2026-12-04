// RemixCN Sidebar 10: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { ChevronRightIcon, EllipsisIcon } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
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

import { PlusIcon } from '#remixcn/components/blocks/sidebar-10/icons.tsx'

export interface Workspace {
  name: string
  /** A symbol before the name, which screen readers skip. */
  emoji: string
  pages: Array<{ name: string; emoji: string }>
}

const styles = {
  // A native disclosure, so its pages open also before the script runs. Its
  // summary covers the workspace's symbol: hidden until the row is hovered
  // or focused where a pointer hovers, and always there elsewhere.
  section: css({
    '& > summary': {
      insetInlineStart: 'calc(var(--spacing) * 2)',
      insetInlineEnd: 'auto',
      listStyle: 'none',
      backgroundColor: 'var(--sidebar-accent)',
      color: 'var(--sidebar-accent-foreground)',
      '&::-webkit-details-marker': { display: 'none' },
      '& > svg': { transition: 'rotate var(--duration-normal)' },
      '& > svg:dir(rtl)': { scale: '-1 1' },
      '@media (width >= 48rem) and (hover: hover)': {
        opacity: 0,
        ':where([data-slot="sidebar-menu-item"]:is(:hover, :focus-within)) &': { opacity: 1 },
      },
    },
    '&[open] > summary > svg': { rotate: '90deg' },
    '&[open] > summary > svg:dir(rtl)': { rotate: '-90deg' },
  }),
  // One line each, cut short as shadcn's are: the link's title and its name keep the whole page name.
  page: css({ '& > span:last-child': { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }),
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
              <SidebarMenuButton href="#">
                <span aria-hidden="true">{workspace.emoji}</span>
                <span>{workspace.name}</span>
              </SidebarMenuButton>
              <SidebarMenuAction showOnHover>
                <PlusIcon />
                <span mix={styles.hidden}>Add a page to {workspace.name}</span>
              </SidebarMenuAction>
              <details mix={styles.section}>
                <summary mix={sidebarMenuActionVariants()}>
                  <ChevronRightIcon />
                  <span mix={styles.hidden}>{workspace.name} pages</span>
                </summary>
                <SidebarMenuSub>
                  {workspace.pages.map((page) => (
                    <SidebarMenuSubItem key={page.name}>
                      <SidebarMenuSubButton href="#" title={page.name} mix={styles.page}>
                        <span aria-hidden="true">{page.emoji}</span>
                        <span>{page.name}</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </details>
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
