// RemixCN Sidebar 16: https://janhesters.github.io/remixcn/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle, Props } from 'remix/component'

import { SearchIcon } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { Label } from '#remixcn/ui/label.tsx'
import { SidebarInput } from '#remixcn/ui/sidebar.tsx'

const styles = {
  field: css({
    position: 'relative',
    '& > svg': {
      position: 'absolute',
      insetInlineStart: 'calc(var(--spacing) * 2)',
      top: '50%',
      translate: '0 -50%',
      width: '1rem',
      height: '1rem',
      opacity: 0.5,
      pointerEvents: 'none',
      userSelect: 'none',
    },
  }),
  label: css(visuallyHidden),
  input: css({ height: 'calc(var(--spacing) * 8)', paddingInlineStart: 'calc(var(--spacing) * 7)' }),
}

/** A search field for the site's header. It sends `q` to the page it's on. */
export function SearchForm(handle: Handle<Props<'form'>>) {
  return () => (
    <form role="search" {...handle.props}>
      <div mix={styles.field}>
        <Label for="site-search" mix={styles.label}>
          Search
        </Label>
        <SidebarInput id="site-search" type="search" name="q" placeholder="Type to search..." mix={styles.input} />
        <SearchIcon />
      </div>
    </form>
  )
}
