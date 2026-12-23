import type { Handle, MixInput, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'

import {
  onQuestionnaireAnswersChange,
  onQuestionnaireItemChange,
  onQuestionnaireStatusChange,
  onQuestionnaireSubmit,
  questionnaire,
  QuestionnaireSubmitError,
} from './questionnaire-mixins.tsx'
import type {
  QuestionnaireAnswers,
  QuestionnaireContextProps,
  QuestionnaireFormOptions,
  QuestionnaireItemDefinition,
  QuestionnaireSubmitEvent,
} from './questionnaire-mixins.tsx'

const items = [
  { id: 'direction', required: true },
  { id: 'signals', multiple: true },
  { id: 'timing', required: true },
] as const satisfies readonly QuestionnaireItemDefinition[]

type Defaults = Record<string, string | string[]>

interface SurveyProps extends Omit<QuestionnaireContextProps, 'children'> {
  rtl?: boolean
  defaults?: Defaults
  textKeys?: string
  form?: QuestionnaireFormOptions
  mix?: MixInput<HTMLFormElement>
}

function picked(defaults: Defaults, name: string, value: string) {
  let saved = defaults[name]
  return (Array.isArray(saved) ? saved.includes(value) : saved === value) || undefined
}

function option(defaults: Defaults, name: string, value: string, label: string, multiple = false) {
  return (
    <label mix={questionnaire.choice()}>
      <input
        type={multiple ? 'checkbox' : 'radio'}
        name={name}
        value={value}
        defaultChecked={picked(defaults, name, value)}
      />
      {label}
    </label>
  )
}

function Survey(handle: Handle<SurveyProps>) {
  return () => {
    let { rtl, defaults = {}, textKeys, form, mix, ...props } = handle.props
    let typed = defaults.direction
    let text = typeof typed === 'string' && !['delegation', 'questions'].includes(typed) ? typed : undefined

    return (
      <div dir={rtl ? 'rtl' : undefined}>
        <questionnaire.Context items={items} {...props}>
          <form aria-label="Prototype survey" mix={[questionnaire.form(form), mix]}>
            <questionnaire.Progress />
            <fieldset mix={questionnaire.item({ id: 'direction' })}>
              <legend mix={questionnaire.title()}>What should we prototype next?</legend>
              <p mix={questionnaire.description()}>Choose one direction or write another.</p>
              <div mix={questionnaire.choices()}>
                {option(defaults, 'direction', 'delegation', 'Sub-agent delegation')}
                {option(defaults, 'direction', 'questions', 'Question prompts')}
                <input
                  name="direction"
                  aria-label="Another direction"
                  aria-keyshortcuts={textKeys}
                  defaultValue={text}
                />
              </div>
              <questionnaire.Error />
            </fieldset>
            <fieldset mix={questionnaire.item({ id: 'signals' })}>
              <legend mix={questionnaire.title()}>What should every update include?</legend>
              <div mix={questionnaire.choices()}>
                {option(defaults, 'signals', 'progress', 'Progress', true)}
                {option(defaults, 'signals', 'risks', 'Risks', true)}
              </div>
              <questionnaire.Error />
            </fieldset>
            <fieldset mix={questionnaire.item({ id: 'timing' })}>
              <legend mix={questionnaire.title()}>When should this be revisited?</legend>
              <div mix={questionnaire.choices()}>
                {option(defaults, 'timing', 'week', 'This week')}
                {option(defaults, 'timing', 'later', 'Later')}
              </div>
              <questionnaire.Error />
            </fieldset>
            <questionnaire.Error />
            <div mix={questionnaire.actions()}>
              <button mix={questionnaire.previous()}>Previous</button>
              <button mix={questionnaire.skip()}>Skip</button>
              <button mix={questionnaire.next()}>Next</button>
              <button mix={questionnaire.submit()}>Save answers</button>
              <button type="reset">Start over</button>
            </div>
          </form>
        </questionnaire.Context>
      </div>
    )
  }
}

// The questionnaire settles in tasks after each commit.
function settle(ms = 0) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/** Counts the submits nothing canceled, which would leave the page, with the names they'd send, and cancels them. */
function catchNativeSubmits(t: TestContext) {
  let count = { native: 0, names: [] as string[][] }
  let listener = (event: Event) => {
    if (!event.defaultPrevented) {
      count.native += 1
      count.names.push([...new FormData(event.target as HTMLFormElement).keys()])
    }
    event.preventDefault()
  }
  document.addEventListener('submit', listener)
  t.after(() => document.removeEventListener('submit', listener))
  return count
}

async function mount(t: TestContext, node: RemixNode) {
  let submits = catchNativeSubmits(t)
  let result = render(node)
  t.after(result.cleanup)
  await result.act(() => settle())
  await result.act(() => settle())
  return { ...result, submits }
}

function deferred<T = void>() {
  let resolve!: (value: T) => void
  let reject!: (error: unknown) => void
  let promise = new Promise<T>((done, fail) => {
    resolve = done
    reject = fail
  })
  return { promise, resolve, reject }
}

function press(key: string, init: KeyboardEventInit = {}) {
  let target = (document.activeElement ?? document.body) as HTMLElement
  let event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init })
  target.dispatchEvent(event)
  return event
}

function active(container: ParentNode) {
  return container.querySelector<HTMLFieldSetElement>('fieldset[data-active]')?.dataset.name
}

function item(container: ParentNode, name: string) {
  return container.querySelector<HTMLFieldSetElement>(`fieldset[data-name="${name}"]`)!
}

function choice(container: ParentNode, value: string) {
  return container.querySelector<HTMLInputElement>(`input[value="${value}"]`)!
}

function text(container: ParentNode) {
  return container.querySelector<HTMLInputElement>('input:not([type])')!
}

function action(container: ParentNode, kind: string) {
  return container.querySelector<HTMLButtonElement>(`button[data-kind="${kind}"]`)!
}

function visibleError(container: ParentNode, name?: string) {
  let scope = name ? item(container, name) : container.querySelector('form')!
  let errors = [...scope.querySelectorAll<HTMLElement>('[data-slot="questionnaire-error"]')].filter(
    (error) => !error.hidden && (name ? true : error.dataset.scope === 'questionnaire'),
  )
  return errors.map((error) => error.textContent?.trim() ?? '')
}

function progress(container: ParentNode) {
  return container.querySelector('[data-slot="questionnaire-progress"]')?.textContent
}

async function click(act: (fn: () => unknown) => Promise<void>, element: HTMLElement) {
  await act(() => element.click())
  await act(() => settle())
}

async function type(act: (fn: () => unknown) => Promise<void>, input: HTMLInputElement, value: string) {
  await act(() => {
    input.value = value
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
  await act(() => settle())
}

interface Sent {
  answers: QuestionnaireAnswers
  formData: FormData
}

/** Records each submit's answers and data and keeps the page, or hands the event to `handle`. */
function recordSubmits(sent: Sent[], handle?: (event: QuestionnaireSubmitEvent) => void) {
  return onQuestionnaireSubmit((event) => {
    sent.push({ answers: event.answers, formData: event.formData })
    if (handle) handle(event)
    else event.preventDefault()
  })
}

describe('questionnaire mixins on plain elements', () => {
  it('renders a plain form, question and buttons on the server, with navigation waiting for the script', async () => {
    let html = await serverHtml(
      <form mix={questionnaire.form()}>
        <fieldset mix={questionnaire.item({ id: 'plan', required: true })}>
          <legend mix={questionnaire.title()}>Plan</legend>
        </fieldset>
        <button mix={questionnaire.next()}>Next</button>
        <button mix={questionnaire.submit()}>Save</button>
      </form>,
      (element) => <questionnaire.Context>{element}</questionnaire.Context>,
    )

    assert.match(html, /<form[^>]*data-slot="questionnaire"/)
    assert.doesNotMatch(html, /novalidate/i, 'the browser checks the form until the script runs')
    assert.match(html, /<fieldset[^>]*data-name="plan"[^>]*data-status="unanswered"/)
    assert.match(html, /<button(?=[^>]*data-kind="next")[^>]*disabled/, 'Next needs the script')
    assert.doesNotMatch(html, /<button(?=[^>]*data-kind="submit")[^>]*disabled/, 'Submit posts without one')
  })

  it('takes over a plain form once it runs, and lets go when it goes away', async (t) => {
    let mounted = await mountMixins<HTMLFormElement>(
      t,
      <form mix={questionnaire.form()}>
        <fieldset mix={questionnaire.item({ id: 'plan', required: true })}>
          <legend mix={questionnaire.title()}>Plan</legend>
          <label mix={questionnaire.choice()}>
            <input type="radio" name="plan" value="pro" />
            Pro
          </label>
        </fieldset>
      </form>,
      { within: (element) => <questionnaire.Context>{element}</questionnaire.Context> },
    )
    await mounted.act(() => settle())
    let form = mounted.element

    assert.ok(form.hasAttribute('data-running'))
    assert.ok(form.noValidate)
    let refused = new Event('submit', { cancelable: true })
    form.dispatchEvent(refused)
    assert.ok(refused.defaultPrevented, 'a submit without an answer stays on the page')

    await mounted.unmount()
    let later = new Event('submit', { cancelable: true })
    form.dispatchEvent(later)
    assert.ok(!later.defaultPrevented, 'its listeners went with it')
  })

  it('keeps a plain choice key-less until it runs, then gives it its key', async (t) => {
    let within = (element: RemixNode) => (
      <questionnaire.Context shortcuts="numbers">
        <form mix={questionnaire.form()}>
          <fieldset mix={questionnaire.item({ id: 'plan' })}>{element}</fieldset>
        </form>
      </questionnaire.Context>
    )
    let label = (
      <label mix={questionnaire.choice()}>
        <input type="radio" name="plan" value="pro" />
        Pro
      </label>
    )

    assert.doesNotMatch(await serverHtml(label, within), /data-shortcut=/)
    let mounted = await mountMixins<HTMLLabelElement>(t, label, { within })
    await mounted.act(() => settle())
    await mounted.act(() => settle())
    assert.equal(mounted.element.dataset.shortcut, '1')
  })
  it('drops a plain heading’s own margin above, so a card’s or dialog’s header spaces the question', async (t) => {
    let { element } = await mountMixins<HTMLHeadingElement>(t, <h3 mix={questionnaire.title()}>Which files?</h3>)
    assert.equal(getComputedStyle(element).marginTop, '0px')
  })

  it('renders a disabled, hidden default button, so Enter in a field sends nothing before the script runs', async () => {
    let html = await serverHtml(
      <form>
        <button mix={questionnaire.defaultButton()} />
        <input name="plan" aria-label="Plan" />
        <button type="submit">Save</button>
      </form>,
    )
    let container = document.createElement('div')
    container.innerHTML = html
    let form = container.querySelector('form')!
    let first = [...form.elements].find(
      (element): element is HTMLButtonElement => element instanceof HTMLButtonElement && element.type === 'submit',
    )!

    assert.equal(first.dataset.slot, 'questionnaire-default-button', 'Enter presses the form’s first submit button')
    assert.ok(first.disabled && first.hidden, 'a disabled one does nothing, and nobody sees it')
    assert.equal(first.getAttribute('aria-hidden'), 'true')
    assert.equal(first.tabIndex, -1)
  })

  it('names a plain answer’s key on the answer, after your own keys', async (t) => {
    let mounted = await mountMixins<HTMLFormElement>(
      t,
      <form mix={questionnaire.form()}>
        <fieldset mix={questionnaire.item({ id: 'plan' })}>
          <legend>Plan</legend>
          <label mix={questionnaire.choice()}>
            <input type="radio" name="plan" value="pro" aria-keyshortcuts="Alt+P" />
            Pro
          </label>
        </fieldset>
      </form>,
      { within: (element) => <questionnaire.Context shortcuts="numbers">{element}</questionnaire.Context> },
    )
    await mounted.act(() => settle())
    await mounted.act(() => settle())

    assert.equal(mounted.element.querySelector('input')!.getAttribute('aria-keyshortcuts'), 'Alt+P 1')
  })
})

describe('questionnaire in the browser', () => {
  it('shows one question at a time, and hides and disables the rest for everyone', async (t) => {
    let { container } = await mount(t, <Survey />)

    let form = container.querySelector('form')!
    assert.ok(form.noValidate, 'it validates itself once it runs')
    assert.ok(form.hasAttribute('data-running'))
    assert.equal(active(container), 'direction')
    for (let name of ['signals', 'timing']) {
      assert.ok(item(container, name).hidden && item(container, name).inert, name)
    }
    assert.equal(progress(container), 'Question 1 of 3')
    assert.ok(action(container, 'previous').hidden && action(container, 'submit').hidden)
    assert.ok(!action(container, 'next').hidden && !action(container, 'next').disabled)
  })

  it('keeps Next from a required question without an answer, and says why', async (t) => {
    let { container, act } = await mount(t, <Survey />)

    action(container, 'next').focus()
    await click(act, action(container, 'next'))

    assert.equal(active(container), 'direction')
    assert.deepEqual(visibleError(container, 'direction'), ['Choose an answer to continue.'])
    let error = item(container, 'direction').querySelector<HTMLElement>('[data-slot="questionnaire-error"]')!
    assert.equal(error.getAttribute('role'), 'alert')
    assert.ok(item(container, 'direction').getAttribute('aria-describedby')!.split(' ').includes(error.id))
    assert.equal(item(container, 'direction').getAttribute('aria-invalid'), 'true')
    assert.equal(choice(container, 'delegation').getAttribute('aria-invalid'), 'true')
    assert.equal(document.activeElement, choice(container, 'delegation'), 'focus goes to the first answer')

    await click(act, choice(container, 'questions'))
    assert.deepEqual(visibleError(container, 'direction'), [], 'the answer clears the error')
    assert.ok(!item(container, 'direction').hasAttribute('aria-invalid'))
    assert.ok(!choice(container, 'delegation').hasAttribute('aria-invalid'))
  })

  it('describes each question by its description', async (t) => {
    let { container } = await mount(t, <Survey />)

    let description = item(container, 'direction').querySelector('[data-slot="questionnaire-description"]')!
    assert.ok(description.id)
    assert.deepEqual(item(container, 'direction').getAttribute('aria-describedby')!.split(' '), [description.id])
  })

  it('moves on with an answer, focuses the next question, and keeps answers on the way back', async (t) => {
    let { container, act } = await mount(t, <Survey />)

    await click(act, choice(container, 'questions'))
    await click(act, action(container, 'next'))

    assert.equal(active(container), 'signals')
    assert.equal(document.activeElement, item(container, 'signals'))
    assert.equal(progress(container), 'Question 2 of 3')
    assert.ok(!action(container, 'previous').hidden && !action(container, 'skip').hidden)

    await click(act, action(container, 'previous'))
    assert.equal(active(container), 'direction')
    assert.ok(choice(container, 'questions').checked)
    assert.equal(document.activeElement, item(container, 'direction'))
  })

  it('asks an optional question for an answer or a skip, records the skip, and sends nothing for it', async (t) => {
    let changes: QuestionnaireAnswers[] = []
    let { container, act } = await mount(
      t,
      <Survey defaultItem="signals" mix={onQuestionnaireAnswersChange((event) => void changes.push(event.answers))} />,
    )

    await click(act, action(container, 'next'))
    assert.deepEqual(visibleError(container, 'signals'), ['Choose an answer or skip this question.'])

    await click(act, choice(container, 'risks'))
    await click(act, action(container, 'skip'))
    assert.equal(active(container), 'timing')
    assert.equal(changes.at(-1)?.signals, null)
    assert.equal(item(container, 'signals').dataset.status, 'skipped')
    assert.ok(!choice(container, 'risks').checked, 'a skip clears the answers it had')
    assert.deepEqual(new FormData(container.querySelector('form')!).getAll('signals'), [])
    assert.ok(action(container, 'skip').hidden, 'a required question has no Skip')

    await click(act, action(container, 'previous'))
    await click(act, choice(container, 'risks'))
    assert.equal(item(container, 'signals').dataset.status, 'answered')
    assert.deepEqual(new FormData(container.querySelector('form')!).getAll('signals'), ['risks'])
  })

  it('collects several choices of a multiple question in their order', async (t) => {
    let sent: Sent[] = []
    let { container, act } = await mount(
      t,
      <Survey defaultItem="signals" defaults={{ direction: 'delegation' }} mix={recordSubmits(sent)} />,
    )

    await click(act, choice(container, 'risks'))
    await click(act, choice(container, 'progress'))
    await click(act, action(container, 'next'))
    await click(act, choice(container, 'week'))
    await click(act, action(container, 'submit'))

    assert.equal(sent.length, 1)
    assert.deepEqual(sent[0].answers, { direction: 'delegation', signals: ['progress', 'risks'], timing: 'week' })
    assert.deepEqual(sent[0].formData.getAll('signals'), ['progress', 'risks'])
  })

  it('lets a freeform answer replace a choice, and a choice replace it again', async (t) => {
    let sent: Sent[] = []
    let { container, act } = await mount(t, <Survey mix={recordSubmits(sent)} />)
    let form = container.querySelector('form')!
    let input = text(container)

    await click(act, choice(container, 'delegation'))
    assert.deepEqual(new FormData(form).getAll('direction'), ['delegation'], 'empty text sends nothing')
    await type(act, input, 'Inbox triage')
    assert.ok(!choice(container, 'delegation').checked, 'the text replaces the choice')
    assert.deepEqual(new FormData(form).getAll('direction'), ['Inbox triage'])

    await click(act, choice(container, 'questions'))
    assert.equal(input.value, 'Inbox triage', 'the text stays for later')
    assert.deepEqual(new FormData(form).getAll('direction'), ['questions'], 'the choice replaces the text')

    await type(act, input, 'Inbox triage, again')
    await click(act, action(container, 'next'))
    await click(act, action(container, 'skip'))
    await click(act, choice(container, 'week'))
    await click(act, action(container, 'submit'))
    assert.equal(sent[0]?.answers.direction, 'Inbox triage, again')
    assert.deepEqual(sent[0]?.formData.getAll('direction'), ['Inbox triage, again'])
  })

  it('posts natively once every question passes, without a listener that cancels it', async (t) => {
    let { container, act, submits } = await mount(
      t,
      <Survey defaultItem="timing" defaults={{ direction: 'questions' }} />,
    )

    await click(act, action(container, 'previous'))
    await click(act, action(container, 'skip'))
    await click(act, choice(container, 'later'))
    await click(act, action(container, 'submit'))

    assert.equal(submits.native, 1, 'the browser would post it')
    assert.deepEqual(submits.names, [['direction', 'timing']], 'without the skipped answer')
  })

  it('keeps the page and sends one snapshot when your listener cancels the submit', async (t) => {
    let sent: Sent[] = []
    let { container, act, submits } = await mount(
      t,
      <Survey
        defaultItem="timing"
        defaults={{ direction: 'questions', signals: ['risks'], timing: 'later' }}
        mix={recordSubmits(sent)}
      />,
    )

    await click(act, action(container, 'submit'))

    assert.equal(submits.native, 0)
    assert.equal(sent.length, 1)
    assert.deepEqual(sent[0].answers, { direction: 'questions', signals: ['risks'], timing: 'later' })
    assert.equal(container.querySelector('form')!.dataset.pending, undefined)
  })

  it('goes back to the first question without an answer when submitting', async (t) => {
    let sent: Sent[] = []
    let { container, act } = await mount(
      t,
      <Survey defaultItem="timing" defaults={{ timing: 'week' }} mix={recordSubmits(sent)} />,
    )

    await click(act, action(container, 'submit'))

    assert.equal(sent.length, 0)
    assert.equal(active(container), 'direction')
    assert.deepEqual(visibleError(container, 'direction'), ['Choose an answer to continue.'])
    assert.equal(document.activeElement, choice(container, 'delegation'))
  })

  it('waits for your async check, ignores presses meanwhile, and shows its message', async (t) => {
    let checks: Array<{ item: string; result: ReturnType<typeof deferred<string | undefined>> }> = []
    let { container, act } = await mount(
      t,
      <Survey
        validate={({ item }) => {
          let result = deferred<string | undefined>()
          checks.push({ item, result })
          return result.promise
        }}
      />,
    )

    await click(act, choice(container, 'questions'))
    action(container, 'next').focus()
    await click(act, action(container, 'next'))
    await click(act, action(container, 'next'))

    let form = container.querySelector('form')!
    assert.equal(checks.length, 1, 'one check at a time')
    assert.equal(checks[0].item, 'direction')
    assert.equal(form.getAttribute('aria-busy'), 'true')
    assert.equal(action(container, 'next').getAttribute('aria-disabled'), 'true')
    assert.ok(action(container, 'next').hasAttribute('data-pending'))
    assert.equal(document.activeElement, action(container, 'next'), 'the pressed button keeps focus')

    await act(() => checks[0].result.resolve('Pick a direction your team staffs this quarter.'))
    await act(() => settle())
    assert.equal(active(container), 'direction')
    assert.deepEqual(visibleError(container, 'direction'), ['Pick a direction your team staffs this quarter.'])
    assert.ok(!form.hasAttribute('aria-busy'))
    assert.equal(document.activeElement, choice(container, 'questions'))

    await click(act, choice(container, 'delegation'))
    assert.deepEqual(visibleError(container, 'direction'), [], 'a new answer drops the message')
    await click(act, action(container, 'next'))
    await act(() => checks[1].result.resolve(undefined))
    await act(() => settle())
    assert.equal(active(container), 'signals')
  })

  it('shows a rejected check as the question’s error, and aborts a check whose answer changed', async (t) => {
    let checks: Array<{ signal: AbortSignal; result: ReturnType<typeof deferred<string | undefined>> }> = []
    let { container, act } = await mount(
      t,
      <Survey
        validate={({ signal }) => {
          let result = deferred<string | undefined>()
          checks.push({ signal, result })
          return result.promise
        }}
      />,
    )

    await click(act, choice(container, 'questions'))
    await click(act, action(container, 'next'))
    await act(() => checks[0].result.reject(new Error('The directory is offline. Try again.')))
    await act(() => settle())
    assert.deepEqual(visibleError(container, 'direction'), ['The directory is offline. Try again.'])

    await click(act, action(container, 'next'))
    await click(act, choice(container, 'delegation'))
    assert.ok(checks[1].signal.aborted)
    assert.ok(!container.querySelector('form')!.hasAttribute('aria-busy'))
    await act(() => checks[1].result.resolve(undefined))
    await act(() => settle())
    assert.equal(active(container), 'direction', 'a stale check moves nothing')
  })

  it('submits once while your submit runs, and keeps the answers when it fails', async (t) => {
    let runs: Array<ReturnType<typeof deferred<void>>> = []
    let sent: Sent[] = []
    let { container, act } = await mount(
      t,
      <Survey
        defaultItem="timing"
        defaults={{ direction: 'questions', signals: ['risks'], timing: 'later' }}
        mix={recordSubmits(sent, (event) => {
          let run = deferred()
          runs.push(run)
          event.waitUntil(run.promise)
        })}
      />,
    )
    let submit = action(container, 'submit')

    submit.focus()
    await click(act, submit)
    await click(act, submit)
    await act(() => press('Enter', { ctrlKey: true }))
    assert.equal(runs.length, 1)
    assert.equal(submit.getAttribute('aria-disabled'), 'true')
    assert.ok(submit.hasAttribute('data-pending'))

    await act(() => runs[0].reject(new Error('The server is busy. Your answers are still here.')))
    await act(() => settle())
    assert.deepEqual(visibleError(container), ['The server is busy. Your answers are still here.'])
    let error = container.querySelector<HTMLElement>('[data-scope="questionnaire"]')!
    assert.equal(error.getAttribute('role'), 'alert')
    assert.equal(document.activeElement, submit, 'focus stays where the person was')
    assert.ok(!submit.hasAttribute('aria-disabled'))
    assert.ok(choice(container, 'later').checked)
    assert.equal(active(container), 'timing')

    await click(act, submit)
    assert.equal(runs.length, 2, 'it can be sent again')
    assert.deepEqual(visibleError(container), [], 'a new attempt clears the old error')
  })

  it('sends the person back to the question a failed submit names', async (t) => {
    let { container, act } = await mount(
      t,
      <Survey
        defaultItem="timing"
        defaults={{ direction: 'questions', signals: ['risks'], timing: 'week' }}
        mix={onQuestionnaireSubmit((event) => {
          event.waitUntil(
            Promise.reject(new QuestionnaireSubmitError('This direction is already taken.', { item: 'direction' })),
          )
        })}
      />,
    )

    await click(act, action(container, 'submit'))
    await act(() => settle())

    assert.equal(active(container), 'direction')
    assert.deepEqual(visibleError(container, 'direction'), ['This direction is already taken.'])
    assert.equal(document.activeElement, choice(container, 'questions'), 'focus goes to the chosen answer')
  })

  it('resets to the default answers and the first question', async (t) => {
    let changes: QuestionnaireAnswers[] = []
    let { container, act } = await mount(
      t,
      <Survey
        defaults={{ direction: 'questions' }}
        mix={onQuestionnaireAnswersChange((event) => void changes.push(event.answers))}
      />,
    )

    await click(act, choice(container, 'delegation'))
    await click(act, action(container, 'next'))
    await click(act, action(container, 'next'))
    assert.deepEqual(visibleError(container, 'signals'), ['Choose an answer or skip this question.'])

    await click(act, container.querySelector<HTMLButtonElement>('button[type="reset"]')!)
    await act(() => settle(10))

    assert.equal(active(container), 'direction')
    assert.ok(choice(container, 'questions').checked && !choice(container, 'delegation').checked)
    assert.deepEqual(visibleError(container, 'signals'), [])
    assert.equal(item(container, 'signals').dataset.status, 'unanswered')
    assert.equal(changes.at(-1)?.direction, 'questions')
    assert.equal(document.activeElement, item(container, 'direction'), 'focus follows the question it went back to')
  })

  it('keeps focus on Reset when the question stays', async (t) => {
    let { container, act } = await mount(t, <Survey defaults={{ direction: 'questions' }} />)
    let reset = container.querySelector<HTMLButtonElement>('button[type="reset"]')!

    await click(act, choice(container, 'delegation'))
    reset.focus()
    await click(act, reset)
    await act(() => settle(10))

    assert.ok(choice(container, 'questions').checked)
    assert.equal(document.activeElement, reset)
  })

  it('asks a caller that keeps the question, and follows its answer with focus', async (t) => {
    let requests: string[] = []
    let control: { set?: (item: string) => void } = {}
    function Controlled(handle: Handle) {
      let current = 'direction'
      control.set = (next) => {
        current = next
        void handle.update()
      }
      return () => (
        <Survey
          item={current}
          defaults={{ direction: 'questions' }}
          mix={onQuestionnaireItemChange((event) => void requests.push(event.item))}
        />
      )
    }
    let { container, act } = await mount(t, <Controlled />)

    assert.ok(!container.contains(document.activeElement), 'no focus on load')
    await click(act, action(container, 'next'))
    assert.deepEqual(requests, ['signals'])
    assert.equal(active(container), 'direction', 'the caller decides')

    await act(() => control.set!('timing'))
    await act(() => settle())
    assert.equal(active(container), 'timing')
    assert.equal(document.activeElement, item(container, 'timing'))
  })

  it('keeps the current question when a listener cancels its change', async (t) => {
    let { container, act } = await mount(
      t,
      <Survey
        defaults={{ direction: 'questions' }}
        mix={onQuestionnaireItemChange((event) => {
          if (event.item === 'signals') event.preventDefault()
        })}
      />,
    )

    await click(act, action(container, 'next'))
    assert.equal(active(container), 'direction')
  })

  it('moves through answers with the arrow keys, and between questions from outside them', async (t) => {
    let { container, act } = await mount(t, <Survey defaultItem="signals" defaults={{ direction: 'questions' }} />)
    assert.equal(
      item(container, 'signals').getAttribute('aria-keyshortcuts'),
      'Meta+Enter Control+Enter ArrowUp ArrowDown ArrowLeft',
    )

    item(container, 'signals').focus()
    await act(() => press('ArrowDown'))
    assert.equal(document.activeElement, choice(container, 'progress'))
    await act(() => press('ArrowDown'))
    assert.equal(document.activeElement, choice(container, 'risks'))
    await act(() => press('ArrowDown'))
    assert.equal(document.activeElement, choice(container, 'progress'), 'it wraps')
    await act(() => press('ArrowUp'))
    assert.equal(document.activeElement, choice(container, 'risks'))

    await act(() => press('ArrowRight'))
    await act(() => settle())
    assert.equal(active(container), 'signals', 'Right needs an answer or a skip')
    await click(act, choice(container, 'risks'))
    await act(() => press('ArrowRight'))
    await act(() => settle())
    assert.equal(active(container), 'timing')
    await act(() => press('ArrowLeft'))
    await act(() => settle())
    assert.equal(active(container), 'signals')
  })

  it('swaps Left and Right in right-to-left text', async (t) => {
    let { container, act } = await mount(t, <Survey rtl defaultItem="signals" defaults={{ signals: ['risks'] }} />)

    assert.equal(
      item(container, 'signals').getAttribute('aria-keyshortcuts'),
      'Meta+Enter Control+Enter ArrowUp ArrowDown ArrowRight ArrowLeft',
    )
    item(container, 'signals').focus()
    await act(() => press('ArrowLeft'))
    await act(() => settle())
    assert.equal(active(container), 'timing')
    await act(() => press('ArrowRight'))
    await act(() => settle())
    assert.equal(active(container), 'signals')
  })

  it('continues with Enter on an answer and with Control or Command and Enter anywhere', async (t) => {
    let sent: Sent[] = []
    let { container, act } = await mount(t, <Survey defaults={{ signals: ['risks'] }} mix={recordSubmits(sent)} />)

    choice(container, 'delegation').focus()
    let unanswered = press('Enter')
    assert.ok(unanswered.defaultPrevented, 'Enter never submits from an answer')
    await act(() => settle())
    assert.equal(active(container), 'direction', 'an unchecked answer stays')

    await click(act, choice(container, 'delegation'))
    choice(container, 'delegation').focus()
    await act(() => press('Enter'))
    await act(() => settle())
    assert.equal(active(container), 'signals')

    await act(() => press('Enter', { metaKey: true }))
    await act(() => settle())
    assert.equal(active(container), 'timing')
    await click(act, choice(container, 'week'))
    await act(() => press('Enter', { ctrlKey: true }))
    await act(() => settle())
    assert.equal(sent.length, 1, 'on the last question it submits')
  })

  it('picks answers by their keys, but not while typing', async (t) => {
    let { container, act } = await mount(t, <Survey shortcuts="letters" />)

    assert.deepEqual(
      [...item(container, 'direction').querySelectorAll<HTMLElement>('[data-slot="questionnaire-choice"]')].map(
        (label) => label.dataset.shortcut,
      ),
      ['A', 'B'],
    )
    assert.ok(item(container, 'direction').getAttribute('aria-keyshortcuts')!.startsWith('A B '))
    item(container, 'direction').focus()
    await act(() => press('b'))
    await act(() => settle())
    assert.ok(choice(container, 'questions').checked)
    assert.equal(document.activeElement, choice(container, 'questions'))
    assert.equal(active(container), 'direction', 'a key picks, and doesn’t move on')

    text(container).focus()
    let typed = press('a')
    assert.ok(!typed.defaultPrevented)
    assert.ok(!choice(container, 'delegation').checked)
  })

  it('names each answer’s own keys on it, as the answer and the keys change', async (t) => {
    let { container, act, root } = await mount(t, <Survey shortcuts="letters" />)
    let keys = () =>
      [choice(container, 'delegation'), choice(container, 'questions'), text(container)].map((control) =>
        control.getAttribute('aria-keyshortcuts'),
      )

    assert.deepEqual(keys(), ['A', 'B', null])
    await click(act, choice(container, 'delegation'))
    assert.deepEqual(keys(), ['A Enter', 'B', null], 'Enter goes on from the picked answer')
    await type(act, text(container), 'Inbox triage')
    assert.deepEqual(keys(), ['A', 'B', 'Enter'], 'the text replaced the choice as the answer')
    await type(act, text(container), '')
    assert.deepEqual(keys(), ['A', 'B', null])

    await act(() => root.render(<Survey shortcuts="numbers" />))
    await act(() => settle())
    assert.deepEqual(keys(), ['1', '2', null])
    await act(() => root.render(<Survey />))
    await act(() => settle())
    assert.deepEqual(keys(), [null, null, null])
  })

  it('names no Enter on the kept text of a skipped question, and names it again once the person answers', async (t) => {
    let optional = [{ id: 'direction' }, { id: 'signals', multiple: true }, { id: 'timing', required: true }]
    let { container, act } = await mount(t, <Survey items={optional} shortcuts="letters" textKeys="Alt+T" />)
    let input = text(container)
    let keys = () =>
      [choice(container, 'delegation'), choice(container, 'questions'), input].map((control) =>
        control.getAttribute('aria-keyshortcuts'),
      )

    await type(act, input, 'Inbox triage')
    assert.deepEqual(keys(), ['A', 'B', 'Alt+T Enter'])
    await click(act, action(container, 'skip'))
    await click(act, action(container, 'previous'))
    assert.equal(active(container), 'direction')
    assert.equal(item(container, 'direction').dataset.status, 'skipped')
    assert.equal(input.value, 'Inbox triage', 'the skip keeps the text')
    assert.deepEqual(keys(), ['A', 'B', 'Alt+T'], 'the kept text isn’t the answer')

    input.focus()
    await act(() => press('Enter'))
    await act(() => settle())
    assert.equal(active(container), 'signals', 'Enter still goes on from a skipped question')

    await click(act, action(container, 'previous'))
    await type(act, input, 'Inbox triage, again')
    assert.equal(item(container, 'direction').dataset.status, 'answered')
    assert.deepEqual(keys(), ['A', 'B', 'Alt+T Enter'], 'the text is the answer again')

    await click(act, action(container, 'skip'))
    await click(act, action(container, 'previous'))
    await click(act, choice(container, 'questions'))
    assert.deepEqual(keys(), ['A', 'B Enter', 'Alt+T'], 'a picked choice ends the skip too')
  })

  it('leaves a disabled choice out of the answers and the keys', async (t) => {
    let { container, act } = await mount(
      t,
      <questionnaire.Context shortcuts="numbers">
        <form mix={questionnaire.form()}>
          <fieldset mix={questionnaire.item({ id: 'plan', required: true })}>
            <legend mix={questionnaire.title()}>Choose a plan</legend>
            <label mix={questionnaire.choice()}>
              <input type="radio" name="plan" value="enterprise" disabled defaultChecked />
              Enterprise
            </label>
            <label mix={questionnaire.choice()}>
              <input type="radio" name="plan" value="pro" />
              Pro
            </label>
            <questionnaire.Error />
          </fieldset>
          <button mix={questionnaire.submit()}>Save</button>
        </form>
      </questionnaire.Context>,
    )

    assert.equal(item(container, 'plan').dataset.status, 'unanswered', 'a disabled default doesn’t answer it')
    assert.equal(choice(container, 'pro').closest('label')!.dataset.shortcut, '1')
    assert.equal(choice(container, 'enterprise').closest('label')!.dataset.shortcut, undefined)
    await click(act, action(container, 'submit'))
    assert.deepEqual(visibleError(container, 'plan'), ['Choose an answer to continue.'])
  })

  it('follows questions your own component turns off or replaces', async (t) => {
    let control: { set?: (state: { remote: boolean; region: string }) => void } = {}
    function Follow(handle: Handle) {
      let state = { remote: true, region: 'region' }
      control.set = (next) => {
        state = next
        void handle.update()
      }
      return () => (
        <>
          <fieldset mix={questionnaire.item({ id: 'runtime', required: true })}>
            <legend mix={questionnaire.title()}>Where should the agent run?</legend>
            <label mix={questionnaire.choice()}>
              <input type="radio" name="runtime" value="local" defaultChecked />
              Locally
            </label>
          </fieldset>
          <fieldset key={state.region} mix={questionnaire.item({ id: state.region, disabled: !state.remote })}>
            <legend mix={questionnaire.title()}>{state.region === 'region' ? 'Which region?' : 'Which city?'}</legend>
            <label mix={questionnaire.choice()}>
              <input type="radio" name={state.region} value="eu" />
              Europe
            </label>
          </fieldset>
          <fieldset mix={questionnaire.item({ id: 'notes' })}>
            <legend mix={questionnaire.title()}>Anything else?</legend>
            <input name="notes" aria-label="Notes" />
          </fieldset>
        </>
      )
    }
    let { container, act } = await mount(
      t,
      <questionnaire.Context defaultItem="region">
        <form mix={questionnaire.form()}>
          <Follow />
          <questionnaire.Progress />
        </form>
      </questionnaire.Context>,
    )

    assert.equal(progress(container), 'Question 2 of 3')
    item(container, 'region').focus()

    await act(() => control.set!({ remote: true, region: 'city' }))
    await act(() => settle())
    await act(() => settle())
    assert.equal(active(container), 'city', 'the question in its place')
    assert.equal(document.activeElement, item(container, 'city'))

    await act(() => control.set!({ remote: false, region: 'city' }))
    await act(() => settle())
    await act(() => settle())
    assert.equal(progress(container), 'Question 2 of 2')
    assert.equal(active(container), 'notes')
    assert.ok(item(container, 'city').disabled)
  })

  it('keeps two questionnaires apart', async (t) => {
    let { container, act } = await mount(
      t,
      <>
        <Survey shortcuts="letters" />
        <Survey shortcuts="letters" />
      </>,
    )
    let [first, second] = [...container.querySelectorAll('form')]

    await click(act, choice(first, 'questions'))
    await click(act, action(first, 'next'))
    assert.equal(active(first), 'signals')
    assert.equal(active(second), 'direction')
    assert.ok(!choice(second, 'questions').checked)

    item(second, 'direction').focus()
    await act(() => press('a'))
    assert.ok(choice(second, 'delegation').checked)
    assert.ok(!choice(first, 'delegation').checked)

    let ids = [...container.querySelectorAll('[id]')].map((element) => element.id)
    assert.equal(new Set(ids).size, ids.length, ids.join(' '))
  })

  it('keeps the keys from a Next or Submit you disabled', async (t) => {
    let { container, act } = await mount(
      t,
      <questionnaire.Context>
        <form mix={questionnaire.form()}>
          <fieldset mix={questionnaire.item({ id: 'a' })}>
            <legend mix={questionnaire.title()}>A</legend>
            <label mix={questionnaire.choice()}>
              <input type="radio" name="a" value="one" defaultChecked />
              One
            </label>
          </fieldset>
          <fieldset mix={questionnaire.item({ id: 'b' })}>
            <legend mix={questionnaire.title()}>B</legend>
            <label mix={questionnaire.choice()}>
              <input type="radio" name="b" value="two" defaultChecked />
              Two
            </label>
          </fieldset>
          <button disabled mix={questionnaire.next()}>
            Next
          </button>
          <button disabled mix={questionnaire.submit()}>
            Save
          </button>
        </form>
      </questionnaire.Context>,
    )

    item(container, 'a').focus()
    await act(() => press('Enter', { ctrlKey: true }))
    await act(() => press('ArrowRight'))
    await act(() => settle())
    assert.equal(active(container), 'a')
  })

  it('moves nothing when the question changed while a check ran', async (t) => {
    let checks: Array<ReturnType<typeof deferred<string | undefined>>> = []
    let control: { set?: (item: string) => void } = {}
    function Controlled(handle: Handle) {
      let current = 'direction'
      control.set = (next) => {
        current = next
        void handle.update()
      }
      return () => (
        <Survey
          item={current}
          defaults={{ direction: 'questions' }}
          mix={onQuestionnaireItemChange((event) => control.set!(event.item))}
          validate={() => {
            let check = deferred<string | undefined>()
            checks.push(check)
            return check.promise
          }}
        />
      )
    }
    let { container, act } = await mount(t, <Controlled />)

    await click(act, action(container, 'next'))
    await act(() => control.set!('timing'))
    await act(() => checks[0].resolve(undefined))
    await act(() => settle())
    assert.equal(active(container), 'timing')
  })

  it('tells each question about its status changes, on the question', async (t) => {
    let statuses: string[] = []
    let { container, act } = await mount(
      t,
      <questionnaire.Context defaultItem="b">
        <form mix={questionnaire.form()}>
          <fieldset mix={questionnaire.item({ id: 'a', required: true })}>
            <legend mix={questionnaire.title()}>A</legend>
          </fieldset>
          <fieldset
            mix={[
              questionnaire.item({ id: 'b' }),
              onQuestionnaireStatusChange((event) => void statuses.push(`${event.item}:${event.status}`)),
            ]}
          >
            <legend mix={questionnaire.title()}>B</legend>
            <label mix={questionnaire.choice()}>
              <input type="radio" name="b" value="one" />
              One
            </label>
          </fieldset>
          <button mix={questionnaire.previous()}>Previous</button>
          <button mix={questionnaire.skip()}>Skip</button>
          <button mix={questionnaire.submit()}>Save</button>
        </form>
      </questionnaire.Context>,
    )

    assert.deepEqual(statuses, [], 'nothing on the first render')
    await click(act, choice(container, 'one'))
    await click(act, action(container, 'skip'))
    assert.deepEqual(statuses, ['b:answered', 'b:skipped'])
  })

  it('adds the browser’s own checks of an answer with nativeValidation', async (t) => {
    let { container, act } = await mount(
      t,
      <questionnaire.Context>
        <form mix={questionnaire.form({ nativeValidation: true })}>
          <fieldset mix={questionnaire.item({ id: 'email', required: true })}>
            <legend mix={questionnaire.title()}>Where should we send the invoice?</legend>
            <input type="email" name="email" aria-label="Email" />
          </fieldset>
          <fieldset mix={questionnaire.item({ id: 'copy' })}>
            <legend mix={questionnaire.title()}>Anyone else?</legend>
            <input name="copy" aria-label="Copy to" />
          </fieldset>
          <button mix={questionnaire.next()}>Next</button>
        </form>
      </questionnaire.Context>,
    )
    let input = container.querySelector<HTMLInputElement>('input[type="email"]')!

    await type(act, input, 'ap@')
    await click(act, action(container, 'next'))
    assert.equal(active(container), 'email')
    assert.equal(document.activeElement, input)
    assert.ok(container.querySelector('form')!.noValidate, 'the form itself never blocks a hidden question')

    await type(act, input, 'ap@example.com')
    await click(act, action(container, 'next'))
    assert.equal(active(container), 'copy')
  })

  it('leaves a skipped answer’s text out of the browser’s checks, also on the last question', async (t) => {
    let sent: Sent[] = []
    let { container, act } = await mount(
      t,
      <questionnaire.Context>
        <form mix={[questionnaire.form({ nativeValidation: true }), recordSubmits(sent)]}>
          <fieldset mix={questionnaire.item({ id: 'email' })}>
            <legend mix={questionnaire.title()}>Where should we send the invoice?</legend>
            <input type="email" name="email" aria-label="Email" />
          </fieldset>
          <fieldset mix={questionnaire.item({ id: 'copy' })}>
            <legend mix={questionnaire.title()}>Anyone else?</legend>
            <input type="email" name="copy" aria-label="Copy to" />
          </fieldset>
          <button mix={questionnaire.previous()}>Previous</button>
          <button mix={questionnaire.skip()}>Skip</button>
          <button mix={questionnaire.next()}>Next</button>
          <button mix={questionnaire.submit()}>Save</button>
        </form>
      </questionnaire.Context>,
    )
    let email = container.querySelector<HTMLInputElement>('input[name="email"]')!
    let copy = container.querySelector<HTMLInputElement>('input[name="copy"]')!

    await type(act, email, 'ap@')
    await click(act, action(container, 'skip'))
    assert.equal(active(container), 'copy', 'a skip moves on past text the browser would refuse')

    await click(act, action(container, 'previous'))
    assert.equal(email.value, 'ap@', 'the skipped text stays for a revisit')
    await click(act, action(container, 'next'))
    assert.equal(active(container), 'copy', 'Next passes a question that stays skipped')

    await type(act, copy, 'cc@')
    await click(act, action(container, 'skip'))
    await act(() => settle())
    assert.equal(sent.length, 1, 'skipping the last question submits')
    assert.deepEqual(sent[0].answers, { email: null, copy: null })
    assert.deepEqual([...sent[0].formData.keys()], [], 'no skipped answer is sent')

    assert.equal(active(container), 'copy')
    await type(act, copy, 'cc@')
    await click(act, action(container, 'submit'))
    await act(() => settle())
    assert.equal(sent.length, 1, 'an edited answer is checked again')
    assert.equal(active(container), 'copy')
    assert.equal(document.activeElement, copy)
  })

  it('checks only the control that answers a single question with nativeValidation', async (t) => {
    let sent: Sent[] = []
    let { container, act } = await mount(
      t,
      <questionnaire.Context>
        <form mix={[questionnaire.form({ nativeValidation: true }), recordSubmits(sent)]}>
          <fieldset mix={questionnaire.item({ id: 'contact', required: true })}>
            <legend mix={questionnaire.title()}>How should we reach you?</legend>
            <label mix={questionnaire.choice()}>
              <input type="radio" name="contact" value="phone" required />
              Phone
            </label>
            <label mix={questionnaire.choice()}>
              <input type="radio" name="contact" value="post" required />
              Post
            </label>
            <input type="email" name="contact" aria-label="Email" />
          </fieldset>
          <button mix={questionnaire.submit()}>Save</button>
        </form>
      </questionnaire.Context>,
    )
    let email = container.querySelector<HTMLInputElement>('input[type="email"]')!

    await type(act, email, 'ap@')
    await click(act, action(container, 'submit'))
    await act(() => settle())
    assert.equal(sent.length, 0, 'invalid typed text that answers still blocks')
    assert.equal(document.activeElement, email)

    await click(act, choice(container, 'phone'))
    assert.equal(email.value, 'ap@', 'a picked choice leaves the typed text in the box')
    await click(act, action(container, 'submit'))
    await act(() => settle())
    assert.equal(sent.length, 1, 'the picked choice replaces the typed text')
    assert.deepEqual(sent[0].formData.getAll('contact'), ['phone'])

    await type(act, email, 'ap@example.com')
    assert.ok(!choice(container, 'phone').checked)
    assert.ok(!choice(container, 'phone').validity.valid, 'the required choices now miss a value')
    await click(act, action(container, 'submit'))
    await act(() => settle())
    assert.equal(sent.length, 2, 'valid typed text replaces the required choices')
    assert.equal(sent[1].answers.contact, 'ap@example.com')
    assert.deepEqual(sent[1].formData.getAll('contact'), ['ap@example.com'])
  })

  it('checks every control of a multiple question with nativeValidation', async (t) => {
    let sent: Sent[] = []
    let { container, act } = await mount(
      t,
      <questionnaire.Context>
        <form mix={[questionnaire.form({ nativeValidation: true }), recordSubmits(sent)]}>
          <fieldset mix={questionnaire.item({ id: 'notify', multiple: true })}>
            <legend mix={questionnaire.title()}>Who should hear about it?</legend>
            <label mix={questionnaire.choice()}>
              <input type="checkbox" name="notify" value="team" />
              Team
            </label>
            <input type="email" name="notify" aria-label="Someone else" />
          </fieldset>
          <button mix={questionnaire.submit()}>Save</button>
        </form>
      </questionnaire.Context>,
    )
    let email = container.querySelector<HTMLInputElement>('input[type="email"]')!

    await click(act, choice(container, 'team'))
    await type(act, email, 'ap@')
    await click(act, action(container, 'submit'))
    await act(() => settle())
    assert.equal(sent.length, 0, 'typed text adds to the choices, so it counts')
    assert.equal(document.activeElement, email)

    await type(act, email, 'ap@example.com')
    await click(act, action(container, 'submit'))
    await act(() => settle())
    assert.deepEqual(sent[0].formData.getAll('notify'), ['team', 'ap@example.com'])
  })

  it('drops a submit whose answers change while its checks run, and checks the new answers', async (t) => {
    let checks: Array<{
      answers: QuestionnaireAnswers
      signal: AbortSignal
      result: ReturnType<typeof deferred<string | undefined>>
    }> = []
    let sent: Sent[] = []
    let { container, act } = await mount(
      t,
      <questionnaire.Context
        validate={({ answers, signal }) => {
          let result = deferred<string | undefined>()
          checks.push({ answers, signal, result })
          return result.promise
        }}
      >
        <form mix={[questionnaire.form(), recordSubmits(sent)]}>
          <fieldset mix={questionnaire.item({ id: 'code', required: true })}>
            <legend mix={questionnaire.title()}>Which code?</legend>
            <input name="code" aria-label="Code" defaultValue="good" />
            <questionnaire.Error />
          </fieldset>
          <button mix={questionnaire.submit()}>Save</button>
        </form>
      </questionnaire.Context>,
    )
    let input = text(container)

    await click(act, action(container, 'submit'))
    assert.equal(checks.length, 1)
    await type(act, input, 'bad')
    assert.ok(checks[0].signal.aborted, 'a changed answer aborts the running check')
    assert.ok(!container.querySelector('form')!.hasAttribute('aria-busy'))
    await act(() => checks[0].result.resolve(undefined))
    await act(() => settle())
    assert.equal(sent.length, 0, 'nothing is sent for answers that no longer show')

    await click(act, action(container, 'submit'))
    assert.equal(checks[1].answers.code, 'bad')
    await act(() => checks[1].result.resolve(undefined))
    await act(() => settle())
    assert.equal(sent.length, 1)
    assert.equal(sent[0].answers.code, 'bad')
    assert.equal(sent[0].formData.get('code'), 'bad')
  })

  it('takes the answers a person changed before hydration, and reports only those', async (t) => {
    let changes: QuestionnaireAnswers[] = []
    let node = (
      <Survey
        defaults={{ direction: 'delegation' }}
        mix={onQuestionnaireAnswersChange((event) => void changes.push(event.answers))}
      />
    )
    let container = document.createElement('div')
    container.innerHTML = await serverHtml(node)
    document.body.append(container)
    let server = item(container, 'direction')
    assert.equal(server.dataset.status, 'answered', 'the server reads the default answer')
    // As a person would before the script ran.
    choice(container, 'questions').checked = true

    let { act, cleanup } = render(node, { container })
    t.after(() => {
      cleanup()
      container.remove()
    })
    await act(() => settle())
    await act(() => settle())

    assert.equal(item(container, 'direction'), server, 'hydrated in place')
    assert.ok(choice(container, 'questions').checked)
    assert.equal(changes.length, 1)
    assert.equal(changes[0].direction, 'questions')
    assert.equal(item(container, 'direction').dataset.status, 'answered')
  })

  it('hydrates without a change when nothing changed before the script ran', async (t) => {
    let changes: QuestionnaireAnswers[] = []
    let node = (
      <Survey
        defaults={{ direction: 'Saved text' }}
        mix={onQuestionnaireAnswersChange((event) => void changes.push(event.answers))}
      />
    )
    let container = document.createElement('div')
    container.innerHTML = await serverHtml(node)
    document.body.append(container)
    let { act, cleanup } = render(node, { container })
    t.after(() => {
      cleanup()
      container.remove()
    })
    await act(() => settle())
    await act(() => settle())

    let described = item(container, 'direction').getAttribute('aria-describedby') ?? ''
    assert.equal(text(container).value, 'Saved text')
    assert.equal(item(container, 'direction').dataset.status, 'answered')
    assert.equal(
      document.getElementById(described)?.textContent,
      'Choose one direction or write another.',
      'the question stays described by its description',
    )
    assert.deepEqual(changes, [])
  })

  it('aborts a running check when it goes away', async (t) => {
    let signals: AbortSignal[] = []
    catchNativeSubmits(t)
    let { container, act, cleanup } = render(
      <Survey
        validate={({ signal }) => {
          signals.push(signal)
          return new Promise(() => {})
        }}
      />,
    )
    await act(() => settle())

    await click(act, choice(container, 'questions'))
    await click(act, action(container, 'next'))
    cleanup()
    assert.ok(signals[0].aborted)
  })
})
