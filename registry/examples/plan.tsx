// RemixCN Plan: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { CircleCheckIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { plan, planProgress, planStepWords } from '#remixcn/lib/plan-mixins.ts'
import type { PlanStepStatus } from '#remixcn/lib/plan-mixins.ts'
import { button } from '#remixcn/ui/button.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { trace, traceStatusWords } from '#remixcn/ui/trace.tsx'

export { plan, planProgress, planStepStatuses, planStepWords } from '#remixcn/lib/plan-mixins.ts'
export type { PlanStepOptions, PlanStepStatus } from '#remixcn/lib/plan-mixins.ts'

// Plan is a row of a Trace that opens into the steps an agent plans to take,
// such as "Plan: migrate to Base UI, 2 of 4 done". You render the row, its
// button and its list, and give them the plan roles beside Collapsible's. A
// collapsible.Context around the row keeps it as open as the reader left it
// while the steps stream in. The roles run in the browser inside your client
// entry; before that, and on a page that only renders on the server, they
// show the state they start in.

/** The icon before a plan's title: a route. */
export function PlanIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="6" cy="19" r="2.5" />
      <circle cx="18" cy="5" r="2.5" />
      <path d="M8.5 19H16a3.5 3.5 0 0 0 0-7H8a3.5 3.5 0 0 1 0-7h7.5" />
    </Icon>
  )
}

/** A step's icon: a check once it's done, a dot while it's active and an empty circle before it starts. */
export function PlanStepIcon(handle: Handle<IconProps & { status: PlanStepStatus }>) {
  return () => {
    let { status, ...props } = handle.props
    if (status === 'done') return <CircleCheckIcon {...props} />
    return (
      <Icon {...props}>
        <circle cx="12" cy="12" r="9" />
        {status === 'active' ? <circle cx="12" cy="12" r="2.5" fill="currentColor" /> : null}
      </Icon>
    )
  }
}

// Examples. Each one is a client entry with plain seed props, so the
// server renders readable HTML and the browser runs the plan's toggle.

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

/** A step as plain data, the way it arrives from a stream. */
export interface PlanStepSeed {
  title: string
  status: PlanStepStatus
}

export interface PlanPreviewProps {
  title: string
  steps: PlanStepSeed[]
  streaming?: boolean
  defaultOpen?: boolean
  /** Words above the steps. */
  description?: string
}

/** One plan in a Trace, from plain seed props: a plain line until it has steps, then a button that opens them. */
export const PlanPreview = clientEntry(import.meta.url, function PlanPreview(handle: Handle<PlanPreviewProps>) {
  return () => {
    let { title, steps, streaming = false, defaultOpen, description } = handle.props
    let status = streaming ? ('running' as const) : undefined
    let line = (
      <span mix={trace.line({ status })}>
        <span mix={trace.icon()}>
          <PlanIcon />
        </span>
        <span mix={trace.title()}>{title}</span>
        {steps.length > 0 ? <span mix={trace.description()}>{planProgress(steps)}</span> : null}
        <span mix={trace.status()}>{traceStatusWords(status)}</span>
      </span>
    )

    return (
      <div mix={[trace(), widthStyles]}>
        <collapsible.Context defaultOpen={defaultOpen}>
          <div mix={plan()}>
            {steps.length > 0 ? <button mix={[plan.trigger(), collapsible.trigger()]}>{line}</button> : line}
            {steps.length > 0 ? (
              <div mix={[plan.content(), collapsible.panel()]}>
                {description ? <p>{description}</p> : null}
                <ol>
                  {steps.map((step) => (
                    <li key={step.title} mix={plan.step({ status: step.status, streaming })}>
                      <span mix={trace.icon()}>
                        <PlanStepIcon status={step.status} />
                      </span>
                      <span mix={trace.title()}>{step.title}</span>
                      <span mix={trace.status()}>{planStepWords({ status: step.status, streaming })}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}
          </div>
        </collapsible.Context>
      </div>
    )
  }
})

const planTitle = 'Plan: migrate to Base UI'
const stepTitles = [
  'Install @base-ui/react',
  'Replace the Radix imports',
  'Rename asChild to render',
  'Run the type checker',
]

/** The plan with the first `current` steps done, the next one running and the rest not started. */
function stepsAt(current: number): PlanStepSeed[] {
  return stepTitles.map((title, index) => ({
    title,
    status: index < current ? 'done' : index === current ? 'active' : 'pending',
  }))
}

/** Streaming and open: two steps done, one running, one not started. */
export function PlanInProgress() {
  return () => <PlanPreview title={planTitle} steps={stepsAt(2)} streaming defaultOpen />
}

/** Finished and open, with a description above the steps. */
export function PlanFinished() {
  return () => (
    <PlanPreview
      title={planTitle}
      steps={stepsAt(stepTitles.length)}
      description="Move the dialog components from Radix to Base UI, one import at a time."
      defaultOpen
    />
  )
}

/** Finished and closed. */
export function PlanCollapsed() {
  return () => <PlanPreview title={planTitle} steps={stepsAt(stepTitles.length)} />
}

/** Streaming, with no steps yet: a line, with nothing to open. */
export function PlanEmpty() {
  return () => <PlanPreview title="Planning" steps={[]} streaming />
}

/**
 * A plan waiting for approval: an action beside the trigger and a footer
 * under the steps. Approving it marks the plan approved.
 */
export const PlanWithActions = clientEntry(import.meta.url, function PlanWithActions(handle: Handle) {
  let steps = [
    'Install @base-ui/react',
    'Replace the Radix imports',
    'Rename asChild to render',
    'Run the type checker',
  ]
  let approved = false

  function approve() {
    approved = true
    void handle.update()
  }

  return () => (
    <div mix={[trace(), css({ maxWidth: '24rem' })]}>
      <collapsible.Context defaultOpen>
        <div mix={plan()}>
          <div mix={plan.header()}>
            <button mix={[plan.trigger(), collapsible.trigger()]}>
              <span mix={trace.line()}>
                <span mix={trace.icon()}>
                  <PlanIcon />
                </span>
                <span mix={trace.title()}>Plan: migrate to Base UI</span>
                <span mix={trace.description()}>{approved ? 'Approved' : 'Waiting for approval'}</span>
              </span>
            </button>
            <div mix={plan.action()}>
              <button
                disabled={approved}
                mix={[button({ variant: 'outline', size: 'xs', focusableWhenDisabled: true }), on('click', approve)]}
              >
                {approved ? 'Approved' : 'Approve'}
              </button>
            </div>
          </div>
          <ol mix={[plan.content(), collapsible.panel()]}>
            {steps.map((title) => (
              <li key={title} mix={plan.step({ status: 'pending' })}>
                <span mix={trace.icon()}>
                  <PlanStepIcon status="pending" />
                </span>
                <span mix={trace.title()}>{title}</span>
                <span mix={trace.status()}>{planStepWords({ status: 'pending' })}</span>
              </li>
            ))}
          </ol>
          <div mix={plan.footer()}>
            <p>{approved ? 'The agent starts with the first step.' : 'Nothing runs until you approve the plan.'}</p>
          </div>
        </div>
      </collapsible.Context>
    </div>
  )
})

const demoQuestion = 'Migrate the dialog components to Base UI.'
const demoAnswer = 'Migrated Dialog and Alert Dialog. The type checker passes.'

/**
 * A streamed plan, played from a script: each step runs in turn and the
 * count goes up, while the plan stays as open or closed as you left it.
 * Run plays it again.
 */
export const PlanDemo = clientEntry(import.meta.url, function PlanDemo(handle: Handle) {
  let sent = false
  let current = -1
  let answered = false
  let timer: ReturnType<typeof setInterval> | undefined
  handle.signal.addEventListener('abort', () => clearInterval(timer))

  function run() {
    clearInterval(timer)
    sent = true
    current = -1
    answered = false
    void handle.update()
    timer = setInterval(() => {
      if (current < stepTitles.length) current++
      else {
        clearInterval(timer)
        answered = true
      }
      void handle.update()
    }, 900)
  }

  return () => (
    <div mix={demoStyles}>
      {sent ? <p mix={questionStyles}>{demoQuestion}</p> : null}
      {sent ? (
        <PlanPreview
          title={current < 0 ? 'Planning' : planTitle}
          steps={current < 0 ? [] : stepsAt(current)}
          streaming={!answered}
          defaultOpen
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
