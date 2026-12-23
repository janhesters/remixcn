// RemixCN Top layer: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from Remix (MIT, Copyright (c) 2025 Shopify Inc.).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createMixin } from 'remix/component'
import type { MixinFactory } from 'remix/component'

// Shows a popup's native popover in the top layer while it's open, and lets
// it finish its exit before it hides, as Remix UI's popups do. A popup marks
// its closed state, such as with data-closed, and its styles animate from
// there with any transition or animation. The popover stays shown, inert, so
// it takes no presses, focus or Tab, until every finite animation on it ends;
// with none, as with reduced motion, it hides at once. Each open and close is
// an operation of its own, so a close that finishes after the popup opened
// again hides nothing.

/** The pseudo-element an effect runs on, by name. WebKit names a `::backdrop` effect's pseudo-element `""`. */
function pseudoElementOf(effect: KeyframeEffect) {
  return effect.pseudoElement === '' ? '::backdrop' : effect.pseudoElement
}

/** The animations that run on `node` itself and on the named pseudo-elements of it, such as `::backdrop`. */
function animationsOf(node: Element, pseudoElements: readonly string[]) {
  if (pseudoElements.length === 0) return node.getAnimations()
  return node.getAnimations({ subtree: true }).filter((animation) => {
    let effect = animation.effect as KeyframeEffect | null
    if (effect?.target !== node) return false
    let pseudoElement = pseudoElementOf(effect)
    return pseudoElement === null || pseudoElements.includes(pseudoElement)
  })
}

/**
 * Waits for the finite animations that run on `nodes` now, and on the
 * `pseudoElements` of them, such as a dialog's `::backdrop`, or returns
 * `undefined` when none runs, so the caller can finish at once. Reading them
 * starts the transitions the latest style changes asked for, each property
 * with its own timing. An infinite animation, such as a spinner's, never
 * keeps a closed popup on the page, and a child's animation never counts.
 */
export function finishAnimations(nodes: Element[], pseudoElements: readonly string[] = []): Promise<void> | undefined {
  let animations = nodes
    .flatMap((node) => animationsOf(node, pseudoElements))
    .filter((animation) => animation.effect?.getComputedTiming().endTime !== Infinity)
  if (animations.length === 0) return undefined
  return Promise.all(animations.map((animation) => animation.finished.catch(() => {}))).then(() => {})
}

/** The opens and closes of one popover, each an operation that supersedes the ones before it. */
export interface PopupExit {
  /** Whether a close is still playing its exit. */
  readonly closing: boolean
  /** Starts a new operation, such as an open, which ends a running close where it is: the popover stays shown. */
  cancel(): void
  /**
   * Hides `popover` once the finite animations on it and on `with` end, and
   * keeps it inert until then. `done` runs once it's hidden, unless a later
   * operation took over. A popover that is closing already goes on.
   */
  close(popover: HTMLElement, done?: () => void, with_?: Element[]): void
  /** Ends a running close now, as if its animations had ended. Its animations ending later finish nothing more. */
  finish(): void
}

export function createPopupExit(): PopupExit {
  let operation = 0
  let running: { node: HTMLElement; finish: () => void; addedInert: boolean } | null = null

  function settle() {
    if (running?.addedInert) running.node.removeAttribute('inert')
    running = null
  }

  return {
    get closing() {
      return running !== null
    },
    cancel() {
      operation++
      settle()
    },
    close(node, done, others = []) {
      if (running?.node === node) return
      operation++
      settle()
      let current = operation
      let ended = false
      let finish = () => {
        if (ended || current !== operation) return
        ended = true
        settle()
        if (node.isConnected && node.matches(':popover-open')) node.hidePopover()
        done?.()
      }
      let finished = finishAnimations([node, ...others])
      if (!finished) return finish()
      // Still shown while it exits, it's out of reach: presses pass through it, and Tab skips it.
      let addedInert = !node.hasAttribute('inert')
      if (addedInert) node.setAttribute('inert', '')
      running = { node, finish, addedInert }
      void finished.then(finish)
    },
    finish() {
      running?.finish()
    },
  }
}

/** Shows `node` as a popover, without the browser's move to an `[autofocus]` element inside unless `focus`. */
export function showPopup(node: HTMLElement, focus = true) {
  if (focus) return node.showPopover()
  let autofocused = [node, ...node.querySelectorAll('[autofocus]')]
    .filter((element) => element.hasAttribute('autofocus'))
    .map((element) => [element, element.getAttribute('autofocus') ?? ''] as const)
  for (let [element] of autofocused) element.removeAttribute('autofocus')
  try {
    node.showPopover()
  } finally {
    for (let [element, value] of autofocused) element.setAttribute('autofocus', value)
  }
}

/**
 * Ends the opening motion of a popup the browser opened before the script
 * ran. Taking it over hides and shows it once, which would play that motion
 * again on a popup the reader sees already.
 */
export function skipOpening(node: HTMLElement) {
  for (let animation of node.getAnimations()) {
    if (animation.effect?.getComputedTiming().endTime !== Infinity) animation.finish()
  }
}

/**
 * How a popup closes, decided when the close starts: through its exit, by
 * the `PopupExit` given or its own with `true`, or at once with `false`,
 * `null` or `undefined`.
 */
export type PopupExitDecision = (popover: HTMLElement) => PopupExit | boolean | null | undefined

export interface TopLayerOptions {
  /** Whether it shows, or `null` to leave it alone, such as while the browser runs it natively before the script. */
  open: boolean | null
  /** Whether showing it may move focus to an `[autofocus]` element inside (defaults to `true`). */
  focus?: boolean
  /**
   * How it closes: through its exit, run by its own operations or by the
   * `PopupExit` given, which its owner may finish early, or at once with
   * `false`, such as for a panel another one replaces. A function decides
   * when each close starts, from the closing popover and the state it reads
   * then, such as whether another popup took its place.
   */
  exit?: PopupExit | false | PopupExitDecision
  /** Called once a close finished and the popover is hidden. */
  onExited?: () => void
}

/**
 * Shows the host, a `[popover]`, in the top layer while `open`, and hides it
 * once its exit finishes after `open` turns false. It leaves it alone while
 * `open` is null. The browser hides a closed popover.
 */
export const topLayer: MixinFactory<HTMLElement, [options: TopLayerOptions]> = createMixin<
  HTMLElement,
  [options: TopLayerOptions]
>(
  (handle) => {
    let own = createPopupExit()
    let used: PopupExit = own
    let host: HTMLElement | null = null
    let waiting = false
    handle.signal.addEventListener('abort', () => used.cancel())

    return (options) => {
      // Read before the render makes it a manual popover, which hides one the browser opened.
      let takenOver = waiting && options.open === true && Boolean(host?.matches(':popover-open'))
      waiting = options.open === null
      handle.queueTask((node) => {
        host = node
        let { open, focus = true, exit = own, onExited } = options
        if (open === null || !node.isConnected) return
        let adopt = (next: PopupExit) => {
          if (next === used) return
          used.cancel()
          used = next
        }
        if (exit && typeof exit !== 'function') adopt(exit)
        let shown = node.matches(':popover-open')
        if (open) {
          used.cancel()
          if (shown) return
          showPopup(node, focus)
          if (takenOver) skipOpening(node)
          return
        }
        if (!shown) {
          // Hidden some other way, such as by the browser, it has nothing left to finish.
          if (used.closing) used.cancel()
          return
        }
        // A decision is made once per close: a close that is running already goes on.
        if (typeof exit === 'function' && used.closing) return
        let decided = typeof exit === 'function' ? exit(node) : exit
        if (!decided) {
          used.cancel()
          node.hidePopover()
          onExited?.()
          return
        }
        adopt(decided === true ? own : decided)
        used.close(node, onExited)
      })
      return handle.element
    }
  },
  { ssr: false },
)
