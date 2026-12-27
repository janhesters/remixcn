// RemixCN Message Scroller examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// Message Scroller examples, after the demos on shadcn's Message Scroller
// page, in its order and with its text. The replies are scripted: a send adds
// the next question, waits a second and streams the scripted answer a few
// words at a time. The examples fetch nothing and call no AI. The scroller
// needs the browser, so each example is a client entry. Without it, every
// message is still in the page and the transcript scrolls natively.
import { clientEntry, css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { ArrowDownIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { bubble } from '#remixcn/ui/bubble.tsx'
import type { BubbleVariant } from '#remixcn/ui/bubble.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { card } from '#remixcn/ui/card.tsx'
import { menu } from '#remixcn/ui/dropdown-menu.tsx'
import { empty } from '#remixcn/ui/empty.tsx'
import { hoverCard } from '#remixcn/ui/hover-card.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'
import { marker } from '#remixcn/ui/marker.tsx'
import { message } from '#remixcn/ui/message.tsx'
import {
  getMessageScroller,
  messageScroller,
  watchMessageScrollerScrollable,
  watchMessageScrollerVisibility,
} from '#remixcn/ui/message-scroller.tsx'
import type { MessageScrollerDefaultScrollPosition } from '#remixcn/ui/message-scroller.tsx'
import { onSelectChange, select } from '#remixcn/ui/select.tsx'
import { onSliderChange, slider } from '#remixcn/ui/slider.tsx'
import { toast } from '#remixcn/ui/sonner.tsx'
import { onTabsChange, tabs } from '#remixcn/ui/tabs.tsx'
import { onToggleGroupChange, toggleGroup } from '#remixcn/ui/toggle-group.tsx'
import { tooltip } from '#remixcn/ui/tooltip.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: 'xs' | 'sm') => ({
  fontSize: `var(--text-${size})`,
  lineHeight: `var(--text-${size}--line-height)`,
})

const styles = {
  // shadcn's frame: a column up to 24rem wide, with its caption below.
  frame: css({
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    gap: space(4),
    width: '100%',
    maxWidth: '24rem',
    minWidth: 0,
    marginInline: 'auto',
  }),
  // shadcn's Card with h-140 and gap-0: the transcript takes the room between header and footer.
  cardBox: css({ position: 'relative' }),
  card: css({ height: '35rem', gap: 0 }),
  content: css({ flex: '1 1 0', minHeight: 0, overflow: 'hidden', paddingInline: 0 }),
  transcript: css({ padding: 'var(--card-spacing)' }),
  tightTranscript: css({ gap: space(4), padding: 'var(--card-spacing)' }),
  stackedFooter: css({ flexDirection: 'column', alignItems: 'stretch', textAlign: 'center' }),
  caption: css({
    ...text('xs'),
    margin: 0,
    paddingInline: space(0.5),
    color: 'var(--muted-foreground)',
    textAlign: 'center',
    textWrap: 'balance',
  }),
  hint: css({ ...text('xs'), margin: 0, color: 'var(--muted-foreground)' }),
  paragraphs: css({
    display: 'flex',
    flexDirection: 'column',
    gap: space(2),
    '& p': { margin: 0, whiteSpace: 'pre-wrap' },
  }),
  form: css({ width: '100%' }),
  queued: css({
    ...text('sm'),
    boxSizing: 'border-box',
    width: '100%',
    height: space(14),
    paddingBlock: space(2.5),
    paddingInline: space(3),
    '& > span': {
      display: '-webkit-box',
      WebkitBoxOrient: 'vertical',
      '--line-clamp': '2',
      WebkitLineClamp: 'var(--line-clamp)',
      overflow: 'hidden',
      opacity: 0.6,
    },
    '& > span[data-status="ready"]': { opacity: 1 },
  }),
  muted: css({ color: 'var(--muted-foreground)' }),
  addon: css({ paddingBlockStart: space(1) }),
  end: css({ marginInlineStart: 'auto' }),
  roleItem: css({
    flexShrink: 1,
    minWidth: 0,
    height: 'auto',
    minHeight: '2rem',
    whiteSpace: 'normal',
    overflowWrap: 'anywhere',
  }),
  peek: css({ display: 'flex', alignItems: 'center', gap: space(2), width: space(28) }),
  peekValue: css({ ...text('xs'), color: 'var(--muted-foreground)', fontVariantNumeric: 'tabular-nums' }),
  menu: css({ width: space(44) }),
  wideMenu: css({ width: space(64) }),
  clamp: css({ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }),
  tabs: css({ width: '100%', '& [role="tablist"]': { width: '100%' } }),
  // The three tabs share the row evenly, and none gets narrower than its name.
  equalTab: css({ flex: '1 1 0%', minWidth: 'min-content' }),
  outlineCorner: css({
    position: 'absolute',
    insetBlockStart: '50%',
    insetInlineEnd: space(1),
    translate: '0 -50%',
    // Beside the card where the window has room for it, as in shadcn.
    '@media (min-width: 40rem)': { insetInlineEnd: space(-12) },
  }),
  outlineTrigger: css({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space(1),
    width: space(9),
    height: space(9),
    padding: 0,
    border: '1px solid transparent',
    borderRadius: 'var(--radius-md)',
    backgroundColor: 'transparent',
    color: 'inherit',
    '& > span': {
      width: space(4),
      height: space(0.5),
      borderRadius: '999px',
      backgroundColor: 'color-mix(in oklab, var(--muted-foreground) 40%, transparent)',
    },
    '& > span[data-current="true"]': { backgroundColor: 'var(--foreground)' },
    '@media (forced-colors: active)': {
      '& > span': { backgroundColor: 'GrayText' },
      '& > span[data-current="true"]': { backgroundColor: 'CanvasText' },
    },
  }),
  outlineList: css({
    '&:popover-open': { display: 'flex', flexDirection: 'column', gap: space(1) },
    width: space(64),
    padding: space(1),
    borderRadius: 'var(--radius-2xl)',
  }),
  outlineItem: css({
    ...text('sm'),
    display: 'flex',
    alignItems: 'center',
    minHeight: space(7),
    paddingBlock: space(1.5),
    paddingInline: space(2),
    border: '1px solid transparent',
    borderRadius: 'var(--radius-xl)',
    backgroundColor: 'transparent',
    color: 'inherit',
    font: 'inherit',
    textAlign: 'start',
    '@media (hover: hover)': {
      '&:hover': { backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' },
    },
    '&:focus-visible, &[aria-current]': {
      backgroundColor: 'var(--accent)',
      color: 'var(--accent-foreground)',
    },
    '@media (forced-colors: active)': { '&[aria-current]': { borderColor: 'Highlight' } },
  }),
}

// The icons shadcn's demos name, on Icon's 24 by 24 grid.
function RotateCwIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
    </Icon>
  )
}

function ArrowUpIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m5 12 7-7 7 7" />
      <path d="M12 19V5" />
    </Icon>
  )
}

function PlusIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </Icon>
  )
}

function PaperclipIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M13.234 20.252 21 12.3" />
      <path d="m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486" />
    </Icon>
  )
}

function ImageIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </Icon>
  )
}

function TelescopeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44" />
      <path d="m13.56 11.747 4.332-.924" />
      <path d="m16 21-3.105-6.21" />
      <path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z" />
      <path d="m6.158 8.633 1.114 4.456" />
      <path d="m8 21 3.105-6.21" />
      <circle cx="12" cy="13" r="2" />
    </Icon>
  )
}

function GlobeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </Icon>
  )
}

function MessageCircleDashedIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M13.5 3.1c-.5 0-1-.1-1.5-.1s-1 .1-1.5.1" />
      <path d="M19.3 6.8a10.45 10.45 0 0 0-2.1-2.1" />
      <path d="M20.9 13.5c.1-.5.1-1 .1-1.5s-.1-1-.1-1.5" />
      <path d="M17.2 19.3a10.45 10.45 0 0 0 2.1-2.1" />
      <path d="M10.5 20.9c.5.1 1 .1 1.5.1s1-.1 1.5-.1" />
      <path d="M3.5 17.5 2 22l4.5-1.5" />
      <path d="M3.1 10.5c0 .5-.1 1-.1 1.5s.1 1 .1 1.5" />
      <path d="M6.8 4.7a10.45 10.45 0 0 0-2.1 2.1" />
    </Icon>
  )
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
}

type Status = 'ready' | 'submitted' | 'streaming'

// The entrances of shadcn's message animation presets, with the motion tokens,
// so reduced motion shows the message at once.
const animations = {
  fade: { name: 'Fade', from: { opacity: 0 }, easing: 'ease-out' },
  'slide-up': { name: 'Slide Up', from: { opacity: 0, translate: '0 10px' }, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
  'slide-side': {
    name: 'Slide Side',
    from: { opacity: 0, translate: '18px 0' },
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
  pop: {
    name: 'Pop',
    from: { opacity: 0, scale: '0.94', translate: '0 6px', transformOrigin: '100% 100%' },
    easing: 'cubic-bezier(0.34, 1.4, 0.64, 1)',
  },
  'spring-bounce': {
    name: 'Spring Bounce',
    from: { opacity: 0, scale: '0.96', translate: '0 12px' },
    easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
  'blur-fade': { name: 'Blur Fade', from: { opacity: 0, filter: 'blur(4px)', translate: '0 6px' }, easing: 'ease-out' },
  'scale-fade': { name: 'Scale Fade', from: { opacity: 0, scale: '0.98' }, easing: 'ease-out' },
} as const

type AnimationId = keyof typeof animations

const entrances = Object.fromEntries(
  Object.entries(animations).map(([id, { from, easing }]) => [
    id,
    css({
      animation: `remixcn-message-${id} calc(var(--duration-normal) * 1.3) ${easing} both`,
      [`@keyframes remixcn-message-${id}`]: { from: { ...from } },
    } as Parameters<typeof css>[0]),
  ]),
) as Record<AnimationId, ReturnType<typeof css>>

/** Builds a script from [question, answer] pairs, as shadcn's chat builder does. */
function script(prefix: string, turns: Array<[question: string, answer: string, id?: string]>): ChatMessage[] {
  return turns.flatMap(([question, answer, id], index): ChatMessage[] => [
    { id: id ?? `${prefix}-${index + 1}-user`, role: 'user', text: question },
    { id: `${prefix}-${index + 1}-assistant`, role: 'assistant', text: answer },
  ])
}

/**
 * A scripted chat for one client entry: send adds the next question, waits a
 * second, then streams its answer a few words at a time. Each change calls
 * handle.update(), and the timers stop when the entry goes away.
 */
function scriptedChat(handle: Handle<any>, messages: ChatMessage[], { initial = 0, delay = 20 } = {}) {
  let chat = {
    messages: messages.slice(0, initial),
    status: 'ready' as Status,
    /** The questions sent here, which animate in, with the entrance each was sent with. */
    sent: new Map<string, AnimationId>(),
    get next(): ChatMessage | undefined {
      let question = messages[chat.messages.length]
      return question?.role === 'user' ? question : undefined
    },
    get busy() {
      return chat.status !== 'ready'
    },
    send(animation: AnimationId = 'slide-up') {
      let question = chat.next
      let answer = messages[chat.messages.length + 1]
      if (!question || chat.busy) return
      chat.sent.set(question.id, animation)
      chat.messages = [...chat.messages, question]
      chat.status = 'submitted'
      void handle.update()
      if (!answer) {
        chat.status = 'ready'
        return
      }
      timer = setTimeout(() => stream(answer), 1000)
    },
    reset() {
      clearTimeout(timer)
      chat.messages = messages.slice(0, initial)
      chat.status = 'ready'
      chat.sent.clear()
      void handle.update()
    },
  }
  let timer: ReturnType<typeof setTimeout> | undefined
  handle.signal.addEventListener('abort', () => clearTimeout(timer))

  function stream(answer: ChatMessage) {
    let words = answer.text.split(' ')
    let shown = 0
    chat.status = 'streaming'
    chat.messages = [...chat.messages, { ...answer, text: '' }]
    let tick = () => {
      shown += 2
      let partial = words.slice(0, shown).join(' ')
      chat.messages = chat.messages.map((message) =>
        message.id === answer.id ? { ...message, text: partial } : message,
      )
      if (shown < words.length) timer = setTimeout(tick, delay)
      else chat.status = 'ready'
      void handle.update()
    }
    tick()
  }

  return chat
}

type Chat = ReturnType<typeof scriptedChat>

/** Splits text into paragraphs at blank lines. */
const paragraphsOf = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)

/**
 * One row of a transcript: the scroller's item around a Message with a muted
 * bubble for the user and a ghost one for the assistant, as shadcn's
 * MessageAnimated draws it. A question sent here slides in.
 */
function ChatRow(
  handle: Handle<{
    message: ChatMessage
    scrollAnchor?: boolean
    entering?: AnimationId
    userVariant?: BubbleVariant
    assistantVariant?: BubbleVariant
  }>,
) {
  return () => {
    let { message: turn, scrollAnchor, entering, userVariant = 'muted', assistantVariant = 'ghost' } = handle.props
    let user = turn.role === 'user'
    return (
      <div
        mix={[
          messageScroller.item({ messageId: turn.id, scrollAnchor: scrollAnchor ?? user }),
          entering ? entrances[entering] : undefined,
        ]}
      >
        <div mix={message({ from: turn.role })}>
          <div mix={message.content()}>
            <div mix={bubble({ variant: user ? userVariant : assistantVariant })}>
              <div mix={[bubble.content(), styles.paragraphs]}>
                {paragraphsOf(turn.text).map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

/** The frame every example shares: a card with a header, the transcript, a footer, and a caption below. */
function ChatCard(
  handle: Handle<{
    title: string
    description: string
    action?: RemixNode
    footer?: RemixNode
    footerMix?: ReturnType<typeof css>
    caption: string
    /** Sits beside the card, outside its clipped content, such as an outline. */
    aside?: RemixNode
    children?: RemixNode
  }>,
) {
  return () => {
    let { title, description, action, footer, footerMix, caption, aside, children } = handle.props
    return (
      <div mix={styles.frame}>
        <div mix={styles.cardBox}>
          <div mix={[card(), styles.card]}>
            <div mix={card.header({ border: true })}>
              <div mix={card.title()}>{title}</div>
              <div mix={card.description()}>{description}</div>
              {action ? <div mix={card.action()}>{action}</div> : null}
            </div>
            <div mix={[card.content(), styles.content]}>{children}</div>
            {footer ? <div mix={[card.footer(), footerMix]}>{footer}</div> : null}
          </div>
          {aside}
        </div>
        <p mix={styles.caption}>{caption}</p>
      </div>
    )
  }
}

/** The card's reset button, an outlined icon with a tooltip. */
function ResetButton(handle: Handle<{ label: string; disabled?: boolean; onReset: () => void }>) {
  return () => {
    let { label, disabled } = handle.props
    return (
      <tooltip.Context>
        <button
          type="button"
          aria-label={label}
          aria-disabled={disabled ? 'true' : undefined}
          mix={[
            button({ variant: 'outline', size: 'icon' }),
            tooltip.trigger(),
            on('click', () => {
              if (!handle.props.disabled) handle.props.onReset()
            }),
          ]}
        >
          <RotateCwIcon />
        </button>
        <tooltip.Portal>
          <div mix={tooltip.content()}>Reset</div>
        </tooltip.Portal>
      </tooltip.Context>
    )
  }
}

/** The empty transcript, with its icon, title and description. */
function EmptyChat(handle: Handle<{ title: string; description: string }>) {
  return () => (
    <div mix={[empty(), css({ height: '100%' })]}>
      <div mix={empty.header()}>
        <div mix={empty.media({ variant: 'icon' })}>
          <MessageCircleDashedIcon />
        </div>
        <div mix={empty.title()}>{handle.props.title}</div>
        <div mix={empty.description()}>{handle.props.description}</div>
      </div>
    </div>
  )
}

/**
 * The transcript of a scripted chat: every message so far, the scroller's
 * jump button, and aria-busy while a reply is on its way.
 */
function ChatTranscript(
  handle: Handle<{
    messages: ChatMessage[]
    sent: Map<string, AnimationId>
    busy?: boolean
    label: string
    anchor?: 'user' | 'assistant'
  }>,
) {
  return () => {
    let { messages, sent, busy, label, anchor = 'user' } = handle.props
    return (
      <div mix={messageScroller.root()}>
        <div aria-label={label} mix={messageScroller.viewport()}>
          <div aria-busy={busy ? 'true' : undefined} mix={[messageScroller.content(), styles.transcript]}>
            {messages.map((message) => (
              <ChatRow
                key={message.id}
                message={message}
                scrollAnchor={message.role === anchor}
                entering={sent.get(message.id)}
              />
            ))}
          </div>
        </div>
        <button mix={[button({ variant: 'secondary', size: 'icon-sm' }), messageScroller.toBottom()]}>
          <ArrowDownIcon />
        </button>
      </div>
    )
  }
}

/**
 * shadcn's demo composer: the queued question in place of a text field, a
 * menu of things to add, and Send. The demo is read only, so the menu's items
 * do nothing.
 */
function Composer(handle: Handle<{ chat: Chat; empty: string; children?: RemixNode }>) {
  return () => {
    let { chat, empty, children } = handle.props
    let next = chat.next
    return (
      <form
        mix={[
          styles.form,
          on<HTMLFormElement, 'submit'>('submit', (event) => {
            event.preventDefault()
            handle.props.chat.send()
          }),
        ]}
      >
        <div aria-label="Next message" mix={inputGroup()}>
          <div mix={styles.queued}>
            <span data-status={chat.status}>{next ? next.text : <span mix={styles.muted}>{empty}</span>}</span>
          </div>
          <div mix={[inputGroup.addon({ align: 'block-end' }), styles.addon]}>
            <menu.Context>
              <button
                aria-label="Add files"
                mix={[inputGroup.button({ variant: 'outline', size: 'icon-sm' }), menu.trigger()]}
              >
                <PlusIcon />
              </button>
              <div mix={[menu.content({ align: 'start', side: 'top' }), styles.menu]}>
                <button mix={menu.item()}>
                  <PaperclipIcon />
                  Add Photos & Files
                </button>
                <hr mix={menu.separator()} />
                <button mix={menu.item()}>
                  <ImageIcon />
                  Create Image
                </button>
                <button mix={menu.item()}>
                  <TelescopeIcon />
                  Deep Research
                </button>
                <button mix={menu.item()}>
                  <GlobeIcon />
                  Web Search
                </button>
              </div>
            </menu.Context>
            {children}
            <button
              type="submit"
              aria-label="Send"
              disabled={!next || chat.busy}
              mix={[
                inputGroup.button({ variant: 'default', size: 'icon-sm', focusableWhenDisabled: true }),
                styles.end,
              ]}
            >
              <ArrowUpIcon />
            </button>
          </div>
        </div>
      </form>
    )
  }
}

const assistantScript = script('chat', [
  [
    "I'm building a chat for our app and the scroll behavior is driving me nuts. Every time the AI streams a reply, the whole thread jumps around.",
    "That's the classic streaming scroll problem. Put your message list in `messageScroller.viewport()` and turn on `autoScroll` — the viewport pins to the bottom as tokens arrive, so users always see the latest text land in place.\n\nThe important part: it only auto-scrolls while the reader is already at the bottom. The moment they scroll up to read something earlier, auto-scroll backs off and their position is preserved. You get smooth streaming without fighting the user's intent.",
  ],
  [
    'Okay, but when someone sends a new message the view still feels jarring — like the whole conversation reloads from the top.',
    "`messageScroller.item()` fixes that with turn anchoring. Set `scrollAnchor` on the turn that should settle near the top instead of blindly snapping to the document bottom.\n\nIt also leaves a small peek of the previous exchange visible above the anchor, so context isn't lost. The reply starts in view without that disorienting jump you get from a plain overflow container.",
  ],
  [
    "And if they've scrolled up to re-read an older answer? I don't want to yank them back down.",
    "You won't. Auto-scroll only runs when the viewport is already pinned to the bottom, so scrolling up is a deliberate opt-out — their place in the thread stays put even as new tokens keep arriving below.\n\nWhen there is content they haven't seen yet, the `messageScroller.toBottom()` button appears at the bottom of the viewport. One tap jumps them back to the newest message and re-engages auto-scroll. Same pattern as Slack or iMessage: quiet when you're caught up, helpful when you're not.",
  ],
  [
    'Last one — does this work with assistive tech?',
    '`messageScroller.content()` sets `role="log"` and `aria-relevant="additions"` by default, so screen readers announce new messages as they stream in.\n\nThe scroll button is a real `<button>` with a visually hidden label, and it\'s removed from the tab order when you\'re already at the bottom — no ghost focus stops.',
  ],
])

/**
 * A new chat that starts empty. Send streams the scripted conversation one
 * turn at a time: each question settles near the top and its reply streams
 * below it. Reset starts over.
 */
export const MessageScrollerDemo = clientEntry(import.meta.url, function MessageScrollerDemo(handle: Handle) {
  let chat = scriptedChat(handle, assistantScript)
  return () => (
    <messageScroller.Context>
      <ChatCard
        title="New Chat"
        description="How can I help you today?"
        action={<ResetButton label="Reset conversation" disabled={chat.busy} onReset={chat.reset} />}
        footer={<Composer chat={chat} empty="No messages queued. Reset the conversation." />}
        caption="Demo is read only. Press send to send messages."
      >
        {chat.messages.length === 0 ? (
          <EmptyChat
            title="Morning, shadcn!"
            description="What are we working on today? Press send to start a new conversation"
          />
        ) : (
          <ChatTranscript messages={chat.messages} sent={chat.sent} busy={chat.busy} label="New chat messages" />
        )}
      </ChatCard>
    </messageScroller.Context>
  )
})

const anchoringScript: ChatMessage[] = [
  {
    id: 'anchor-1-user',
    role: 'user',
    text: 'Can you show me how anchoring behaves when a new prompt starts the turn?',
  },
  {
    id: 'anchor-1-assistant',
    role: 'assistant',
    text: 'Append the user prompt first, then append the assistant response. With User selected, the prompt settles near the top and the assistant response fills in below it.',
  },
  { id: 'anchor-2-user', role: 'user', text: 'What changes when assistant messages are the anchor?' },
  {
    id: 'anchor-2-assistant',
    role: 'assistant',
    text: 'Now each assistant response is the item the scroller keeps in view. This is useful when the reply is the moment you want readers to land on after each turn.',
  },
  { id: 'anchor-3-user', role: 'user', text: 'Can I switch roles and keep adding turns?' },
  {
    id: 'anchor-3-assistant',
    role: 'assistant',
    text: 'Yes. The next appended message with the selected role becomes the anchor, so you can compare user and assistant anchoring without resetting the demo.',
  },
]

/**
 * The row marked scrollAnchor starts a turn: a new one settles near the top.
 * Choose whether the user's messages or the assistant's anchor, then send the
 * scripted messages one at a time to compare where they settle.
 */
export const MessageScrollerAnchoring = clientEntry(import.meta.url, function MessageScrollerAnchoring(handle: Handle) {
  let anchor: 'user' | 'assistant' = 'user'
  let messages: ChatMessage[] = []
  let sent = new Map<string, AnimationId>()

  function reset() {
    messages = []
    sent.clear()
    void handle.update()
  }

  return () => {
    let next = anchoringScript[messages.length]
    return (
      <ChatCard
        title="Anchoring Turns"
        description="Choose which role settles near the top edge."
        action={<ResetButton label="Reset anchored turns" disabled={messages.length === 0} onReset={reset} />}
        footer={
          <>
            <toggleGroup.Context value={[anchor]}>
              <div
                aria-label="Select scroll anchor role"
                mix={[
                  toggleGroup.root(),
                  onToggleGroupChange((event) => {
                    let value = event.value[0]
                    if (value !== 'user' && value !== 'assistant') {
                      event.preventDefault()
                      return
                    }
                    anchor = value
                    reset()
                  }),
                ]}
              >
                <button aria-label="Anchor user messages" mix={[toggleGroup.item({ value: 'user' }), styles.roleItem]}>
                  User
                </button>
                <button
                  aria-label="Anchor assistant messages"
                  mix={[toggleGroup.item({ value: 'assistant' }), styles.roleItem]}
                >
                  Assistant
                </button>
              </div>
            </toggleGroup.Context>
            <button
              aria-label="Send Message"
              disabled={!next}
              mix={[
                button({ size: 'icon', focusableWhenDisabled: true }),
                styles.end,
                on('click', () => {
                  let message = anchoringScript[messages.length]
                  if (!message) return
                  sent.set(message.id, 'slide-up')
                  messages = [...messages, message]
                  void handle.update()
                }),
              ]}
            >
              <ArrowUpIcon />
            </button>
          </>
        }
        caption="Toggle the anchor role, then send messages to compare where turns settle."
      >
        {messages.length === 0 ? (
          <EmptyChat
            title="No anchored messages yet"
            description="Send the first message to see the selected role anchor."
          />
        ) : (
          <messageScroller.Context>
            <ChatTranscript messages={messages} sent={sent} label="Anchoring turns messages" anchor={anchor} />
          </messageScroller.Context>
        )}
      </ChatCard>
    )
  }
})

type GroupChatItem =
  | { id: string; type: 'event'; text: string; scrollAnchor?: boolean }
  | {
      id: string
      type: 'message'
      sender: string
      role: 'assistant' | 'participant'
      text: string
      scrollAnchor?: boolean
    }

const currentUser = 'Grace'

const groupChat: GroupChatItem[] = [
  {
    id: 'group-1',
    type: 'message',
    sender: 'Grace',
    role: 'participant',
    text: '@mary, the astrophage line keeps matching Venus energy output. Can you check my math?',
  },
  {
    id: 'group-2',
    type: 'message',
    sender: 'Mary (Agent)',
    role: 'assistant',
    text: 'Yes. Confirmed. The curve points to a microorganism harvesting stellar energy and breeding near carbon dioxide. If @rocky agrees, this is the clue we need.',
  },
  { id: 'group-3', type: 'message', sender: 'Grace', role: 'participant', text: 'ping @rocky', scrollAnchor: true },
]

const rockyMarker: GroupChatItem = {
  id: 'group-4',
  type: 'event',
  text: 'Rocky has joined the chat',
  scrollAnchor: true,
}

const rockyMessage: GroupChatItem = {
  id: 'group-5',
  type: 'message',
  sender: 'Rocky',
  role: 'participant',
  text: 'Amaze. Astrophage eats light, makes heat, goes to carbon dioxide. Rocky has fuel model. Grace is smart.',
}

/** A group chat message: the reader's own on the end side, everyone else's with their name above. */
function GroupChatRow(handle: Handle<{ item: GroupChatItem }>) {
  return () => {
    let { item } = handle.props
    if (item.type === 'event') {
      return (
        <div mix={messageScroller.item({ messageId: item.id, scrollAnchor: item.scrollAnchor })}>
          <div mix={marker({ variant: 'separator' })}>
            <span mix={marker.content()}>{item.text}</span>
          </div>
        </div>
      )
    }
    let own = item.sender === currentUser
    return (
      <div mix={messageScroller.item({ messageId: item.id, scrollAnchor: item.scrollAnchor })}>
        <div mix={message({ from: own ? 'user' : 'assistant' })}>
          <div mix={message.content()}>
            {own ? null : <div mix={message.header()}>{item.sender}</div>}
            <div mix={bubble({ variant: own ? 'muted' : item.role === 'assistant' ? 'ghost' : 'tinted' })}>
              <div mix={bubble.content()}>{item.text}</div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

/**
 * Anchoring isn't tied to a role: here a marker starts the turn. Add Rocky,
 * and the "joined" marker settles near the top; then send Rocky's reply below
 * it.
 */
export const MessageScrollerGroupChat = clientEntry(import.meta.url, function MessageScrollerGroupChat(handle: Handle) {
  let turn: 'idle' | 'marker' | 'message' = 'idle'
  let round = 0

  return () => {
    let items =
      turn === 'message'
        ? [...groupChat, rockyMarker, rockyMessage]
        : turn === 'marker'
          ? [...groupChat, rockyMarker]
          : groupChat
    return (
      <ChatCard
        title="Group Chat"
        description="A group chat with several participants and an assistant. The Marker is marked as a turn."
        action={
          <ResetButton
            label="Reset conversation"
            disabled={turn === 'idle'}
            onReset={() => {
              turn = 'idle'
              round++
              void handle.update()
            }}
          />
        }
        footerMix={styles.stackedFooter}
        footer={
          <>
            <button
              disabled={turn === 'message'}
              mix={[
                button({ variant: 'secondary', focusableWhenDisabled: true }),
                on('click', () => {
                  if (turn === 'message') return
                  turn = turn === 'idle' ? 'marker' : 'message'
                  void handle.update()
                }),
              ]}
            >
              {turn === 'idle' ? 'Add Rocky' : 'Send Message as Rocky'}
            </button>
            <p mix={styles.hint}>
              {turn === 'idle'
                ? 'This will create a marker and make it the anchor'
                : "Now send Rocky's reply into the conversation"}
            </p>
          </>
        }
        caption="When a user joins, a marker is created. scrollAnchor on the marker marks it as the next turn"
      >
        <messageScroller.Context key={round}>
          <div mix={messageScroller.root()}>
            <div aria-label="Group chat messages" mix={messageScroller.viewport()}>
              <div mix={[messageScroller.content(), styles.transcript]}>
                {items.map((item) => (
                  <GroupChatRow key={item.id} item={item} />
                ))}
              </div>
            </div>
            <button mix={[button({ variant: 'secondary', size: 'icon-sm' }), messageScroller.toBottom()]}>
              <ArrowDownIcon />
            </button>
          </div>
        </messageScroller.Context>
      </ChatCard>
    )
  }
})

const defaultPeek = 64

/**
 * scrollPreviousItemPeek keeps a slice of the previous reply in view above a
 * new turn, so the thread reads as one conversation. Set the peek, then send.
 */
export const MessageScrollerPreviousContext = clientEntry(
  import.meta.url,
  function MessageScrollerPreviousContext(handle: Handle) {
    let chat = scriptedChat(handle, assistantScript, { initial: 2, delay: 35 })
    let peek = defaultPeek
    let round = 0

    return () => (
      <messageScroller.Context key={round} scrollMargin={24} scrollPreviousItemPeek={peek}>
        <ChatCard
          title="Keeping Context Visible"
          description="New turns keep part of the previous reply in view."
          action={
            <ResetButton
              label="Reset context example"
              disabled={chat.busy}
              onReset={() => {
                peek = defaultPeek
                round++
                chat.reset()
              }}
            />
          }
          footer={
            <Composer chat={chat} empty="No messages queued. Reset the context.">
              <div mix={styles.peek}>
                <span mix={styles.peekValue}>{peek}px</span>
                <slider.Context value={peek} min={64} max={128} step={1} disabled={chat.busy}>
                  <div
                    mix={[
                      slider.root(),
                      onSliderChange((event) => {
                        peek = event.values[0] ?? defaultPeek
                        void handle.update()
                      }),
                    ]}
                  >
                    <div mix={slider.track()}>
                      <div mix={slider.range()} />
                    </div>
                    <input type="range" aria-label="Previous context peek" mix={slider.thumb()} />
                  </div>
                </slider.Context>
              </div>
            </Composer>
          }
          caption="Adjust the slider and send. Observe the previous message peek"
        >
          <ChatTranscript
            messages={chat.messages}
            sent={chat.sent}
            busy={chat.busy}
            label="Keeping context visible messages"
          />
        </ChatCard>
      </messageScroller.Context>
    )
  },
)

/**
 * With autoScroll, the view follows a streamed reply while the reader stays
 * at the end. Scroll away and it stays put; the jump button brings it back to
 * the live edge.
 */
export const MessageScrollerStreaming = clientEntry(import.meta.url, function MessageScrollerStreaming(handle: Handle) {
  let chat = scriptedChat(handle, assistantScript)
  return () => (
    <messageScroller.Context autoScroll>
      <ChatCard
        title="Streaming Messages"
        description="Auto-scroll follows the live edge of the conversation."
        action={
          <ResetButton label="Reset stream" disabled={chat.messages.length === 0 || chat.busy} onReset={chat.reset} />
        }
        footer={<Composer chat={chat} empty="No messages queued. Reset the stream." />}
        caption="Streaming is simulated. `autoScroll` is enabled."
      >
        {chat.messages.length === 0 ? (
          <EmptyChat title="Ready to Stream" description="Press send to stream a scripted launch summary." />
        ) : (
          <ChatTranscript messages={chat.messages} sent={chat.sent} busy={chat.busy} label="Streaming messages" />
        )}
      </ChatCard>
    </messageScroller.Context>
  )
})

const savedThread: ChatMessage[] = [
  { id: 'open-1', role: 'user', text: 'This is the first message the user sent in the conversation.' },
  {
    id: 'open-2',
    role: 'assistant',
    text: 'Workspace creation rose 8%, but first invite completion only rose 2%.',
  },
  { id: 'open-3', role: 'user', text: 'This is the last message the user sent in the conversation.' },
  {
    id: 'open-4',
    role: 'assistant',
    text: 'Start with the invite step. Teams are creating workspaces but waiting to add collaborators.\n\nRecommended follow-up:\n\n1. Compare invite drop-off by account size.\n2. Check whether users who skip invites still return within 24 hours.\n3. Review the empty-state copy on the first project screen.\n4. Segment activation by template, since template users may not need invites right away.\n\nIf that pattern holds, the next experiment should make collaboration useful earlier instead of prompting for invites harder.',
  },
]

const positions: MessageScrollerDefaultScrollPosition[] = ['start', 'end', 'last-anchor']

/**
 * A saved thread opens where defaultScrollPosition says: at the start, at the
 * end, or at the last anchored turn, the user's latest question with the
 * reply below it. Pick one to reopen the thread there.
 */
export const MessageScrollerOpeningPosition = clientEntry(
  import.meta.url,
  function MessageScrollerOpeningPosition(handle: Handle) {
    let position: MessageScrollerDefaultScrollPosition = 'last-anchor'
    return () => (
      <ChatCard
        title="Opening Position"
        description="Choose where a saved transcript opens."
        footer={
          <tabs.Context value={position}>
            <div
              mix={[
                tabs.root(),
                styles.tabs,
                onTabsChange((event) => {
                  if (!positions.includes(event.value as MessageScrollerDefaultScrollPosition)) return
                  position = event.value as MessageScrollerDefaultScrollPosition
                  void handle.update()
                }),
              ]}
            >
              <div aria-label="Opening position" mix={tabs.list()}>
                {positions.map((option) => (
                  <button key={option} mix={[tabs.tab({ value: option }), styles.equalTab]}>
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </tabs.Context>
        }
        caption="Toggle the defaultScrollPosition to see where the transcript starts when you open the thread"
      >
        <messageScroller.Context key={position} defaultScrollPosition={position}>
          <div mix={messageScroller.root()}>
            <div aria-label="Saved thread messages" mix={messageScroller.viewport()}>
              <div mix={[messageScroller.content(), styles.transcript]}>
                {savedThread.map((message) => (
                  <ChatRow key={message.id} message={message} />
                ))}
              </div>
            </div>
            <button mix={[button({ variant: 'secondary', size: 'icon-sm' }), messageScroller.toBottom()]}>
              <ArrowDownIcon />
            </button>
          </div>
        </messageScroller.Context>
      </ChatCard>
    )
  },
)

const incidentHistory = script('history', [
  [
    'Can you summarize the incident channel?',
    'The first alert was a delayed export job. It started backing up around 09:42 UTC and triggered the warning once the retry queue crossed the threshold.\n\nNo customer-facing checkout paths were affected, but exports for larger workspaces were running about 12 minutes behind.',
  ],
  [
    'Was checkout affected?',
    'No checkout errors were reported. Payment authorization, order creation, and confirmation emails stayed inside their normal latency bands.\n\nThe only elevated metric was export queue depth, which maps to analytics downloads instead of checkout.',
  ],
  [
    'What changed in the last deploy?',
    'Only the export queue worker changed. The deploy moved large CSV jobs onto the shared retry policy, which made each failed attempt hold a worker slot longer than before.\n\nThe app deploy did not include checkout, pricing, or billing API changes.',
  ],
  [
    'Do we need to roll back?',
    'Not yet. Queue depth is recovering after we reduced retry concurrency, and the oldest pending job is now under five minutes old.\n\nKeep rollback ready if the queue starts climbing again, but the current trend points toward recovery.',
  ],
  [
    'Keep watching for customer-visible issues.',
    'I will watch the queue and support tags for another 15 minutes. I am tracking export failures, delayed download requests, and any support thread that mentions missing reports.\n\nIf those stay quiet through the next batch window, we can close this as an internal degradation.',
  ],
])

const initialVisible = 5

/**
 * Earlier messages load above without moving the one you're reading: the
 * viewport keeps its first visible row in place. Load the history, then scroll
 * up to read it.
 */
export const MessageScrollerLoadHistory = clientEntry(
  import.meta.url,
  function MessageScrollerLoadHistory(handle: Handle) {
    let visible = initialVisible
    let round = 0

    return () => {
      let canLoad = visible < incidentHistory.length
      return (
        <ChatCard
          title="Load History"
          description="Prepended messages keep your place."
          action={
            <ResetButton
              label="Reset loaded messages"
              disabled={visible === initialVisible}
              onReset={() => {
                visible = initialVisible
                round++
                void handle.update()
              }}
            />
          }
          footerMix={styles.stackedFooter}
          footer={
            <>
              <button
                disabled={!canLoad}
                mix={[
                  button({ variant: 'secondary', focusableWhenDisabled: true }),
                  on('click', () => {
                    if (visible >= incidentHistory.length) return
                    visible = incidentHistory.length
                    void handle.update()
                    toast('History loaded', { description: 'Scroll up to see earlier messages.' })
                  }),
                ]}
              >
                {canLoad ? 'Load History' : 'History Loaded'}
              </button>
              <p mix={styles.hint}>Restore earlier messages while keeping your place.</p>
            </>
          }
          caption="Click Load History to load the entire conversation"
        >
          <messageScroller.Context key={round}>
            <div mix={messageScroller.root()}>
              <div aria-label="Incident channel messages" mix={messageScroller.viewport()}>
                <div mix={[messageScroller.content(), styles.transcript]}>
                  {incidentHistory.slice(-visible).map((message) => (
                    <ChatRow key={message.id} message={message} scrollAnchor={false} />
                  ))}
                  <div key="end" mix={messageScroller.item()}>
                    <div mix={marker({ variant: 'separator' })}>
                      <span mix={marker.content()}>End of Conversation</span>
                    </div>
                  </div>
                </div>
              </div>
              <button mix={[button({ variant: 'secondary', size: 'icon-sm' }), messageScroller.toBottom()]}>
                <ArrowDownIcon />
              </button>
            </div>
          </messageScroller.Context>
        </ChatCard>
      )
    }
  },
)

const animationScript = script('animation', [
  [
    'Can user messages pop in like iMessage without breaking anchoring?',
    'Yes. Animate the user row with transform and opacity, and let the assistant response stream normally below it.\n\nThat keeps the row measurement predictable while still giving the newly sent bubble a more tactile entrance.',
  ],
  [
    'What makes the animation feel more like iMessage?',
    'Use a quick spring from the trailing edge: a little scale, a small upward move, and no layout animation.\n\nThe bubble feels tactile, but the measured row stays predictable, so anchoring and auto-scroll do not have to fight a changing layout.',
  ],
  [
    'Can I switch between presets while testing the same thread?',
    'Yes. Keep the conversation in place while you change the preset, then send the next message to compare the new entrance against the same context.\n\nThat makes it easier to judge the difference between a subtle fade, a snappy pop, and a more dramatic 3D tilt without rebuilding the scenario each time.',
  ],
])

/**
 * A sent message animates in with transform and opacity only, so the row's
 * measured size never changes and anchoring stays exact. Pick an entrance,
 * then send. Reduced motion shows the message at once.
 */
export const MessageScrollerAnimation = clientEntry(import.meta.url, function MessageScrollerAnimation(handle: Handle) {
  let chat = scriptedChat(handle, animationScript, { delay: 15 })
  let animation: AnimationId = 'fade'

  return () => (
    <ChatCard
      title="Animation"
      description="Choose how user messages are animated when they are added to the conversation."
      action={
        <ResetButton
          label="Reset animated messages"
          disabled={chat.messages.length === 0 || chat.busy}
          onReset={chat.reset}
        />
      }
      footer={
        <>
          <select.Context value={animation}>
            <button
              aria-label="Animation preset"
              mix={[
                select.trigger(),
                onSelectChange(({ value }) => {
                  if (!value || !(value in animations)) return
                  animation = value as AnimationId
                  void handle.update()
                }),
              ]}
            >
              <span mix={select.value()} />
            </button>
            <select.Portal>
              <div mix={select.content({ align: 'start', side: 'top' })}>
                <div mix={select.scrollButton({ direction: 'up' })} />
                <div mix={select.group()}>
                  {(Object.keys(animations) as AnimationId[]).map((id) => (
                    <div key={id} mix={select.item({ value: id })}>
                      {animations[id].name}
                    </div>
                  ))}
                </div>
                <div mix={select.scrollButton({ direction: 'down' })} />
              </div>
            </select.Portal>
            <select mix={select.hiddenInput()}>
              <select.Options />
            </select>
          </select.Context>
          <button
            aria-label="Send Message"
            disabled={!chat.next || chat.busy}
            mix={[
              button({ size: 'icon', focusableWhenDisabled: true }),
              styles.end,
              on('click', () => chat.send(animation)),
            ]}
          >
            <ArrowUpIcon />
          </button>
        </>
      }
      caption="Select an animation then click send to see it in action."
    >
      {chat.messages.length === 0 ? (
        <EmptyChat title="No Messages Yet" description="Click the button below to send the first message." />
      ) : (
        <messageScroller.Context>
          <ChatTranscript messages={chat.messages} sent={chat.sent} busy={chat.busy} label="Animated messages" />
        </messageScroller.Context>
      )}
    </ChatCard>
  )
})

const onboardingThread = script('command', [
  [
    "We're seeing activation dip after workspace creation. Can you help me find the likely step?",
    'The sharpest drop is between creating the workspace and inviting the first teammate.\n\nWorkspace creation is still healthy, but the invite step is where users pause. That suggests the product is asking for collaboration before the user has enough confidence in the workspace.',
    'command-activation',
  ],
  [
    'What should I compare before we change the onboarding flow?',
    'Compare three cohorts:\n\n1. Users who choose a template before inviting teammates.\n2. Users who start from a blank workspace.\n3. Users who skip invites and return within 24 hours.\n\nIf template users invite faster, the fix is probably better first-run guidance rather than a louder invite prompt.',
    'command-compare',
  ],
  [
    'Can you turn that into an experiment?',
    'Yes. Create a variant that shows a short checklist after workspace creation:\n\n- Pick a template.\n- Add one project detail.\n- Invite a teammate when the workspace has context.\n\nMeasure first invite completion, 24-hour return rate, and whether teams create a second project.',
    'command-experiment',
  ],
  [
    "What's the risk if we delay the invite prompt?",
    'The main risk is reducing team creation for accounts that already know who they want to invite.\n\nTo protect that path, keep the invite action visible in the header and only change the primary empty-state guidance. That gives confident teams a direct route without forcing uncertain users through the invite step too early.',
    'command-risk',
  ],
])

/** Shortens a question for a menu or an outline, as shadcn's examples do. */
const trimmed = (text: string) => (text.length > 42 ? `${text.slice(0, 39)}...` : text)

/** The header's menu: each question, which scrolls the transcript to it. */
function CommandMenu(handle: Handle) {
  return () => {
    let scroller = getMessageScroller(handle)
    return (
      <menu.Context>
        <button mix={[button({ variant: 'secondary' }), menu.trigger()]}>Jump to...</button>
        <div mix={[menu.content({ align: 'end', side: 'bottom' }), styles.wideMenu]}>
          <div mix={menu.group()}>
            <div mix={menu.label()}>Conversations</div>
            {onboardingThread
              .filter((message) => message.role === 'user')
              .map((message) => (
                <button
                  key={message.id}
                  mix={[
                    menu.item(),
                    on('click', () => void scroller.scrollToMessage(message.id, { behavior: 'smooth' })),
                  ]}
                >
                  <span mix={styles.clamp}>{trimmed(message.text)}</span>
                </button>
              ))}
          </div>
        </div>
      </menu.Context>
    )
  }
}

/**
 * Controls outside the frame drive the transcript through
 * getMessageScroller(handle): the header's menu jumps to any question.
 */
export const MessageScrollerCommands = clientEntry(import.meta.url, function MessageScrollerCommands() {
  return () => (
    <messageScroller.Context defaultScrollPosition="end">
      <ChatCard
        title="Commands"
        description="Drive the transcript from outside."
        action={<CommandMenu />}
        caption="Use the controls to jump to any message in the conversation."
      >
        <div mix={messageScroller.root()}>
          <div aria-label="Onboarding messages" mix={messageScroller.viewport()}>
            <div mix={[messageScroller.content(), styles.transcript]}>
              {onboardingThread.map((message) => (
                <ChatRow key={message.id} message={message} />
              ))}
            </div>
          </div>
          <button mix={[button({ variant: 'secondary', size: 'icon-sm' }), messageScroller.toBottom()]}>
            <ArrowDownIcon />
          </button>
        </div>
      </ChatCard>
    </messageScroller.Context>
  )
})

const handoffThread = script('vis', [
  [
    'Review the incident handoff and tell me what to read first.',
    'Start with the summary and the impact section. The regression affected the upload queue, but the recovery path completed for every queued job.',
    'vis-brief',
  ],
  [
    'What was the customer impact?',
    'Impact was limited to delayed processing.\n\nNo records were dropped, and the reconciliation worker confirmed each retry batch. Support saw confusion from two customers, but there were no checkout or billing errors.',
    'vis-impact',
  ],
  [
    'What actions are open?',
    'Keep the retry window enabled until the next deploy, then add a queue-depth alert as the long-term fix.\n\nThe alert should fire on sustained queue growth, not a single short spike.',
    'vis-actions',
  ],
  [
    'Give me the follow-up checklist.',
    'After that, compare the queue recovery graph with the deploy timeline so the handoff shows exactly when processing returned to baseline. That makes it easier for support and engineering to answer the same customer questions without re-reading the whole incident thread.\n\nI would also add a short owner note beside each follow-up item. The checklist is small, but ownership keeps the retry-window decision, alert tuning, and support macro from drifting into separate follow-up conversations.\n\nKeep the retry window enabled until the next deploy, then add a queue-depth alert as the long-term fix.\n\nThe alert should fire on sustained queue growth, not a single short spike.',
    'vis-checklist',
  ],
])

/**
 * The outline beside the card: one line per question, the current one
 * darker. Hover or focus it to open the questions, which jump there and mark
 * the one you're reading with aria-current.
 */
function TranscriptOutline(handle: Handle) {
  return () => {
    let scroller = getMessageScroller(handle)
    let { currentAnchorId } = watchMessageScrollerVisibility(handle)
    let questions = handoffThread.filter((message) => message.role === 'user')
    return (
      <hoverCard.Context>
        <button
          type="button"
          aria-label="Open transcript outline"
          mix={[styles.outlineTrigger, hoverCard.trigger({ delay: 100 })]}
        >
          {questions.map((message) => (
            <span key={message.id} data-current={String(message.id === currentAnchorId)} />
          ))}
        </button>
        <hoverCard.Portal>
          <div
            mix={[hoverCard.content({ side: 'inline-start', align: 'center', sideOffset: -28 }), styles.outlineList]}
          >
            {questions.map((message) => (
              <button
                key={message.id}
                type="button"
                aria-current={message.id === currentAnchorId ? 'location' : undefined}
                mix={[
                  styles.outlineItem,
                  on('click', () => void scroller.scrollToMessage(message.id, { behavior: 'smooth' })),
                ]}
              >
                <span mix={styles.clamp}>{trimmed(message.text)}</span>
              </button>
            ))}
          </div>
        </hoverCard.Portal>
      </hoverCard.Context>
    )
  }
}

/**
 * watchMessageScrollerVisibility(handle) tells which anchored turn the reader
 * is in. The outline beside the card marks it, and jumps between turns.
 */
export const MessageScrollerVisibility = clientEntry(import.meta.url, function MessageScrollerVisibility() {
  return () => (
    <messageScroller.Context scrollMargin={12}>
      <ChatCard
        title="Transcript Outline"
        description="Track the current anchored turn."
        caption="Open the outline to jump between anchored turns as you read."
        aside={
          <div mix={styles.outlineCorner}>
            <TranscriptOutline />
          </div>
        }
      >
        <div mix={messageScroller.root()}>
          <div aria-label="Incident handoff messages" mix={messageScroller.viewport()}>
            <div mix={[messageScroller.content(), styles.transcript]}>
              {handoffThread.map((message) => (
                <ChatRow key={message.id} message={message} />
              ))}
            </div>
          </div>
          <button mix={[button({ variant: 'secondary', size: 'icon-sm' }), messageScroller.toBottom()]}>
            <ArrowDownIcon />
          </button>
        </div>
      </ChatCard>
    </messageScroller.Context>
  )
})

const checkpoints: ChatMessage[] = Array.from({ length: 12 }, (_, index) => ({
  id: `scrollable-${index + 1}`,
  role: index % 2 === 0 ? 'user' : 'assistant',
  text:
    index % 2 === 0
      ? `Review scroll checkpoint ${index + 1}.`
      : `Checkpoint ${index + 1} is synced. The scrollable hook updates as the viewport moves.\n\nWhen the reader is at the first message, the footer should only point them down. Once they move into the middle of the transcript, it should explain that both directions are available.\n\nAt the latest message, the footer should switch again and only point them back up.`,
}))

/** Says where the reader can still scroll, from watchMessageScrollerScrollable(handle). */
function ScrollStatus(handle: Handle) {
  return () => {
    let { start, end } = watchMessageScrollerScrollable(handle)
    return (
      <p role="status" mix={styles.hint}>
        {start && end
          ? 'You can scroll both ways.'
          : end
            ? 'You are at the top. You can only scroll down.'
            : start
              ? 'You are at the bottom. You can only scroll up.'
              : 'All messages fit in the viewport.'}
      </p>
    )
  }
}

/**
 * watchMessageScrollerScrollable(handle) reports which edges the viewport can
 * still scroll toward. The footer turns it into a sentence as you scroll.
 */
export const MessageScrollerScrollable = clientEntry(import.meta.url, function MessageScrollerScrollable() {
  return () => (
    <messageScroller.Context defaultScrollPosition="start">
      <ChatCard
        title="Scroll Status"
        description="Where the reader can go scroll to based on current scroll position."
        footerMix={styles.stackedFooter}
        footer={<ScrollStatus />}
        caption="Scroll the transcript to see the footer update."
      >
        <div mix={messageScroller.root()}>
          <div aria-label="Checkpoint messages" mix={messageScroller.viewport()}>
            <div mix={[messageScroller.content(), styles.tightTranscript]}>
              {checkpoints.map((message) => (
                <ChatRow key={message.id} message={message} />
              ))}
            </div>
          </div>
          <button mix={[button({ variant: 'secondary', size: 'icon-sm' }), messageScroller.toBottom()]}>
            <ArrowDownIcon />
          </button>
        </div>
      </ChatCard>
    </messageScroller.Context>
  )
})

const arabic: ChatMessage[] = [
  { id: 'r1', role: 'user', text: 'هل يمكنك مراجعة فواتير هذا الشهر؟' },
  { id: 'r2', role: 'assistant', text: 'بالتأكيد. هناك ثلاث فواتير مفتوحة، أقدمها مستحقة في الرابع من نوفمبر.' },
  { id: 'r3', role: 'user', text: 'أرسل تذكيراً للفاتورة الأولى.' },
  { id: 'r4', role: 'assistant', text: 'حفظت مسودة التذكير. لن يُرسل شيء قبل أن ترسله أنت.' },
  { id: 'r5', role: 'user', text: 'وما مجموع المبالغ المفتوحة؟' },
  { id: 'r6', role: 'assistant', text: 'المجموع ٤٬١٢٥ فرنكاً سويسرياً موزعة على ثلاث فواتير.' },
  { id: 'r7', role: 'user', text: 'ومتى تستحق الفاتورة الأخيرة؟' },
  {
    id: 'r8',
    role: 'assistant',
    text: 'تستحق في الثلاثين من نوفمبر.\n\nإن لم تصل الدفعة حتى ذلك اليوم، أجهّز لك تذكيراً ثانياً كمسودة، ولا يُرسل شيء قبل أن توافق عليه.',
  },
]

/** An Arabic thread: the bubbles, the card and the jump button follow the text direction. */
export const MessageScrollerRightToLeft = clientEntry(import.meta.url, function MessageScrollerRightToLeft() {
  return () => (
    <div dir="rtl" lang="ar">
      <messageScroller.Context defaultScrollPosition="start">
        <ChatCard title="الفواتير" description="مساعد الفوترة" caption="مرّر الرسائل، ثم عُد إلى آخرها بالزر.">
          <div mix={messageScroller.root()}>
            <div aria-label="الرسائل" mix={messageScroller.viewport()}>
              <div mix={[messageScroller.content(), styles.transcript]}>
                {arabic.map((message) => (
                  <ChatRow key={message.id} message={message} />
                ))}
              </div>
            </div>
            <button
              aria-label="انتقل إلى آخر رسالة"
              mix={[button({ variant: 'secondary', size: 'icon-sm' }), messageScroller.toBottom()]}
            >
              <ArrowDownIcon />
            </button>
          </div>
        </ChatCard>
      </messageScroller.Context>
    </div>
  )
})
