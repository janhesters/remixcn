// RemixCN Sidebar 16: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { ChevronRightIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  sidebarMenuActionVariants,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '#remixcn/ui/sidebar.tsx'

export interface NavMainItem {
  title: string
  url: string
  icon: (handle: Handle<IconProps>) => () => RemixNode
  /** Whether its pages show from the start. */
  isActive?: boolean
  items?: Array<{ title: string; url: string }>
}

const styles = {
  // A native disclosure, so its pages open also before the script runs. Its
  // summary is the chevron at the row's end, which points down while it's open.
  section: css({
    '& > summary': { listStyle: 'none', '&::-webkit-details-marker': { display: 'none' } },
    '& > summary > svg': { transition: 'rotate var(--duration-normal)' },
    '& > summary > svg:dir(rtl)': { scale: '-1 1' },
    '&[open] > summary > svg': { rotate: '90deg' },
    '&[open] > summary > svg:dir(rtl)': { rotate: '-90deg' },
  }),
  // Room for the toggle at the row's end, as a menu action beside the row leaves.
  beforeToggle: css({ paddingInlineEnd: 'calc(var(--spacing) * 8)' }),
  hidden: css(visuallyHidden),
}

/**
 * The app's sections: each a link, with a toggle at its end that shows its
 * pages. While the sidebar is collapsed to icons, a link's name shows in a
 * tooltip.
 */
export function NavMain(handle: Handle<{ items: NavMainItem[] }>) {
  return () => (
    <SidebarGroup>
      <SidebarGroupLabel id="nav-platform">Platform</SidebarGroupLabel>
      <SidebarMenu aria-labelledby="nav-platform">
        {handle.props.items.map((item) => (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton
              href={item.url}
              tooltip={item.title}
              mix={item.items?.length ? styles.beforeToggle : undefined}
            >
              <item.icon />
              <span>{item.title}</span>
            </SidebarMenuButton>
            {item.items?.length ? (
              <details open={item.isActive} mix={styles.section}>
                <summary mix={sidebarMenuActionVariants()}>
                  <ChevronRightIcon />
                  <span mix={styles.hidden}>{item.title} pages</span>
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
            ) : null}
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}
