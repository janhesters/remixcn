// RemixCN Sidebar 02: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle, Props } from 'remix/component'

import { SearchIcon } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { label } from '#remixcn/ui/label.tsx'
import { SidebarGroup, SidebarGroupContent, SidebarInput } from '#remixcn/ui/sidebar.tsx'

const styles = {
  group: css({ paddingBlock: 0 }),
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
    },
  }),
  label: css(visuallyHidden),
  // As shadcn's field: 32px tall on a phone too, where its text grows to 16px.
  input: css({ height: 'calc(var(--spacing) * 8)', paddingInlineStart: 'calc(var(--spacing) * 8)' }),
}

/** A search field for the sidebar's header. It sends `q` to the page it's on. */
export function SearchForm(handle: Handle<Props<'form'>>) {
  return () => (
    <form role="search" {...handle.props}>
      <SidebarGroup mix={styles.group}>
        <SidebarGroupContent mix={styles.field}>
          <label for="docs-search" mix={[label(), styles.label]}>
            Search
          </label>
          <SidebarInput id="docs-search" name="q" placeholder="Search the docs…" mix={styles.input} />
          <SearchIcon />
        </SidebarGroupContent>
      </SidebarGroup>
    </form>
  )
}
