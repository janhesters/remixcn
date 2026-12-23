// RemixCN Disclosure: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createElement, createMixin, css, on } from 'remix/component'
import type { MixInput } from 'remix/component'

import { disabledControl } from '#remixcn/lib/aria.ts'

/**
 * The open state a disclosure's trigger and panel share, such as a
 * collapsible's or an accordion item's. Its Context holds it, usually with
 * `controllable()` from state.ts, and passes it to both mixins on each render.
 */
export interface Disclosure {
  /** Whether the panel is open. */
  readonly open: boolean
  /** Whether the trigger is disabled, so the panel keeps its state. */
  readonly disabled?: boolean
  /** The trigger's id, which the panel gives focus back to when it closes. */
  readonly triggerId: string
  /** The panel's id, which the open trigger's `aria-controls` names. */
  readonly panelId: string
  /**
   * Proposes `open`, announced from `target`, the part that asks, such as
   * `Controllable<boolean>.set`. Returns whether the change was accepted.
   */
  setOpen(open: boolean, target: EventTarget): boolean
}

export interface DisclosurePanelOptions {
  /**
   * Hides a closed panel with hidden="until-found" instead of hidden, so the
   * browser's find in page can search it and open it on a match.
   */
  hiddenUntilFound?: boolean
}

/**
 * The custom property that holds the panel's height while it opens and
 * closes. It keeps Base UI's Collapsible name, so styles written for it keep
 * working.
 */
export const disclosurePanelHeight = '--collapsible-panel-height'

// Before the browser measures it, and once a transition ends, the panel takes
// its natural height, so it works without JavaScript and follows its content.
const panelStyles = css({
  height: `var(${disclosurePanelHeight}, auto)`,
  transitionProperty: 'height, margin-block',
  transitionDuration: 'var(--duration-normal)',
  transitionTimingFunction: 'var(--ease-out)',
  '&[data-starting-style], &[data-ending-style]': { height: 0 },
  // Only while it moves, so focus rings inside an open panel aren't clipped.
  '&[data-animating]': { overflow: 'hidden' },
})

const triggerMixin = createMixin<HTMLButtonElement, [disclosure: Disclosure]>((handle) => {
  let current: Disclosure

  let toggle = on<HTMLButtonElement, 'click'>('click', (event) => {
    if (event.defaultPrevented || current.disabled) return
    current.setOpen(!current.open, event.currentTarget)
  })

  return (disclosure) => {
    current = disclosure
    let { open, disabled, triggerId, panelId } = disclosure

    return createElement(handle.element, {
      type: 'button',
      id: triggerId,
      'aria-expanded': open ? 'true' : 'false',
      'aria-controls': open ? panelId : undefined,
      'data-panel-open': open ? '' : undefined,
      ...(disabled ? { disabled: true } : null),
      mix: toggle,
    })
  }
})

/**
 * Makes a native `<button>` the trigger of `disclosure`'s panel: it gets the
 * trigger's id, `type="button"`, so it never submits a form, and
 * `aria-expanded`, with `aria-controls` naming the panel while it's open. A
 * click proposes the other state. A click handler of the caller's that runs
 * first, earlier in `mix`, keeps the state with `preventDefault()`. While the
 * disclosure is disabled, so is the button: natively in the server's HTML, and
 * with aria-disabled once it runs in the browser, so the keyboard still reaches it.
 */
export function disclosureTrigger(disclosure: Disclosure): MixInput<HTMLButtonElement> {
  return [triggerMixin(disclosure), disabledControl({ focusableWhenDisabled: true })]
}

/**
 * Resolves once the element's finite transitions and animations end, or the
 * signal aborts. An infinite animation, such as a looping pulse, never holds
 * the panel open, as top-layer.ts's finishAnimations() rule has it.
 */
function animationsFinished(element: Element, signal: AbortSignal): Promise<void> {
  // getAnimations() applies pending style changes first, so it sees the transitions they start.
  let animations = (element.getAnimations?.() ?? []).filter(
    (animation) => animation.effect?.getComputedTiming().endTime !== Infinity,
  )
  if (animations.length === 0 || signal.aborted) return Promise.resolve()

  return new Promise((resolve) => {
    signal.addEventListener('abort', () => resolve(), { once: true })
    void Promise.allSettled(animations.map((animation) => animation.finished)).then(() => resolve())
  })
}

function clearMotion(panel: HTMLElement) {
  panel.removeAttribute('data-starting-style')
  panel.removeAttribute('data-ending-style')
  panel.removeAttribute('data-animating')
  panel.style.removeProperty(disclosurePanelHeight)
}

/** Grows the panel from its current height, or from 0, to its content's height. */
async function expand(panel: HTMLElement, signal: AbortSignal, animate: boolean) {
  let closing = panel.hasAttribute('data-ending-style')
  panel.removeAttribute('data-ending-style')

  if (animate) {
    if (!closing) panel.setAttribute('data-starting-style', '')
    panel.setAttribute('data-animating', '')
    // Reading the height lays out the start state, so dropping it starts the transition.
    panel.style.setProperty(disclosurePanelHeight, `${panel.scrollHeight}px`)
    panel.removeAttribute('data-starting-style')
    await animationsFinished(panel, signal)
    if (signal.aborted) return
  }

  clearMotion(panel)
}

/** Shrinks the panel from its height to 0, moving focus out of it to its trigger first. */
async function collapse(panel: HTMLElement, signal: AbortSignal, triggerId: string) {
  let focused = panel.ownerDocument.activeElement
  if (focused && panel.contains(focused)) {
    let root = panel.getRootNode() as Document | ShadowRoot
    root.getElementById?.(triggerId)?.focus()
  }

  panel.removeAttribute('data-starting-style')
  panel.setAttribute('data-animating', '')
  panel.style.setProperty(disclosurePanelHeight, `${panel.scrollHeight}px`)
  // Lay out the full height first, so the transition starts from it.
  panel.getBoundingClientRect()
  panel.setAttribute('data-ending-style', '')
  await animationsFinished(panel, signal)
}

type Presence = 'open' | 'closing' | 'closed'

/**
 * Whether the server's closed panel with this id lost its hidden attribute
 * before hydration, as the browser's find in page does when it matches the
 * panel's text. Hydration reads the server's node only after this render.
 */
function revealedBeforeHydration(panelId: string) {
  if (typeof document === 'undefined') return false
  let server = document.getElementById(panelId)
  return !!server && server.hasAttribute('data-closed') && !server.hasAttribute('hidden')
}

const panelMixin = createMixin<HTMLElement, [disclosure: Disclosure, options: DisclosurePanelOptions]>((handle) => {
  let presence: Presence | undefined
  let node: HTMLElement | undefined
  let current: Disclosure
  let hiddenUntilFound = false
  let motion: AbortController | undefined
  // The browser shows a panel it finds right away, so that one doesn't animate.
  let found = false
  let refound: ReturnType<typeof setTimeout> | undefined
  // Find in page may reveal a panel before its script hydrates it. Hydration
  // would hide it again, so the first render keeps it shown and proposes open.
  let revealed = false

  function startMotion() {
    motion?.abort()
    motion = new AbortController()
    return motion.signal
  }

  // The browser shows a hidden="until-found" panel when find in page matches
  // it. If the disclosure stays closed, because a listener cancelled the
  // change or its owner didn't render it open, hide it again.
  function propose(host: HTMLElement) {
    found = true
    if (!current.disabled) current.setOpen(true, host)
    clearTimeout(refound)
    refound = setTimeout(() => {
      if (presence !== 'closed') return
      found = false
      if (revealed) {
        revealed = false
        void handle.update()
      } else if (hiddenUntilFound) host.setAttribute('hidden', 'until-found')
    })
  }

  function onBeforeMatch(event: Event) {
    // A nested panel's match bubbles here too, but reveals only that panel.
    if (node && event.target === node && presence === 'closed') propose(node)
  }

  handle.addEventListener('insert', (event) => {
    node = event.node
    node.addEventListener('beforematch', onBeforeMatch)
  })

  handle.addEventListener('remove', () => {
    motion?.abort()
    clearTimeout(refound)
    if (!node) return
    node.removeEventListener('beforematch', onBeforeMatch)
    clearMotion(node)
    node = undefined
  })

  return (disclosure, options) => {
    current = disclosure
    hiddenUntilFound = options.hiddenUntilFound ?? false
    let { open, panelId, triggerId } = disclosure

    if (presence === undefined) {
      // The first render, on the server or in the browser, shows the state as it is.
      presence = open ? 'open' : 'closed'
      if (!open && hiddenUntilFound && revealedBeforeHydration(panelId)) {
        revealed = true
        handle.queueTask((host) => propose(host))
      }
    } else if (open && presence !== 'open') {
      presence = 'open'
      revealed = false
      let signal = startMotion()
      let animate = !found
      found = false
      handle.queueTask((host) => void expand(host, signal, animate))
    } else if (!open && presence === 'open') {
      presence = 'closing'
      let signal = startMotion()
      handle.queueTask(async (host) => {
        await collapse(host, signal, triggerId)
        if (signal.aborted || presence !== 'closing') return
        presence = 'closed'
        await handle.update()
        // Once hidden, the panel drops its closing state, so it opens from 0 as a new panel does.
        if (!signal.aborted && presence === 'closed') clearMotion(host)
      })
    }

    return createElement(handle.element, {
      id: panelId,
      hidden: presence === 'closed' && !revealed ? (hiddenUntilFound ? 'until-found' : true) : undefined,
      // A closing panel still shows, but nothing in it may take focus.
      // Otherwise the caller's inert applies.
      ...(presence === 'closing' ? { inert: true } : null),
      'data-open': open ? '' : undefined,
      'data-closed': open ? undefined : '',
      mix: panelStyles,
    })
  }
})

/**
 * Makes an element the panel of `disclosure`: it gets the panel's id, and
 * stays in the document while closed, hidden, or with `hiddenUntilFound`
 * hidden="until-found", which find in page opens. It grows and shrinks
 * through `--collapsible-panel-height` with the motion tokens, which reduced
 * motion sets to 0s, and hides only once its transition ends. While it
 * closes, it's inert, and focus inside it moves to the trigger. The server
 * renders its state as it is, so it works without JavaScript.
 */
export function disclosurePanel(disclosure: Disclosure, options: DisclosurePanelOptions = {}) {
  return panelMixin(disclosure, options)
}
