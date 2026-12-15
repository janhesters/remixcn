// RemixCN Confirmation: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { confirmation, onConfirmationDecision } from '#remixcn/lib/confirmation-mixins.tsx'
import type { ConfirmationDecisionEvent } from '#remixcn/lib/confirmation-mixins.tsx'
import { CheckIcon, XIcon } from '#remixcn/lib/icons.tsx'
import { bubble } from '#remixcn/ui/bubble.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { item } from '#remixcn/ui/item.tsx'
import { message } from '#remixcn/ui/message.tsx'
import { trace } from '#remixcn/ui/trace.tsx'
import { ToolIcon, ToolLine } from '#remixcn/components/tool.tsx'
import type { ToolPart } from '#remixcn/components/tool.tsx'

export {
  confirmation,
  ConfirmationDecisionEvent,
  confirmationDecisionType,
  onConfirmationDecision,
} from '#remixcn/lib/confirmation-mixins.tsx'
export type { ConfirmationContextProps, ConfirmationState } from '#remixcn/lib/confirmation-mixins.tsx'

// A question before a tool call runs. You render an Item with Deny and
// Approve inside a confirmation.Context and give each element its role. The
// Context takes one decision per approval id, and a press announces it as an
// event that bubbles. The buttons then hide, and the status says the answer
// and takes the focus they had.
//
// Render it in your client entry, as ConfirmationDemo does. Before it runs,
// and without JavaScript, the buttons stay disabled.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

// The examples handle events, so each is a client entry with no props. In
// the demo, the question stays with its answer, so keyboard focus moves to
// the answer instead of falling to the page, and the call goes on as a Tool
// line below it, alone, since the demo's call shows no input or result.

const statesStyles = css({ display: 'flex', flexDirection: 'column', gap: space(3), width: '100%', maxWidth: '28rem' })

interface QuestionProps {
  approvalId: string
  title: string
  description?: string
  approved?: boolean
}

/** One question from its data, with each element and its role. */
function Question(handle: Handle<QuestionProps>) {
  return () => {
    let { approvalId, title, description, approved } = handle.props

    return (
      <confirmation.Context approvalId={approvalId} approved={approved}>
        <div mix={[item({ variant: 'outline', size: 'sm' }), confirmation()]}>
          <div mix={item.media({ variant: 'icon' })}>
            <ToolIcon />
          </div>
          <div mix={item.content()}>
            <div mix={[item.title(), confirmation.title()]}>{title}</div>
            {description === undefined ? null : (
              <p mix={[item.description(), confirmation.description()]}>{description}</p>
            )}
          </div>
          <div mix={item.actions()}>
            <button mix={[button({ variant: 'outline', size: 'sm' }), confirmation.deny()]}>Deny</button>
            <button mix={[button({ size: 'sm' }), confirmation.approve()]}>Approve</button>
            <span mix={confirmation.status()}>
              <span mix={confirmation.answer('approved')}>
                <CheckIcon />
                Approved
              </span>
              <span mix={confirmation.answer('denied')}>
                <XIcon />
                Denied
              </span>
            </span>
          </div>
        </div>
      </confirmation.Context>
    )
  }
}

/** A question that waits, and two its owner already has answers for. */
export const ConfirmationStates = clientEntry(import.meta.url, function ConfirmationStates() {
  return () => (
    <div mix={statesStyles}>
      <Question
        approvalId="approval-deploy"
        title="Run bun run deploy:preview?"
        description="It uploads this branch to a preview server."
      />
      <Question approvalId="approval-install" title="Run bun install?" approved />
      <Question approvalId="approval-clean" title="Run rm -rf dist?" approved={false} />
    </div>
  )
})

const chatStyles = css({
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
const answerStyles = css({ gap: space(4) })
const sendStyles = css({ marginBlockStart: 'auto', alignSelf: 'flex-start' })

const demoQuestion = 'Clean up the build folder.'
const demoCommand = 'rm -rf dist'

type DemoPhase = 'idle' | 'asking' | 'running' | 'done'

/**
 * An approval played from a script. The agent asks before it deletes a
 * folder; Approve runs the command, Deny leaves the folder. Each run asks
 * with a new approval id.
 */
export const ConfirmationDemo = clientEntry(import.meta.url, function ConfirmationDemo(handle: Handle) {
  let timers: ReturnType<typeof setTimeout>[] = []
  let phase: DemoPhase = 'idle'
  let run = 0
  let approved: boolean | undefined

  function later(delay: number, apply: () => void) {
    timers.push(
      setTimeout(() => {
        apply()
        void handle.update()
      }, delay),
    )
  }

  function stop() {
    timers.forEach(clearTimeout)
    timers = []
  }
  handle.signal.addEventListener('abort', stop)

  function send() {
    stop()
    run++
    approved = undefined
    phase = 'asking'
    void handle.update()
  }

  function reset() {
    stop()
    phase = 'idle'
    approved = undefined
    void handle.update()
  }

  function answer(event: ConfirmationDecisionEvent) {
    if (phase !== 'asking' || event.approvalId !== `approval-${run}`) return
    approved = event.approved
    phase = approved ? 'running' : 'done'
    void handle.update()
    if (approved) later(900, () => void (phase = 'done'))
  }

  function call(): ToolPart {
    let call = { id: `call-${run}`, action: demoCommand }
    if (!approved) return { ...call, state: 'output-denied' }
    return phase === 'done'
      ? { ...call, state: 'output-available' }
      : { ...call, state: 'approval-responded', approved }
  }

  return () => (
    <div mix={chatStyles}>
      {phase === 'idle' ? null : (
        <div mix={message({ from: 'user' })}>
          <div mix={message.content()}>
            <div mix={bubble({ align: 'end', variant: 'muted' })}>
              <div mix={bubble.content()}>{demoQuestion}</div>
            </div>
          </div>
        </div>
      )}
      {phase === 'idle' ? null : (
        <div mix={message()}>
          <div mix={[message.content(), answerStyles, onConfirmationDecision(answer)]}>
            <Question
              approvalId={`approval-${run}`}
              title={`Run ${demoCommand}?`}
              description="It deletes the build output in this project."
            />
            {approved === undefined ? null : (
              <div mix={trace({ announce: true })}>
                <ToolLine part={call()} />
              </div>
            )}
            {phase === 'done' ? (
              <p>{approved ? 'Removed the dist folder.' : 'Okay, I left the dist folder in place.'}</p>
            ) : null}
          </div>
        </div>
      )}
      <button
        disabled={phase === 'asking' || phase === 'running'}
        mix={[
          button({ variant: 'outline', size: 'sm', focusableWhenDisabled: true }),
          sendStyles,
          on('click', () => (phase === 'idle' ? send() : reset())),
        ]}
      >
        {phase === 'idle' ? 'Send message' : 'Reset'}
      </button>
    </div>
  )
})
