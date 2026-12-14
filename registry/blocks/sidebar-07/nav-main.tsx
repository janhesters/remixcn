// RemixCN Sidebar 07: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { ChevronRightIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import {
  getSidebarContext,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  sidebarMenuButtonVariants,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '#remixcn/ui/sidebar.tsx'
import { tooltip } from '#remixcn/ui/tooltip.tsx'

export interface NavMainItem {
  title: string
  icon: (handle: Handle<IconProps>) => () => RemixNode
  /** Whether its pages show from the start. */
  isActive?: boolean
  items: Array<{ title: string; url: string }>
}

const styles = {
  // A native disclosure, so its pages open also before the script runs. The
  // chevron points onward, and down while it's open.
  section: css({
    '& > summary': { listStyle: 'none', '&::-webkit-details-marker': { display: 'none' } },
    '& > summary > svg:last-child': { marginInlineStart: 'auto', transition: 'rotate var(--duration-normal)' },
    '& > summary > svg:last-child:dir(rtl)': { scale: '-1 1' },
    '&[open] > summary > svg:last-child': { rotate: '90deg' },
    '&[open] > summary > svg:last-child:dir(rtl)': { rotate: '-90deg' },
  }),
}

/**
 * The app's sections, each a disclosure of its pages. While the sidebar is
 * collapsed to icons, a section's name shows in a tooltip.
 */
export function NavMain(handle: Handle<{ items: NavMainItem[] }>) {
  return () => {
    let sidebar = getSidebarContext(handle)
    let iconsOnly = sidebar.state === 'collapsed' && !sidebar.isMobile

    return (
      <SidebarGroup>
        <SidebarGroupLabel id="nav-platform">Platform</SidebarGroupLabel>
        <SidebarMenu aria-labelledby="nav-platform">
          {handle.props.items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <tooltip.Context disabled={!iconsOnly}>
                <details open={item.isActive} mix={styles.section}>
                  <summary mix={[sidebarMenuButtonVariants(), tooltip.trigger({ describe: false })]}>
                    <item.icon />
                    <span>{item.title}</span>
                    <ChevronRightIcon />
                  </summary>
                  <SidebarMenuSub>
                    {item.items.map((sub) => (
                      <SidebarMenuSubItem key={sub.title}>
                        <SidebarMenuSubButton href={sub.url}>
                          <span>{sub.title}</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </details>
                <tooltip.Portal>
                  <div aria-hidden="true" mix={tooltip.content({ side: 'right' })}>
                    {item.title}
                  </div>
                </tooltip.Portal>
              </tooltip.Context>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroup>
    )
  }
}
