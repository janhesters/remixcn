// RemixCN Questionnaire examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { XIcon } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import { card } from '#remixcn/ui/card.tsx'
import { checkbox } from '#remixcn/ui/checkbox.tsx'
import { dialog, onDialogChange } from '#remixcn/ui/dialog.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { nativeSelect } from '#remixcn/ui/native-select.tsx'
import {
  onQuestionnaireAnswersChange,
  onQuestionnaireItemChange,
  onQuestionnaireStatusChange,
  onQuestionnaireSubmit,
  questionnaire,
  QuestionnaireSubmitError,
} from '#remixcn/ui/questionnaire.tsx'
import type { QuestionnaireItemDefinition, QuestionnaireItemStatus } from '#remixcn/ui/questionnaire.tsx'
import { radio } from '#remixcn/ui/radio-group.tsx'
import { Spinner } from '#remixcn/ui/spinner.tsx'

// Every example is a client entry: a questionnaire keeps its current
// question and its checks in the browser, inside your entry. Each one shows
// what it would send in a status line, where your app would send it to its
// server.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const smallText = { fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)' }
const exampleStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4), width: '100%' })
const resultStyles = css({
  ...smallText,
  margin: 0,
  minHeight: '1lh',
  color: 'var(--muted-foreground)',
  overflowWrap: 'anywhere',
})
const labelStyles = css({ ...smallText, display: 'inline-flex', alignItems: 'center', gap: space(2) })
const strongStyles = css({ fontWeight: 500 })
const outline = button({ variant: 'outline' })

type Answers = Record<string, string | string[] | null>

/** Formats a submit's answers on one line, such as "direction: delegation · signals: skipped". */
export function describeAnswers(answers: Answers) {
  return Object.entries(answers)
    .map(
      ([name, answer]) =>
        `${name}: ${answer === null ? 'skipped' : Array.isArray(answer) ? answer.join(', ') || 'none' : answer}`,
    )
    .join(' · ')
}

function Result(handle: Handle<{ children?: RemixNode }>) {
  return () => (
    <p role="status" data-slot="questionnaire-example-result" mix={resultStyles}>
      {handle.props.children}
    </p>
  )
}

interface ChoiceOptions {
  /** A checkbox, for a question with several answers. */
  multiple?: boolean
  /** Asks the browser for an answer without a script. */
  required?: boolean
  disabled?: boolean
  checked?: boolean
}

/** One fixed answer: your label around a native radio, or a checkbox for several answers. */
function choice(name: string, value: string, text: RemixNode, options: ChoiceOptions = {}) {
  let { multiple = false, required = false, disabled = false, checked = false } = options
  return (
    <label key={value} mix={questionnaire.choice()}>
      <input
        type={multiple ? 'checkbox' : 'radio'}
        name={name}
        value={value}
        required={required || undefined}
        disabled={disabled || undefined}
        defaultChecked={checked || undefined}
        mix={multiple ? checkbox() : radio()}
      />
      <span>{text}</span>
    </label>
  )
}

/** Previous, Skip, Next and Submit, each showing only where it applies. */
function navigation(submit: RemixNode = 'Save answers') {
  return (
    <div mix={questionnaire.actions()}>
      <button mix={[outline, questionnaire.previous()]}>Previous</button>
      <button mix={[outline, questionnaire.skip()]}>Skip</button>
      <button mix={[button(), questionnaire.next()]}>Next</button>
      <button mix={[button(), questionnaire.submit()]}>{submit}</button>
    </div>
  )
}

const planItems = [
  { id: 'direction', required: true },
  { id: 'signals', multiple: true },
  { id: 'timing', required: true },
] as const satisfies readonly QuestionnaireItemDefinition[]

/**
 * Three questions: one answer or your own, several or a skip, and one
 * answer. Letter keys pick answers, and the answers show below.
 */
export const QuestionnaireDemo = clientEntry(import.meta.url, function QuestionnaireDemo(handle: Handle) {
  let result = ''

  return () => (
    <div mix={exampleStyles}>
      <questionnaire.Context items={planItems} defaultItem="direction" shortcuts="letters">
        <form
          aria-label="Agent plan"
          mix={[
            questionnaire.form(),
            onQuestionnaireSubmit((event) => {
              event.preventDefault()
              result = `Agent plan saved. ${describeAnswers(event.answers)}`
              void handle.update()
            }),
          ]}
        >
          <button mix={questionnaire.defaultButton()} />
          <questionnaire.Progress />
          <fieldset mix={questionnaire.item({ id: 'direction' })}>
            <legend mix={questionnaire.title()}>What should the agent build next?</legend>
            <p mix={questionnaire.description()}>Choose a direction or describe another task.</p>
            <div mix={questionnaire.choices()}>
              <label mix={questionnaire.choice()}>
                <input type="radio" name="direction" value="tool-calls" mix={radio()} />
                <span>
                  <span mix={strongStyles}>Tool call timeline</span>
                  <span mix={questionnaire.choiceDescription()}>Show what the agent ran and what came back.</span>
                </span>
              </label>
              <label mix={questionnaire.choice()}>
                <input type="radio" name="direction" value="approvals" mix={radio()} />
                <span>
                  <span mix={strongStyles}>Approval checkpoints</span>
                  <span mix={questionnaire.choiceDescription()}>Ask before sensitive or destructive actions.</span>
                </span>
              </label>
              <label mix={questionnaire.choice()}>
                <input type="radio" name="direction" value="handoffs" mix={radio()} />
                <span>
                  <span mix={strongStyles}>Sub-agent handoffs</span>
                  <span mix={questionnaire.choiceDescription()}>Make delegated work and results easier to follow.</span>
                </span>
              </label>
              <input
                name="direction"
                aria-label="Another agent feature"
                placeholder="Describe another feature…"
                mix={input()}
              />
            </div>
            <questionnaire.Error />
          </fieldset>
          <fieldset mix={questionnaire.item({ id: 'signals' })}>
            <legend mix={questionnaire.title()}>What should every progress update include?</legend>
            <p mix={questionnaire.description()}>Select all that apply, or skip this question.</p>
            <div mix={questionnaire.choices()}>
              {choice('signals', 'progress', 'Progress', { multiple: true })}
              {choice('signals', 'decisions', 'Decisions', { multiple: true })}
              {choice('signals', 'risks', 'Risks', { multiple: true })}
              {choice('signals', 'next-step', 'Next step', { multiple: true })}
            </div>
            <questionnaire.Error />
          </fieldset>
          <fieldset mix={questionnaire.item({ id: 'timing' })}>
            <legend mix={questionnaire.title()}>When should work begin?</legend>
            <p mix={questionnaire.description()}>Choose when the agent should begin the work.</p>
            <div mix={questionnaire.choices()}>
              {choice('timing', 'now', 'Start now', { required: true })}
              {choice('timing', 'next-cycle', 'Next development cycle', { required: true })}
              {choice('timing', 'backlog', 'Add it to the backlog', { required: true })}
            </div>
            <questionnaire.Error />
          </fieldset>
          {navigation('Save plan')}
        </form>
      </questionnaire.Context>
      <Result>{result}</Result>
    </div>
  )
})

/** Checkboxes for several answers. The submit gives them as a list. */
export const QuestionnaireMultiple = clientEntry(import.meta.url, function QuestionnaireMultiple(handle: Handle) {
  let result = ''

  return () => (
    <div mix={exampleStyles}>
      <questionnaire.Context items={[{ id: 'context', required: true, multiple: true }]} shortcuts="letters">
        <form
          aria-label="Agent context"
          mix={[
            questionnaire.form(),
            onQuestionnaireSubmit((event) => {
              event.preventDefault()
              result = `Context selected. ${describeAnswers(event.answers)}`
              void handle.update()
            }),
          ]}
        >
          <button mix={questionnaire.defaultButton()} />
          <fieldset mix={questionnaire.item({ id: 'context' })}>
            <legend mix={questionnaire.title()}>What context should the agent inspect?</legend>
            <p mix={questionnaire.description()}>Select every source that may affect the implementation.</p>
            <div mix={questionnaire.choices()}>
              {choice('context', 'source', 'Relevant source files', { multiple: true })}
              {choice('context', 'tests', 'Existing tests', { multiple: true })}
              {choice('context', 'docs', 'Architecture documentation', { multiple: true })}
              {choice('context', 'history', 'Recent commit history', { multiple: true })}
            </div>
            <questionnaire.Error />
          </fieldset>
          <div mix={questionnaire.actions()}>
            <button mix={[button(), questionnaire.submit()]}>Share context</button>
          </div>
        </form>
      </questionnaire.Context>
      <Result>{result}</Result>
    </div>
  )
})

/** Fixed answers with a freeform one after them. Typing replaces the chosen answer. */
export const QuestionnaireFreeform = clientEntry(import.meta.url, function QuestionnaireFreeform(handle: Handle) {
  let result = ''

  return () => (
    <div mix={exampleStyles}>
      <questionnaire.Context items={[{ id: 'approach', required: true }]} shortcuts="letters">
        <form
          aria-label="Refactor approach"
          mix={[
            questionnaire.form(),
            onQuestionnaireSubmit((event) => {
              event.preventDefault()
              result = `Approach selected. ${describeAnswers(event.answers)}`
              void handle.update()
            }),
          ]}
        >
          <button mix={questionnaire.defaultButton()} />
          <fieldset mix={questionnaire.item({ id: 'approach' })}>
            <legend mix={questionnaire.title()}>How should the agent approach this refactor?</legend>
            <p mix={questionnaire.description()}>Choose a strategy or write a more specific instruction.</p>
            <div mix={questionnaire.choices()}>
              {choice('approach', 'incremental', 'Make the smallest safe change')}
              {choice('approach', 'module', 'Refactor one module at a time')}
              {choice('approach', 'rewrite', 'Replace the implementation completely')}
              <input
                name="approach"
                aria-label="Another refactoring approach"
                placeholder="Describe another approach…"
                mix={input()}
              />
            </div>
            <questionnaire.Error />
          </fieldset>
          <div mix={questionnaire.actions()}>
            <button mix={[button(), questionnaire.submit()]}>Use this approach</button>
          </div>
        </form>
      </questionnaire.Context>
      <Result>{result}</Result>
    </div>
  )
})

/** An optional question that can be skipped on purpose. Its status shows below the questionnaire. */
export const QuestionnaireSkipExample = clientEntry(import.meta.url, function QuestionnaireSkipExample(handle: Handle) {
  let status: QuestionnaireItemStatus = 'unanswered'
  let result = ''

  return () => (
    <div mix={exampleStyles}>
      <questionnaire.Context
        items={[{ id: 'task', required: true }, { id: 'constraints' }, { id: 'review', required: true }]}
        defaultItem="task"
      >
        <form
          aria-label="Agent brief"
          mix={[
            questionnaire.form(),
            onQuestionnaireStatusChange((event) => {
              if (event.item !== 'constraints') return
              status = event.status
              void handle.update()
            }),
            onQuestionnaireSubmit((event) => {
              event.preventDefault()
              result = `Agent brief submitted. ${describeAnswers(event.answers)}`
              void handle.update()
            }),
          ]}
        >
          <button mix={questionnaire.defaultButton()} />
          <questionnaire.Progress />
          <fieldset mix={questionnaire.item({ id: 'task' })}>
            <legend mix={questionnaire.title()}>What kind of change is this?</legend>
            <p mix={questionnaire.description()}>Choose the category that best describes the work.</p>
            <div mix={questionnaire.choices()}>
              {choice('task', 'feature', 'New feature', { required: true })}
              {choice('task', 'fix', 'Bug fix', { required: true })}
              {choice('task', 'refactor', 'Refactor', { required: true })}
            </div>
            <questionnaire.Error />
          </fieldset>
          <fieldset mix={questionnaire.item({ id: 'constraints' })}>
            <legend mix={questionnaire.title()}>Are there any implementation constraints?</legend>
            <p mix={questionnaire.description()}>Answer if needed, or intentionally skip this question.</p>
            <div mix={questionnaire.choices()}>
              {choice('constraints', 'no-dependencies', 'Do not add dependencies')}
              {choice('constraints', 'no-migrations', 'Do not change the database')}
              {choice('constraints', 'preserve-api', 'Preserve the public API')}
              <input
                name="constraints"
                aria-label="Another implementation constraint"
                placeholder="Describe another constraint…"
                mix={input()}
              />
            </div>
          </fieldset>
          <fieldset mix={questionnaire.item({ id: 'review' })}>
            <legend mix={questionnaire.title()}>How should the work be reviewed?</legend>
            <p mix={questionnaire.description()}>Choose the checks the agent should complete before handoff.</p>
            <div mix={questionnaire.choices()}>
              {choice('review', 'tests', 'Run the test suite', { required: true })}
              {choice('review', 'diff', 'Review the final diff', { required: true })}
              {choice('review', 'both', 'Tests and diff review', { required: true })}
            </div>
            <questionnaire.Error />
          </fieldset>
          {navigation('Submit brief')}
        </form>
      </questionnaire.Context>
      <Result>
        Constraints are {status}. {result}
      </Result>
    </div>
  )
})

const shortcutStyles = css({ display: 'flex', justifyContent: 'flex-end' })

/** Letter or number keys pick an answer; the select above switches between them, or turns them off. */
export const QuestionnaireShortcuts = clientEntry(import.meta.url, function QuestionnaireShortcuts(handle: Handle) {
  let shortcuts: 'letters' | 'numbers' | undefined = 'letters'
  let result = ''

  return () => (
    <div mix={exampleStyles}>
      <div mix={shortcutStyles}>
        <select
          aria-label="Shortcut style"
          value={shortcuts ?? 'none'}
          mix={[
            nativeSelect(),
            on('change', (event) => {
              let value = event.currentTarget.value
              shortcuts = value === 'letters' || value === 'numbers' ? value : undefined
              void handle.update()
            }),
          ]}
        >
          <option value="none">No shortcuts</option>
          <option value="letters">Letters</option>
          <option value="numbers">Numbers</option>
        </select>
      </div>
      <questionnaire.Context items={[{ id: 'action', required: true }]} shortcuts={shortcuts}>
        <form
          aria-label="Next action"
          mix={[
            questionnaire.form(),
            onQuestionnaireSubmit((event) => {
              event.preventDefault()
              result = `Next action selected. ${describeAnswers(event.answers)} · shortcuts: ${shortcuts ?? 'none'}`
              void handle.update()
            }),
          ]}
        >
          <button mix={questionnaire.defaultButton()} />
          <fieldset mix={questionnaire.item({ id: 'action' })}>
            <legend mix={questionnaire.title()}>What should the agent do next?</legend>
            <p mix={questionnaire.description()}>Use the displayed shortcut or navigate with the keyboard.</p>
            <div mix={questionnaire.choices()}>
              {choice('action', 'inspect', 'Inspect the implementation', { required: true })}
              {choice('action', 'tests', 'Run the relevant tests', { required: true })}
              {choice('action', 'patch', 'Prepare the patch', { required: true })}
            </div>
            <questionnaire.Error />
          </fieldset>
          <div mix={questionnaire.actions()}>
            <button mix={[button(), questionnaire.submit()]}>Confirm action</button>
          </div>
        </form>
      </questionnaire.Context>
      <Result>{result}</Result>
    </div>
  )
})

const projectCodes = ['INV-2041', 'INV-2042', 'INV-2050']

function wait(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    let timer = setTimeout(resolve, ms)
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      reject(signal.reason)
    })
  })
}

const compactProgressStyles = css({ minWidth: 0 })
const cardStyles = css({ width: '100%' })

/**
 * Your own check of the answers together: a public answer needs the
 * complete one. A refused submit goes back to the question and shows why,
 * and choosing another answer clears it.
 */
export const QuestionnaireValidation = clientEntry(import.meta.url, function QuestionnaireValidation(handle: Handle) {
  let result = ''

  async function save(answers: Answers) {
    if (answers.audience === 'public' && answers.detail === 'summary') {
      throw new QuestionnaireSubmitError('Public answers need enough context. Choose a complete answer.', {
        item: 'detail',
      })
    }
    result = `Agent response configured. ${describeAnswers(answers)}`
    void handle.update()
  }

  return () => (
    <div mix={exampleStyles}>
      <questionnaire.Context
        items={[
          { id: 'detail', required: true },
          { id: 'audience', required: true },
        ]}
      >
        <form
          aria-label="Agent response"
          mix={[
            questionnaire.form(),
            onQuestionnaireSubmit((event) => {
              event.preventDefault()
              event.waitUntil(save(event.answers))
            }),
          ]}
        >
          <button mix={questionnaire.defaultButton()} />
          <div mix={[card(), cardStyles]}>
            <fieldset mix={questionnaire.item({ id: 'detail' })}>
              <div mix={card.header()}>
                <legend mix={questionnaire.title()}>How much detail should the answer include?</legend>
                <p mix={questionnaire.description()}>Choose the response depth.</p>
                <div mix={card.action()}>
                  <questionnaire.Progress mix={compactProgressStyles}>
                    {({ current, total }) => `${current} / ${total}`}
                  </questionnaire.Progress>
                </div>
              </div>
              <div mix={card.content()}>
                <div mix={questionnaire.choices()}>
                  {choice('detail', 'summary', 'Concise summary', { required: true })}
                  {choice('detail', 'complete', 'Complete answer', { required: true })}
                </div>
                <questionnaire.Error />
              </div>
            </fieldset>
            <fieldset mix={questionnaire.item({ id: 'audience' })}>
              <div mix={card.header()}>
                <legend mix={questionnaire.title()}>Who will read the answer?</legend>
                <p mix={questionnaire.description()}>Public answers require complete context.</p>
                <div mix={card.action()}>
                  <questionnaire.Progress mix={compactProgressStyles}>
                    {({ current, total }) => `${current} / ${total}`}
                  </questionnaire.Progress>
                </div>
              </div>
              <div mix={card.content()}>
                <div mix={questionnaire.choices()}>
                  {choice('audience', 'team', 'My team', { required: true })}
                  {choice('audience', 'public', 'Public audience', { required: true })}
                </div>
                <questionnaire.Error />
              </div>
            </fieldset>
            <div mix={card.footer()}>
              <div mix={questionnaire.actions()}>
                <button mix={[outline, questionnaire.previous()]}>Previous</button>
                <button mix={[button(), questionnaire.next()]}>Next</button>
                <button mix={[button(), questionnaire.submit()]}>Validate answers</button>
              </div>
            </div>
          </div>
        </form>
      </questionnaire.Context>
      <Result>{result}</Result>
    </div>
  )
})

/**
 * An async check of your own: the project code is looked up, here after a
 * pause, as a server would. Next waits, and an unknown code shows its message.
 */
export const QuestionnaireAsyncValidation = clientEntry(
  import.meta.url,
  function QuestionnaireAsyncValidation(handle: Handle<{ delay?: number }>) {
    let checking = false
    let result = ''

    async function lookUp(code: string, signal: AbortSignal) {
      checking = true
      void handle.update()
      try {
        await wait(handle.props.delay ?? 600, signal)
        if (!projectCodes.includes(code)) {
          return `No project uses ${code}. Check the code on the invoice, such as INV-2041.`
        }
      } finally {
        checking = false
        void handle.update()
      }
    }

    return () => (
      <div mix={exampleStyles}>
        <questionnaire.Context
          items={[
            { id: 'code', required: true },
            { id: 'detail', required: true },
          ]}
          validate={({ item, answers, signal }) =>
            item === 'code'
              ? lookUp(
                  String(answers.code ?? '')
                    .trim()
                    .toUpperCase(),
                  signal,
                )
              : undefined
          }
        >
          <form
            aria-label="Invoice project"
            mix={[
              questionnaire.form(),
              onQuestionnaireSubmit((event) => {
                event.preventDefault()
                result = `Saved. ${describeAnswers(event.answers)}`
                void handle.update()
              }),
            ]}
          >
            <button mix={questionnaire.defaultButton()} />
            <questionnaire.Progress />
            <fieldset mix={questionnaire.item({ id: 'code' })}>
              <legend mix={questionnaire.title()}>Which project should the invoice go to?</legend>
              <p mix={questionnaire.description()}>Enter the project code, such as INV-2041.</p>
              <input name="code" required aria-label="Project code" autocomplete="off" mix={input()} />
              <questionnaire.Error />
            </fieldset>
            <fieldset mix={questionnaire.item({ id: 'detail' })}>
              <legend mix={questionnaire.title()}>How much detail should the invoice include?</legend>
              <div mix={questionnaire.choices()}>
                {choice('detail', 'summary', 'A concise summary', { required: true })}
                {choice('detail', 'complete', 'Every line item', { required: true })}
              </div>
              <questionnaire.Error />
            </fieldset>
            <div mix={questionnaire.actions()}>
              <button mix={[outline, questionnaire.previous()]}>Previous</button>
              <button mix={[button(), questionnaire.next()]}>
                {checking ? <Spinner decorative data-icon="inline-start" /> : null}
                {checking ? 'Checking…' : 'Next'}
              </button>
              <button mix={[button(), questionnaire.submit()]}>Save project</button>
            </div>
          </form>
        </questionnaire.Context>
        <Result>{result}</Result>
      </div>
    )
  },
)

/**
 * A submit that takes time and can fail. The buttons wait while it runs, a
 * second press sends nothing, and a refused answer sends the person back to
 * its question. Check "Fail the next send" to see a failure that keeps
 * every answer.
 */
export const QuestionnaireSubmitting = clientEntry(
  import.meta.url,
  function QuestionnaireSubmitting(handle: Handle<{ delay?: number }>) {
    let failNext = false
    let sending = false
    let sends = 0
    let result = ''

    async function send(answers: Answers, signal: AbortSignal) {
      sends += 1
      sending = true
      result = ''
      void handle.update()
      try {
        await wait(handle.props.delay ?? 800, signal)
        if (failNext) {
          failNext = false
          throw new Error('The planning service didn’t answer. Your answers are still here: send them again.')
        }
        if (answers.window === 'weekend') {
          throw new QuestionnaireSubmitError('Weekend deploys need an on-call reviewer. Choose another time.', {
            item: 'window',
          })
        }
        result = `Sent ${sends === 1 ? 'once' : `after ${sends} tries`}. ${describeAnswers(answers)}`
      } finally {
        sending = false
        void handle.update()
      }
    }

    return () => (
      <div mix={exampleStyles}>
        <label mix={labelStyles}>
          <input
            type="checkbox"
            checked={failNext}
            mix={[
              checkbox(),
              on('change', (event) => {
                failNext = (event.currentTarget as HTMLInputElement).checked
                void handle.update()
              }),
            ]}
          />
          Fail the next send
        </label>
        <questionnaire.Context
          items={[
            { id: 'window', required: true },
            { id: 'approver', required: true },
          ]}
        >
          <form
            aria-label="Deploy plan"
            mix={[
              questionnaire.form(),
              onQuestionnaireSubmit((event) => {
                event.preventDefault()
                event.waitUntil(send(event.answers, event.signal))
              }),
            ]}
          >
            <button mix={questionnaire.defaultButton()} />
            <questionnaire.Progress />
            <fieldset mix={questionnaire.item({ id: 'window' })}>
              <legend mix={questionnaire.title()}>When should the agent deploy?</legend>
              <div mix={questionnaire.choices()}>
                {choice('window', 'now', 'Right away', { required: true })}
                {choice('window', 'tonight', 'Tonight at 22:00', { required: true })}
                {choice('window', 'weekend', 'Over the weekend', { required: true })}
              </div>
              <questionnaire.Error />
            </fieldset>
            <fieldset mix={questionnaire.item({ id: 'approver' })}>
              <legend mix={questionnaire.title()}>Who approves the deploy?</legend>
              <p mix={questionnaire.description()}>A name or a team, such as Billing on-call.</p>
              <input name="approver" required aria-label="Approver" autocomplete="off" mix={input()} />
              <questionnaire.Error />
            </fieldset>
            <questionnaire.Error />
            <div mix={questionnaire.actions()}>
              <button mix={[outline, questionnaire.previous()]}>Previous</button>
              <button mix={[button(), questionnaire.next()]}>Next</button>
              <button mix={[button(), questionnaire.submit()]}>
                {sending ? <Spinner decorative data-icon="inline-start" /> : null}
                {sending ? 'Sending…' : 'Send plan'}
              </button>
            </div>
          </form>
        </questionnaire.Context>
        <Result>{result}</Result>
      </div>
    )
  },
)

const checkpointLabels: Record<string, string> = {
  scope: 'Change scope',
  checks: 'Verification',
  output: 'Final output',
}

/** You keep the current question: the status line reads it while the questionnaire navigates. */
export const QuestionnaireControlled = clientEntry(import.meta.url, function QuestionnaireControlled(handle: Handle) {
  let item = 'scope'
  let result = ''

  return () => (
    <div mix={exampleStyles}>
      <p role="status" mix={resultStyles}>
        Current checkpoint: {checkpointLabels[item]}
      </p>
      <questionnaire.Context
        item={item}
        items={[
          { id: 'scope', required: true },
          { id: 'checks', required: true },
          { id: 'output', required: true },
        ]}
      >
        <form
          aria-label="Agent workflow"
          mix={[
            questionnaire.form(),
            onQuestionnaireItemChange((event) => {
              item = event.item
              void handle.update()
            }),
            onQuestionnaireSubmit((event) => {
              event.preventDefault()
              result = `Agent workflow configured. ${describeAnswers(event.answers)}`
              void handle.update()
            }),
          ]}
        >
          <button mix={questionnaire.defaultButton()} />
          <questionnaire.Progress />
          <fieldset mix={questionnaire.item({ id: 'scope' })}>
            <legend mix={questionnaire.title()}>What may the agent change?</legend>
            <p mix={questionnaire.description()}>
              The host stores the active checkpoint while the questionnaire navigates.
            </p>
            <div mix={questionnaire.choices()}>
              {choice('scope', 'component', 'Only the target component', { required: true })}
              {choice('scope', 'tests', 'Component and related tests', { required: true })}
              {choice('scope', 'feature', 'The complete feature area', { required: true })}
            </div>
            <questionnaire.Error />
          </fieldset>
          <fieldset mix={questionnaire.item({ id: 'checks' })}>
            <legend mix={questionnaire.title()}>Which verification level should it use?</legend>
            <div mix={questionnaire.choices()}>
              {choice('checks', 'targeted', 'Targeted tests', { required: true })}
              {choice('checks', 'package', 'Package tests and typecheck', { required: true })}
              {choice('checks', 'full', 'Full workspace verification', { required: true })}
            </div>
            <questionnaire.Error />
          </fieldset>
          <fieldset mix={questionnaire.item({ id: 'output' })}>
            <legend mix={questionnaire.title()}>What should the agent return when finished?</legend>
            <div mix={questionnaire.choices()}>
              {choice('output', 'summary', 'Concise summary', { required: true })}
              {choice('output', 'diff', 'Summary with changed files', { required: true })}
              {choice('output', 'handoff', 'Detailed implementation handoff', { required: true })}
            </div>
            <questionnaire.Error />
          </fieldset>
          <div mix={questionnaire.actions()}>
            <button mix={[outline, questionnaire.previous()]}>Previous</button>
            <button mix={[button(), questionnaire.next()]}>Next</button>
            <button mix={[button(), questionnaire.submit()]}>Save workflow</button>
          </div>
        </form>
      </questionnaire.Context>
      <Result>{result}</Result>
    </div>
  )
})

/** A saved draft: it starts at the second question with its answers, and Reset brings them back. */
export const QuestionnaireResume = clientEntry(import.meta.url, function QuestionnaireResume(handle: Handle) {
  let result = ''

  return () => (
    <div mix={exampleStyles}>
      <questionnaire.Context
        items={[
          { id: 'change', required: true },
          { id: 'verification', required: true, multiple: true },
          { id: 'notes' },
        ]}
        defaultItem="verification"
      >
        <form
          aria-label="Migration draft"
          mix={[
            questionnaire.form(),
            on('reset', () => {
              result = 'Saved answers restored.'
              void handle.update()
            }),
            onQuestionnaireSubmit((event) => {
              event.preventDefault()
              result = `Draft updated. ${describeAnswers(event.answers)}`
              void handle.update()
            }),
          ]}
        >
          <button mix={questionnaire.defaultButton()} />
          <questionnaire.Progress />
          <fieldset mix={questionnaire.item({ id: 'change' })}>
            <legend mix={questionnaire.title()}>What kind of migration is this?</legend>
            <p mix={questionnaire.description()}>This answer was saved during the previous session.</p>
            <div mix={questionnaire.choices()}>
              {choice('change', 'incremental', 'Incremental migration', { required: true, checked: true })}
              {choice('change', 'cutover', 'Single cutover', { required: true })}
            </div>
            <questionnaire.Error />
          </fieldset>
          <fieldset mix={questionnaire.item({ id: 'verification' })}>
            <legend mix={questionnaire.title()}>How should the migration be verified?</legend>
            <p mix={questionnaire.description()}>These checks were selected during the previous session.</p>
            <div mix={questionnaire.choices()}>
              {choice('verification', 'tests', 'Run migration tests', { multiple: true, checked: true })}
              {choice('verification', 'typecheck', 'Run the typecheck', { multiple: true, checked: true })}
              {choice('verification', 'manual', 'Perform a manual smoke test', { multiple: true })}
            </div>
            <questionnaire.Error />
          </fieldset>
          <fieldset mix={questionnaire.item({ id: 'notes' })}>
            <legend mix={questionnaire.title()}>Anything else the agent should remember?</legend>
            <p mix={questionnaire.description()}>This note was saved with the draft.</p>
            <input
              name="notes"
              aria-label="Saved migration note"
              defaultValue="Keep the existing public API stable."
              mix={input()}
            />
          </fieldset>
          <div mix={questionnaire.actions()}>
            <button type="reset" mix={outline}>
              Reset changes
            </button>
            <button mix={[outline, questionnaire.previous()]}>Previous</button>
            <button mix={[button(), questionnaire.next()]}>Next</button>
            <button mix={[button(), questionnaire.submit()]}>Update draft</button>
          </div>
        </form>
      </questionnaire.Context>
      <Result>{result}</Result>
    </div>
  )
})

/** A question that applies only after an earlier answer: a cloud run adds the environment question. */
export const QuestionnaireConditional = clientEntry(import.meta.url, function QuestionnaireConditional(handle: Handle) {
  let runtime = 'local'
  let result = ''

  return () => (
    <div mix={exampleStyles}>
      <questionnaire.Context
        items={[
          { id: 'runtime', required: true },
          { id: 'environment', required: true, disabled: runtime !== 'cloud' },
          { id: 'approval', required: true },
        ]}
      >
        <form
          aria-label="Execution plan"
          mix={[
            questionnaire.form(),
            onQuestionnaireAnswersChange((event) => {
              let next = String(event.answers.runtime ?? 'local')
              if (next === runtime) return
              runtime = next
              void handle.update()
            }),
            onQuestionnaireSubmit((event) => {
              event.preventDefault()
              result = `Execution plan saved. ${describeAnswers(event.answers)}`
              void handle.update()
            }),
          ]}
        >
          <button mix={questionnaire.defaultButton()} />
          <questionnaire.Progress />
          <fieldset mix={questionnaire.item({ id: 'runtime' })}>
            <legend mix={questionnaire.title()}>Where should the agent run?</legend>
            <p mix={questionnaire.description()}>Cloud runs add an environment question to this flow.</p>
            <div mix={questionnaire.choices()}>
              {choice('runtime', 'local', 'Local workspace', { required: true, checked: true })}
              {choice('runtime', 'cloud', 'Cloud workspace', { required: true })}
            </div>
            <questionnaire.Error />
          </fieldset>
          <fieldset mix={questionnaire.item({ id: 'environment' })}>
            <legend mix={questionnaire.title()}>Which cloud environment should it use?</legend>
            <div mix={questionnaire.choices()}>
              {choice('environment', 'preview', 'Preview', { required: true })}
              {choice('environment', 'staging', 'Staging', { required: true })}
              {choice('environment', 'isolated', 'Isolated sandbox', { required: true })}
            </div>
            <questionnaire.Error />
          </fieldset>
          <fieldset mix={questionnaire.item({ id: 'approval' })}>
            <legend mix={questionnaire.title()}>When should the agent request approval?</legend>
            <div mix={questionnaire.choices()}>
              {choice('approval', 'writes', 'Before writing files', { required: true })}
              {choice('approval', 'commands', 'Before running commands', { required: true })}
              {choice('approval', 'sensitive', 'Only for sensitive actions', { required: true })}
            </div>
            <questionnaire.Error />
          </fieldset>
          <div mix={questionnaire.actions()}>
            <button mix={[outline, questionnaire.previous()]}>Previous</button>
            <button mix={[button(), questionnaire.next()]}>Next</button>
            <button mix={[button(), questionnaire.submit()]}>Save execution plan</button>
          </div>
        </form>
      </questionnaire.Context>
      <Result>{result}</Result>
    </div>
  )
})

/** Next and Submit stay disabled until the current question has an answer, from its status. */
export const QuestionnaireNavigationState = clientEntry(
  import.meta.url,
  function QuestionnaireNavigationState(handle: Handle) {
    let item = 'permission'
    let statuses: Record<string, QuestionnaireItemStatus> = { permission: 'unanswered', verification: 'unanswered' }
    let result = ''

    return () => {
      let unanswered = statuses[item] === 'unanswered'

      return (
        <div mix={exampleStyles}>
          <questionnaire.Context
            item={item}
            items={[
              { id: 'permission', required: true },
              { id: 'verification', required: true },
            ]}
          >
            <form
              aria-label="Agent permissions"
              mix={[
                questionnaire.form(),
                onQuestionnaireItemChange((event) => {
                  item = event.item
                  void handle.update()
                }),
                onQuestionnaireStatusChange((event) => {
                  statuses = { ...statuses, [event.item]: event.status }
                  void handle.update()
                }),
                onQuestionnaireSubmit((event) => {
                  event.preventDefault()
                  result = `Saved. ${describeAnswers(event.answers)}`
                  void handle.update()
                }),
              ]}
            >
              <button mix={questionnaire.defaultButton()} />
              <questionnaire.Progress />
              <fieldset mix={questionnaire.item({ id: 'permission' })}>
                <legend mix={questionnaire.title()}>What may the agent modify?</legend>
                <p mix={questionnaire.description()}>Next is intentionally disabled until an answer is selected.</p>
                <div mix={questionnaire.choices()}>
                  {choice('permission', 'files', 'Project files', { required: true })}
                  {choice('permission', 'tests', 'Project files and tests', { required: true })}
                  {choice('permission', 'config', 'Files, tests, and configuration', { required: true })}
                </div>
              </fieldset>
              <fieldset mix={questionnaire.item({ id: 'verification' })}>
                <legend mix={questionnaire.title()}>What must pass before completion?</legend>
                <div mix={questionnaire.choices()}>
                  {choice('verification', 'tests', 'Tests', { required: true })}
                  {choice('verification', 'types', 'Tests and types', { required: true })}
                  {choice('verification', 'all', 'Tests, types, and visual QA', { required: true })}
                </div>
              </fieldset>
              <div mix={questionnaire.actions()}>
                <button mix={[outline, questionnaire.previous()]}>Previous</button>
                <button disabled={unanswered} mix={[button({ variant: 'secondary' }), questionnaire.next()]}>
                  Next
                </button>
                <button disabled={unanswered} mix={[button(), questionnaire.submit()]}>
                  Save permissions
                </button>
              </div>
            </form>
          </questionnaire.Context>
          <Result>{result}</Result>
        </div>
      )
    }
  },
)

const stepsStyles = css({ display: 'flex', gap: space(1.5), marginBlockEnd: space(2) })
const stepStyles = css({
  flex: '1 1 0%',
  height: space(1.5),
  borderRadius: '9999px',
  backgroundColor: 'var(--muted)',
  '&[data-done]': { backgroundColor: 'var(--primary)' },
  // Forced colors drop backgrounds, so the steps keep an outline, and a filled one its own color.
  '@media (forced-colors: active)': {
    border: '1px solid CanvasText',
    '&[data-done]': { backgroundColor: 'Highlight' },
  },
})
const fullWidthStyles = css({ width: '100%' })

/** A progress of your own: a bar per question, and "Checkpoint 2 of 4". */
export const QuestionnaireCustomProgress = clientEntry(
  import.meta.url,
  function QuestionnaireCustomProgress(handle: Handle) {
    let result = ''

    return () => (
      <div mix={exampleStyles}>
        <questionnaire.Context
          items={[
            { id: 'scope', required: true },
            { id: 'strategy', required: true },
            { id: 'tests', required: true },
            { id: 'delivery', required: true },
          ]}
        >
          <form
            aria-label="Pull request plan"
            mix={[
              questionnaire.form(),
              onQuestionnaireSubmit((event) => {
                event.preventDefault()
                result = `Plan ready. ${describeAnswers(event.answers)}`
                void handle.update()
              }),
            ]}
          >
            <button mix={questionnaire.defaultButton()} />
            <questionnaire.Progress aria-label="Plan progress" mix={fullWidthStyles}>
              {({ current, total }) => (
                <>
                  <span aria-hidden="true" mix={stepsStyles}>
                    {Array.from({ length: total }, (_, index) => (
                      <span key={index} data-done={index < current ? '' : undefined} mix={stepStyles} />
                    ))}
                  </span>
                  <span>
                    Checkpoint {current} of {total}
                  </span>
                </>
              )}
            </questionnaire.Progress>
            <fieldset mix={questionnaire.item({ id: 'scope' })}>
              <legend mix={questionnaire.title()}>How large is the change?</legend>
              <div mix={questionnaire.choices()}>
                {choice('scope', 'small', 'Small patch', { required: true })}
                {choice('scope', 'medium', 'Feature-sized change', { required: true })}
                {choice('scope', 'large', 'Cross-package change', { required: true })}
              </div>
              <questionnaire.Error />
            </fieldset>
            <fieldset mix={questionnaire.item({ id: 'strategy' })}>
              <legend mix={questionnaire.title()}>How should commits be organized?</legend>
              <div mix={questionnaire.choices()}>
                {choice('strategy', 'single', 'Single commit', { required: true })}
                {choice('strategy', 'logical', 'Logical commits', { required: true })}
                {choice('strategy', 'squash', 'Squash before review', { required: true })}
              </div>
              <questionnaire.Error />
            </fieldset>
            <fieldset mix={questionnaire.item({ id: 'tests' })}>
              <legend mix={questionnaire.title()}>Which tests should run?</legend>
              <div mix={questionnaire.choices()}>
                {choice('tests', 'targeted', 'Targeted tests', { required: true })}
                {choice('tests', 'package', 'Package suite', { required: true })}
                {choice('tests', 'workspace', 'Full workspace', { required: true })}
              </div>
              <questionnaire.Error />
            </fieldset>
            <fieldset mix={questionnaire.item({ id: 'delivery' })}>
              <legend mix={questionnaire.title()}>How should the work be delivered?</legend>
              <div mix={questionnaire.choices()}>
                {choice('delivery', 'patch', 'Patch only', { required: true })}
                {choice('delivery', 'commit', 'Committed locally', { required: true })}
                {choice('delivery', 'branch', 'Push a review branch', { required: true })}
              </div>
              <questionnaire.Error />
            </fieldset>
            <div mix={questionnaire.actions()}>
              <button mix={[outline, questionnaire.previous()]}>Previous</button>
              <button mix={[button(), questionnaire.next()]}>Next</button>
              <button mix={[button(), questionnaire.submit()]}>Finish plan</button>
            </div>
          </form>
        </questionnaire.Context>
        <Result>{result}</Result>
      </div>
    )
  },
)

// The question fades and rises in as it shows. Reduced motion sets the
// duration to 0s, so it just appears. Hidden questions leave at once.
const animatedItemStyles = css({
  '&[data-active]': {
    transitionProperty: 'opacity, translate',
    transitionDuration: 'var(--duration-normal)',
    transitionTimingFunction: 'var(--ease-out)',
  },
  '@starting-style': { '&[data-active]': { opacity: 0, translate: '0 0.5rem' } },
})

/** The current question fades in, while the progress and the buttons stay in place. */
export const QuestionnaireAnimated = clientEntry(import.meta.url, function QuestionnaireAnimated(handle: Handle) {
  let result = ''

  return () => (
    <div mix={exampleStyles}>
      <questionnaire.Context
        items={[
          { id: 'task', required: true },
          { id: 'review', required: true },
          { id: 'delivery', required: true },
        ]}
        defaultItem="task"
      >
        <form
          aria-label="Agent workflow"
          mix={[
            questionnaire.form(),
            onQuestionnaireSubmit((event) => {
              event.preventDefault()
              result = `Agent workflow saved. ${describeAnswers(event.answers)}`
              void handle.update()
            }),
          ]}
        >
          <button mix={questionnaire.defaultButton()} />
          <questionnaire.Progress />
          <fieldset mix={[questionnaire.item({ id: 'task' }), animatedItemStyles]}>
            <legend mix={questionnaire.title()}>What should the agent do?</legend>
            <p mix={questionnaire.description()}>Choose the task for this run.</p>
            <div mix={questionnaire.choices()}>
              {choice('task', 'implement', 'Implement the requested change', { required: true })}
              {choice('task', 'debug', 'Debug the current behavior', { required: true })}
              {choice('task', 'review', 'Review the implementation', { required: true })}
            </div>
            <questionnaire.Error />
          </fieldset>
          <fieldset mix={[questionnaire.item({ id: 'review' }), animatedItemStyles]}>
            <legend mix={questionnaire.title()}>How should the work be reviewed?</legend>
            <p mix={questionnaire.description()}>Select the verification depth.</p>
            <div mix={questionnaire.choices()}>
              {choice('review', 'targeted', 'Targeted checks', { required: true })}
              {choice('review', 'complete', 'Complete test suite', { required: true })}
              {choice('review', 'manual', 'Tests and manual QA', { required: true })}
            </div>
            <questionnaire.Error />
          </fieldset>
          <fieldset mix={[questionnaire.item({ id: 'delivery' }), animatedItemStyles]}>
            <legend mix={questionnaire.title()}>How should the result be delivered?</legend>
            <p mix={questionnaire.description()}>Choose the final handoff format.</p>
            <div mix={questionnaire.choices()}>
              {choice('delivery', 'summary', 'Concise summary', { required: true })}
              {choice('delivery', 'diff', 'Summary and changed files', { required: true })}
              {choice('delivery', 'handoff', 'Detailed review handoff', { required: true })}
            </div>
            <questionnaire.Error />
          </fieldset>
          <div mix={questionnaire.actions()}>
            <button mix={[outline, questionnaire.previous()]}>Previous</button>
            <button mix={[button(), questionnaire.next()]}>Next</button>
            <button mix={[button(), questionnaire.submit()]}>Save workflow</button>
          </div>
        </form>
      </questionnaire.Context>
      <Result>{result}</Result>
    </div>
  )
})

/**
 * The questions in a card. Each title is the card's heading while its
 * question shows, so the fieldset names itself with aria-labelledby. Number
 * keys pick an answer.
 */
export const QuestionnaireCard = clientEntry(import.meta.url, function QuestionnaireCard(handle: Handle) {
  let result = ''
  let questions = [
    {
      id: 'task',
      title: 'What should the agent work on?',
      description: 'Choose the task that should be handled next.',
      choices: [
        ['fix', 'Fix the failing tests'],
        ['refactor', 'Refactor the data layer'],
        ['docs', 'Update the integration guide'],
      ],
    },
    {
      id: 'output',
      title: 'What should the final handoff include?',
      description: 'Pick the level of detail needed for review.',
      choices: [
        ['summary', 'Summary only'],
        ['files', 'Summary and changed files'],
        ['review', 'Full review handoff'],
      ],
    },
  ]

  return () => {
    let id = handle.id

    return (
      <div mix={exampleStyles}>
        <questionnaire.Context
          items={questions.map((question) => ({ id: question.id, required: true }))}
          defaultItem="task"
          shortcuts="numbers"
        >
          <form
            aria-label="Agent task"
            mix={[
              questionnaire.form(),
              onQuestionnaireSubmit((event) => {
                event.preventDefault()
                result = `Agent task created. ${describeAnswers(event.answers)}`
                void handle.update()
              }),
            ]}
          >
            <button mix={questionnaire.defaultButton()} />
            <div mix={[card(), cardStyles]}>
              {questions.map((question) => (
                <fieldset
                  key={question.id}
                  aria-labelledby={`${id}-${question.id}-title`}
                  aria-describedby={`${id}-${question.id}-description`}
                  mix={questionnaire.item({ id: question.id })}
                >
                  <div mix={card.header()}>
                    <h3 id={`${id}-${question.id}-title`} mix={card.title()}>
                      {question.title}
                    </h3>
                    <div id={`${id}-${question.id}-description`} mix={card.description()}>
                      {question.description}
                    </div>
                    <div mix={card.action()}>
                      <questionnaire.Progress />
                    </div>
                  </div>
                  <div mix={card.content()}>
                    <div mix={questionnaire.choices()}>
                      {question.choices.map(([value, label]) => choice(question.id, value, label, { required: true }))}
                    </div>
                    <questionnaire.Error />
                  </div>
                </fieldset>
              ))}
              <div mix={card.footer()}>
                <div mix={[questionnaire.actions(), fullWidthStyles]}>
                  <button mix={[outline, questionnaire.previous()]}>Previous</button>
                  <button mix={[button(), questionnaire.next()]}>Next</button>
                  <button mix={[button(), questionnaire.submit()]}>Create task</button>
                </div>
              </div>
            </div>
          </form>
        </questionnaire.Context>
        <Result>{result}</Result>
      </div>
    )
  }
})

const visuallyHiddenStyles = css(visuallyHidden)

const dialogActionsStyles = css({ '@media (min-width: 40rem)': { flex: '1 1 0%' } })

/**
 * A questionnaire in a dialog. Each question leads with the progress, its
 * title and its description. The title isn't the fieldset's first child, so
 * it's a heading the fieldset names itself by with aria-labelledby. Cancel closes the dialog without an answer,
 * and sending closes it. From 40rem, Cancel and the navigation share the
 * footer's row. The dialog's own title and description are for screen
 * readers.
 */
export const QuestionnaireDialog = clientEntry(import.meta.url, function QuestionnaireDialog(handle: Handle) {
  let open = false
  let result = ''

  return () => (
    <div mix={exampleStyles}>
      <div>
        <dialog.Context open={open}>
          <button mix={[outline, dialog.trigger()]}>Open clarification</button>
          <dialog
            mix={[
              dialog.content(),
              onDialogChange((event) => {
                open = event.open
                void handle.update()
              }),
            ]}
          >
            <h2 mix={[dialog.title(), visuallyHiddenStyles]}>Clarify the task</h2>
            <p mix={[dialog.description(), visuallyHiddenStyles]}>Answer two questions before the agent starts.</p>
            <questionnaire.Context
              items={[
                { id: 'scope', required: true },
                { id: 'tests', required: true },
              ]}
              defaultItem="scope"
            >
              <form
                aria-label="Clarify the task"
                mix={[
                  questionnaire.form(),
                  onQuestionnaireSubmit((event) => {
                    event.preventDefault()
                    result = `Clarification sent. ${describeAnswers(event.answers)}`
                    open = false
                    void handle.update()
                  }),
                ]}
              >
                <button mix={questionnaire.defaultButton()} />
                <fieldset aria-labelledby={`${handle.id}-scope-title`} mix={questionnaire.item({ id: 'scope' })}>
                  <div mix={dialog.header()}>
                    <questionnaire.Progress />
                    <h3 id={`${handle.id}-scope-title`} mix={questionnaire.title()}>
                      Which files are in scope?
                    </h3>
                    <p mix={questionnaire.description()}>Choose how broadly the agent can update the workspace.</p>
                  </div>
                  <div mix={questionnaire.choices()}>
                    {choice('scope', 'component', 'Component only', { required: true })}
                    {choice('scope', 'feature', 'Complete feature directory', { required: true })}
                    {choice('scope', 'workspace', 'Any related workspace file', { required: true })}
                  </div>
                  <questionnaire.Error />
                </fieldset>
                <fieldset aria-labelledby={`${handle.id}-tests-title`} mix={questionnaire.item({ id: 'tests' })}>
                  <div mix={dialog.header()}>
                    <questionnaire.Progress />
                    <h3 id={`${handle.id}-tests-title`} mix={questionnaire.title()}>
                      How much verification is needed?
                    </h3>
                    <p mix={questionnaire.description()}>Choose the checks the agent should run before handoff.</p>
                  </div>
                  <div mix={questionnaire.choices()}>
                    {choice('tests', 'targeted', 'Targeted tests', { required: true })}
                    {choice('tests', 'package', 'Package tests', { required: true })}
                    {choice('tests', 'full', 'Full workspace verification', { required: true })}
                  </div>
                  <questionnaire.Error />
                </fieldset>
                <div mix={dialog.footer()}>
                  <button mix={[outline, dialog.close()]}>Cancel</button>
                  <div mix={[questionnaire.actions(), dialogActionsStyles]}>
                    <button mix={[outline, questionnaire.previous()]}>Previous</button>
                    <button mix={[button(), questionnaire.next()]}>Next</button>
                    <button mix={[button(), questionnaire.submit()]}>Send answer</button>
                  </div>
                </div>
              </form>
            </questionnaire.Context>
            <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), dialog.close({ corner: true })]}>
              <XIcon label="Close" />
            </button>
          </dialog>
        </dialog.Context>
      </div>
      <Result>{result}</Result>
    </div>
  )
})

/** A choice that can't be picked, and says why in the description. */
export const QuestionnaireDisabled = clientEntry(import.meta.url, function QuestionnaireDisabled(handle: Handle) {
  let result = ''

  return () => (
    <div mix={exampleStyles}>
      <questionnaire.Context items={[{ id: 'plan', required: true }]}>
        <form
          aria-label="Plan"
          mix={[
            questionnaire.form(),
            onQuestionnaireSubmit((event) => {
              event.preventDefault()
              result = `Saved. ${describeAnswers(event.answers)}`
              void handle.update()
            }),
          ]}
        >
          <button mix={questionnaire.defaultButton()} />
          <fieldset mix={questionnaire.item({ id: 'plan' })}>
            <legend mix={questionnaire.title()}>Choose a plan</legend>
            <p mix={questionnaire.description()}>Enterprise isn’t available on your account.</p>
            <div mix={questionnaire.choices()}>
              {choice(
                'plan',
                'plus',
                <>
                  <span mix={strongStyles}>Plus</span>
                  <span mix={questionnaire.choiceDescription()}>For individuals and small teams</span>
                </>,
                { required: true },
              )}
              {choice(
                'plan',
                'pro',
                <>
                  <span mix={strongStyles}>Pro</span>
                  <span mix={questionnaire.choiceDescription()}>For growing businesses</span>
                </>,
                { required: true },
              )}
              {choice(
                'plan',
                'enterprise',
                <>
                  <span mix={strongStyles}>Enterprise</span>
                  <span mix={questionnaire.choiceDescription()}>For large teams and enterprises</span>
                </>,
                { required: true, disabled: true },
              )}
            </div>
            <questionnaire.Error />
          </fieldset>
          {navigation()}
        </form>
      </questionnaire.Context>
      <Result>{result}</Result>
    </div>
  )
})

/**
 * No submit listener: once every question passes, the form posts natively
 * to its action, as any form does. Without a script, every question shows
 * at once and the browser checks the required ones before it posts.
 */
export const QuestionnaireNativeForm = clientEntry(
  import.meta.url,
  function QuestionnaireNativeForm(handle: Handle<{ action: string }>) {
    return () => (
      <questionnaire.Context
        items={[
          { id: 'reminder', required: true },
          { id: 'channels', multiple: true },
          { id: 'contact', required: true },
        ]}
      >
        <form aria-label="Invoice reminders" action={handle.props.action} method="post" mix={questionnaire.form()}>
          <button mix={questionnaire.defaultButton()} />
          <questionnaire.Progress />
          <fieldset mix={questionnaire.item({ id: 'reminder' })}>
            <legend mix={questionnaire.title()}>When should customers get a reminder?</legend>
            <div mix={questionnaire.choices()}>
              {choice('reminder', 'due', 'On the due date', { required: true })}
              {choice('reminder', 'week', 'A week before', { required: true })}
            </div>
            <questionnaire.Error />
          </fieldset>
          <fieldset mix={questionnaire.item({ id: 'channels' })}>
            <legend mix={questionnaire.title()}>How should it reach them?</legend>
            <p mix={questionnaire.description()}>Select all that apply, or skip to use the account’s default.</p>
            <div mix={questionnaire.choices()}>
              {choice('channels', 'email', 'Email', { multiple: true })}
              {choice('channels', 'sms', 'Text message', { multiple: true })}
            </div>
            <questionnaire.Error />
          </fieldset>
          <fieldset mix={questionnaire.item({ id: 'contact' })}>
            <legend mix={questionnaire.title()}>Who answers questions about the invoice?</legend>
            <input
              type="email"
              name="contact"
              required
              aria-label="Contact email"
              placeholder="billing@example.com"
              mix={input()}
            />
            <questionnaire.Error />
          </fieldset>
          {navigation('Save reminders')}
        </form>
      </questionnaire.Context>
    )
  },
)

/**
 * Right-to-left text: the choices, keys and buttons follow the direction,
 * and Left and Right swap. Its labels are your own, in Arabic here.
 */
export const QuestionnaireRightToLeft = clientEntry(import.meta.url, function QuestionnaireRightToLeft(handle: Handle) {
  let result = ''

  return () => (
    <div dir="rtl" lang="ar" mix={exampleStyles}>
      <questionnaire.Context
        items={[{ id: 'reminder', required: true }, { id: 'channel' }]}
        defaultItem="channel"
        shortcuts="numbers"
      >
        <form
          aria-label="تذكيرات الفواتير"
          mix={[
            questionnaire.form(),
            onQuestionnaireSubmit((event) => {
              event.preventDefault()
              result = 'تم الحفظ.'
              void handle.update()
            }),
          ]}
        >
          <button mix={questionnaire.defaultButton()} />
          <questionnaire.Progress aria-label="التقدم">
            {({ current, total }) => `السؤال ${current} من ${total}`}
          </questionnaire.Progress>
          <fieldset mix={questionnaire.item({ id: 'reminder' })}>
            <legend mix={questionnaire.title()}>متى نرسل التذكير؟</legend>
            <div mix={questionnaire.choices()}>
              {choice('reminder', 'due', 'في تاريخ الاستحقاق', { required: true })}
              {choice('reminder', 'week', 'قبل أسبوع', { required: true, checked: true })}
            </div>
            <questionnaire.Error>اختر إجابة للمتابعة.</questionnaire.Error>
          </fieldset>
          <fieldset mix={questionnaire.item({ id: 'channel' })}>
            <legend mix={questionnaire.title()}>كيف نصل إلى العميل؟</legend>
            <p mix={questionnaire.description()}>يمكنك تخطي هذا السؤال.</p>
            <div mix={questionnaire.choices()}>
              {choice(
                'channel',
                'email',
                <>
                  البريد الإلكتروني
                  <span mix={questionnaire.choiceDescription()}>نرسل الفاتورة مع التذكير.</span>
                </>,
              )}
              {choice('channel', 'sms', 'رسالة نصية')}
            </div>
            <questionnaire.Error>اختر إجابة أو تخطَّ هذا السؤال.</questionnaire.Error>
          </fieldset>
          <div mix={questionnaire.actions()}>
            <button mix={[outline, questionnaire.previous()]}>السابق</button>
            <button mix={[outline, questionnaire.skip()]}>تخطٍّ</button>
            <button mix={[button(), questionnaire.next()]}>التالي</button>
            <button mix={[button(), questionnaire.submit()]}>حفظ</button>
          </div>
        </form>
      </questionnaire.Context>
      <Result>{result}</Result>
    </div>
  )
})
