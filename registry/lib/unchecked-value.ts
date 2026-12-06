// RemixCN Unchecked value: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createMixin } from 'remix/component'
import type { MixinFactory } from 'remix/component'

// A form builds its entries, for a submission or for new FormData(form), and
// then fires formdata with them, so the box's state at that moment decides:
// a reset, a controlled update or a script that set checked needs no sync.
// The off entry follows the rules that would have sent the checked one: the
// box's form owner, also through the form attribute, a name that isn't empty,
// and no disabled box, also inside a disabled fieldset. A blocked submission
// builds no entries, so validation still stops it. The entry comes after the
// form's other entries, and the other entries under the same name stay.
//
// formdata doesn't leave its form's tree, so the mixin listens where it
// always passes: on the box's form owner, which also reaches a form outside
// the document, and on the root of the box's tree, the document or a shadow
// root, which also reaches a form owner that changed without a render, such
// as one its form attribute names that appears later. The form owner and the
// root change without a render too, when the box, a form or an ancestor moves
// or leaves the document, or a form or id attribute changes, so the mixin
// checks both places again after each render, each such change in the root's
// tree and each formdata event it sees. It listens only while it has a value.
// An event that reaches both places adds one entry.

/**
 * Submits `value` under the box's name while it's unchecked, named and
 * enabled, as a native box submits its own value while checked. `undefined`
 * submits nothing, as usual. An empty string is a value too. It runs in the
 * browser only.
 */
export const uncheckedEntry: MixinFactory<HTMLInputElement, [value: string | undefined]> = createMixin<
  HTMLInputElement,
  [value: string | undefined]
>(
  (handle) => {
    let current: string | undefined
    let input: HTMLInputElement | undefined
    let listening: AbortController | undefined
    let observer: MutationObserver | undefined
    let watched: { root: Node; form: HTMLFormElement | null } | undefined
    let handled: Event | undefined
    let disposed = false

    function addEntry(event: FormDataEvent) {
      listen()
      if (event === handled || !input || current === undefined || event.target !== input.form) return
      handled = event
      if (input.checked || input.name === '' || input.matches(':disabled')) return
      event.formData.append(input.name, current)
    }

    function stop() {
      listening?.abort()
      listening = undefined
      observer?.disconnect()
      observer = undefined
      watched = undefined
    }

    function listen() {
      if (!input || current === undefined || disposed) return stop()
      let root = input.getRootNode()
      let form = input.form
      if (listening && watched?.root === root && watched.form === form) return

      stop()
      listening = new AbortController()
      watched = { root, form }
      for (let target of new Set<EventTarget>(form ? [root, form] : [root])) {
        target.addEventListener('formdata', (event) => addEntry(event as FormDataEvent), {
          capture: true,
          signal: listening.signal,
        })
      }
      observer = new MutationObserver(() => listen())
      observer.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['form', 'id'] })
    }

    handle.addEventListener('insert', (event) => {
      input = event.node
      listen()
    })
    handle.addEventListener('remove', () => {
      stop()
      input = undefined
    })
    handle.signal.addEventListener('abort', () => {
      disposed = true
      stop()
    })

    return (value) => {
      current = value
      handle.queueTask((node) => {
        input = node
        listen()
      })
      return handle.element
    }
  },
  { ssr: false },
)
