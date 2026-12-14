// RemixCN Marker: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { MixInput } from 'remix/component'

import { markerContentMixin, markerIconMixin, markerMixin } from '#remixcn/lib/marker-mixin.ts'
import type { MarkerOptions } from '#remixcn/lib/marker-mixin.ts'

export { markerVariantNames } from '#remixcn/lib/marker-mixin.ts'
export type { MarkerOptions, MarkerVariant } from '#remixcn/lib/marker-mixin.ts'

/**
 * A line of status, a note or a labelled divider. It adds data-slot and
 * data-variant and no role: give one that changes while something runs
 * role="status". On a native link or button, it keeps the element's role,
 * focus and name.
 */
function root(options: MarkerOptions = {}): MixInput<HTMLElement> {
  return markerMixin(options)
}

/** A decorative 1rem icon on a `<span>`, such as a check or a spinner, with aria-hidden="true", so the content names the marker. */
function icon(): MixInput<HTMLElement> {
  return markerIconMixin()
}

/** The marker's text on a `<span>`. Long words break, so it fits a narrow screen; in a separator it's centered. */
function content(): MixInput<HTMLElement> {
  return markerContentMixin()
}

/**
 * Makes the element you render a marker, such as "Explored 4 files" or
 * "Today": `<div mix={marker({ variant: 'separator' })}>` centers its label
 * between two lines, and `variant: 'border'` draws a line under the row. A
 * data-slot you set yourself stays.
 *
 * Remix orders each `css()` rule by where the page first renders it. A rule
 * made for your element and mixed in after a role first renders after the
 * look's, so it wins, but a rule that another element rendered first loses.
 * To change a marker's color or lines for sure, use the style attribute, a
 * rule in `@layer app`, or a token such as `--muted-foreground`.
 */
export const marker = Object.assign(root, {
  icon,
  content,
})
