// RemixCN Sidebar 07: https://janhesters.github.io/remixcn/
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

import { FolderIcon, ForwardIcon, TrashIcon } from '#remixcn/components/blocks/sidebar-07/icons.tsx'

export interface Project {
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
  item: css({ '& > svg:dir(rtl)': { scale: '-1 1' } }),
  more: css({ color: 'color-mix(in oklab, var(--sidebar-foreground) 70%, transparent)' }),
}

/** The projects, each with a menu of actions beside it. */
export function NavProjects(handle: Handle<{ projects: Project[] }>) {
  return () => {
    let sidebar = getSidebarContext(handle)

    return (
      <SidebarGroup mix={styles.group}>
        <SidebarGroupLabel id="nav-projects">Projects</SidebarGroupLabel>
        <SidebarMenu aria-labelledby="nav-projects">
          {handle.props.projects.map((project) => (
            <SidebarMenuItem key={project.name}>
              <SidebarMenuButton href={project.url}>
                <project.icon />
                <span>{project.name}</span>
              </SidebarMenuButton>
              <DropdownMenu>
                <SidebarMenuAction showOnHover mix={[styles.action, dropdownMenuTrigger()]}>
                  <EllipsisIcon />
                  <span mix={styles.hidden}>More for {project.name}</span>
                </SidebarMenuAction>
                <DropdownMenuContent
                  side={sidebar.isMobile ? 'bottom' : 'inline-end'}
                  align={sidebar.isMobile ? 'end' : 'start'}
                  aria-label={project.name}
                >
                  <DropdownMenuLinkItem href={project.url}>
                    <FolderIcon />
                    <span>View Project</span>
                  </DropdownMenuLinkItem>
                  <DropdownMenuItem mix={styles.item}>
                    <ForwardIcon />
                    <span>Share Project</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive">
                    <TrashIcon />
                    <span>Delete Project</span>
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
