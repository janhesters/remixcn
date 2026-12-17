// RemixCN Checkpoint: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { checkpoint, onCheckpointRestore } from '#remixcn/lib/checkpoint-mixins.tsx'
import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { bubble } from '#remixcn/ui/bubble.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { marker } from '#remixcn/ui/marker.tsx'
import { message } from '#remixcn/ui/message.tsx'

export { checkpoint, CheckpointRestoreEvent, onCheckpointRestore } from '#remixcn/lib/checkpoint-mixins.tsx'
export type { CheckpointContextProps } from '#remixcn/lib/checkpoint-mixins.tsx'

// A point in the conversation to return to. You render the separator, its
// label and its Restore button after a turn, and give them the checkpoint
// roles inside a checkpoint.Context, as CheckpointDemo does. Restore
// announces a bubbling event with the turn's id, so onCheckpointRestore() on
// the thread hears every checkpoint: keep that turn and drop the ones after it.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

/** A ribbon with a notch, for a point to come back to. */
export function BookmarkIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M6.5 3.5h11a1 1 0 0 1 1 1v16l-6.5-4-6.5 4v-16a1 1 0 0 1 1-1Z" />
    </Icon>
  )
}

// The example handles events, so it is a client entry with no props. It
// keeps its messages in its own state, as an app does with the AI SDK's
// useChat and setMessages.

interface DemoMessage {
  id: string
  from: 'user' | 'assistant'
  text: string
  checkpoint?: string
}

const script: DemoMessage[] = [
  { id: 'm1', from: 'user', text: 'Rename the button component to action.' },
  {
    id: 'm2',
    from: 'assistant',
    text: 'Renamed Button to Action in app/ui/button.tsx.',
    checkpoint: 'Button renamed',
  },
  { id: 'm3', from: 'user', text: 'Update the docs to match.' },
  { id: 'm4', from: 'assistant', text: 'Updated the Button page to say Action.', checkpoint: 'Docs updated' },
]

const demoStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(4),
  width: '100%',
  maxWidth: '24rem',
  minHeight: '18rem',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '& p': { margin: 0 },
})
const continueStyles = css({ marginBlockStart: 'auto', alignSelf: 'flex-start' })

/**
 * A conversation played from a script, with a checkpoint after each reply.
 * Restore keeps that turn and drops every message after it; Continue sends
 * the next message of the script again, and its reply streams in. Continue
 * stays in place while it waits, so keyboard focus never falls to the page.
 */
export const CheckpointDemo = clientEntry(import.meta.url, function CheckpointDemo(handle: Handle) {
  let shown = script.length
  // How much of the last reply has arrived, while it streams.
  let streamed: number | undefined
  let timer: ReturnType<typeof setInterval> | undefined

  function stop() {
    clearInterval(timer)
    timer = undefined
    streamed = undefined
  }
  handle.signal.addEventListener('abort', stop)

  function restore(messageId: string) {
    let index = script.findIndex((message) => message.id === messageId)
    if (index === -1) return
    stop()
    shown = index + 1
    void handle.update()
  }

  function next() {
    if (streamed !== undefined || shown >= script.length) return
    // The next user message, and its reply.
    shown = Math.min(shown + 2, script.length)
    let reply = script[shown - 1]?.text ?? ''
    streamed = 0
    void handle.update()
    timer = setInterval(() => {
      streamed = (streamed ?? 0) + 4
      if (streamed >= reply.length) stop()
      void handle.update()
    }, 40)
  }

  return () => {
    let messages = script.slice(0, shown)
    let busy = streamed !== undefined

    return (
      <div mix={[demoStyles, onCheckpointRestore((event) => restore(event.messageId))]}>
        {messages.map((turn, index) => {
          let last = index === messages.length - 1
          let text = last && busy ? turn.text.slice(0, streamed) : turn.text
          return [
            turn.from === 'user' ? (
              <div key={turn.id} mix={message({ from: 'user' })}>
                <div mix={message.content()}>
                  <div mix={bubble({ align: 'end', variant: 'muted' })}>
                    <div mix={bubble.content()}>{text}</div>
                  </div>
                </div>
              </div>
            ) : (
              <div key={turn.id} mix={message()}>
                <div aria-busy={last && busy ? 'true' : undefined} mix={message.content()}>
                  <p>{text}</p>
                </div>
              </div>
            ),
            turn.checkpoint && !(last && busy) ? (
              <checkpoint.Context key={`${turn.id}-checkpoint`}>
                <div mix={checkpoint.root()}>
                  <span mix={checkpoint.content()}>
                    <span mix={marker.icon()}>
                      <BookmarkIcon />
                    </span>
                    {turn.checkpoint}
                    {last ? null : (
                      <button
                        aria-label={`Restore to ${turn.checkpoint}`}
                        mix={[button({ variant: 'outline', size: 'xs' }), checkpoint.restore(turn.id)]}
                      >
                        Restore
                      </button>
                    )}
                    <span mix={checkpoint.status(`Restored to ${turn.checkpoint}`)} />
                  </span>
                </div>
              </checkpoint.Context>
            ) : null,
          ]
        })}
        <button
          disabled={busy || shown >= script.length}
          mix={[
            button({ variant: 'outline', size: 'sm', focusableWhenDisabled: true }),
            continueStyles,
            on('click', next),
          ]}
        >
          Continue
        </button>
      </div>
    )
  }
})
