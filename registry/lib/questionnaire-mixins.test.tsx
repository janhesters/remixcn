import type { Handle, RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import { card } from '../ui/card.tsx'
import { questionnaire, questionnaireAnswerStatus } from './questionnaire-mixins.tsx'
import type { QuestionnaireContextProps, QuestionnaireItemDefinition } from './questionnaire-mixins.tsx'

const items = [
  { id: 'direction', required: true },
  { id: 'signals', multiple: true },
  { id: 'timing', required: true },
] as const satisfies readonly QuestionnaireItemDefinition[]

type Defaults = Record<string, string | string[]>

function option(defaults: Defaults, name: string, value: string, label: RemixNode, multiple = false) {
  let saved = defaults[name]
  let checked = Array.isArray(saved) ? saved.includes(value) : saved === value
  return (
    <label mix={questionnaire.choice()}>
      <input type={multiple ? 'checkbox' : 'radio'} name={name} value={value} defaultChecked={checked || undefined} />
      {label}
    </label>
  )
}

function Questions(handle: Handle<{ defaults?: Defaults }>) {
  return () => {
    let { defaults = {} } = handle.props
    let typed = defaults.direction
    return (
      <>
        <fieldset mix={questionnaire.item({ id: 'direction' })}>
          <legend mix={questionnaire.title()}>What should we prototype next?</legend>
          <p mix={questionnaire.description()}>Choose one direction or write another.</p>
          <div mix={questionnaire.choices()}>
            {option(
              defaults,
              'direction',
              'delegation',
              <>
                Sub-agent delegation
                <span mix={questionnaire.choiceDescription()}>Show what comes back.</span>
              </>,
            )}
            {option(defaults, 'direction', 'questions', 'Question prompts')}
            <input
              name="direction"
              aria-label="Another direction"
              defaultValue={
                typeof typed === 'string' && !['delegation', 'questions'].includes(typed) ? typed : undefined
              }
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
      </>
    )
  }
}

function navigation() {
  return (
    <div mix={questionnaire.actions()}>
      <button mix={questionnaire.previous()}>Previous</button>
      <button mix={questionnaire.skip()}>Skip</button>
      <button mix={questionnaire.next()}>Next</button>
      <button mix={questionnaire.submit()}>Save answers</button>
    </div>
  )
}

// The questions sit in the Context's own children, so the server reads their parts.
function Survey(handle: Handle<Omit<QuestionnaireContextProps, 'children'> & { defaults?: Defaults }>) {
  return () => {
    let { defaults = {}, ...props } = handle.props
    return (
      <questionnaire.Context items={items} {...props}>
        <form aria-label="Prototype survey" mix={questionnaire.form()}>
          <questionnaire.Progress />
          {inline(defaults)}
          {navigation()}
        </form>
      </questionnaire.Context>
    )
  }
}

// The same questions as Questions, as plain JSX the Context reads.
function inline(defaults: Defaults) {
  let typed = defaults.direction
  return (
    <>
      <fieldset mix={questionnaire.item({ id: 'direction' })}>
        <legend mix={questionnaire.title()}>What should we prototype next?</legend>
        <p mix={questionnaire.description()}>Choose one direction or write another.</p>
        <div mix={questionnaire.choices()}>
          {option(defaults, 'direction', 'delegation', 'Sub-agent delegation')}
          {option(defaults, 'direction', 'questions', 'Question prompts')}
          <input
            name="direction"
            aria-label="Another direction"
            defaultValue={typeof typed === 'string' && !['delegation', 'questions'].includes(typed) ? typed : undefined}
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
    </>
  )
}

function fieldsets(html: string) {
  return tags(html, 'fieldset')
}

function kind(html: string, name: string) {
  return tags(html, 'button').filter((tag) => tag.attributes.get('data-kind') === name)
}

function slot(html: string, name: string) {
  return tags(html).filter((tag) => tag.attributes.get('data-slot') === name)
}

describe('questionnaire on the server', () => {
  it('renders your native form with your fieldsets, and the current one active', async () => {
    let html = await renderToString(<Survey />)
    let form = attributes(html, 'form')
    let [direction, signals, timing] = fieldsets(html)

    assert.equal(tags(html, 'form').length, 1)
    assert.equal(form.get('data-slot'), 'questionnaire')
    assert.ok(!form.has('novalidate'), 'the browser validates a form sent without a script')
    assert.equal(direction.attributes.get('data-name'), 'direction')
    assert.ok(direction.attributes.has('data-active') && !direction.attributes.has('data-inactive'))
    for (let item of [signals, timing]) {
      assert.ok(item.attributes.has('data-inactive') && !item.attributes.has('data-active'))
      // Hidden by style until the script runs, so a page without one can show every question.
      assert.ok(!item.attributes.has('hidden') && !item.attributes.has('inert'), JSON.stringify([...item.attributes]))
    }
    assert.equal(tags(html, 'legend').length, 3)
    assert.ok(text(html).includes('What should we prototype next?'))
  })

  it('adds no button of its own, and leaves your controls’ names and types as you wrote them', async () => {
    let html = await renderToString(<Survey />)

    assert.deepEqual(
      tags(html, 'button').map((button) => button.attributes.get('data-kind')),
      ['previous', 'skip', 'next', 'submit'],
    )
    assert.deepEqual(
      tags(html, 'input')
        .filter((input) => input.attributes.get('name') === 'signals')
        .map((input) => input.attributes.get('type')),
      ['checkbox', 'checkbox'],
    )
  })

  it('takes required, multiple and disabled from items, and lets the question’s own options win', async () => {
    let html = await renderToString(
      <questionnaire.Context
        items={[
          { id: 'a', required: true },
          { id: 'b', multiple: true },
        ]}
      >
        <form mix={questionnaire.form()}>
          <fieldset mix={questionnaire.item({ id: 'a' })}>
            <legend>A</legend>
          </fieldset>
          <fieldset mix={questionnaire.item({ id: 'b', multiple: false })}>
            <legend>B</legend>
          </fieldset>
        </form>
      </questionnaire.Context>,
    )
    let [a, b] = fieldsets(html)

    assert.ok(a.attributes.has('data-required'))
    assert.ok(!b.attributes.has('data-multiple'))
  })

  it('renders the progress and the actions of the first question from items', async () => {
    let html = await renderToString(<Survey />)
    let progress = attributes(html, 'slot:questionnaire-progress')
    let [previous] = kind(html, 'previous')
    let [skip] = kind(html, 'skip')
    let [next] = kind(html, 'next')
    let [submit] = kind(html, 'submit')

    assert.equal(progress.get('role'), 'progressbar')
    assert.equal(progress.get('aria-label'), 'Questionnaire progress')
    assert.deepEqual(
      ['aria-valuemin', 'aria-valuemax', 'aria-valuenow', 'aria-valuetext'].map((name) => progress.get(name)),
      ['1', '3', '1', 'Question 1 of 3'],
    )
    assert.ok(text(html).includes('Question 1 of 3'))
    assert.ok(previous.attributes.has('data-hidden') && skip.attributes.has('data-hidden'))
    assert.ok(next.attributes.has('data-visible') && submit.attributes.has('data-hidden'))
    // Navigation needs the script: it's natively disabled until then. Submit works without one.
    for (let action of [previous, skip, next]) assert.ok(action.attributes.has('disabled'))
    assert.ok(!submit.attributes.has('disabled'))
    assert.equal(submit.attributes.get('type'), 'submit')
    assert.equal(next.attributes.get('type'), 'button')
    // None is hidden by attribute, and no key is promised before the script runs.
    for (let action of [previous, skip, next, submit]) {
      assert.ok(!action.attributes.has('hidden') && !action.attributes.has('aria-keyshortcuts'))
    }
  })

  it('starts at the default question, and shows Previous and Skip for an optional one', async () => {
    let html = await renderToString(<Survey defaultItem="signals" />)

    assert.ok(fieldsets(html)[1].attributes.has('data-active'))
    assert.ok(text(html).includes('Question 2 of 3'))
    assert.ok(kind(html, 'previous')[0].attributes.has('data-visible'))
    assert.ok(kind(html, 'skip')[0].attributes.has('data-visible'))
  })

  it('shows Submit on the last question', async () => {
    let html = await renderToString(<Survey defaultItem="timing" />)

    assert.ok(kind(html, 'next')[0].attributes.has('data-hidden'))
    assert.ok(kind(html, 'submit')[0].attributes.has('data-visible'))
  })

  it('falls back to the first question for an unknown or disabled default', async () => {
    for (let defaultItem of ['unknown', 'signals']) {
      let html = await renderToString(
        <Survey defaultItem={defaultItem} items={[items[0], { ...items[1], disabled: true }, items[2]]} />,
      )
      assert.ok(fieldsets(html)[0].attributes.has('data-active'), defaultItem)
    }
  })

  it('follows a controlled question over the default', async () => {
    let html = await renderToString(<Survey item="timing" defaultItem="signals" />)

    assert.ok(fieldsets(html)[2].attributes.has('data-active'))
  })

  it('marks each question with the status its default answers give it', async () => {
    let html = await renderToString(<Survey defaults={{ direction: 'Inbox triage', signals: ['risks'] }} />)

    assert.deepEqual(
      fieldsets(html).map((item) => item.attributes.get('data-status')),
      ['answered', 'answered', 'unanswered'],
    )
  })

  it('describes each question by its description', async () => {
    let html = await renderToString(<Survey />)
    let [direction, signals] = fieldsets(html)
    let [description] = slot(html, 'questionnaire-description')

    assert.ok(description.attributes.get('id'))
    assert.equal(direction.attributes.get('aria-describedby'), description.attributes.get('id'))
    assert.ok(!signals.attributes.has('aria-describedby'))
  })

  it("keeps the question's parts findable in a card's header, and names and describes the question by them", async () => {
    let html = await renderToString(
      <questionnaire.Context items={[{ id: 'scope' }]}>
        <form mix={questionnaire.form()}>
          <fieldset aria-labelledby="scope-title" mix={questionnaire.item({ id: 'scope' })}>
            <div mix={card.header()}>
              <h3 id="scope-title" mix={[questionnaire.title(), card.title()]}>
                Which files are in scope?
              </h3>
              <div mix={[questionnaire.description(), card.description()]}>Choose the widest one.</div>
            </div>
          </fieldset>
        </form>
      </questionnaire.Context>,
    )
    let [item] = fieldsets(html)
    let [title] = slot(html, 'questionnaire-title')
    let [description] = slot(html, 'questionnaire-description')

    assert.equal(item.attributes.get('aria-labelledby'), title.attributes.get('id'))
    assert.equal(item.attributes.get('aria-describedby'), description.attributes.get('id'))
  })

  it('keeps the errors hidden and empty until a question is invalid', async () => {
    let html = await renderToString(<Survey />)

    for (let error of slot(html, 'questionnaire-error')) {
      assert.ok(error.attributes.has('hidden') && !error.attributes.has('role'))
    }
    assert.ok(!text(html).includes('Choose an answer'))
  })

  it('shows an error your server found, and describes the question by it', async () => {
    let html = await renderToString(
      <questionnaire.Context>
        <form mix={questionnaire.form()}>
          <fieldset mix={questionnaire.item({ id: 'email', required: true, invalid: true })}>
            <legend mix={questionnaire.title()}>Where should we send the invoice?</legend>
            <input type="email" name="email" aria-label="Email" defaultValue="no-at-sign" />
            <questionnaire.Error>Enter an email address like name@example.com.</questionnaire.Error>
          </fieldset>
        </form>
      </questionnaire.Context>,
    )
    let item = attributes(html, 'fieldset')
    let error = attributes(html, 'slot:questionnaire-error')

    assert.equal(error.get('role'), 'alert')
    assert.ok(!error.has('hidden'))
    assert.equal(item.get('aria-describedby'), error.get('id'))
    assert.equal(item.get('aria-invalid'), 'true')
    assert.ok(text(html).includes('Enter an email address like name@example.com.'))
  })

  it('leaves a disabled question out of the flow and disables its controls', async () => {
    let html = await renderToString(<Survey items={[items[0], { ...items[1], disabled: true }, items[2]]} />)
    let signals = fieldsets(html)[1]

    assert.ok(text(html).includes('Question 1 of 2'))
    assert.ok(signals.attributes.has('disabled') && signals.attributes.has('data-disabled'))
  })

  it('hands the place of a question its own option disables to the next one', async () => {
    let html = await renderToString(
      <questionnaire.Context items={[{ id: 'a' }, { id: 'b' }]}>
        <form mix={questionnaire.form()}>
          <fieldset mix={questionnaire.item({ id: 'a', disabled: true })}>
            <legend>A</legend>
          </fieldset>
          <fieldset mix={questionnaire.item({ id: 'b', required: true })}>
            <legend>B</legend>
          </fieldset>
          <button mix={questionnaire.skip()}>Skip</button>
          <button mix={questionnaire.submit()}>Save</button>
        </form>
      </questionnaire.Context>,
    )
    let [a, b] = fieldsets(html)

    assert.ok(a.attributes.has('data-disabled') && !a.attributes.has('data-active'))
    assert.ok(b.attributes.has('data-active'))
    // Parts after the questions know their own options: b is required and the last.
    assert.ok(kind(html, 'skip')[0].attributes.has('data-hidden'))
    assert.ok(kind(html, 'submit')[0].attributes.has('data-visible'))
  })

  it('keeps the shortcuts on the form, and gives no choice a key before the script runs', async () => {
    let html = await renderToString(<Survey shortcuts="numbers" />)

    assert.equal(attributes(html, 'form').get('data-shortcuts'), 'numbers')
    assert.ok(slot(html, 'questionnaire-choice').every((label) => !label.attributes.has('data-shortcut')))
  })

  it('without items, activates the first question your own component renders', async () => {
    let html = await renderToString(
      <questionnaire.Context>
        <form mix={questionnaire.form()}>
          <questionnaire.Progress />
          <Questions />
          {navigation()}
        </form>
      </questionnaire.Context>,
    )
    let progress = attributes(html, 'slot:questionnaire-progress')

    assert.ok(fieldsets(html)[0].attributes.has('data-active'))
    assert.ok(
      fieldsets(html)
        .slice(1)
        .every((item) => item.attributes.has('data-inactive')),
    )
    // Progress renders before the questions, so the browser fills it in.
    assert.ok(!progress.has('aria-valuenow'))
    assert.ok(kind(html, 'next')[0].attributes.has('data-visible'))
  })

  it('gives two questionnaires on one page their own ids', async () => {
    let html = await renderToString(
      <div>
        <Survey />
        <Survey />
      </div>,
    )
    let ids = tags(html)
      .map((tag) => tag.attributes.get('id'))
      .filter(Boolean)

    assert.ok(ids.length >= 2)
    assert.equal(new Set(ids).size, ids.length, ids.join(' '))
  })

  it('keeps ids and their references whole for a question id with spaces', async () => {
    let html = await renderToString(
      <questionnaire.Context>
        <form mix={questionnaire.form()}>
          <fieldset mix={questionnaire.item({ id: 'project code', required: true, invalid: true })}>
            <legend mix={questionnaire.title()}>Which project?</legend>
            <p mix={questionnaire.description()}>Such as INV-2041.</p>
            <input name="project code" aria-label="Project code" />
            <questionnaire.Error>No project uses that code.</questionnaire.Error>
          </fieldset>
        </form>
      </questionnaire.Context>,
    )
    let ids = new Set(tags(html).map((tag) => tag.attributes.get('id')))
    let references = attributes(html, 'fieldset').get('aria-describedby')!.split(' ')

    assert.equal(references.length, 2)
    assert.ok(
      references.every((id) => ids.has(id)),
      references.join(' '),
    )
  })

  it('names the parts outside a questionnaire', async () => {
    await assert.rejects(renderToString(<questionnaire.Progress />), /must sit inside questionnaire.Context/)
    await assert.rejects(
      renderToString(<questionnaire.Error />),
      /questionnaire.Error must sit inside questionnaire.Context/,
    )
  })

  it('reads a status from an answer', () => {
    assert.equal(questionnaireAnswerStatus(undefined), 'unanswered')
    assert.equal(questionnaireAnswerStatus('  '), 'unanswered')
    assert.equal(questionnaireAnswerStatus([]), 'unanswered')
    assert.equal(questionnaireAnswerStatus(null), 'skipped')
    assert.equal(questionnaireAnswerStatus('week'), 'answered')
    assert.equal(questionnaireAnswerStatus(['', 'risks']), 'answered')
  })
})
