// RemixCN Sidebar 09: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'

import { breadcrumb } from '#remixcn/ui/breadcrumb.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { separator } from '#remixcn/ui/separator.tsx'
import { sidebar } from '#remixcn/ui/sidebar.tsx'

import { AppSidebar } from '#remixcn/components/blocks/sidebar-09/app-sidebar.tsx'

// A mail app's page with two sidebars in one: a column of folder icons, and
// beside it the folder's messages with a search and an unread filter.
// Collapsed, only the icons stay. Page is a client entry, so the sidebar runs
// in the browser: render it in your document's <body>, and give the sidebar's
// links your own URLs.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const wide = '@media (width >= 48rem)'
const placeholder = 'color-mix(in oklab, var(--muted) 50%, transparent)'

const styles = {
  header: css({
    display: 'flex',
    flexShrink: 0,
    alignItems: 'center',
    gap: space(2),
    padding: space(4),
    borderBottom: '1px solid var(--border)',
    position: 'sticky',
    insetBlockStart: 0,
    backgroundColor: 'var(--background)',
  }),
  trigger: css({ marginInlineStart: space(-1) }),
  separator: css({ alignSelf: 'center', height: space(4), marginInlineEnd: space(2) }),
  wideOnly: css({ display: 'none', [wide]: { display: 'inline-flex' } }),
  // The separator's own rule comes after the items', so it takes a rule of its own.
  wideSeparator: css({ display: 'none', [wide]: { display: 'inline-flex', alignItems: 'center' } }),
  body: css({ display: 'flex', flex: '1 1 auto', flexDirection: 'column', gap: space(4), padding: space(4) }),
  row: css({ height: space(12), borderRadius: 'var(--radius-lg)', backgroundColor: placeholder }),
}

const rows = Array.from({ length: 24 }, (_, index) => index)

/** Sidebar 09: collapsible nested sidebars. */
export const Page = clientEntry(import.meta.url, function Page() {
  return () => (
    <sidebar.Context>
      <div style={{ '--sidebar-width': '21.875rem' }} mix={sidebar.wrapper()}>
        <AppSidebar />
        <main mix={sidebar.inset()}>
          <header mix={styles.header}>
            <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), sidebar.trigger(), styles.trigger]} />
            <div mix={[separator({ orientation: 'vertical' }), styles.separator]} />
            <nav aria-label="breadcrumb">
              <ol mix={breadcrumb()}>
                <li mix={styles.wideOnly}>
                  <a href="#" mix={breadcrumb.link()}>
                    All Inboxes
                  </a>
                </li>
                <li mix={[breadcrumb.separator(), styles.wideSeparator]} />
                <li>
                  <span aria-current="page" mix={breadcrumb.page()}>
                    Inbox
                  </span>
                </li>
              </ol>
            </nav>
          </header>
          <div mix={styles.body}>
            {rows.map((index) => (
              <div key={index} mix={styles.row} />
            ))}
          </div>
        </main>
      </div>
    </sidebar.Context>
  )
})
