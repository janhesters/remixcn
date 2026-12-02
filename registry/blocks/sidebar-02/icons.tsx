// RemixCN Sidebar 02: https://janhesters.github.io/remixcn/
// Copyright (c) 2026 Jan Hesters. MIT License.
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'

// The block's own icons, drawn for RemixCN on Icon's 24 by 24 grid. Replace
// them with your app's icons as you like.

/** Rows of a gallery, the logo of a made-up company. */
export function GalleryIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <rect x="4" y="9" width="16" height="6" rx="1.5" />
      <path d="M6 4.5h12M6 19.5h12" />
    </Icon>
  )
}

/** Opens a list of choices. */
export function UpDownIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="m7.5 9 4.5-4.5L16.5 9M7.5 15l4.5 4.5 4.5-4.5" />
    </Icon>
  )
}
