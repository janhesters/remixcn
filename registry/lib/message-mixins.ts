// RemixCN Message mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createElement, createMixin, css } from 'remix/component'
import type { MixInput, MixinFactory, Props } from 'remix/component'

export const messageSenders = ['assistant', 'user'] as const

export type MessageFrom = (typeof messageSenders)[number]

export interface MessageOptions {
  /**
   * Who sent it: `assistant`, the default, sits at the start, as any other
   * sender does, such as a model or a colleague; `user`, the person reading,
   * sits at the end.
   */
  from?: MessageFrom
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const slot = '[data-slot="message"]'
const atEnd = `:where(${slot}[data-align="end"])`
// Only a ghost bubble counts, not a ghost button in the footer.
const withGhostBubble = `:where(${slot}:has([data-slot="bubble"][data-variant="ghost"]))`
const ownFooter = ':scope > [data-slot="message-content"] > [data-slot="message-footer"]'
const footerOffset = '--remixcn-message-footer-offset'

const groupRule = css({ display: 'flex', flexDirection: 'column', gap: space(2), minWidth: 0 })

const messageRule = css({
  position: 'relative',
  display: 'flex',
  gap: space(2),
  width: '100%',
  minWidth: 0,
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  // Reverses the inline order, so the avatar sits at the end, also in right-to-left text.
  '&:where([data-align="end"])': { flexDirection: 'row-reverse' },
})

const avatarRule = css({
  display: 'flex',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  alignSelf: 'flex-end',
  width: 'fit-content',
  minWidth: space(8),
  overflow: 'hidden',
  borderRadius: '9999px',
  backgroundColor: 'var(--muted)',
  // Lines up with the bottom of the bubble instead of the footer below it:
  // by the footer's measured height and gap, or by one line of buttons.
  [`:where(${slot}:has(> [data-slot="message-content"] > [data-slot="message-footer"])) > &`]: {
    translate: `0 calc(-1 * var(${footerOffset}, ${space(8)}))`,
  },
})

const contentRule = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(2.5),
  width: '100%',
  minWidth: 0,
  overflowWrap: 'anywhere',
  // In an end message, every part moves to the end, as in shadcn. Parts set
  // no alignment of their own, except Bubble, which agrees.
  [`${atEnd} > & > [data-slot]`]: { alignSelf: 'flex-end' },
})

const lineStyles = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  maxWidth: '100%',
  minWidth: 0,
  paddingInline: space(3),
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-xs)',
  lineHeight: 'var(--text-xs--line-height)',
  fontWeight: 500,
  [`${withGhostBubble} &`]: { paddingInline: 0 },
} as const

const headerRule = css(lineStyles)
const footerRule = css({ ...lineStyles, [`${atEnd} &`]: { justifyContent: 'flex-end' } })

function withFooterOffset(offset: string, style: Props<'div'>['style']) {
  if (typeof style === 'string') return `${footerOffset}: ${offset}; ${style}`
  return { [footerOffset]: offset, ...style }
}

/**
 * Measures the distance from the bottom of the row to the bottom of the part
 * above its own footer, so the avatar lines up with the bubble however many
 * rows the footer wraps onto and however wide the gap above it is. It writes
 * that distance before the caller's style, so the caller's own declarations
 * still win, and drops it when the footer goes or the mixin is removed.
 */
const messageFooterOffset: MixinFactory<HTMLElement, []> = createMixin<HTMLElement, []>(
  (handle) => {
    let offset: string | undefined
    let stop: (() => void) | undefined

    handle.addEventListener('insert', ({ node }) => {
      stop?.()
      let footer: Element | null = null
      let stopped = false
      let update = () => {
        if (stopped) return
        let next = node.querySelector(ownFooter)
        if (next !== footer) {
          if (footer) resize.unobserve(footer)
          if (next) resize.observe(next)
          footer = next
        }
        let measured: string | undefined
        if (footer) {
          let style = getComputedStyle(node)
          let end =
            node.getBoundingClientRect().bottom - parseFloat(style.paddingBottom) - parseFloat(style.borderBottomWidth)
          let above = footer.previousElementSibling
          let target = above ? above.getBoundingClientRect().bottom : footer.getBoundingClientRect().top
          measured = `${Math.round((end - target) * 100) / 100}px`
        }
        if (measured === offset) return
        offset = measured
        void handle.update()
      }
      let resize = new ResizeObserver(update)
      let mutations = new MutationObserver(update)
      resize.observe(node)
      mutations.observe(node, { childList: true, subtree: true })
      stop = () => {
        stopped = true
        resize.disconnect()
        mutations.disconnect()
      }
      queueMicrotask(update)
    })

    handle.addEventListener('remove', () => {
      stop?.()
      stop = undefined
      offset = undefined
    })

    return (props) => {
      if (offset === undefined) return handle.element
      return createElement(handle.element, { style: withFooterOffset(offset, props.style) })
    }
  },
  { ssr: false },
)

/**
 * One row of a conversation on the element you render: an avatar beside the
 * header, the message surface and the footer. It adds data-slot, data-from
 * and data-align, which its parts and Bubble read, and no role; name the
 * sender in text, such as in `message.header()`.
 *
 * In the browser, inside a client entry, it measures where its footer starts,
 * so the avatar lines up with the bubble however many rows the footer wraps
 * onto. Before that, and on a page that only renders on the server, the
 * avatar assumes a footer of one line.
 */
function root({ from = 'assistant' }: MessageOptions = {}): MixInput<HTMLElement> {
  return [
    messageRule,
    attrs({ 'data-slot': 'message', 'data-from': from, 'data-align': from === 'user' ? 'end' : 'start' }),
    messageFooterOffset(),
  ]
}

/** Stacks consecutive messages from one sender. */
function group(): MixInput<HTMLElement> {
  return [groupRule, attrs({ 'data-slot': 'message-group' })]
}

/**
 * Holds the sender's avatar at the bottom of the row, lined up with the
 * bubble when a footer follows it. Leave it empty on the earlier messages of
 * a group, so they line up with the last one.
 */
function avatar(): MixInput<HTMLElement> {
  return [avatarRule, attrs({ 'data-slot': 'message-avatar' })]
}

/** Holds the header, the bubbles or attachments, and the footer. In a user message, each moves to the end. */
function content(): MixInput<HTMLElement> {
  return [contentRule, attrs({ 'data-slot': 'message-content' })]
}

/** A line above the message, such as the sender's name and the time. It wraps on a narrow screen. */
function header(): MixInput<HTMLElement> {
  return [headerRule, attrs({ 'data-slot': 'message-header' })]
}

/**
 * A line below the message, such as a delivery status and actions. In a user
 * message, it ends at the end too. Say a status in text, not only by color.
 */
function footer(): MixInput<HTMLElement> {
  return [footerRule, attrs({ 'data-slot': 'message-footer' })]
}

/**
 * shadcn's message layout on the elements you render, such as
 * `<div mix={message({ from: 'assistant' })}><div mix={message.content()}>…</div></div>`.
 * The parts need no JavaScript and keep your own attributes and roles; next
 * to a ghost Bubble, the header and footer drop their padding, so their text
 * starts where the bubble's does.
 */
export const message = Object.assign(root, {
  group,
  avatar,
  content,
  header,
  footer,
})
