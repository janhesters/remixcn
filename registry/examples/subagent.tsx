// RemixCN Subagent: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { CircleAlertIcon, CircleCheckIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { subagent, subagentStatusWords } from '#remixcn/lib/subagent-mixins.tsx'
import type { SubagentStatus } from '#remixcn/lib/subagent-mixins.tsx'
import { badge } from '#remixcn/ui/badge.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { codeBlock, CodeBlockContent } from '#remixcn/ui/code-block.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import type { CollapsibleChangeEvent } from '#remixcn/ui/collapsible.tsx'
import { Spinner } from '#remixcn/ui/spinner.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

export { subagent, subagentStatuses, subagentStatusWords } from '#remixcn/lib/subagent-mixins.tsx'
export type { SubagentOptions, SubagentStatus, SubagentTriggerOptions } from '#remixcn/lib/subagent-mixins.tsx'

// A subagent run: work the agent hands to another agent, with the tool
// calls it made, the runs it handed on in turn, and what it found. You
// render a trace() list. SubagentItems fills it from plain data keyed by
// your IDs, so a run, a call or a nested run keeps its place and its open
// state when the data updates or reorders. Or write a row's elements
// yourself with the subagent and collapsible roles, as SubagentDetails does.
// The rows run in the browser inside your client entry. Before that, each
// shows the state it starts in.

export interface SubagentToolCall {
  type: 'tool'
  /** Your ID for the call, such as the AI SDK's toolCallId. */
  id: string
  /** What the call does or did, such as "Running ls" or "Ran ls". */
  title: string
  status: SubagentStatus
  /** What it printed or returned. A call with output opens to show it, in red when it failed. */
  output?: string
}

export interface SubagentRun {
  type: 'subagent'
  /** Your ID for the run, such as the AI SDK's toolCallId. */
  id: string
  /** The run, such as "Running the research agent", then "Ran the research agent". */
  title: string
  status: SubagentStatus
  /** The task the subagent was given. */
  task?: string
  /** The model it runs on. */
  model?: string
  /** The tools it may use. */
  tools?: string[]
  /** How long it ran, such as "48s". */
  duration?: string
  /** Its tool calls and the runs it handed on, in order. */
  steps?: SubagentStep[]
  /** What it found, once it's done. */
  result?: string
}

export type SubagentStep = SubagentToolCall | SubagentRun

function CircleSlashIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m5.7 18.3 12.6-12.6" />
    </Icon>
  )
}

export interface SubagentLineProps {
  title: string
  status: SubagentStatus
  /** How long it ran, such as "48s". */
  duration?: string
  /** The words after a cancelled run's or call's title. Defaults to "Cancelled". */
  cancelledLabel?: string
}

/**
 * A row's line, inside its trigger or alone: the status icon, the title, the
 * duration and the status in words. The row's `subagent({ status })` gives
 * it its color and shimmer.
 */
export function SubagentLine(handle: Handle<SubagentLineProps>) {
  return () => {
    let { title, status, duration, cancelledLabel = 'Cancelled' } = handle.props

    return (
      <span mix={trace.line()}>
        <span mix={trace.icon()}>
          {status === 'running' ? (
            <Spinner decorative />
          ) : status === 'error' ? (
            <CircleAlertIcon />
          ) : status === 'cancelled' ? (
            <CircleSlashIcon />
          ) : (
            <CircleCheckIcon />
          )}
        </span>
        <span mix={trace.title()}>{title}</span>
        {status === 'cancelled' ? <span mix={trace.description()}>{` ${cancelledLabel}`}</span> : null}
        {duration ? <span mix={trace.description()}>{` ${duration}`}</span> : null}
        <span mix={trace.status()}>{subagentStatusWords(status)}</span>
      </span>
    )
  }
}

/** One tool call: a line, or a row that opens its output in a Code Block. */
function CallRow(handle: Handle<{ call: SubagentToolCall; cancelledLabel?: string }>) {
  return () => {
    let { call, cancelledLabel } = handle.props
    let line = <SubagentLine title={call.title} status={call.status} cancelledLabel={cancelledLabel} />

    return (
      <collapsible.Context>
        <div mix={subagent({ status: call.status })}>
          {call.output === undefined ? line : <button mix={[subagent.trigger(), collapsible.trigger()]}>{line}</button>}
          {call.output === undefined ? null : (
            <div mix={[subagent.content(), collapsible.panel()]}>
              <div mix={codeBlock({ variant: call.status === 'error' ? 'destructive' : 'default', size: 'sm' })}>
                <CodeBlockContent wrap mix={subagent.output()}>
                  {call.output}
                </CodeBlockContent>
              </div>
            </div>
          )}
        </div>
      </collapsible.Context>
    )
  }
}

/** One run. Its Context stays while the run is a line, so the reader's choice does too. */
function RunRow(handle: Handle<{ run: SubagentRun; cancelledLabel?: string }>) {
  return () => {
    let { run, cancelledLabel } = handle.props
    let { model, tools = [], task, steps = [], result } = run
    let details = model !== undefined || tools.length > 0
    let opens = details || Boolean(task) || steps.length > 0 || Boolean(result)
    let line = (
      <SubagentLine title={run.title} status={run.status} duration={run.duration} cancelledLabel={cancelledLabel} />
    )

    return (
      <collapsible.Context defaultOpen>
        <div data-subagent={run.id} mix={subagent({ status: run.status })}>
          {opens ? <button mix={[subagent.trigger(), collapsible.trigger()]}>{line}</button> : line}
          {opens ? (
            <div mix={[subagent.content(), collapsible.panel()]}>
              {details ? (
                <div mix={subagent.details()}>
                  {model ? <span mix={badge({ variant: 'secondary' })}>{model}</span> : null}
                  {tools.map((tool) => (
                    <span key={tool} mix={subagent.tool()}>
                      {tool}
                    </span>
                  ))}
                </div>
              ) : null}
              {task ? <p>{task}</p> : null}
              {steps.length > 0 ? (
                <div mix={trace()}>
                  <SubagentItems steps={steps} cancelledLabel={cancelledLabel} />
                </div>
              ) : null}
              {result ? <p>{result}</p> : null}
            </div>
          ) : null}
        </div>
      </collapsible.Context>
    )
  }
}

export interface SubagentItemsProps {
  /** The runs and tool calls, in order. */
  steps: readonly SubagentStep[]
  /** The words after a cancelled run's or call's title. Defaults to "Cancelled". */
  cancelledLabel?: string
}

/**
 * The rows of runs and tool calls from data, for the `trace()` list you
 * render, nested runs too. A run starts open, so its calls show as they
 * come. A run or call with nothing to open is a line.
 */
export function SubagentItems(handle: Handle<SubagentItemsProps>) {
  return () => {
    let { steps, cancelledLabel } = handle.props

    return steps.map((step) =>
      step.type === 'subagent' ? (
        <RunRow key={step.id} run={step} cancelledLabel={cancelledLabel} />
      ) : (
        <CallRow key={step.id} call={step} cancelledLabel={cancelledLabel} />
      ),
    )
  }
}

/**
 * The ID of the run an `onCollapsibleChange()` event opens or closes, from
 * its row's `data-subagent`. Undefined for a tool call's row.
 */
export function subagentId(event: CollapsibleChangeEvent): string | undefined {
  return (event.target as HTMLElement).parentElement?.dataset.subagent
}

const widthStyles = css({ width: '100%', maxWidth: '24rem' })
const demoStyles = css({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: 'calc(var(--spacing) * 4)',
  width: '100%',
  maxWidth: '24rem',
})

const exampleRuns: SubagentRun[] = [
  {
    type: 'subagent',
    id: 'research',
    title: 'Ran the research agent',
    status: 'done',
    duration: '48s',
    model: 'example/research-model',
    tools: ['runCommand'],
    task: 'Find out why image optimization reruns on every deploy.',
    steps: [
      { type: 'tool', id: 'grep', title: 'Ran grep -rn cacheKey scripts', status: 'done' },
      {
        type: 'tool',
        id: 'sed',
        title: 'Ran sed -n 13,15p scripts/optimize-images.ts',
        status: 'done',
        output: 'const cacheKey = process.env.COMMIT_SHA',
      },
      {
        type: 'subagent',
        id: 'history',
        title: 'Ran the history agent',
        status: 'done',
        duration: '12s',
        steps: [{ type: 'tool', id: 'log', title: 'Ran git log -3 -- scripts', status: 'done' }],
        result: 'The cache key changed to the commit SHA three weeks ago.',
      },
    ],
    result: 'The cache is keyed on the commit SHA.',
  },
  {
    type: 'subagent',
    id: 'benchmark',
    title: 'Failed to run the benchmark agent',
    status: 'error',
    duration: '3s',
    steps: [
      {
        type: 'tool',
        id: 'bench',
        title: 'Failed to run pnpm bench',
        status: 'error',
        output: 'ERR_PNPM_NO_SCRIPT  Missing script: bench',
      },
    ],
  },
  {
    type: 'subagent',
    id: 'docs',
    title: 'Running the docs agent',
    status: 'cancelled',
    steps: [{ type: 'tool', id: 'search', title: 'Searching the image docs', status: 'cancelled' }],
  },
]

/**
 * Runs in each state: one done, with its details, its calls and a nested
 * run, one failed and one cancelled. Pass your own runs as plain data.
 */
export const SubagentExample = clientEntry(
  import.meta.url,
  function SubagentExample(handle: Handle<{ runs?: SubagentRun[]; cancelledLabel?: string }>) {
    return () => (
      <div mix={[trace(), widthStyles]}>
        <SubagentItems steps={handle.props.runs ?? exampleRuns} cancelledLabel={handle.props.cancelledLabel} />
      </div>
    )
  },
)

/** One run with each element and its roles written out: its model and tools, its task, a call and its result. */
export const SubagentDetails = clientEntry(import.meta.url, function SubagentDetails() {
  return () => (
    <div mix={[trace(), css({ maxWidth: '24rem' })]}>
      <collapsible.Context defaultOpen>
        <div data-subagent="review" mix={subagent({ status: 'done' })}>
          <button mix={[subagent.trigger(), collapsible.trigger()]}>
            <SubagentLine title="Ran the review agent" status="done" duration="21s" />
          </button>
          <div mix={[subagent.content(), collapsible.panel()]}>
            <div mix={subagent.details()}>
              <span mix={badge({ variant: 'secondary' })}>example/review-model</span>
              <span mix={subagent.tool()}>readFile</span>
            </div>
            <p>Check the cache change for mistakes.</p>
            <div mix={trace()}>
              <SubagentItems
                steps={[{ type: 'tool', id: 'read', title: 'Read scripts/optimize-images.ts', status: 'done' }]}
              />
            </div>
            <p>The new key only changes with the images.</p>
          </div>
        </div>
      </collapsible.Context>
    </div>
  )
})

const commands = [
  {
    command: 'grep -rn cacheKey scripts',
    output: 'scripts/optimize-images.ts:14:  const cacheKey = process.env.COMMIT_SHA',
  },
  {
    command: 'sed -n 13,15p scripts/optimize-images.ts',
    output:
      'const cacheDir = ".next/cache/images"\nconst cacheKey = process.env.COMMIT_SHA\nconst cached = await restoreCache(cacheDir, cacheKey)',
  },
  { command: 'ls public/images | wc -l', output: '1240' },
]
const report = 'The cache is keyed on the commit SHA, so every deploy misses it and optimizes all 1,240 images again.'

/**
 * The research run after `done` commands, and the report once all are done.
 * Stopped, the command that was running and the run are cancelled.
 */
export function scriptedRun(done: number, stopped = false): SubagentRun {
  let finished = done >= commands.length
  let open: SubagentStatus = stopped ? 'cancelled' : 'running'
  let steps: SubagentStep[] = commands
    .slice(0, Math.min(done + 1, commands.length))
    .map((step, index) =>
      index < done
        ? { type: 'tool', id: `step-${index}`, title: `Ran ${step.command}`, status: 'done', output: step.output }
        : { type: 'tool', id: `step-${index}`, title: `Running ${step.command}`, status: open },
    )

  return {
    type: 'subagent',
    id: 'research',
    title: finished ? 'Ran the research agent' : 'Running the research agent',
    status: finished ? 'done' : open,
    task: 'Find out why image optimization reruns on every deploy.',
    steps,
    result: finished ? report : undefined,
  }
}

/**
 * A subagent run played from a script: its tool calls arrive one by one,
 * then its report. Stop cancels the call that runs and the run. The list
 * announces each change of status. It starts with the finished run, so the
 * page shows it before the script runs.
 */
export const SubagentDemo = clientEntry(
  import.meta.url,
  function SubagentDemo(handle: Handle<{ interval?: number; cancelledLabel?: string }>) {
    let done = commands.length
    let stopped = false
    let running = false
    let timer: ReturnType<typeof setInterval> | undefined
    let stopTimer = () => clearInterval(timer)
    handle.signal.addEventListener('abort', stopTimer)

    function start() {
      stopTimer()
      done = 0
      stopped = false
      running = true
      timer = setInterval(() => {
        done++
        if (done >= commands.length) {
          stopTimer()
          running = false
        }
        void handle.update()
      }, handle.props.interval ?? 1000)
      void handle.update()
    }

    function stop() {
      stopTimer()
      stopped = true
      running = false
      void handle.update()
    }

    return () => (
      <div mix={demoStyles}>
        <div mix={trace({ announce: true })}>
          <SubagentItems steps={[scriptedRun(done, stopped)]} cancelledLabel={handle.props.cancelledLabel} />
        </div>
        <button mix={[button({ variant: 'outline', size: 'sm' }), on('click', () => (running ? stop() : start()))]}>
          {running ? 'Stop' : 'Run again'}
        </button>
      </div>
    )
  },
)
