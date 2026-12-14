// RemixCN Bubble: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { MixInput } from 'remix/component'

import { bubbleContentMixin, bubbleGroupMixin, bubbleMixin, bubbleReactionsMixin } from '#remixcn/lib/bubble-mixin.ts'
import type { BubbleOptions, BubbleReactionsOptions } from '#remixcn/lib/bubble-mixin.ts'

export { bubbleVariantNames } from '#remixcn/lib/bubble-mixin.ts'
export type {
  BubbleAlign,
  BubbleOptions,
  BubbleReactionsOptions,
  BubbleReactionsSide,
  BubbleVariant,
} from '#remixcn/lib/bubble-mixin.ts'

/** Stacks consecutive bubbles from one sender, such as a `<div>`. Give each bubble its own align. */
function group(): MixInput<HTMLElement> {
  return bubbleGroupMixin()
}

/**
 * A message surface that sizes to its text, up to 80% of its column; a ghost
 * bubble may take the whole row. It adds data-slot, data-variant and
 * data-align, which its parts read.
 */
function root(options: BubbleOptions = {}): MixInput<HTMLElement> {
  return bubbleMixin(options)
}

/**
 * The framed text of the bubble. Long words break, so it fits a narrow
 * screen. On a native link or button, `<button type="button"
 * mix={bubble.content()}>`, the whole bubble is one control named by its text.
 */
function content(): MixInput<HTMLElement> {
  return bubbleContentMixin()
}

/**
 * A row of reactions or quick actions that overlaps an edge of the bubble.
 * Leave room for it, name a row of emoji once with role="img" and an
 * aria-label, and give icon buttons their own labels.
 */
function reactions(options: BubbleReactionsOptions = {}): MixInput<HTMLElement> {
  return bubbleReactionsMixin(options)
}

/**
 * Makes the element you render a message bubble, such as
 * `<div mix={bubble({ variant: 'muted', align: 'end' })}>`. It's
 * presentational: put its sender and time in text nearby, such as in a
 * message header. A data-slot you set yourself stays.
 *
 * Remix orders each `css()` rule by where the page first renders it. A rule
 * made for your element and mixed in after a role first renders after the
 * look's, so it wins, but a rule that another element rendered first loses.
 * To change a bubble's color, frame or spacing for sure, use the style
 * attribute, a rule in `@layer app`, or a token such as `--primary`.
 */
export const bubble = Object.assign(root, {
  content,
  group,
  reactions,
})
