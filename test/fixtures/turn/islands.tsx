// Client entries of the turn fixture page only: suggestions in a narrow row
// whose owner lists every pick, so the tests can count them, and a reply
// whose owner streams chunks on request and lists every action it hears.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { message } from '#remixcn/ui/message.tsx'
import {
  aiMessage,
  AiMessageText,
  onAiMessageRate,
  onAiMessageRetry,
  RetryIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
} from '#remixcn/components/ai-message.tsx'
import { onSuggestionSelect, suggestion, suggestions } from '#remixcn/components/suggestion.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const logStyles = css({
  display: 'grid',
  gap: space(3),
  width: '100%',
  maxWidth: '16rem',
  minWidth: 0,
  fontSize: 'var(--text-sm)',
  '& ol': { margin: 0, paddingInlineStart: space(5) },
  '& > button': { justifySelf: 'start' },
})

const wideStyles = css({ maxWidth: '24rem' })

const prompts = ['Fix the failing build', 'Write tests for the form', 'Add a loading state', 'Find unused dependencies']

/** Suggestions too wide for their row, whose owner writes down each pick. */
export const SuggestionLog = clientEntry(import.meta.url, function SuggestionLog(handle: Handle) {
  let picks: string[] = []

  return () => (
    <div mix={logStyles}>
      <div
        aria-label="Suggestions"
        mix={[
          suggestions(),
          onSuggestionSelect((event) => {
            picks = [...picks, event.suggestion]
            void handle.update()
          }),
        ]}
      >
        {prompts.map((prompt) => (
          <button key={prompt} mix={[button({ variant: 'outline', size: 'sm' }), suggestion(prompt)]}>
            {prompt}
          </button>
        ))}
      </div>
      <ol aria-label="Picks">
        {picks.map((pick, index) => (
          <li key={index}>{pick}</li>
        ))}
      </ol>
    </div>
  )
})

const chunks = ['Checked ', 'the invoice ', 'export.\n\n', '```sh\n', 'bun run export ', '--month 2026-11\n', '```']

/** A reply that grows one chunk per press of Next chunk, as a stream does, with a log of its actions. */
export const StreamingReply = clientEntry(import.meta.url, function StreamingReply(handle: Handle) {
  let sent = 1
  let log: string[] = []
  let write = (entry: string) => {
    log = [...log, entry]
    void handle.update()
  }

  return () => {
    let streaming = sent < chunks.length
    let text = chunks.slice(0, sent).join('')
    let action = button({ variant: 'ghost', size: 'icon-sm' })

    return (
      <div
        mix={[
          logStyles,
          wideStyles,
          onAiMessageRate((event) => write(`rate ${event.rating ?? 'none'}`)),
          onAiMessageRetry((event) => {
            sent = 1
            write(`retry ${event.messageId}`)
          }),
        ]}
      >
        <aiMessage.Context messageId="export" text={text} streaming={streaming}>
          <div data-message-id="export" mix={message({ from: 'assistant' })}>
            <div mix={aiMessage.content()}>
              <div mix={aiMessage.body()}>
                <AiMessageText text={text} />
              </div>
              <div mix={aiMessage.actions()}>
                <button aria-label="Copy" mix={[action, aiMessage.copy()]} />
                <button aria-label="Good response" mix={[action, aiMessage.rate('up')]}>
                  <ThumbsUpIcon />
                </button>
                <button aria-label="Bad response" mix={[action, aiMessage.rate('down')]}>
                  <ThumbsDownIcon />
                </button>
                <button aria-label="Retry" mix={[action, aiMessage.retry()]}>
                  <RetryIcon />
                </button>
              </div>
            </div>
          </div>
        </aiMessage.Context>
        <button
          disabled={!streaming}
          mix={[
            button({ variant: 'outline', size: 'sm', focusableWhenDisabled: true }),
            on('click', () => {
              sent = Math.min(sent + 1, chunks.length)
              void handle.update()
            }),
          ]}
        >
          Next chunk
        </button>
        <ol aria-label="Actions">
          {log.map((entry, index) => (
            <li key={index}>{entry}</li>
          ))}
        </ol>
      </div>
    )
  }
})
