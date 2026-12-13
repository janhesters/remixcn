// RemixCN Aspect Ratio: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { MixInput } from 'remix/component'
import { aspectRatioMixin } from '#remixcn/lib/aspect-ratio-mixin.tsx'

/**
 * Keeps the element you render, such as a `<div>`, at a width-to-height
 * ratio, such as `<div mix={aspectRatio(16 / 9)}>`, with the native CSS
 * aspect-ratio property, so the box takes its shape before an image loads
 * and without JavaScript. Position the content inside it yourself, such as
 * an image with width and height at 100% and object-fit: cover. A ratio that
 * isn't a positive number lets the content size the box.
 *
 * It returns its rule first, so a `css()` made for your element and mixed in
 * after it wins.
 */
export function aspectRatio(ratio: number): MixInput<HTMLElement> {
  return aspectRatioMixin(ratio)
}
