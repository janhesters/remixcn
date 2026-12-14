// RemixCN Skeleton mixin: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, css } from 'remix/component'
import type { MixInput } from 'remix/component'

const skeletonRule = css({
  borderRadius: 'var(--radius-md)',
  backgroundColor: 'var(--muted)',
  // Forced colors drop the background, so a border in the text color draws the shape there.
  border: '1px solid transparent',
  '@media (forced-colors: active)': { borderColor: 'CanvasText' },
  animation: 'remixcn-skeleton-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  '@keyframes remixcn-skeleton-pulse': { '50%': { opacity: 0.5 } },
  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
})

/**
 * The skeleton look on the element you render: a muted, rounded shape that
 * pulses, still for reduced motion and drawn with a border in forced colors,
 * and data-slot="skeleton" unless you set your own. `skeleton()` in
 * `registry/ui/skeleton.tsx` is its public entry.
 */
export function skeletonMixin(): MixInput<HTMLElement> {
  return [skeletonRule, attrs({ 'data-slot': 'skeleton' })]
}
