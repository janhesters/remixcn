// RemixCN Native dialog: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from Remix (MIT, Copyright (c) 2025 Shopify Inc.).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createMixin } from 'remix/component'
import type { MixinFactory } from 'remix/component'

import { finishAnimations } from '#remixcn/lib/top-layer.ts'

export interface NativeDialogOptions {
  /** Whether the dialog is open, or `null` to leave the native dialog as the browser has it. */
  open: boolean | null
  /** Opens it with `showModal()`, else with `show()`. */
  modal: boolean
  /** Called when the browser closed it without being asked, such as a form with `method="dialog"`. */
  onNativeClose: (event: Event) => void
  /** Called once the motion of an opening or closing finished, on the dialog and its `::backdrop`. */
  onSettled: (open: boolean) => void
}

const switching = new WeakSet<HTMLDialogElement>()

/** Whether `dialog` is switching between modal and not, so focus leaves it only for a moment. */
export function isSwitchingModality(dialog: HTMLDialogElement): boolean {
  return switching.has(dialog)
}

/**
 * Opens and closes your native `<dialog>` to match `open`, modal or not, and
 * keeps focus inside while it switches. Removing it closes a dialog it left
 * open, so the page behind a modal one doesn't stay inert.
 */
export const nativeDialog: MixinFactory<HTMLDialogElement, [options: NativeDialogOptions]> = createMixin<
  HTMLDialogElement,
  [options: NativeDialogOptions]
>(
  (handle) => {
    let host: HTMLDialogElement | null = null
    let options: NativeDialogOptions
    let settled: boolean | undefined
    // The state it last moved the dialog to, which a close the browser made doesn't change.
    let shown = false
    let generation = 0

    // After the dialog's and backdrop's own motion; a newer change supersedes it.
    function settle(open: boolean) {
      shown = open
      let current = ++generation
      let motion = host ? finishAnimations([host], ['::backdrop']) : undefined
      void (motion ?? Promise.resolve()).then(() => {
        if (current !== generation || settled === open) return
        settled = open
        options.onSettled(open)
      })
    }

    function sync() {
      if (!host?.isConnected || options.open === null) return
      let { open, modal } = options

      if (open) {
        if (host.open && host.matches(':modal') === modal) return
        // Switching between modal and not, or the open attribute from the server.
        let active = host.ownerDocument.activeElement
        let focused = host.open && active instanceof HTMLElement && host.contains(active) ? active : null
        switching.add(host)
        try {
          if (host.open) host.close()
          if (modal) host.showModal()
          else host.show()
          focused?.focus({ preventScroll: true })
        } finally {
          switching.delete(host)
        }
        settle(true)
      } else if (shown || host.open) {
        if (host.open) host.close()
        settle(false)
      }
    }

    handle.addEventListener('insert', (event) => {
      host = event.node
      settled = host.open
      shown = host.open
      host.addEventListener(
        'close',
        (event) => {
          // Our own close() fires this later; by then the dialog is closed in our state, or open again.
          if (host?.open || !options.open) return
          options.onNativeClose(event)
        },
        { signal: handle.signal },
      )
      sync()
    })

    handle.addEventListener('remove', () => {
      let released = host
      host = null
      generation++
      // One it opened lets go of the page, also while its element stays mounted.
      if (released?.open && options.open) released.close()
    })

    return (nextOptions) => {
      options = nextOptions
      if (host) handle.queueTask(sync)
      return handle.element
    }
  },
  { ssr: false },
)
