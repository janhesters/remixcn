// RemixCN Message examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { CheckIcon, CopyIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { destructiveText, shimmer, visuallyHidden } from '#remixcn/lib/styles.ts'
import { attachment } from '#remixcn/ui/attachment.tsx'
import { avatar } from '#remixcn/ui/avatar.tsx'
import { bubble } from '#remixcn/ui/bubble.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { marker } from '#remixcn/ui/marker.tsx'
import { message } from '#remixcn/ui/message.tsx'
import { Spinner } from '#remixcn/ui/spinner.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const threadStyles = css({ display: 'flex', flexDirection: 'column', gap: space(8), minWidth: 0 })
// shadcn's frame: a column up to 24rem wide, with room above and below.
const column = (gap: number) =>
  css({
    display: 'flex',
    flexDirection: 'column',
    gap: space(gap),
    width: '100%',
    maxWidth: '24rem',
    minWidth: 0,
    marginInline: 'auto',
    paddingBlock: space(12),
  })
const columnStyles = column(8)
const closeColumnStyles = column(6)
const failedTextStyles = css({ fontWeight: 400, ...destructiveText })
const plainStyles = css({ fontWeight: 400 })
const mediumStyles = css({ fontWeight: 500 })
const hiddenStyles = css(visuallyHidden)
const gapStyles = css({ gap: space(2) })
const timeStyles = css({ marginInlineStart: 'auto', fontWeight: 400 })
const endStyles = css({ justifyContent: 'flex-end' })
const shimmerStyles = css(shimmer())
const preWrapStyles = css({ whiteSpace: 'pre-wrap' })
// Reactions overlap the bubble's lower edge, so the row leaves room under it.
const reactionRoomStyles = css({ paddingBlockEnd: space(4) })

/** Lucide's refresh-ccw. */
export function RetryIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
      <path d="M16 16h5v5" />
    </Icon>
  )
}

export function ThumbsUpIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M7 10v12" />
      <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
    </Icon>
  )
}

export function ThumbsDownIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M17 14V2" />
      <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />
    </Icon>
  )
}

export function FileTextIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </Icon>
  )
}

export function ImageIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </Icon>
  )
}

export function DownloadIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </Icon>
  )
}

/** Draws an invented portrait inline, a head and shoulders on a colored tile, so the examples load no photo. */
export function portrait(background: string) {
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><rect width="80" height="80" fill="${background}"/><circle cx="40" cy="32" r="14" fill="#fafafa"/><path d="M14 80c2-16 12-24 26-24s24 8 26 24Z" fill="#fafafa"/></svg>`,
  )}`
}

/** Draws an invented workspace inline, a desk with a screen and a lamp, so the examples load no photo. */
export const workspaceImage = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240" viewBox="0 0 320 240"><rect width="320" height="240" fill="#e7e5e4"/><rect y="168" width="320" height="72" fill="#a8a29e"/><rect x="96" y="72" width="128" height="80" rx="6" fill="#44403c"/><rect x="104" y="80" width="112" height="64" rx="2" fill="#bae6fd"/><path d="M152 152h16v16h-16Z" fill="#44403c"/><path d="M248 168v-56l20-24" stroke="#57534e" stroke-width="6" fill="none"/><path d="M256 80l24-8 6 18Z" fill="#facc15"/></svg>',
)}`

const me = { src: portrait('#4f46e5'), alt: '@me', initials: 'ME' }
const rabbit = { src: portrait('#0f766e'), alt: '@rabbit', initials: 'R' }
const colleague = { src: portrait('#b45309'), alt: '@avatar', initials: 'R' }

/**
 * A short thread with avatars, a delivery footer, a grouped reply with a
 * reaction, and a typing marker. It's a client entry, so message() measures the
 * text footer and the avatar lines up with the bubble above it.
 */
export const MessageDemo = clientEntry(import.meta.url, function MessageDemo() {
  return () => (
    <div mix={closeColumnStyles}>
      <div mix={message({ from: 'user' })}>
        <div mix={message.avatar()}>
          <span mix={avatar()}>
            <img src={me.src} alt={me.alt} mix={avatar.image()} />
            <span mix={avatar.fallback()}>{me.initials}</span>
          </span>
        </div>
        <div mix={message.content()}>
          <div mix={bubble()}>
            <div mix={bubble.content()}>Deploying to prod real quick.</div>
          </div>
        </div>
      </div>
      <div mix={message()}>
        <div mix={message.avatar()}>
          <span mix={avatar()}>
            <img src={rabbit.src} alt={rabbit.alt} mix={avatar.image()} />
            <span mix={avatar.fallback()}>{rabbit.initials}</span>
          </span>
        </div>
        <div mix={message.content()}>
          <div mix={bubble({ variant: 'muted' })}>
            <div mix={bubble.content()}>It's 4:55 PM. On a Friday.</div>
          </div>
        </div>
      </div>
      <div mix={message({ from: 'user' })}>
        <div mix={message.avatar()}>
          <span mix={avatar()}>
            <img src={me.src} alt={me.alt} mix={avatar.image()} />
            <span mix={avatar.fallback()}>{me.initials}</span>
          </span>
        </div>
        <div mix={message.content()}>
          <div mix={bubble()}>
            <div mix={bubble.content()}>It's a one-line change.</div>
          </div>
          <div mix={message.footer()}>Delivered</div>
        </div>
      </div>
      <div mix={message()}>
        <div mix={message.avatar()}>
          <span mix={avatar()}>
            <img src={rabbit.src} alt={rabbit.alt} mix={avatar.image()} />
            <span mix={avatar.fallback()}>{rabbit.initials}</span>
          </span>
        </div>
        <div mix={message.content()}>
          <div mix={bubble.group()}>
            <div mix={bubble({ variant: 'muted' })}>
              <div mix={bubble.content()}>It's always a one-line change 😭.</div>
            </div>
            <div mix={bubble({ variant: 'muted' })}>
              <div mix={bubble.content()}>Alright, let me take a look.</div>
              <div role="img" aria-label="Reactions: thumbs up" mix={bubble.reactions()}>
                <span>👍</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div role="status" mix={marker()}>
        <span mix={[marker.content(), shimmerStyles]}>
          <strong mix={mediumStyles}>Oliver</strong> is typing...
        </span>
      </div>
    </div>
  )
})

/**
 * An avatar beside each row, on the side the message is on, at its last line.
 * It's a client entry, so each loaded picture names its avatar with its alt text.
 */
export const MessageWithAvatar = clientEntry(import.meta.url, function MessageWithAvatar() {
  return () => (
    <div mix={closeColumnStyles}>
      <div mix={message()}>
        <div mix={message.avatar()}>
          <span mix={avatar()}>
            <img src={colleague.src} alt={colleague.alt} mix={avatar.image()} />
            <span mix={avatar.fallback()}>{colleague.initials}</span>
          </span>
        </div>
        <div mix={message.content()}>
          <div mix={bubble({ variant: 'muted' })}>
            <div mix={bubble.content()}>The build failed during dependency installation.</div>
          </div>
        </div>
      </div>
      <div mix={message({ from: 'user' })}>
        <div mix={message.avatar()}>
          <span mix={avatar()}>
            <img src={me.src} alt={colleague.alt} mix={avatar.image()} />
            <span mix={avatar.fallback()}>{colleague.initials}</span>
          </span>
        </div>
        <div mix={message.content()}>
          <div mix={bubble()}>
            <div mix={bubble.content()}>Can you share the exact error?</div>
          </div>
        </div>
      </div>
      <div mix={message()}>
        <div mix={message.avatar()}>
          <span mix={avatar()}>
            <img src={colleague.src} alt={colleague.alt} mix={avatar.image()} />
            <span mix={avatar.fallback()}>{colleague.initials}</span>
          </span>
        </div>
        <div mix={message.content()}>
          <div mix={bubble.group()}>
            <div mix={bubble({ variant: 'muted' })}>
              <div mix={bubble.content()}>Here's the error from the logs</div>
            </div>
            <div mix={bubble({ variant: 'muted' })}>
              <div mix={bubble.content()}>
                Something went wrong with the build. The libraries are not installed correctly. Try running the build
                again.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})

/** Consecutive messages from one sender. The earlier ones keep an empty avatar, so they line up. */
export const MessageGroupExample = clientEntry(import.meta.url, function MessageGroupExample() {
  return () => (
    <div mix={closeColumnStyles}>
      <div mix={message.group()}>
        <div mix={message()}>
          <div mix={message.avatar()} />
          <div mix={message.content()}>
            <div mix={bubble({ variant: 'muted' })}>
              <div mix={bubble.content()}>I checked the registry addresses.</div>
            </div>
          </div>
        </div>
        <div mix={message()}>
          <div mix={message.avatar()}>
            <span mix={avatar()}>
              <img src={rabbit.src} alt="@avatar" mix={avatar.image()} />
              <span mix={avatar.fallback()}>CN</span>
            </span>
          </div>
          <div mix={message.content()}>
            <div mix={bubble({ variant: 'muted' })}>
              <div mix={bubble.content()}>The component and example JSON now live under the UI registry.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})

/** A header that names the sender, and a footer that says when it was read. */
export function MessageHeaderFooter() {
  return () => (
    <div mix={columnStyles}>
      <div mix={message()}>
        <div mix={message.content()}>
          <div mix={message.header()}>Olivia</div>
          <div mix={bubble({ variant: 'muted' })}>
            <div mix={bubble.content()}>I already checked the logs.</div>
          </div>
        </div>
      </div>
      <div mix={message({ from: 'user' })}>
        <div mix={message.content()}>
          <div mix={bubble()}>
            <div mix={bubble.content()}>Send the report to the team. Ping @shadcn if you need help.</div>
          </div>
          <div mix={message.footer()}>
            <div>
              Read <span mix={plainStyles}>Yesterday</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

type Feedback = 'like' | 'dislike' | undefined
type Delivery = 'failed' | 'sending' | 'delivered'

const reply = 'The install failure is coming from the workspace package.'

/**
 * Actions in the footer. Copy writes the reply to the clipboard and says so,
 * or says that the browser refused. Like and Dislike are toggles. A message
 * that failed to send says so in text, and Retry sends it again.
 */
export const MessageActions = clientEntry(import.meta.url, function MessageActions(handle: Handle) {
  let feedback: Feedback
  let copied: 'copied' | 'failed' | undefined
  let delivery: Delivery = 'failed'
  let timers = new Set<ReturnType<typeof setTimeout>>()

  handle.signal.addEventListener('abort', () => timers.forEach(clearTimeout))

  let later = (run: () => void, ms: number) => {
    let timer = setTimeout(() => {
      timers.delete(timer)
      run()
    }, ms)
    timers.add(timer)
  }

  let rate = (value: Exclude<Feedback, undefined>) =>
    on<HTMLButtonElement, 'click'>('click', () => {
      feedback = feedback === value ? undefined : value
      void handle.update()
    })

  let copy = on<HTMLButtonElement, 'click'>('click', async () => {
    try {
      await navigator.clipboard.writeText(reply)
      copied = 'copied'
    } catch {
      copied = 'failed'
    }
    void handle.update()
    later(() => {
      copied = undefined
      void handle.update()
    }, 2000)
  })

  return () => {
    let copyLabel = copied === 'copied' ? 'Copied' : copied === 'failed' ? "Couldn't copy" : 'Copy'

    return (
      <div mix={columnStyles}>
        <div mix={message()}>
          <div mix={message.content()}>
            <div mix={bubble({ variant: 'muted' })}>
              <div mix={bubble.content()}>{reply}</div>
            </div>
            <div mix={message.footer()}>
              <button aria-label={copyLabel} title={copyLabel} mix={[button({ variant: 'ghost', size: 'icon' }), copy]}>
                {copied === 'copied' ? <CheckIcon /> : <CopyIcon />}
              </button>
              <button
                aria-label="Like"
                title="Like"
                aria-pressed={feedback === 'like' ? 'true' : 'false'}
                mix={[button({ variant: 'ghost', size: 'icon' }), rate('like')]}
              >
                <ThumbsUpIcon />
              </button>
              <button
                aria-label="Dislike"
                title="Dislike"
                aria-pressed={feedback === 'dislike' ? 'true' : 'false'}
                mix={[button({ variant: 'ghost', size: 'icon' }), rate('dislike')]}
              >
                <ThumbsDownIcon />
              </button>
              <span role="status" mix={hiddenStyles}>
                {copied === 'copied' ? 'Copied' : copied === 'failed' ? "Couldn't copy" : ''}
              </span>
            </div>
          </div>
        </div>
        <div mix={message({ from: 'user' })}>
          <div mix={message.content()}>
            <div mix={bubble()}>
              <div mix={bubble.content()}>Okay drop me a link. Taking a look...</div>
            </div>
            <div mix={[message.footer(), gapStyles]}>
              <span role="status" mix={delivery === 'failed' ? failedTextStyles : plainStyles}>
                {delivery === 'failed' ? 'Failed to send' : delivery === 'sending' ? 'Sending…' : 'Delivered'}
              </span>
              {delivery === 'failed' ? (
                <button
                  aria-label="Retry"
                  title="Retry"
                  mix={[
                    button({ variant: 'ghost', size: 'icon-xs' }),
                    on('click', () => {
                      delivery = 'sending'
                      void handle.update()
                      later(() => {
                        delivery = 'delivered'
                        void handle.update()
                      }, 1000)
                    }),
                  ]}
                >
                  <RetryIcon />
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    )
  }
})

/** Attachments in a message: an image you send, and a file in the reply with a download action. */
export function MessageAttachment() {
  return () => (
    <div mix={columnStyles}>
      <div mix={message({ from: 'user' })}>
        <div mix={message.content()}>
          <div mix={attachment({ orientation: 'vertical' })}>
            <div mix={attachment.media({ variant: 'image' })}>
              <ImageIcon />
              <img src={workspaceImage} alt="Workspace" mix={attachment.image()} />
            </div>
          </div>
          <div mix={bubble()}>
            <div mix={bubble.content()}>Here's the image. Can you add it to the PDF? Use it for the cover page.</div>
          </div>
        </div>
      </div>
      <div mix={message()}>
        <div mix={message.content()}>
          <div mix={bubble({ variant: 'muted' })}>
            <div mix={bubble.content()}>Done. Here's the PDF with the image added as the cover page.</div>
          </div>
          <div mix={attachment()}>
            <div mix={attachment.media()}>
              <FileTextIcon />
            </div>
            <div mix={attachment.content()}>
              <span mix={attachment.title()}>sales-dashboard.pdf</span>
              <span mix={attachment.description()}>PDF · 2.4 MB</span>
            </div>
            <div mix={attachment.actions()}>
              <button
                title="Download"
                aria-label="Download"
                mix={attachment.action({ size: 'icon-sm', variant: 'secondary' })}
              >
                <DownloadIcon />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div mix={message({ from: 'user' })}>
        <div mix={message.content()}>
          <div mix={bubble()}>
            <div mix={bubble.content()}>Thanks. Looks good.</div>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Your message at the end in a bubble, and the reply at the start as ghost text. */
export function MessageDefault() {
  return () => (
    <div mix={threadStyles}>
      <div mix={message({ from: 'user' })}>
        <div mix={message.content()}>
          <div mix={bubble()}>
            <div mix={bubble.content()}>Can you summarize why the March export missed two invoices?</div>
          </div>
        </div>
      </div>
      <div mix={message()}>
        <div mix={message.content()}>
          <div mix={bubble({ variant: 'ghost' })}>
            <div mix={bubble.content()}>
              Both invoices were archived before the export ran, and the export skipped archived invoices. I added them
              to the filter and reran it; the totals match the ledger now.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const chat = [
  { sender: 'Olivia', initials: 'OL', time: '09:12', text: 'Who owns the March export?', from: 'assistant' as const },
  { sender: 'Marina', initials: 'MA', time: '09:14', text: "I do. I'm rerunning it now.", from: 'assistant' as const },
  { sender: 'You', initials: 'YO', time: '09:15', text: 'Thanks, both of you.', from: 'user' as const },
]

/** Several senders, each named in the header with the time, so a name never depends on the avatar. */
export function MessageGroupChat() {
  return () => (
    <div mix={threadStyles}>
      {chat.map((post) => (
        <div key={post.sender} mix={message({ from: post.from })}>
          <div mix={message.avatar()}>
            <span mix={avatar()}>
              <span mix={avatar.fallback()}>{post.initials}</span>
            </span>
          </div>
          <div mix={message.content()}>
            <div mix={[message.header(), gapStyles]}>
              <span>{post.sender}</span>
              <time mix={timeStyles}>{post.time}</time>
            </div>
            <div mix={bubble({ variant: post.from === 'user' ? 'default' : 'secondary' })}>
              <div mix={bubble.content()}>{post.text}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

/**
 * A reply that is still on its way: a Marker with role="status" announces
 * each step, and the reply takes its place.
 */
export const MessageStatus = clientEntry(import.meta.url, function MessageStatus(handle: Handle) {
  let step: 'checking' | 'replied' = 'replied'
  let run: AbortController | undefined

  handle.signal.addEventListener('abort', () => run?.abort())

  function ask() {
    run?.abort()
    let controller = new AbortController()
    run = controller
    step = 'checking'
    void handle.update()
    let timer = setTimeout(() => {
      step = 'replied'
      void handle.update()
    }, 1500)
    controller.signal.addEventListener('abort', () => clearTimeout(timer))
  }

  return () => (
    <div mix={threadStyles}>
      <div mix={message({ from: 'user' })}>
        <div mix={message.content()}>
          <div mix={bubble()}>
            <div mix={bubble.content()}>Why did the last deploy fail?</div>
          </div>
        </div>
      </div>
      <div mix={message()}>
        <div mix={message.content()}>
          <div role="status" mix={marker()}>
            <span mix={marker.icon()}>{step === 'checking' ? <Spinner decorative /> : <CheckIcon />}</span>
            <span mix={[marker.content(), step === 'checking' ? shimmerStyles : null]}>
              {step === 'checking' ? 'Checking the logs…' : 'Checked the logs'}
            </span>
          </div>
          {step === 'replied' ? (
            <div mix={bubble({ variant: 'ghost' })}>
              <div mix={bubble.content()}>
                The build ran out of memory while it bundled the docs. A retry with more memory passed.
              </div>
            </div>
          ) : null}
        </div>
      </div>
      <div mix={endStyles}>
        <button
          disabled={step === 'checking'}
          mix={[button({ variant: 'outline', size: 'sm', focusableWhenDisabled: true }), on('click', ask)]}
        >
          Ask again
        </button>
      </div>
    </div>
  )
})

/** Names and text from users are data: Remix escapes them, so markup shows as text and never runs. */
export function MessageUntrusted() {
  return () => (
    <div mix={[message(), reactionRoomStyles]}>
      <div mix={message.content()}>
        <div mix={message.header()}>{'<b onmouseover="alert(1)">Mallory</b>'}</div>
        <div mix={bubble({ variant: 'secondary' })}>
          <div mix={[bubble.content(), preWrapStyles]}>
            {'<script>alert("owned")</script>\n<img src=x onerror="alert(1)">'}
          </div>
          <div role="img" aria-label={'Reactions: <i>1</i>'} mix={bubble.reactions()}>
            <span>{'<i>1</i>'}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/** In right-to-left text, start and end swap sides: the avatar, the bubble and the footer. */
export function MessageRtl() {
  return () => (
    <div dir="rtl" lang="ar" mix={threadStyles}>
      <div mix={message()}>
        <div mix={message.avatar()}>
          <span mix={avatar()}>
            <span mix={avatar.fallback()}>ل</span>
          </span>
        </div>
        <div mix={message.content()}>
          <div mix={message.header()}>ليلى</div>
          <div mix={bubble({ variant: 'secondary' })}>
            <div mix={bubble.content()}>هل انتهى التصدير؟</div>
          </div>
        </div>
      </div>
      <div mix={message({ from: 'user' })}>
        <div mix={message.content()}>
          <div mix={bubble()}>
            <div mix={bubble.content()}>نعم، وأُضيفت الفاتورتان.</div>
          </div>
          <div mix={message.footer()}>تم التسليم</div>
        </div>
      </div>
    </div>
  )
}
