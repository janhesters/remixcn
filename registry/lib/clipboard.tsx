// RemixCN Clipboard copy: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createMixin, on } from 'remix/component'
import type { MixinFactory, Props } from 'remix/component'

export interface ClipboardCopyOptions {
  /** The text a click copies, exactly. */
  text: string
  /** The status, and the name of a button you named, after a copy. Defaults to "Copied". */
  copiedLabel?: string
  /** The status, and the name of a button you named, after a refusal. Defaults to "Couldn't copy". */
  failedLabel?: string
  /** The result clears when this changes. Defaults to the text. */
  resetKey?: string | number
}

/** How long the button shows that it copied, in milliseconds. */
export const clipboardCopiedDuration = 2000

type CopyState = 'idle' | 'copied' | 'failed'

// One live region per body or modal dialog, since a modal dialog silences the
// rest of the page. It lives as long as a copy button does.
let regions = new Map<Element, { region: HTMLElement | undefined; users: number }>()

function statusHome(host: Element): Element {
  return host.closest('dialog, [aria-modal="true"]') ?? host.ownerDocument.body
}

function statusRegion(home: Element): HTMLElement {
  let entry = regions.get(home) ?? { region: undefined, users: 0 }
  regions.set(home, entry)
  let region = entry.region
  if (region?.isConnected && region.parentNode === home) return region
  region = home.ownerDocument.createElement('span')
  region.setAttribute('role', 'status')
  region.setAttribute('aria-live', 'polite')
  region.setAttribute('aria-atomic', 'true')
  region.setAttribute('data-slot', 'copy-status')
  region.setAttribute(
    'style',
    'position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0',
  )
  home.append(region)
  entry.region = region
  return region
}

function joinStatus(home: Element, signal: AbortSignal) {
  statusRegion(home)
  regions.get(home)!.users++
  signal.addEventListener(
    'abort',
    () => {
      let entry = regions.get(home)
      if (!entry) return
      entry.users--
      if (entry.users > 0) return
      entry.region?.remove()
      regions.delete(home)
    },
    { once: true },
  )
}

// The region sits outside the button, so it takes the button's language for each result.
function speakAs(region: HTMLElement, host: Element) {
  let lang = host.closest('[lang]')?.getAttribute('lang')
  if (lang == null) region.removeAttribute('lang')
  else region.setAttribute('lang', lang)
}

const copyMixin = createMixin<HTMLButtonElement, [options: ClipboardCopyOptions]>((handle) => {
  let running = false
  let host: HTMLButtonElement | undefined
  let home: Element | undefined
  let state: CopyState = 'idle'
  // Numbers each copy, so a late answer for an earlier one changes nothing.
  let attempt = 0
  let timer: ReturnType<typeof setTimeout> | undefined
  let shownKey: string | number | undefined
  let text = ''
  let said = ''

  function say(message: string) {
    if (!home || !host) return
    let region = statusRegion(home)
    // Clears the last status first, so the same words are read again.
    if (message === '' && region.textContent !== said) return
    if (message !== '') speakAs(region, host)
    region.textContent = message
    said = message
  }

  function reset() {
    attempt++
    clearTimeout(timer)
    timer = undefined
    if (state !== 'idle') say('')
    state = 'idle'
  }

  let signal = handle.signal
  signal.addEventListener('abort', () => {
    attempt++
    clearTimeout(timer)
    timer = undefined
  })

  handle.addEventListener('insert', (event) => {
    host = event.node
    home = statusHome(event.node)
    joinStatus(home, signal)
    handle.queueTask(() => {
      running = true
      void handle.update()
    })
  })

  let labels = { copied: 'Copied', failed: "Couldn't copy" }

  let copy = on<HTMLButtonElement, 'click'>('click', (event) => {
    if (event.defaultPrevented) return

    reset()
    say('')
    let current = attempt
    void handle.update()

    let write: Promise<void>
    try {
      write = navigator.clipboard.writeText(text)
    } catch (error) {
      write = Promise.reject(error)
    }

    let settle = (next: CopyState) => {
      if (current !== attempt || signal.aborted) return
      state = next
      say(next === 'copied' ? labels.copied : labels.failed)
      if (next === 'copied') {
        timer = setTimeout(() => {
          timer = undefined
          reset()
          void handle.update()
        }, clipboardCopiedDuration)
      }
      void handle.update()
    }

    write.then(
      () => settle('copied'),
      () => settle('failed'),
    )
  })

  // The mixin's own update may reread an older render's options; keep the latest.
  let seen = new WeakSet<ClipboardCopyOptions>()
  let latest: { options: ClipboardCopyOptions; props: Props<'button'> } | undefined

  return (options, props) => {
    if (latest && options !== latest.options && seen.has(options)) ({ options, props } = latest)
    seen.add(options)
    latest = { options, props }

    let { text: next, copiedLabel = 'Copied', failedLabel = "Couldn't copy", resetKey = next } = options
    text = next
    labels = { copied: copiedLabel, failed: failedLabel }

    // A copied or failed state belongs to the text it copied, or to the reset key.
    if (resetKey !== shownKey) {
      if (shownKey !== undefined) reset()
      shownKey = resetKey
    }

    let label = props['aria-label']
    let shown = state === 'copied' ? copiedLabel : state === 'failed' ? failedLabel : undefined

    return (
      <handle.element
        type="button"
        data-copied={state === 'copied' ? '' : undefined}
        data-copy-failed={state === 'failed' ? '' : undefined}
        disabled={Boolean(props.disabled) || !running}
        aria-label={label !== undefined && shown ? shown : label}
        mix={copy}
      />
    )
  }
})

/**
 * Makes the `<button>` you render copy `text` exactly. Once the browser
 * confirms, it shows data-copied for two seconds; a refusal shows
 * data-copy-failed. A shared live region reads each result in the button's
 * language, and a button you named with aria-label takes it as its name. It's
 * type="button" and disabled until it runs in your client entry. A click
 * handler before it can cancel the copy with preventDefault().
 */
export const clipboardCopy: MixinFactory<HTMLButtonElement, [options: ClipboardCopyOptions]> = copyMixin
