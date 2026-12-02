// RemixCN Sidebar 02: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'

// The block's own icons: the Lucide icons shadcn's block names, on Icon's
// 24 by 24 grid. Replace them with your app's icons as you like.

/** Rows of a gallery, the logo of a made-up company. */
export function GalleryIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M7 2h10" />
      <path d="M5 6h14" />
      <rect width="18" height="12" x="3" y="10" rx="2" />
    </Icon>
  )
}

/** Opens a list of choices. */
export function UpDownIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="m7 15 5 5 5-5" />
      <path d="m7 9 5-5 5 5" />
    </Icon>
  )
}
