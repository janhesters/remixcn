import * as examples from '../../../../../registry/examples/questionnaire-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'questionnaire',
  keywords: ['survey', 'wizard', 'steps', 'quiz', 'form', 'questions', 'multi-step', 'choices'],
  usage: `import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '#remixcn/ui/questionnaire.tsx'

const items = [
  { name: 'direction', required: true, choices: [{ value: 'delegation' }, { value: 'questions' }] },
] as const

<Questionnaire
  aria-label="Plan the next prototype"
  items={items}
  onSubmit={async ({ formData }, { signal }) => {
    let response = await fetch('/plans', { method: 'POST', body: formData, signal })
    if (!response.ok) throw new Error('The plan wasn’t saved. Try again.')
  }}
>
  <QuestionnaireProgress />
  <QuestionnaireItem name="direction">
    <QuestionnaireTitle>What should we prototype next?</QuestionnaireTitle>
    <QuestionnaireChoices>
      <QuestionnaireChoice value="delegation">Delegation</QuestionnaireChoice>
      <QuestionnaireChoice value="questions">Question prompts</QuestionnaireChoice>
    </QuestionnaireChoices>
    <QuestionnaireError />
  </QuestionnaireItem>
  <QuestionnaireActions>
    <QuestionnairePrevious />
    <QuestionnaireNext />
    <QuestionnaireSubmit />
  </QuestionnaireActions>
</Questionnaire>`,
  usageNotes: () => (
    <P>
      One question at a time in one native form: choices are native radios and checkboxes, a freeform answer is a native
      input, and a submit hands you one snapshot of every answer with the <Code>FormData</Code>, the submitter and an
      abort signal. <Code>items</Code> lets the server render the progress and the order. Questions take{' '}
      <Code>required</Code>, <Code>multiple</Code> and <Code>disabled</Code>, and <Code>validate</Code> runs your own
      async checks. The parts run inside your client entry, since they take your functions and mixins.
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
        <Code>aria-keyshortcuts</Code> names the keys on the item, the answers and the actions once the script runs.
      </li>
    </List>
  ),
  forms: () => (
    <P>
      The questionnaire is the <Code>{'<form>'}</Code>. Once it runs, it's <Code>novalidate</Code> and checks every
      question itself, so a required control on a hidden question never blocks a submit. A disabled default button comes
      first, so Enter in a field never submits by accident. A reset puts back the default answers and the first
      question. Give it an <Code>action</Code> to post natively, as the Native form example does.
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
        An async check shows a pending state with <Code>aria-busy</Code> and <Code>pendingLabel</Code>, ignores presses,
        and aborts when the answer changes. A pending submit sends once.
      </li>
      <li>
        <Code>onSubmit</Code> may throw. Throw a <Code>QuestionnaireSubmitError</Code> with an <Code>item</Code> to send
        the person back to the question your server refused; any other error shows in the questionnaire's own{' '}
        <Code>QuestionnaireError</Code>, and focus stays on Submit.
      </li>
    </List>
  ),
  replaces: [
    [
      '@shadcn/react',
      'Questionnaire’s own parts on a native form, with `answers`, `onAnswersChange` and an async `onSubmit` snapshot.',
    ],
  ],
  related: ['radio-group', 'checkbox', 'field', 'progress'],
})
