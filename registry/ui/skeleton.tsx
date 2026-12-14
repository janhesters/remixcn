// RemixCN Skeleton: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { MixInput } from 'remix/component'
import { skeletonMixin } from '#remixcn/lib/skeleton-mixin.ts'

/**
 * Gives the element you render shadcn's skeleton look: a muted shape that
 * pulses while content loads, and data-slot="skeleton", such as
 * `<div aria-hidden="true" mix={skeleton()} />`. It sets no size: give one
 * with a `css()` or a style. Hide it from assistive technology with
 * aria-hidden="true", mark the region that loads with aria-busy="true", and
 * say what loads in text, such as a visually hidden status outside that
 * region.
 *
 * Remix orders each `css()` rule by where the page first renders it. A rule
 * made for your element and mixed in after `skeleton()` first renders after
 * the look's, so it wins, but a rule that another element rendered first
 * loses. To change the look's corners, color or pulse for sure, use the style
 * attribute, a rule in `@layer app`, or a token such as `--radius-md`.
 */
export function skeleton(): MixInput<HTMLElement> {
  return skeletonMixin()
}
