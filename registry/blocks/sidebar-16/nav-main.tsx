// RemixCN Sidebar 16: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { ChevronRightIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { sidebar } from '#remixcn/ui/sidebar.tsx'
import { tooltip } from '#remixcn/ui/tooltip.tsx'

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
    <div mix={sidebar.group()}>
      <div id="nav-platform" mix={sidebar.groupLabel()}>
        Platform
      </div>
      <ul aria-labelledby="nav-platform" mix={sidebar.menu()}>
        {handle.props.items.map((item) => (
          <li key={item.title} mix={sidebar.menuItem()}>
            <sidebar.TooltipContext>
              <a
                href={item.url}
                mix={[
                  sidebar.menuButton(),
                  item.items?.length ? styles.beforeToggle : undefined,
                  tooltip.trigger({ describe: false }),
                ]}
              >
                <item.icon />
                <span>{item.title}</span>
              </a>
              <tooltip.Portal>
                <div mix={sidebar.tooltip()}>{item.title}</div>
              </tooltip.Portal>
            </sidebar.TooltipContext>
            {item.items?.length ? (
              <details open={item.isActive} mix={styles.section}>
                <summary mix={sidebar.menuAction()}>
                  <ChevronRightIcon />
                  <span mix={styles.hidden}>{item.title} pages</span>
                </summary>
                <ul mix={sidebar.menuSub()}>
                  {item.items.map((sub) => (
                    <li key={sub.title} mix={sidebar.menuSubItem()}>
                      <a href={sub.url} mix={sidebar.menuSubButton()}>
                        <span>{sub.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  )
}
