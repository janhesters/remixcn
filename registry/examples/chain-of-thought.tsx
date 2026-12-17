// RemixCN Chain of Thought: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { chainOfThought, chainOfThoughtStatusWords } from '#remixcn/lib/chain-of-thought-mixins.ts'
import type { ChainOfThoughtStatus } from '#remixcn/lib/chain-of-thought-mixins.ts'
import { ChevronRightIcon, CircleAlertIcon, CircleCheckIcon, Icon, SearchIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { mirrorInRtl } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import { codeBlock, CodeBlockContent } from '#remixcn/ui/code-block.tsx'
import { collapsible, onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'
import { Spinner } from '#remixcn/ui/spinner.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

export { chainOfThought, chainOfThoughtStatusWords } from '#remixcn/lib/chain-of-thought-mixins.ts'
export type {
  ChainOfThoughtOptions,
  ChainOfThoughtStatus,
  ChainOfThoughtStepOptions,
} from '#remixcn/lib/chain-of-thought-mixins.ts'

// A summary, such as "Researched in 3 steps", that opens into the steps an
// agent took. You render the elements inside a collapsible.Context and give
// them their chainOfThought, collapsible and trace roles. Each step is a
// line, a link, or a row that opens its detail, such as a log.
//
// Render the parts in your client entry, as ChainOfThoughtPreview does.
// Before it runs, and without JavaScript, they show the state they start in.

function CircleIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="9" />
    </Icon>
  )
}

/** A spinner while it runs, an alert once it failed, an empty circle before it starts, and a check once it's done. */
export function ChainOfThoughtStatusIcon(handle: Handle<{ status?: ChainOfThoughtStatus }>) {
  return () => {
    let { status } = handle.props
    if (status === 'running') return <Spinner decorative />
    if (status === 'error') return <CircleAlertIcon />
    if (status === 'pending') return <CircleIcon />
    return <CircleCheckIcon />
  }
}

// Examples. Each one is a client entry with plain seed props, so the
// server renders readable HTML and the browser runs the rows' toggles.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const widthStyles = css({ width: '100%', maxWidth: '24rem' })
const outputStyles = css({ maxHeight: '16rem' })
const monoStyles = css({ fontFamily: 'var(--font-mono)' })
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
const onwardStyles = css(mirrorInRtl)

/** A step as plain data, the way it arrives from a stream. */
export interface ChainOfThoughtStepSeed {
  /** Unique within its summary, such as a tool call's id. */
  id: string
  label: string
  status?: ChainOfThoughtStatus
  description?: string
  href?: string
  defaultOpen?: boolean
  /** A log the step read, shown in a code block. */
  log?: string
  /** Why the step failed, shown in a destructive code block. */
  error?: string
  /** The hostnames a search found. */
  results?: string[]
  /** The files a code search found. */
  files?: string[]
  /** Bar heights, 0 to 100, of a chart the step drew. */
  chart?: number[]
}

export interface ChainOfThoughtPreviewProps {
  title: string
  status?: ChainOfThoughtStatus
  steps: ChainOfThoughtStepSeed[]
  defaultOpen?: boolean
}

function Output(handle: Handle<{ children: string; failed?: boolean }>) {
  return () => (
    <div mix={codeBlock({ variant: handle.props.failed ? 'destructive' : 'default', size: 'sm' })}>
      <CodeBlockContent wrap mix={outputStyles}>
        {handle.props.children}
      </CodeBlockContent>
    </div>
  )
}

function Chart(handle: Handle<{ bars: number[] }>) {
  return () => {
    let { bars } = handle.props
    let width = bars.length * 12

    return (
      <svg viewBox={`0 0 ${width} 100`} width={width * 2} role="img" aria-label="Deploy time per phase">
        {bars.map((height, index) => (
          <rect
            key={index}
            x={index * 12 + 2}
            y={100 - height}
            width="8"
            height={height}
            rx="1.5"
            fill="currentColor"
            opacity={index === bars.length - 1 ? '1' : '0.45'}
          />
        ))}
      </svg>
    )
  }
}

/** A step's detail from its seed, or nothing when it has none. */
function StepDetail(handle: Handle<{ step: ChainOfThoughtStepSeed }>) {
  return () => {
    let { step } = handle.props
    if (step.error !== undefined) return <Output failed>{step.error}</Output>
    if (step.log !== undefined) return <Output>{step.log}</Output>
    if (step.results !== undefined) {
      return (
        <div mix={chainOfThought.searchResults()}>
          {step.results.map((result) => (
            <span key={result} mix={chainOfThought.searchResult()}>
              {result}
            </span>
          ))}
        </div>
      )
    }
    if (step.files !== undefined) {
      return (
        <div mix={chainOfThought.searchResults()}>
          {step.files.map((file) => (
            <span key={file} mix={[chainOfThought.searchResult(), monoStyles]}>
              {file}
            </span>
          ))}
        </div>
      )
    }
    if (step.chart !== undefined) {
      return (
        <figure mix={chainOfThought.image()}>
          <div mix={chainOfThought.imageFrame()}>
            <Chart bars={step.chart} />
          </div>
          <figcaption mix={chainOfThought.imageCaption()}>Image optimization takes most of each deploy.</figcaption>
        </figure>
      )
    }
    return null
  }
}

function hasDetail(step: ChainOfThoughtStepSeed) {
  return [step.error, step.log, step.results, step.files, step.chart].some((detail) => detail !== undefined)
}

/** A step's row: one that opens its detail, a link, or a plain line. */
function Step(handle: Handle<{ step: ChainOfThoughtStepSeed }>) {
  return () => {
    let { step } = handle.props
    let opens = hasDetail(step)

    let line = (
      <span mix={trace.line()}>
        <span mix={trace.icon()}>
          {step.results ? <SearchIcon /> : <ChainOfThoughtStatusIcon status={step.status} />}
        </span>
        <span mix={trace.title()}>{step.label}</span>
        {step.description === undefined ? null : <span mix={trace.description()}>{step.description}</span>}
        {step.href !== undefined && !opens ? (
          <span mix={[trace.icon(), onwardStyles]}>
            <ChevronRightIcon />
          </span>
        ) : null}
        <span mix={trace.status()}>{chainOfThoughtStatusWords(step.status)}</span>
      </span>
    )

    if (opens) {
      return (
        <collapsible.Context defaultOpen={step.defaultOpen}>
          <button mix={[trace.trigger(), collapsible.trigger()]}>{line}</button>
          <div mix={[trace.content(), collapsible.panel()]}>
            <StepDetail step={step} />
          </div>
        </collapsible.Context>
      )
    }
    return step.href === undefined ? line : <a href={step.href}>{line}</a>
  }
}

/**
 * The summary and its steps, from plain seed props. It's a plain line until
 * the first step arrives. It opens while the run goes and closes when it
 * ends, unless the reader chose otherwise since the run started.
 */
function Summary(handle: Handle<ChainOfThoughtPreviewProps>) {
  let choice = handle.props.defaultOpen
  let running = handle.props.status === 'running'

  let onChoice = onCollapsibleChange((event) => {
    // Listeners around the summary hear the event next and may still cancel it.
    queueMicrotask(() => {
      if (event.defaultPrevented) return
      choice = event.open
      void handle.update()
    })
  })

  return () => {
    let { title, status, steps } = handle.props
    // A new run starts with the summary following it again.
    if (status === 'running' && !running) choice = undefined
    running = status === 'running'

    let line = (
      <span mix={trace.line()}>
        <span mix={trace.icon()}>
          <ChainOfThoughtStatusIcon status={status} />
        </span>
        <span mix={trace.title()}>{title}</span>
        <span mix={trace.status()}>{chainOfThoughtStatusWords(status)}</span>
      </span>
    )

    return (
      <collapsible.Context open={choice ?? running}>
        <div mix={[chainOfThought({ status }), widthStyles]}>
          {steps.length === 0 ? (
            line
          ) : (
            <>
              <button mix={[chainOfThought.header(), collapsible.trigger(), onChoice]}>{line}</button>
              <ol mix={[chainOfThought.content(), collapsible.panel()]}>
                {steps.map((step) => (
                  <li key={step.id} mix={chainOfThought.step({ status: step.status })}>
                    <Step step={step} />
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      </collapsible.Context>
    )
  }
}

/** One summary, from plain seed props. */
export const ChainOfThoughtPreview = clientEntry(
  import.meta.url,
  function ChainOfThoughtPreview(handle: Handle<ChainOfThoughtPreviewProps>) {
    return () => <Summary {...handle.props} />
  },
)

const buildLog = 'install    41s\ncompile    38s\nimages   3m 52s'

const finishedSteps: ChainOfThoughtStepSeed[] = [
  { id: 'log', label: 'Read the build log for dpl_8Kx2', log: buildLog, defaultOpen: true },
  {
    id: 'web',
    label: 'Searched the web for image cache key',
    results: ['docs.example.com', 'status.example.com'],
  },
  {
    id: 'docs',
    label: 'Read the image optimization docs',
    href: 'https://nextjs.org/docs/app/api-reference/components/image',
  },
  { id: 'code', label: 'Searched the code for cacheKey', files: ['app.config.ts', 'scripts/optimize-images.ts'] },
  { id: 'chart', label: 'Charted the last five deploys', chart: [40, 46, 52, 58, 92] },
]

/** Finished and open, with every kind of step: a log, search results, a link, files and a chart. */
export function ChainOfThoughtFinished() {
  return () => <ChainOfThoughtPreview title="Researched in 5 steps" steps={finishedSteps} defaultOpen />
}

/** Finished and closed, as a summary is once its run ends. Its steps keep their state. */
export function ChainOfThoughtCollapsed() {
  return () => <ChainOfThoughtPreview title="Researched in 5 steps" steps={finishedSteps} />
}

/** Still running: open while the steps come in, one done, one running and one not started. */
export function ChainOfThoughtInProgress() {
  return () => (
    <ChainOfThoughtPreview
      title="Researching"
      status="running"
      steps={[
        { id: 'log', label: 'Read the build log for dpl_8Kx2', log: buildLog },
        { id: 'web', label: 'Searching the web for image cache key', status: 'running' },
        { id: 'code', label: 'Search the code for cacheKey', status: 'pending' },
      ]}
    />
  )
}

/** Finished with a failed step: the summary turns red and says so. */
export function ChainOfThoughtFailed() {
  return () => (
    <ChainOfThoughtPreview
      title="Researched in 2 steps, 1 failed"
      status="error"
      defaultOpen
      steps={[
        { id: 'log', label: 'Read the build log for dpl_8Kx2', log: buildLog },
        {
          id: 'web',
          label: 'Failed to search the web for image cache key',
          status: 'error',
          error: 'Search timed out after 30s',
        },
      ]}
    />
  )
}

/** Started, with no steps yet: a line, with nothing to open. */
export function ChainOfThoughtEmpty() {
  return () => <ChainOfThoughtPreview title="Researching" status="running" steps={[]} />
}

const demoQuestion = 'Why is the checkout deploy so slow?'
const demoAnswer =
  'Image optimization takes almost four minutes because its cache key includes the commit hash. Key it on the image directory instead.'

interface DemoStep {
  running: string
  done: string
  seed: Omit<ChainOfThoughtStepSeed, 'label'>
}

const demoSteps: DemoStep[] = [
  {
    running: 'Reading the build log for dpl_8Kx2',
    done: 'Read the build log for dpl_8Kx2',
    seed: { id: 'log', log: buildLog, defaultOpen: true },
  },
  {
    running: 'Searching the web for image cache key',
    done: 'Searched the web for image cache key',
    seed: { id: 'web', results: ['docs.example.com', 'status.example.com'] },
  },
  {
    running: 'Searching the code for cacheKey',
    done: 'Searched the code for cacheKey',
    seed: { id: 'code', files: ['app.config.ts', 'scripts/optimize-images.ts'] },
  },
]

/**
 * A streamed answer, played from a script: the summary opens while the
 * steps run and closes when the answer starts, unless you opened or closed
 * it. Run plays it again.
 */
export const ChainOfThoughtDemo = clientEntry(import.meta.url, function ChainOfThoughtDemo(handle: Handle) {
  let sent = false
  let started = 0
  let finished = 0
  let answered = false
  let timers: Array<ReturnType<typeof setTimeout>> = []
  handle.signal.addEventListener('abort', () => timers.forEach(clearTimeout))

  function run() {
    timers.forEach(clearTimeout)
    sent = true
    started = finished = 0
    answered = false
    void handle.update()
    let at = 0
    let steps: Array<[number, () => void]> = [
      ...demoSteps.flatMap((_, index): Array<[number, () => void]> => [
        [300, () => void (started = index + 1)],
        [900, () => void (finished = index + 1)],
      ]),
      [300, () => void (answered = true)],
    ]
    timers = steps.map(([delay, apply]) => {
      at += delay
      return setTimeout(() => {
        apply()
        void handle.update()
      }, at)
    })
  }

  let seeds = () =>
    demoSteps.slice(0, started).map(({ running, done, seed }, index): ChainOfThoughtStepSeed => {
      if (index < finished) return { ...seed, label: done }
      return { id: seed.id, label: running, status: 'running' }
    })

  return () => (
    <div mix={demoStyles}>
      {sent ? <p mix={questionStyles}>{demoQuestion}</p> : null}
      {sent ? (
        <Summary
          title={answered ? `Researched in ${demoSteps.length} steps` : 'Researching'}
          status={answered ? undefined : 'running'}
          steps={seeds()}
        />
      ) : null}
      {answered ? <p>{demoAnswer}</p> : null}
      <button
        disabled={sent && !answered}
        mix={[button({ variant: 'outline', size: 'sm', focusableWhenDisabled: true }), on('click', run)]}
      >
        {sent ? 'Run again' : 'Run'}
      </button>
    </div>
  )
})
