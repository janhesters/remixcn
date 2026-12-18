// RemixCN Suggestion mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createMixin, css, on, ref } from 'remix/component'
import type { MixInput } from 'remix/component'

import { disabledUntilRunning } from '#remixcn/lib/aria.ts'
import { defineChangeEvent } from '#remixcn/lib/state.ts'
import type { ChangeEventOf } from '#remixcn/lib/state.ts'

/**
 * Announced from a suggestion's button when the person picks it, with the
 * `suggestion` to send. It bubbles, so one listener on the row serves every
 * suggestion. Cancel it with `preventDefault()` to keep a submit suggestion
 * from sending its form, such as when you send it yourself.
 */
export const SuggestionSelectEvent = defineChangeEvent('remixcn:suggestion-select', (suggestion: string) => ({
  suggestion,
}))
export type SuggestionSelectEvent = ChangeEventOf<typeof SuggestionSelectEvent>

/** Listens for `SuggestionSelectEvent` on the element it's mixed into, such as the row of suggestions. */
export const onSuggestionSelect = SuggestionSelectEvent.on

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
// Room for the 2px focus ring and its 2px offset, which the scrolling row would clip.
const ring = '4px'
// A fifth of the row at most, so large text keeps most of a suggestion in view.
const fadeWidth = `min(${space(10)}, 20%)`
const fades = {
  start: `linear-gradient(to var(--remixcn-suggestions-end), transparent, #000 ${fadeWidth})`,
  end: `linear-gradient(to var(--remixcn-suggestions-end), #000 calc(100% - ${fadeWidth}), transparent)`,
  both: `linear-gradient(to var(--remixcn-suggestions-end), transparent, #000 ${fadeWidth}, #000 calc(100% - ${fadeWidth}), transparent)`,
}

const rowRule = css({
  '--remixcn-suggestions-end': 'right',
  display: 'flex',
  gap: space(2),
  minWidth: 0,
  margin: `calc(-1 * ${ring})`,
  padding: ring,
  overflowX: 'auto',
  overscrollBehaviorX: 'contain',
  scrollbarWidth: 'thin',
  // Keyboard focus scrolls a suggestion into view with room for its ring;
  // the fade lifts meanwhile, so a suggestion as wide as the row fits too.
  scrollPaddingInline: ring,
  '&:dir(rtl)': { '--remixcn-suggestions-end': 'left' },
  '@media not (forced-colors: active)': {
    '&[data-scrollable="start"]': { maskImage: fades.start },
    '&[data-scrollable="end"]': { maskImage: fades.end },
    '&[data-scrollable="start end"]': { maskImage: fades.both },
    // A suggestion with keyboard focus may be wider than the room between
    // the fades, so its label and focus ring show unfaded until focus leaves.
    '&[data-scrollable]:has(> :focus-visible)': { maskImage: 'none' },
  },
})

/**
 * Which ends of a scroller have more to show, in the text's direction:
 * "start", "end", both, or none. scrollLeft runs from 0 to the range, or in
 * right-to-left text from 0 to minus the range.
 */
export function scrollableEdges(scrollLeft: number, range: number): string {
  // Subpixel layouts leave a fraction of a pixel at an end.
  let before = Math.abs(scrollLeft)
  let edges = []
  if (before > 1) edges.push('start')
  if (range - before > 1) edges.push('end')
  return edges.join(' ')
}

const watchEdges = ref<HTMLElement>((element, signal) => {
  let update = () => {
    if (signal.aborted) return
    let edges = scrollableEdges(element.scrollLeft, element.scrollWidth - element.clientWidth)
    if (edges) element.setAttribute('data-scrollable', edges)
    else element.removeAttribute('data-scrollable')
  }
  // Browsers leave a focused suggestion that is partly in view where it is,
  // half outside the row; this scrolls the row, and only the row, to bring
  // all of it in with its ring.
  let reveal = (target: EventTarget | null) => {
    if (!(target instanceof Element) || target.parentElement !== element) return
    let room = parseFloat(ring)
    let frame = element.getBoundingClientRect()
    let box = target.getBoundingClientRect()
    let before = box.left - (frame.left + room)
    let after = box.right - (frame.right - room)
    if (before < 0) element.scrollLeft += before
    else if (after > 0) element.scrollLeft += Math.min(after, before)
  }
  // A resize moves the suggestions under the same scroll offset, so the
  // focused one comes back into view.
  let resize = new ResizeObserver(() => {
    reveal(element.ownerDocument.activeElement)
    update()
  })
  let mutations = new MutationObserver(update)
  resize.observe(element)
  mutations.observe(element, { childList: true, subtree: true, characterData: true })
  element.addEventListener('scroll', update, { passive: true, signal })
  element.addEventListener('focusin', (event) => reveal(event.target), { signal })
  signal.addEventListener('abort', () => {
    resize.disconnect()
    mutations.disconnect()
    // The row may stay without the mixin, and the fade's attribute goes with it.
    element.removeAttribute('data-scrollable')
  })
  update()
})

const rowMixin = createMixin<HTMLElement>((handle) => (props) => {
  let named = props['aria-label'] !== undefined || props['aria-labelledby'] !== undefined

  return (
    <handle.element
      data-slot={props['data-slot'] ?? 'suggestions'}
      role={props.role ?? (named ? 'group' : undefined)}
      mix={watchEdges}
    />
  )
})

const suggestionMixin = createMixin<HTMLButtonElement, [text: string]>((handle) => {
  let suggestion = ''

  let select = on<HTMLButtonElement, 'click'>('click', (event) => {
    if (event.defaultPrevented) return
    if (!event.currentTarget.dispatchEvent(new SuggestionSelectEvent(suggestion))) event.preventDefault()
  })

  return (text, props) => {
    suggestion = text
    let type = props.type ?? 'button'

    return (
      <handle.element
        data-slot={props['data-slot'] ?? 'suggestion'}
        type={type}
        value={text}
        // A native submit works before the browser runs it; an event needs a listener.
        mix={[select, type !== 'submit' && disabledUntilRunning()]}
      />
    )
  }
})

/**
 * Makes the element you render, such as a `<div>`, a row of suggestions that
 * scrolls sideways when they don't fit. It fades the end that has more to
 * show, once it runs in the browser, and keeps a thin scrollbar, so a mouse
 * can drag it too. Put the suggestions directly inside it. Name it, such as
 * with aria-label="Suggestions", and it reads as a group.
 */
export function suggestions(): MixInput<HTMLElement> {
  return [rowRule, rowMixin()]
}

/**
 * Makes the `<button>` you render a prompt the person sends in one press,
 * beside its look, such as `button({ variant: 'outline', size: 'sm' })`. A
 * press announces `SuggestionSelectEvent` with `text`. Unless it's a submit
 * button, it stays disabled until your client entry runs.
 *
 * `text` is also the button's value. With type="submit" and a name, such as
 * name="prompt", the button sends it as that field of its form, also without
 * JavaScript.
 */
export function suggestion(text: string): MixInput<HTMLButtonElement> {
  return suggestionMixin(text)
}
