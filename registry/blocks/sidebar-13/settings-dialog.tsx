// RemixCN Sidebar 13: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { CheckIcon, XIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { breadcrumb } from '#remixcn/ui/breadcrumb.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { dialog } from '#remixcn/ui/dialog.tsx'
import { Sidebar, sidebar } from '#remixcn/ui/sidebar.tsx'

import {
  BellIcon,
  BrushIcon,
  ChatIcon,
  GlobeIcon,
  HomeIcon,
  KeyboardIcon,
  LinkIcon,
  LockIcon,
  MenuIcon,
  SettingsIcon,
  VideoIcon,
} from '#remixcn/components/blocks/sidebar-13/icons.tsx'

interface Section {
  name: string
  icon: (handle: Handle<IconProps>) => () => RemixNode
}

const sections: Section[] = [
  { name: 'Notifications', icon: BellIcon },
  { name: 'Navigation', icon: MenuIcon },
  { name: 'Home', icon: HomeIcon },
  { name: 'Appearance', icon: BrushIcon },
  { name: 'Messages & media', icon: ChatIcon },
  { name: 'Language & region', icon: GlobeIcon },
  { name: 'Accessibility', icon: KeyboardIcon },
  { name: 'Mark as read', icon: CheckIcon },
  { name: 'Audio & video', icon: VideoIcon },
  { name: 'Connected accounts', icon: LinkIcon },
  { name: 'Privacy & visibility', icon: LockIcon },
  { name: 'Advanced', icon: SettingsIcon },
]

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const wide = '@media (width >= 48rem)'
const placeholder = 'color-mix(in oklab, var(--muted) 50%, transparent)'

const styles = {
  dialog: css({
    overflow: 'hidden',
    padding: 0,
    [wide]: { maxWidth: '43.75rem', maxHeight: '31.25rem' },
    '@media (width >= 64rem)': { maxWidth: '50rem' },
  }),
  hidden: css(visuallyHidden),
  // The wrapper keeps the window's height, so the sidebar reaches the dialog's
  // bottom edge, and stays a row on a narrow window, where only the settings show.
  wrapper: css({ flexDirection: 'row', alignItems: 'flex-start' }),
  // The list of sections shows beside the settings from 48rem.
  sidebar: css({ display: 'none', [wide]: { display: 'flex' } }),
  main: css({
    display: 'flex',
    flex: '1 1 auto',
    flexDirection: 'column',
    alignSelf: 'stretch',
    minWidth: 0,
    height: '30rem',
    overflow: 'hidden',
  }),
  header: css({ display: 'flex', flexShrink: 0, alignItems: 'center', gap: space(2), minHeight: space(16) }),
  trail: css({ display: 'flex', alignItems: 'center', gap: space(2), paddingInline: space(4) }),
  wideOnly: css({ display: 'none', [wide]: { display: 'inline-flex' } }),
  // The separator's own rule comes after the items', so it takes a rule of its own.
  wideSeparator: css({ display: 'none', [wide]: { display: 'inline-flex', alignItems: 'center' } }),
  body: css({
    display: 'flex',
    flex: '1 1 auto',
    flexDirection: 'column',
    gap: space(4),
    overflowY: 'auto',
    padding: space(4),
    paddingBlockStart: 0,
  }),
  row: css({
    flexShrink: 0,
    maxWidth: '48rem',
    aspectRatio: '16 / 9',
    borderRadius: 'var(--radius-xl)',
    backgroundColor: placeholder,
  }),
}

const rows = Array.from({ length: 10 }, (_, index) => index)

const current = 'Messages & media'

/**
 * Settings in a dialog: a sidebar of sections beside the open one, Messages &
 * media. Each section links to `#`. Pass `defaultOpen` to show the dialog
 * from the start.
 */
export function SettingsDialog(handle: Handle<{ defaultOpen?: boolean }>) {
  return () => (
    <dialog.Context defaultOpen={handle.props.defaultOpen}>
      <button mix={[button({ size: 'sm' }), dialog.trigger()]}>Open Dialog</button>
      <dialog mix={[dialog.content(), styles.dialog]}>
        <h2 mix={[dialog.title(), styles.hidden]}>Settings</h2>
        <p mix={[dialog.description(), styles.hidden]}>Customize your settings here.</p>
        <sidebar.Context>
          <div mix={[sidebar.wrapper(), styles.wrapper]}>
            <Sidebar collapsible="none" mix={styles.sidebar}>
              <div mix={sidebar.content()}>
                <div mix={sidebar.group()}>
                  <div mix={sidebar.groupContent()}>
                    <ul aria-label="Settings" mix={sidebar.menu()}>
                      {sections.map((section) => (
                        <li key={section.name} mix={sidebar.menuItem()}>
                          <a href="#" mix={sidebar.menuButton({ isActive: section.name === current })}>
                            <section.icon />
                            <span>{section.name}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Sidebar>
            <main mix={styles.main}>
              <header mix={styles.header}>
                <div mix={styles.trail}>
                  <nav aria-label="breadcrumb">
                    <ol mix={breadcrumb()}>
                      <li mix={styles.wideOnly}>
                        <a href="#" mix={breadcrumb.link()}>
                          Settings
                        </a>
                      </li>
                      <li mix={[breadcrumb.separator(), styles.wideSeparator]} />
                      <li>
                        <span aria-current="page" mix={breadcrumb.page()}>
                          {current}
                        </span>
                      </li>
                    </ol>
                  </nav>
                </div>
              </header>
              <div mix={styles.body}>
                {rows.map((index) => (
                  <div key={index} mix={styles.row} />
                ))}
              </div>
            </main>
          </div>
        </sidebar.Context>
        <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), dialog.close({ corner: true })]}>
          <XIcon label="Close" />
        </button>
      </dialog>
    </dialog.Context>
  )
}
