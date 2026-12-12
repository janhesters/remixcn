// RemixCN Announcer: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createMixin } from 'remix/component'
import type { MixinFactory } from 'remix/component'

// Reads changes aloud through one live region, such as a step's new status
// or a stream that finished. Each update passes its phrases together, and
// goes out as one change of the region's text, so a screen reader hears it
// whole and never word by word. Which changes are worth hearing, and how the
// region looks, stay the caller's: hide it with `visuallyHidden` from `styles.ts`.

/** How urgently a screen reader reads the region: after what it's saying, or at once. */
export type Politeness = 'polite' | 'assertive'

export interface Announcer {
  /**
   * Queues one update for the region: its phrases, read together as one
   * change, joined in their order, each phrase once and without text that is
   * empty once its white space collapses. Every call is an update of its own
   * and gets its own change, in the order they came, also when its words
   * match an update that isn't written yet. An update without words, and
   * everything queued while no region is attached, is dropped.
   */
  announce(phrases: readonly string[]): void
  /** Writes into `region` until `signal` aborts. A second region replaces the first. */
  attach(region: HTMLElement, signal: AbortSignal): void
}

export interface AnnouncerOptions {
  /** Joins the phrases of one update. Defaults to '. '. */
  separator?: string
  /** Ends the announcer, such as the owner's `handle.signal`: it drops its queue and takes no more. */
  signal?: AbortSignal
}

export interface LiveRegionOptions {
  /** Defaults to polite. */
  politeness?: Politeness
}

function collapse(text: string) {
  return text.replace(/\s+/g, ' ').trim()
}

/** The text a screen reader reads for an element: its text without the parts hidden from assistive technology. */
export function spokenText(element: Element) {
  let copy = element.cloneNode(true) as Element
  for (let hidden of copy.querySelectorAll('[aria-hidden="true"]')) hidden.remove()
  return collapse(copy.textContent ?? '')
}

/** Makes an announcer. Attach its region with `liveRegion()`, or with `attach()` on any DOM. */
export function createAnnouncer({ separator = '. ', signal }: AnnouncerOptions = {}): Announcer {
  let region: HTMLElement | undefined
  let queued: string[] = []
  let ended = signal?.aborted ?? false
  let detach: AbortController | undefined
  let timer: ReturnType<typeof setTimeout> | undefined

  function drop() {
    clearTimeout(timer)
    timer = undefined
    queued = []
  }

  signal?.addEventListener(
    'abort',
    () => {
      ended = true
      drop()
      detach?.abort()
    },
    { once: true },
  )

  // Each update is written in a task of its own, in the order they came, so a later one never replaces it in the same script run.
  function writeNext() {
    timer = undefined
    let message = queued.shift()
    if (!region || message === undefined) return
    // The same words again must still change the text, or nothing is read.
    region.textContent = region.textContent === message ? `${message} ` : message
    if (queued.length > 0) timer = setTimeout(writeNext)
  }

  return {
    announce(phrases) {
      if (ended || !region) return
      let message = [...new Set(phrases.map(collapse).filter(Boolean))].join(separator)
      if (!message) return
      queued.push(message)
      timer ??= setTimeout(writeNext)
    },

    attach(node, attachSignal) {
      if (ended || attachSignal.aborted) return
      detach?.abort()
      let attachment = new AbortController()
      detach = attachment
      attachSignal.addEventListener('abort', () => attachment.abort(), { once: true, signal: attachment.signal })
      region = node
      attachment.signal.addEventListener(
        'abort',
        () => {
          if (detach === attachment) detach = undefined
          if (region !== node) return
          region = undefined
          drop()
        },
        { once: true },
      )
    },
  }
}

const regionMixin = createMixin<HTMLElement, [announcer: Announcer, options?: LiveRegionOptions]>((handle) => {
  let host: HTMLElement | undefined
  let announcer: Announcer | undefined
  let attached: { announcer: Announcer; controller: AbortController } | undefined

  function sync() {
    if (attached && (attached.announcer !== announcer || !host)) {
      attached.controller.abort()
      attached = undefined
    }
    if (!attached && host && announcer) {
      attached = { announcer, controller: new AbortController() }
      announcer.attach(host, attached.controller.signal)
    }
  }

  handle.addEventListener('insert', (event) => {
    host = event.node
    sync()
  })

  handle.addEventListener('remove', () => {
    host = undefined
    sync()
  })

  return (next, { politeness = 'polite' } = {}) => {
    if (next !== announcer) {
      announcer = next
      if (host) handle.queueTask(sync)
    }
    // The server renders the region empty, so it's in the page before the first words arrive.
    return (
      <handle.element
        role={politeness === 'assertive' ? 'alert' : 'status'}
        aria-live={politeness}
        aria-atomic="true"
      />
    )
  }
})

/**
 * Makes its host the live region `announcer` writes into, from its insertion
 * until its removal or this mixin's. The server renders its role, `status` or
 * `alert`, with `aria-live` and `aria-atomic`, so the region is in the page
 * before any words arrive. Keep the host empty: the announcer owns its text.
 */
export const liveRegion: MixinFactory<HTMLElement, [announcer: Announcer, options?: LiveRegionOptions]> = regionMixin
