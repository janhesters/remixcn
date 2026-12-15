// RemixCN Dashboard 01: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import type { IconProps } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import { sidebar } from '#remixcn/ui/sidebar.tsx'
import { tooltip } from '#remixcn/ui/tooltip.tsx'

import { CirclePlusFilledIcon, MailIcon } from '#remixcn/components/blocks/dashboard-01/icons.tsx'

export interface NavMainItem {
  title: string
  url: string
  icon: (handle: Handle<IconProps>) => () => RemixNode
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const styles = {
  content: css({ display: 'flex', flexDirection: 'column', gap: space(2) }),
  actions: css({ display: 'flex', alignItems: 'center', gap: space(2) }),
  // The sidebar's primary action, in the primary color, as in shadcn.
  create: css({
    minWidth: space(8),
    backgroundColor: 'var(--primary)',
    color: 'var(--primary-foreground)',
    '&:hover, &:active': {
      backgroundColor: 'color-mix(in oklab, var(--primary) 90%, transparent)',
      color: 'var(--primary-foreground)',
    },
    '@media (forced-colors: active)': { border: '1px solid ButtonText' },
  }),
  inbox: css({ flexShrink: 0, width: space(8), height: space(8) }),
  hidden: css(visuallyHidden),
}

/** The app's quick actions, Quick Create and the inbox, above its main pages. */
export function NavMain(handle: Handle<{ items: NavMainItem[] }>) {
  return () => (
    <div mix={sidebar.group()}>
      <div mix={[sidebar.groupContent(), styles.content]}>
        <div mix={styles.actions}>
          <sidebar.TooltipContext>
            <button mix={[sidebar.menuButton(), styles.create, tooltip.trigger({ describe: false })]}>
              <CirclePlusFilledIcon />
              <span>Quick Create</span>
            </button>
            <tooltip.Portal>
              <div mix={sidebar.tooltip()}>Quick Create</div>
            </tooltip.Portal>
          </sidebar.TooltipContext>
          <button mix={[button({ variant: 'outline', size: 'icon' }), styles.inbox]}>
            <MailIcon />
            <span mix={styles.hidden}>Inbox</span>
          </button>
        </div>
        <ul aria-label="Pages" mix={sidebar.menu()}>
          {handle.props.items.map((item) => (
            <li key={item.title} mix={sidebar.menuItem()}>
              <sidebar.TooltipContext>
                <a href={item.url} mix={[sidebar.menuButton(), tooltip.trigger({ describe: false })]}>
                  <item.icon />
                  <span>{item.title}</span>
                </a>
                <tooltip.Portal>
                  <div mix={sidebar.tooltip()}>{item.title}</div>
                </tooltip.Portal>
              </sidebar.TooltipContext>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
