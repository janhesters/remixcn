// RemixCN Scroll Area: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { MixInput } from 'remix/component'

import {
  ScrollAreaContext,
  scrollAreaContentMixin,
  scrollAreaCornerMixin,
  scrollAreaMixin,
  scrollAreaScrollbarMixin,
  scrollAreaThumbMixin,
  scrollAreaViewportMixin,
} from '#remixcn/lib/scroll-area-mixins.tsx'
import type { ScrollAreaOrientation } from '#remixcn/lib/scroll-area-mixins.tsx'

export type { ScrollAreaOrientation } from '#remixcn/lib/scroll-area-mixins.tsx'

/**
 * Makes the element you render a scroll area's root, with
 * data-slot="scroll-area". Alone, such as
 * `<div tabIndex={0} role="region" aria-label="Tags" mix={scrollArea()}>`, it
 * scrolls its own content with thin system scrollbars. Inside a
 * `scrollArea.Context`, with `scrollArea.viewport()` inside, the viewport
 * scrolls, and once the script runs, inside your client entry, the root draws
 * the thin scrollbars you render in place of the system's and writes Base
 * UI's state attributes:
 * `data-has-overflow-x` and `-y`, `data-overflow-x-start` and `-end`,
 * `data-overflow-y-start` and `-end`, `data-scrolling`, `data-hovering`,
 * `data-scrollbars="custom"` or `"native"`, and `--scroll-area-corner-width`
 * and `-height`.
 */
function root(): MixInput<HTMLElement> {
  return scrollAreaMixin()
}

/**
 * Makes the element you render, as the root's child, the native scroll
 * container that fills it. It's in the tab order while it scrolls, so a
 * keyboard can scroll it, and leaves it once nothing does. Name it with
 * `aria-label` or `aria-labelledby`, and it's a region. It holds
 * `--scroll-area-overflow-{x,y}-{start,end}` in pixels, for fades.
 */
function viewport(): MixInput<HTMLElement> {
  return scrollAreaViewportMixin()
}

/**
 * Makes the element you render, inside the viewport, its content. It grows
 * wider than the viewport when its own content does, so content that
 * overflows sideways shows its scrollbar too.
 */
function content(): MixInput<HTMLElement> {
  return scrollAreaContentMixin()
}

/**
 * Makes the element you render, as the root's child, a thin scrollbar for
 * `orientation`, `'vertical'` unless you say `'horizontal'`. Put
 * `scrollArea.thumb()` inside. It shows once the script runs and its axis
 * overflows; until then, and while an overflowing axis has none, the system's
 * scrollbars stay. It's hidden from assistive technology, which scrolls the
 * viewport itself. Drag its thumb, press its track to jump there, or turn the
 * wheel over it.
 */
function scrollbar(orientation: ScrollAreaOrientation = 'vertical'): MixInput<HTMLElement> {
  return scrollAreaScrollbarMixin(orientation)
}

/** Makes the element you render, as a scrollbar's child, its thumb, whose length and place follow the scroll. */
function thumb(): MixInput<HTMLElement> {
  return scrollAreaThumbMixin()
}

/** Makes the element you render, as the root's child, the corner between a vertical and a horizontal scrollbar. */
function corner(): MixInput<HTMLElement> {
  return scrollAreaCornerMixin()
}

/**
 * A scroll area on elements you render: `scrollArea()` on the root, and
 * `scrollArea.viewport()`, `.content()`, `.scrollbar()`, `.thumb()` and
 * `.corner()` on its parts, inside a `scrollArea.Context` that holds what
 * they share.
 */
export const scrollArea = Object.assign(root, {
  Context: ScrollAreaContext,
  viewport,
  content,
  scrollbar,
  thumb,
  corner,
})
