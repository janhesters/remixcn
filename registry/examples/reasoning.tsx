// RemixCN Reasoning: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { CircleCheckIcon } from '#remixcn/lib/icons.tsx'
import { formatReasoningDuration, reasoning, reasoningStatusWords } from '#remixcn/lib/reasoning-mixins.ts'
import { button } from '#remixcn/ui/button.tsx'
import { collapsible, onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'
import { Spinner } from '#remixcn/ui/spinner.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

export {
  formatReasoningDuration,
  reasoning,
  reasoningStatus,
  reasoningStatusWords,
} from '#remixcn/lib/reasoning-mixins.ts'
export type { ReasoningOptions, ReasoningTriggerOptions } from '#remixcn/lib/reasoning-mixins.ts'

// The model's thinking as one row: "Thinking" while it streams, then
// "Thought" with the time it took. You render the elements inside a
// collapsible.Context and give them their reasoning and collapsible roles.
// Until there's text, the row is its line alone, with nothing to open.
//
// Render the parts in your client entry, as ReasoningPreview does. Before it
// runs, and without JavaScript, they show the state they start in, and the
// text of a closed row stays in the page, hidden.

export interface ReasoningLineProps {
  /** Whether the model is still thinking: a spinner and "Thinking", or a check, "Thought" and the duration. */
  streaming?: boolean
  /** How long the model thought, shown after the title once it's done. */
  seconds?: number
  /** Replaces the title. */
  children?: RemixNode
}

/**
 * The row's line, inside its trigger or alone: a spinner and "Thinking"
 * while it streams, then a check, "Thought" and the duration, with the
 * hidden status words. The row's `reasoning({ streaming })` gives it its
 * shimmer.
 */
export function ReasoningLine(handle: Handle<ReasoningLineProps>) {
  return () => {
    let { streaming = false, seconds, children } = handle.props

    return (
      <span mix={trace.line()}>
        <span mix={trace.icon()}>{streaming ? <Spinner decorative /> : <CircleCheckIcon />}</span>
        <span mix={trace.title()}>{children ?? (streaming ? 'Thinking' : 'Thought')}</span>
        {!streaming && seconds !== undefined ? (
          <span mix={trace.description()}>{formatReasoningDuration(seconds)}</span>
        ) : null}
        <span mix={trace.status()}>{reasoningStatusWords(streaming)}</span>
      </span>
    )
  }
}

// Examples. Each one is a client entry with plain seed props, so the
// server renders readable HTML and the browser runs the row's toggle.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const widthStyles = css({ width: '100%', maxWidth: '24rem' })
const demoStyles = css({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: space(4),
  width: '100%',
  maxWidth: '24rem',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '& p': { margin: 0 },
})
const questionStyles = css({ color: 'var(--muted-foreground)' })

export interface ReasoningPreviewProps {
  /** The reasoning text so far. */
  text: string
  streaming?: boolean
  /** How long the model thought, in seconds. */
  seconds?: number
  defaultOpen?: boolean
}

/**
 * The row from plain seed props. It's a line until the text arrives. It
 * opens while it streams and closes when the stream ends, unless the reader
 * opened or closed it since the stream started.
 */
function Row(handle: Handle<ReasoningPreviewProps>) {
  let choice = handle.props.defaultOpen
  let streaming = handle.props.streaming ?? false

  // The row's own trigger and text announce its change; a listener around
  // the row sees it after this one and may still cancel it, so the choice
  // counts once the dispatch is over.
  let onChoice = onCollapsibleChange((event) => {
    if ((event.target as Node).parentNode !== event.currentTarget) return
    queueMicrotask(() => {
      if (event.defaultPrevented) return
      choice = event.open
      void handle.update()
    })
  })

  return () => {
    let { text, seconds } = handle.props
    // A new stream starts with the row following it again.
    if (handle.props.streaming && !streaming) choice = undefined
    streaming = handle.props.streaming ?? false

    let line = <ReasoningLine streaming={streaming} seconds={seconds} />
    if (text.trim() === '') return <div mix={[reasoning({ streaming }), widthStyles]}>{line}</div>

    return (
      <collapsible.Context open={choice ?? streaming}>
        <div mix={[reasoning({ streaming }), widthStyles, onChoice]}>
          <button mix={[reasoning.trigger({ streaming, seconds }), collapsible.trigger()]}>{line}</button>
          <div mix={[reasoning.content(), collapsible.panel()]}>{text}</div>
        </div>
      </collapsible.Context>
    )
  }
}

/** One reasoning row, from plain seed props. */
export const ReasoningPreview = clientEntry(
  import.meta.url,
  function ReasoningPreview(handle: Handle<ReasoningPreviewProps>) {
    return () => <Row {...handle.props} />
  },
)

const finishedText =
  'The build log has three phases. Install takes 38s and compile takes 52s, both normal for this repo.\n\nImage optimization takes 3m 50s. It reruns on every deploy because its cache key includes the commit hash, so the cache never hits.'

/** Finished and open: the reader can close it. */
export function ReasoningFinished() {
  return () => <ReasoningPreview text={finishedText} seconds={12} defaultOpen />
}

/** Finished and closed, as a row is once its stream ends. Its text stays in the page, hidden. */
export function ReasoningCollapsed() {
  return () => <ReasoningPreview text={finishedText} seconds={12} />
}

/** Still thinking: open while the text streams in. */
export function ReasoningInProgress() {
  return () => <ReasoningPreview text="The build log has three phases. Install takes 38s and" streaming />
}

/** Thinking with no text yet: a line, with nothing to open. */
export function ReasoningEmpty() {
  return () => <ReasoningPreview text="" streaming />
}

const demoQuestion = 'Why is the checkout deploy so slow?'
const demoText = finishedText.replace(/\n\n/, '\n\nI should check what the cache key is built from.\n\n')
const demoAnswer =
  'Image optimization is the bottleneck. Key its cache on the lockfile and the image directory instead of the commit hash.'

/**
 * A streamed answer, played from a script: the reasoning opens while it
 * streams and closes when it's done, unless you opened or closed it. Run
 * plays it again.
 */
export const ReasoningDemo = clientEntry(import.meta.url, function ReasoningDemo(handle: Handle) {
  let words = demoText.split(/(?<=\s)/)
  let phase: 'idle' | 'thinking' | 'answered' = 'idle'
  let shown = 0
  let timer: ReturnType<typeof setInterval> | undefined
  handle.signal.addEventListener('abort', () => clearInterval(timer))

  function run() {
    clearInterval(timer)
    phase = 'thinking'
    shown = 0
    void handle.update()
    timer = setInterval(() => {
      if (shown < words.length) shown++
      else {
        clearInterval(timer)
        phase = 'answered'
      }
      void handle.update()
    }, 60)
  }

  return () => (
    <div mix={demoStyles}>
      {phase === 'idle' ? null : <p mix={questionStyles}>{demoQuestion}</p>}
      {phase === 'idle' ? null : (
        <Row
          text={words.slice(0, shown).join('')}
          streaming={phase === 'thinking'}
          seconds={phase === 'answered' ? 5 : undefined}
        />
      )}
      {phase === 'answered' ? <p>{demoAnswer}</p> : null}
      <button
        disabled={phase === 'thinking'}
        mix={[button({ variant: 'outline', size: 'sm', focusableWhenDisabled: true }), on('click', run)]}
      >
        {phase === 'idle' ? 'Run' : 'Run again'}
      </button>
    </div>
  )
})
