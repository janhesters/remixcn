import * as examples from '../../../../../registry/examples/questionnaire-example.tsx'
import { Toaster } from '../../../../../registry/ui/sonner.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'questionnaire',
  keywords: ['survey', 'wizard', 'steps', 'quiz', 'form', 'questions', 'multi-step', 'choices'],
  usage: `import { input } from '#remixcn/ui/input.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { onQuestionnaireSubmit, questionnaire } from '#remixcn/ui/questionnaire.tsx'
import { radio } from '#remixcn/ui/radio-group.tsx'

<questionnaire.Context items={[{ id: 'role', required: true }]}>
  <form
    method="post"
    mix={[
      questionnaire.form(),
      onQuestionnaireSubmit((event) => {
        event.preventDefault()
        event.waitUntil(save(event.formData, event.signal))
      }),
    ]}
  >
    <button mix={questionnaire.defaultButton()} />
    <questionnaire.Progress />
    <fieldset mix={questionnaire.item({ id: 'role' })}>
      <legend mix={questionnaire.title()}>Your role</legend>
      <div mix={questionnaire.choices()}>
        <label mix={questionnaire.choice()}>
          <input type="radio" name="role" value="dev" mix={radio()} /> Developer
        </label>
        <input name="role" aria-label="Another role" mix={input()} />
      </div>
      <questionnaire.Error />
    </fieldset>
    <div mix={questionnaire.actions()}>
      <button mix={[button({ variant: 'outline' }), questionnaire.previous()]}>Previous</button>
      <button mix={[button(), questionnaire.next()]}>Next</button>
      <button mix={[button(), questionnaire.submit()]}>Save</button>
    </div>
  </form>
</questionnaire.Context>`,
  usageNotes: () => (
    <P>
      You render the form, a <Code>{'<fieldset>'}</Code> per question, a <Code>{'<label>'}</Code> around each native
      radio or checkbox, any text answer and the buttons, and mix in each role. Name every control of a question after
      its <Code>id</Code>. The answers live in those controls, so <Code>defaultChecked</Code> and{' '}
      <Code>defaultValue</Code> restore a saved draft, and a reset puts them back. <Code>items</Code> lets the server
      render the progress and the order, and <Code>validate</Code> runs your own async checks. The questionnaire
      announces each change as an event you listen to with its mixin, such as <Code>onQuestionnaireSubmit()</Code>.
      Render it inside a client entry of your app.
    </P>
  ),
  examples: {
    // Base UI's order, then the examples only RemixCN has.
    order: [
      'QuestionnaireMultiple',
      'QuestionnaireFreeform',
      'QuestionnaireSkipExample',
      'QuestionnaireShortcuts',
      'QuestionnaireValidation',
      'QuestionnaireControlled',
      'QuestionnaireResume',
      'QuestionnaireConditional',
      'QuestionnaireNavigationState',
      'QuestionnaireCustomProgress',
      'QuestionnaireAnimated',
      'QuestionnaireCard',
      'QuestionnaireDialog',
      'QuestionnaireAsyncValidation',
      'QuestionnaireSubmitting',
      'QuestionnaireDisabled',
      'QuestionnaireNativeForm',
      'QuestionnaireRightToLeft',
    ],
    module: examples,
    alignEnd: true,
    props: { QuestionnaireNativeForm: { action: '/plans' } },
    // The reference shows each questionnaire at max-w-md. Dialog's preview is its trigger.
    widths: Object.fromEntries(
      Object.keys(examples)
        .filter((name) => name.startsWith('Questionnaire') && name !== 'QuestionnaireDialog')
        .map((name) => [name, '28rem']),
    ),
  },
  keyboard: [
    ['Tab, Shift+Tab', 'Move between the answers and the actions that show.'],
    ['Arrow Up, Arrow Down', 'Move between the answers. Radios also select, natively.'],
    [
      'Arrow Left, Arrow Right',
      'Outside text boxes and radios, the previous question, or the next once this one has an answer or a skip. Swapped in right-to-left text.',
    ],
    ['Space', 'Picks a radio, toggles a checkbox, presses an action.'],
    [
      'Enter',
      'On a picked choice or a filled answer, the next question, or a submit on the last. Never from an empty answer.',
    ],
    ['Ctrl+Enter, ⌘Enter', 'Checks the current question and moves on, or submits on the last.'],
    ['A letter or number', 'With shortcuts, picks that choice without moving on. Keys pause while you type.'],
  ],
  accessibility: () => (
    <List>
      <li>
        Each question is a <Code>{'<fieldset>'}</Code> named by its <Code>{'<legend>'}</Code>. Navigation moves focus to
        the new question, and the progress, a <Code>progressbar</Code> with “Question 1 of 3”, announces the position.
      </li>
      <li>
        A failed check opens the question's error, a <Code>role="alert"</Code>, and focuses its picked answer, or its
        first one. A failed submit goes back to the first question that needs an answer.
      </li>
      <li>
        <Code>aria-keyshortcuts</Code> names the keys on the question, the actions and each answer once the script runs:
        a choice's key, and Enter on the picked answer. Each choice shows its key, and a fieldset whose title isn't its
        first child names itself with <Code>aria-labelledby</Code>, as the Card and Dialog examples do.
      </li>
    </List>
  ),
  forms: () => (
    <P>
      The questionnaire is your <Code>{'<form>'}</Code>. Once it runs, it's <Code>novalidate</Code> and checks every
      question itself, so a required control on a hidden question never blocks a submit;{' '}
      <Code>questionnaire.form({'{ nativeValidation: true }'})</Code> adds the browser's own checks of each answer.
      Enter in a field moves on only from a filled answer. Make the form's first button an empty one with{' '}
      <Code>questionnaire.defaultButton()</Code>: Enter presses a form's first submit button, and that one is disabled,
      so Enter never sends a half-answered form, also before the script runs. Each question sends its answer alone,
      without a skipped one or the text beside a picked choice. A reset puts back the default answers and the first
      question. Without a submit listener, or one that doesn't cancel, the form posts natively to its{' '}
      <Code>action</Code>, as the Native form example does.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      Every question shows, the browser validates and posts the form, and a required radio group is{' '}
      <Code>required</Code>. Previous, Skip and Next hide, and Submit shows. Before the script runs, the current
      question shows and an answer given then is kept on hydration.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        An async check shows a pending state with <Code>aria-busy</Code> and <Code>data-pending</Code> on the form and
        its buttons, ignores presses, and aborts when the answer changes. A pending submit sends once. A pending label
        is your own button text.
      </li>
      <li>
        The promise you pass to <Code>waitUntil()</Code> may reject. Reject with a <Code>QuestionnaireSubmitError</Code>{' '}
        with an <Code>item</Code> to send the person back to the question your server refused; any other error shows in
        a <Code>questionnaire.Error</Code> outside the questions, and focus stays on Submit.
      </li>
    </List>
  ),
  replaces: [
    [
      '@shadcn/react',
      'Mixins on your native form, fieldsets, labels and buttons, with change events and a submit event that can wait.',
    ],
  ],
  related: ['radio-group', 'checkbox', 'field', 'progress'],
  extras: () => <Toaster position="top-center" />,
})
