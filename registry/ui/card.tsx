// RemixCN Card: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { MixInput } from 'remix/component'
import {
  cardActionMixin,
  cardContentMixin,
  cardDescriptionMixin,
  cardFooterMixin,
  cardHeaderMixin,
  cardMixin,
  cardTitleMixin,
} from '#remixcn/lib/card-mixin.ts'
import type { CardHeaderOptions, CardOptions } from '#remixcn/lib/card-mixin.ts'

export type { CardHeaderOptions, CardOptions, CardSize } from '#remixcn/lib/card-mixin.ts'

/**
 * Gives the element you render, such as a `<div>` or an `<article>`, shadcn's
 * card look: a surface that groups a title, content and actions about one
 * subject, such as `<div mix={card({ size: 'sm' })}>`. Its parts take the
 * other roles of `card`.
 */
function root(options: CardOptions = {}): MixInput<HTMLElement> {
  return cardMixin(options)
}

/** Holds the title, the description and an action. */
function header(options: CardHeaderOptions = {}): MixInput<HTMLElement> {
  return cardHeaderMixin(options)
}

/**
 * The card's title. Render the heading that fits the page's outline, such as
 * an `<h3>`, or a `<div>` when it shouldn't join the outline.
 */
function title(): MixInput<HTMLElement> {
  return cardTitleMixin()
}

/** A line of text under the title. */
function description(): MixInput<HTMLElement> {
  return cardDescriptionMixin()
}

/** Holds a button or link in the header's end corner, beside the title and description. */
function action(): MixInput<HTMLElement> {
  return cardActionMixin()
}

/** The card's main content. */
function content(): MixInput<HTMLElement> {
  return cardContentMixin()
}

/** Holds the card's actions or a summary on a muted band along its bottom edge, after the content. */
function footer(): MixInput<HTMLElement> {
  return cardFooterMixin()
}

/**
 * The card's look and its parts' roles. Each returns its rule first, so a
 * `css()` made for your element and mixed in after it wins.
 */
export const card = Object.assign(root, {
  header,
  title,
  description,
  action,
  content,
  footer,
})
