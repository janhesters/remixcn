// RemixCN Dashboard 01: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { separator } from '#remixcn/ui/separator.tsx'
import { sidebar } from '#remixcn/ui/sidebar.tsx'

/** The block's source, which the header links as shadcn's links its own. Point it at your app's repository. */
const sourceUrl = 'https://github.com/janhesters/remixcn/tree/main/registry/blocks/dashboard-01'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const large = '@media (width >= 64rem)'

const styles = {
  header: css({
    display: 'flex',
    flexShrink: 0,
    alignItems: 'center',
    gap: space(2),
    minHeight: 'var(--header-height)',
    borderBottom: '1px solid var(--border)',
  }),
  bar: css({
    display: 'flex',
    alignItems: 'center',
    gap: space(1),
    width: '100%',
    paddingInline: space(4),
    [large]: { gap: space(2), paddingInline: space(6) },
  }),
  trigger: css({ marginInlineStart: space(-1) }),
  separator: css({ alignSelf: 'center', height: space(4), marginInline: space(2) }),
  actions: css({ display: 'flex', alignItems: 'center', gap: space(2), marginInlineStart: 'auto' }),
  // Shown from 40rem, as in shadcn, in the foreground color.
  github: css({
    display: 'none',
    color: 'var(--foreground)',
    '@media (width >= 40rem)': { display: 'flex' },
  }),
  title: css({ margin: 0, fontSize: 'var(--text-base)', lineHeight: 'var(--text-base--line-height)', fontWeight: 500 }),
}

/** The page's header: the sidebar's toggle, the page's title and a link to the source. */
export function SiteHeader() {
  return () => (
    <header mix={styles.header}>
      <div mix={styles.bar}>
        <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), sidebar.trigger(), styles.trigger]} />
        <div mix={[separator({ orientation: 'vertical' }), styles.separator]} />
        <h1 mix={styles.title}>Documents</h1>
        <div mix={styles.actions}>
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            mix={[button({ variant: 'ghost', size: 'sm' }), styles.github]}
          >
            GitHub
          </a>
        </div>
      </div>
    </header>
  )
}
