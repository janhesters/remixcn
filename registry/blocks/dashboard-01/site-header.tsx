// RemixCN Dashboard 01: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'

import { Separator } from '#remixcn/ui/separator.tsx'
import { SidebarTrigger } from '#remixcn/ui/sidebar.tsx'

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
  title: css({ margin: 0, fontSize: 'var(--text-base)', lineHeight: 'var(--text-base--line-height)', fontWeight: 500 }),
}

/** The page's header: the sidebar's toggle and the page's title. */
export function SiteHeader() {
  return () => (
    <header mix={styles.header}>
      <div mix={styles.bar}>
        <SidebarTrigger mix={styles.trigger} />
        <Separator orientation="vertical" decorative mix={styles.separator} />
        <h1 mix={styles.title}>Documents</h1>
      </div>
    </header>
  )
}
