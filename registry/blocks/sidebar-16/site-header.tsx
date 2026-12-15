// RemixCN Sidebar 16: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'

import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { breadcrumb } from '#remixcn/ui/breadcrumb.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { separator } from '#remixcn/ui/separator.tsx'
import { sidebar } from '#remixcn/ui/sidebar.tsx'

import { PanelLeftIcon } from '#remixcn/components/blocks/sidebar-16/icons.tsx'
import { SearchForm } from '#remixcn/components/blocks/sidebar-16/search-form.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const small = '@media (width >= 40rem)'

const styles = {
  header: css({
    position: 'sticky',
    insetBlockStart: 0,
    zIndex: 50,
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    borderBottom: '1px solid var(--border)',
    backgroundColor: 'var(--background)',
  }),
  bar: css({
    display: 'flex',
    alignItems: 'center',
    gap: space(2),
    width: '100%',
    minHeight: 'var(--header-height)',
    paddingInline: space(4),
  }),
  separator: css({ alignSelf: 'center', height: space(4), marginInlineEnd: space(2) }),
  breadcrumb: css({ display: 'none', [small]: { display: 'block' } }),
  search: css({ width: '100%', [small]: { width: 'auto', marginInlineStart: 'auto' } }),
  hidden: css(visuallyHidden),
}

/** The site's header across the top: the sidebar's toggle, where you are, and a search. */
export function SiteHeader() {
  return () => (
    <header mix={styles.header}>
      <div mix={styles.bar}>
        {/* The block's own Lucide PanelLeft, as its header button draws it, with the trigger's name. */}
        <button mix={[button({ variant: 'ghost', size: 'icon' }), sidebar.trigger()]}>
          <PanelLeftIcon />
          <span mix={styles.hidden}>Toggle Sidebar</span>
        </button>
        <div mix={[separator({ orientation: 'vertical' }), styles.separator]} />
        <nav aria-label="breadcrumb" mix={styles.breadcrumb}>
          <ol mix={breadcrumb()}>
            <li>
              <a href="#" mix={breadcrumb.link()}>
                Build Your Application
              </a>
            </li>
            <li mix={breadcrumb.separator()} />
            <li>
              <span aria-current="page" mix={breadcrumb.page()}>
                Data Fetching
              </span>
            </li>
          </ol>
        </nav>
        <SearchForm mix={styles.search} />
      </div>
    </header>
  )
}
