// RemixCN Navigation: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from Remix (MIT, Copyright (c) 2025 Shopify Inc.).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createElement, createMixin, on } from 'remix/component'
import type { MixinFactory, NavigationEvent } from 'remix/component'

/** The elements a native navigation starts on: a link, a submit button, or a form. */
export type PendingHost = HTMLAnchorElement | HTMLButtonElement | HTMLInputElement | HTMLFormElement

/**
 * Marks a link, submit button, or form with `data-pending` and `aria-busy="true"`
 * while a navigation it started runs: from Remix's `rmx:navigation` event
 * until that navigation's `finished` promise settles, whether it renders,
 * fails, or another navigation replaces it. A newer navigation of the same
 * element keeps the marks until that one settles. A link matches `event.element`,
 * a button marks only the submissions it sends (`event.submitter`), and a form
 * marks every submission of its own (`event.element`), never a link's navigation
 * inside it. Nothing else changes: the marks never disable, cancel or resubmit
 * anything, the server renders neither, and removing the mixin or its element
 * drops them.
 */
export const pending: MixinFactory<PendingHost> = createMixin<PendingHost>((handle) => {
  // The newest submission this element started, while it runs. The listener
  // signal can't tell: Remix aborts it for any navigation that reaches the
  // element, such as a link's inside a form. The slot's own signal is
  // readable only during setup, so keep it.
  let current: NavigationEvent | undefined
  let disposed = handle.signal

  async function follow(event: NavigationEvent) {
    // localName, not instanceof, so elements from another window count too.
    let host = event.currentTarget as PendingHost
    let matches =
      host.localName === 'form' || host.localName === 'a' ? event.element === host : event.submitter === host
    if (!matches) return

    current = event
    void handle.update()
    try {
      await event.finished
    } catch {
      // Remix reports a failed navigation itself; the marks only end.
    }
    if (current !== event || disposed.aborted) return
    current = undefined
    void handle.update()
  }

  return () =>
    createElement(handle.element, {
      ...(current ? { 'data-pending': '', 'aria-busy': 'true' } : {}),
      mix: on<PendingHost, 'rmx:navigation'>('rmx:navigation', follow),
    })
})
