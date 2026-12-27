# Questionnaire

One question at a time in your own native form: single and multiple choices as your native radios and checkboxes, a freeform answer as your native input, explicit skips, progress, navigation, answer keys, your own async checks, and one snapshot of every answer on submit. It replaces shadcn's Questionnaire and the `@shadcn/react` primitive it wraps.

- Source: `registry/lib/questionnaire-mixins.tsx`, which `registry/ui/questionnaire.tsx` re-exports. Needs `registry/lib/state.ts`, `registry/lib/icons.tsx`, `registry/lib/styles.ts` and `registry/lib/theme.css`. Style the parts you render with `radio()`, `checkbox()`, `input()` and `button()`.
- Examples: `registry/examples/questionnaire-example.tsx`. Run them with `bun run questionnaire-examples` (http://localhost:4431/), and `bun run capture:questionnaire-examples` writes the screenshots in `docs/images/questionnaire/`.
- Upstream: shadcn/ui [`questionnaire.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/questionnaire.tsx), its [docs](https://ui.shadcn.com/docs/components/base/questionnaire), and the headless [`@shadcn/react` Questionnaire](https://github.com/shadcn-ui/ui/tree/96da9cc7f1aa10580a3741664e2a77c721206c00/packages/react/src/questionnaire) with [its docs](https://ui.shadcn.com/docs/react/questionnaire) for the behavior.

## How it runs

| Part | Your element | Before the script runs | Without JavaScript |
| --- | --- | --- | --- |
| `questionnaire.Context` | None: it holds the shared state | - | - |
| `questionnaire.form()` | `<form>` | The current question shows; the others hide by style | Every question shows, and the browser validates and posts the form |
| `questionnaire.defaultButton()` | An empty `<button>`, the form's first | Disabled and hidden, so Enter in a field sends nothing | The same; Submit still posts the form |
| `questionnaire.Progress` | Renders a `<div role="progressbar">` with "Question 1 of 3" | From `items`, or empty until the browser counts the questions | Hidden |
| `questionnaire.item({ id })` | `<fieldset>` | `data-active` or `data-inactive` | Shown, unless disabled |
| `questionnaire.title()` | `<legend>` | The same | The same |
| `questionnaire.choice()` | `<label>` around your native radio or checkbox | Picks natively; the answer is kept on hydration | Picks and submits natively; your `required` on a radio counts |
| A text input named with the question's id | Your `<input>` | Types natively; the text is kept on hydration | Submits natively |
| `questionnaire.previous()`, `skip()`, `next()` | `<button>`, made `type="button"` | Natively disabled | Hidden |
| `questionnaire.submit()` | `<button>`, made `type="submit"` | Shows on the last question | Shows, and posts the form |
| `questionnaire.Error` | Renders a `<p>` | Hidden, unless you mark the question invalid | The same |

The questionnaire runs inside a client entry of your app, as every example does. It isn't a client entry itself: its parts are mixins on the elements you render, and an entry's props must serialize to JSON, so it couldn't take your `validate` or listeners.

Once it runs, the form is `novalidate`: the questionnaire checks every question itself, so a required control on a hidden question never blocks a submit, and inactive questions and actions are `hidden` and `inert`. In the browser, Enter on an answer continues instead of submitting. Before the script runs and without it, Enter in a field presses the form's first submit button, the disabled `questionnaire.defaultButton()`, so it sends nothing.

## Usage

```tsx
import { button } from '#remixcn/ui/button.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { onQuestionnaireSubmit, questionnaire } from '#remixcn/ui/questionnaire.tsx'
import { radio } from '#remixcn/ui/radio-group.tsx'

const items = [
  { id: 'direction', required: true },
  { id: 'detail' },
] as const

<questionnaire.Context items={items}>
  <form
    method="post"
    aria-label="Plan the next prototype"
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
    <fieldset mix={questionnaire.item({ id: 'direction' })}>
      <legend mix={questionnaire.title()}>What should we prototype next?</legend>
      <p mix={questionnaire.description()}>Choose a direction or write your own.</p>
      <div mix={questionnaire.choices()}>
        <label mix={questionnaire.choice()}>
          <input type="radio" name="direction" value="delegation" mix={radio()} />
          <span>Delegation</span>
        </label>
        <label mix={questionnaire.choice()}>
          <input type="radio" name="direction" value="questions" mix={radio()} />
          <span>Question prompts</span>
        </label>
        <input name="direction" aria-label="Another answer" placeholder="Type another answer…" mix={input()} />
      </div>
      <questionnaire.Error />
    </fieldset>
    <fieldset mix={questionnaire.item({ id: 'detail' })}>
      <legend mix={questionnaire.title()}>How much detail should it include?</legend>
      <div mix={questionnaire.choices()}>
        <label mix={questionnaire.choice()}>
          <input type="radio" name="detail" value="focused" mix={radio()} />
          <span>Focused</span>
        </label>
        <label mix={questionnaire.choice()}>
          <input type="radio" name="detail" value="complete" mix={radio()} />
          <span>Complete flow</span>
        </label>
      </div>
      <questionnaire.Error />
    </fieldset>
    <questionnaire.Error />
    <div mix={questionnaire.actions()}>
      <button mix={[button({ variant: 'outline' }), questionnaire.previous()]}>Previous</button>
      <button mix={[button({ variant: 'outline' }), questionnaire.skip()]}>Skip</button>
      <button mix={[button(), questionnaire.next()]}>Next</button>
      <button mix={[button(), questionnaire.submit()]}>Save answers</button>
    </div>
  </form>
</questionnaire.Context>
```

Pass the same `items` you render, so the server renders the progress, the actions and the current question right away. Without `items`, the Context reads the questions among its own children, and once it runs, from the form: the first question is current on the server, and actions after the questions know their position, but a progress before them fills in only in the browser. Questions your own component renders show up once the script runs.

## Composition

```text
questionnaire.Context
└── <form mix={questionnaire.form()}>
    ├── <button mix={questionnaire.defaultButton()} />, first
    ├── <questionnaire.Progress />
    ├── <fieldset mix={questionnaire.item({ id })}>
    │   ├── <legend mix={questionnaire.title()}>
    │   ├── <p mix={questionnaire.description()}>
    │   ├── <div mix={questionnaire.choices()}>
    │   │   ├── <label mix={questionnaire.choice()}> around <input type="radio" | "checkbox" name={id}>
    │   │   │   └── <span mix={questionnaire.choiceDescription()}>
    │   │   └── <input name={id}>, a freeform answer
    │   └── <questionnaire.Error />
    ├── <questionnaire.Error />, for a failed submit
    └── <div mix={questionnaire.actions()}>
        ├── <button mix={questionnaire.previous()}>
        ├── <button mix={questionnaire.skip()}>
        ├── <button mix={questionnaire.next()}>
        └── <button mix={questionnaire.submit()}>
```

- **Ids and names.** Each question's `id` is unique in the questionnaire, and it's the `name` of its answers' inputs. The answers live in your controls: `defaultChecked` and `defaultValue` give the answers at first, the native form reset puts them back, and the form submits them. The questionnaire never stores, sends or fetches anything itself.
- **Title.** Give the fieldset's `legend` `questionnaire.title()` and make it the first child. To put the question in a card's header, give a heading there `questionnaire.title()`, beside `card.title()`, with an `id`, and name it in the fieldset's `aria-labelledby`, as the Card and Dialog examples do. Do the same with `aria-describedby` for a description outside the question's own parts.
- **Description and error.** The question names its descriptions, and its `questionnaire.Error` while it shows, in `aria-describedby`. On the server, the Context finds them among its children, also inside a card; in the browser, it reads the form.
- **One form.** Never nest the form in another form, and never nest one questionnaire in another. Several questionnaires on one page stay apart: their answers, keys, ids and focus.
- **The host owns the rest.** Closing a dialog, persisting a draft, branching, and what happens after a submit are yours. Closing a dialog cancels the flow; Skip records that an optional question was left unanswered on purpose.
- **Actions per question.** Actions may also sit inside each question, such as in a card's footer: each question's actions follow the current question.

## API

### questionnaire.Context

Holds the current question, the skips and the checks. It renders nothing of its own.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly QuestionnaireItemDefinition[]` | - | The questions in order: `id`, `required`, `multiple` and `disabled`. A question takes them from here unless its `item()` options set them, and its own options then win everywhere. A question its own `disabled` turns off hands its place to the next one. |
| `item` | `string` | - | The current question, for a questionnaire you control. Render the new one from `QuestionnaireItemChangeEvent`. |
| `defaultItem` | `string` | the first enabled question | The question to start at, and again after a reset. An unknown or disabled one falls back to the first. |
| `shortcuts` | `'letters' \| 'numbers'` | - | Gives each enabled choice of the current question a key: A to Z, or 1 to 9, as `data-shortcut` on its label, which draws it. |
| `validate` | `({ item, answers, signal }) => string \| void \| Promise` | - | Your own check of one answered question. Return an error message, or nothing. Next and Submit wait for it; a rejection shows its message. `signal` aborts when an answer it checks changes, the form resets, or the questionnaire goes away. |

`QuestionnaireAnswers` maps question ids to answers: a string for a choice's value or the freeform text, a list for a multiple question, and `null` for a skip. A missing id, an empty string or an empty list is no answer. `questionnaireAnswerStatus(answer)` turns one into `'unanswered'`, `'answered'` or `'skipped'`.

### Events

Each bubbles from the form, or from the question for a status, and has its `on…()` mixin, which you put on the form or any element around it.

| Event | Mixin | Detail | Cancel |
| --- | --- | --- | --- |
| `QuestionnaireItemChangeEvent` | `onQuestionnaireItemChange` | `item`, `reason`: `next`, `previous`, `skip`, `invalid` (a check sent it back), `reset`, or `unavailable` (the current one left the flow) | Keeps the current question, except for `reset` and `unavailable` |
| `QuestionnaireAnswersChangeEvent` | `onQuestionnaireAnswersChange` | `answers`, `item`: after a person picks, types, skips or resets, and once for the answers a person changed before the script ran | Reports a change that already happened |
| `QuestionnaireStatusChangeEvent` | `onQuestionnaireStatusChange` | `item`, `status` | Reports a change that already happened |
| `QuestionnaireSubmitEvent` | `onQuestionnaireSubmit` | `answers`, `formData`, `submitter`, `signal`, `waitUntil()` | Cancels the native submission, so you send the answers |

`QuestionnaireSubmitEvent` fires once every answer passed its checks. `answers` holds each question that takes part, and `formData` what the form would send: skipped and disabled questions are absent from it. Without a listener that cancels it, the form submits natively to its `action`. Pass your promise to `waitUntil()`: the buttons wait while it runs, and presses meanwhile do nothing. A rejection keeps the answers and shows its message.

The form has `data-current`, `data-total`, `data-first`, `data-last`, `data-shortcuts`, `data-running` once it runs, and `data-pending` with `aria-busy="true"` while a check or a submit runs.

### QuestionnaireSubmitError

Reject the promise you pass to `waitUntil()` with `new QuestionnaireSubmitError(message, { item })` to send the person back to one question, such as an answer the server refused. The question shows the message and focuses its answer. Any other error shows in the questionnaire's own `questionnaire.Error`, or in the current question's when there is none, and focus stays where the person was.

### questionnaire.form(options)

Makes your `<form>` the questionnaire. `{ nativeValidation: true }` adds the browser's own checks of each answer, such as an email input's format, once the script runs, and reports them at the answer. Your form's own `noValidate` still decides what the browser checks without a script.

### questionnaire.defaultButton()

Makes your empty `<button>`, the form's first, its default button: `type="submit"`, `disabled` and `hidden`. Enter in a field presses a form's first submit button, and a disabled one does nothing, so Enter never sends a half-answered form, also before the script runs and without it. Your Submit button still posts the form.

### questionnaire.Progress

Renders a `<div role="progressbar">` named "Questionnaire progress", with `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-valuetext` and "Question 1 of 3". Pass `aria-label` for another name, children for other text, or a function child that gets `{ current, total, first, last }`, as the Custom progress example does. It has the same data attributes as the form.

### questionnaire.item(options)

Makes your `<fieldset>` one question.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | required | The question's id and the `name` of its answers' inputs. |
| `required` | `boolean` | from `items`, or `false` | Asks for an answer. Skip doesn't apply. |
| `multiple` | `boolean` | from `items`, or `false` | Takes several answers, from your checkboxes. |
| `disabled` | `boolean` | from `items`, or `false` | Leaves the question out of the flow, the progress and the submit, and disables its controls. |
| `invalid` | `boolean` | `false` | Marks the question invalid, such as after your server's check. Put the message in its `questionnaire.Error`. |

It has `data-name`, `data-active` or `data-inactive`, `data-status`, `data-required`, `data-multiple`, `data-disabled` and `data-invalid`, and `aria-invalid="true"` while invalid. The current question is focusable with `tabIndex={-1}`, so navigation can move focus to it.

### questionnaire.title(), description(), choices(), choiceDescription()

The looks of your `<legend>`, of a description the question names in its `aria-describedby`, of the column of answers, with `data-shortcuts`, and of more about a choice below its text.

### questionnaire.choice()

Makes your `<label>` around a native radio or checkbox one fixed answer: a row you pick by a click anywhere on it, the control first, your text after it, and its key at the end while the questionnaire has shortcuts. Style the control with `radio()` or `checkbox()`. It has `data-shortcut` once the script gives it a key, and its control names that key in `aria-keyshortcuts`, with Enter while it's the picked answer, after any keys you gave it. A filled freeform answer names Enter the same way. A disabled choice never counts as an answer, gets no key, and never submits.

### A freeform answer

Your own `<input>`, styled with `input()`, named with the question's id. In a single-answer question, typing replaces the chosen choice, and picking a choice replaces the text, which stays in the box for later; emptying that box keeps the choice. Give it a name with a label, `aria-label` or `aria-labelledby`: a placeholder isn't one.

### questionnaire.Error

Renders a `<p>` that stays hidden and empty until its question fails a check, then shows with `role="alert"`, an icon and the message: "Choose an answer to continue.", "Choose an answer or skip this question.", your `validate`'s message, or a refused submit's. Children replace the message. Outside a question, it shows a submit that failed. A repeated message is announced again.

### questionnaire.actions()

Lays out your navigation and wraps it onto more lines when it doesn't fit: Previous at the start, then Skip, and Next or Submit at the end. Up to 40rem, the row, its buttons and a typed answer's field are at least 44px tall, for touch.

### questionnaire.previous(), skip(), next(), submit()

Make your buttons the navigation. Give them their look with `button()`: outline for Previous and Skip, as the examples do. Previous shows from the second question, Skip on an optional one, Next until the last, and Submit on the last; the others are `hidden` and `inert`. Each has `data-kind`, `data-visible` or `data-hidden`, `data-status` of the current question, and `data-pending` while its own check or submit runs, so you can show your own spinner and label, as the Async validation and Submitting examples do. While anything runs, all four are `aria-disabled="true"` and keep focus. `disabled` disables one, and its keys with it, such as the Navigation state example's Next until the question has an answer.

## Behavior

| Key | Does |
| --- | --- |
| Tab, Shift+Tab | Moves between the answers and the actions that show |
| Up, Down | Moves between the answers, from the question, a choice or an empty text box. Radios also select, natively within their group |
| Left, Right | Outside text boxes and radios: the previous question, and the next once the current one has an answer or a skip. They swap in right-to-left text |
| Space | Picks a radio, toggles a checkbox, presses an action |
| Enter | On a picked choice or a filled answer: the next question, or a submit on the last. It never submits from an empty answer |
| Control or Command and Enter | Checks the current question and moves on, or submits on the last |
| A letter or number | With `shortcuts`, picks that choice and focuses it, without moving on. Keys pause while you type |

Navigation moves focus to the new question, whose legend and description name it, and the progress announces the position. A failed check opens the question's error and focuses its picked answer, or its first one. A failed submit goes back to the first question that needs an answer. After a refused submit, focus stays on Submit. A reset puts back the default answers and the first question, and clears the errors. Focus moves with it only when the question changes, so a Reset button that stays on its question keeps it. An answer given before the script ran is kept.

## Source and behavior map

Upstream: `apps/v4/registry/bases/base/ui/questionnaire.tsx`, its classes in `apps/v4/registry/styles/style-nova.css`, its examples in `apps/v4/registry/bases/base/examples/questionnaire-example.tsx` and `apps/v4/examples/base/questionnaire-*.tsx`, the Questionnaire pages, and the headless Questionnaire in `packages/react/src/questionnaire/` at the pinned shadcn/ui commit.

| Upstream | RemixCN |
| --- | --- |
| `Questionnaire` on `Questionnaire.Root`, a form with `noValidate` | `questionnaire.Context` and your form with `questionnaire.form()`. It's `novalidate` once it runs; without a script the browser validates, unless your form says `noValidate` |
| `item`, `defaultItem`, `onItemChange(item)` | `item` and `defaultItem` on the Context, and the cancelable `QuestionnaireItemChangeEvent` with a `reason` |
| `items` collection for server rendering and order | The same on the Context, by `id`; a question's own options win |
| `shortcuts` `"letters"` or `"numbers"` | The same, on the Context |
| `noValidate` prop and `reportValidity` on the active item | `form({ nativeValidation: true })`, checked per question, so the form itself never blocks on a hidden one |
| `onSubmit(event)` with the native event and `FormData` | `QuestionnaireSubmitEvent` with every answer, the `FormData`, the submitter, an abort signal and `waitUntil()` for async work |
| No async validation, pending or submit errors | `validate`, `data-pending`, `aria-busy`, waiting buttons, `QuestionnaireSubmitError`, and the questionnaire's own `questionnaire.Error` |
| `onReset` | Your own `reset` listener on the form; `preventDefault()` keeps the questionnaire as it is |
| Development warnings for `items` that don't match the parts | Not ported |
| `QuestionnaireProgress` with `render(props, state)` | `questionnaire.Progress` with a function child that gets the same state |
| `QuestionnaireItem` with `name`, `required`, `multiple`, `disabled`, `invalid`, `onStatusChange` | `questionnaire.item()` on your fieldset with `id` and the same options, and `QuestionnaireStatusChangeEvent` |
| `QuestionnaireTitle` as `legend`, or `render` with the item's `aria-labelledby` | `questionnaire.title()` on your `legend`, or your own heading with an id and the fieldset's `aria-labelledby` |
| `QuestionnaireDescription` with `render` | `questionnaire.description()` on your element |
| `QuestionnaireChoices` | `questionnaire.choices()` |
| `QuestionnaireChoice` with `ChoiceInput` (an invisible native input over the row), `ChoiceLabel`, `ChoiceShortcut` and a drawn indicator | `questionnaire.choice()` on your label around a visible native radio or checkbox styled with `radio()` or `checkbox()`, your text, and the key drawn from `data-shortcut`. Forced colors keep the controls' own borders |
| `checked`, `defaultChecked`, `onChange` on a choice | Your control's own `defaultChecked`, and `QuestionnaireAnswersChangeEvent` |
| `QuestionnaireChoiceDescription` | `questionnaire.choiceDescription()` |
| `QuestionnaireInput` with `value`, `defaultValue`, `onChange`, `type`, `render` | Your own input with `input()`, named with the question's id |
| `QuestionnaireError` with a contextual message, `role="alert"` | `questionnaire.Error` with the same messages, an icon, a fresh announcement for a repeated message, and a questionnaire-level error outside questions |
| `QuestionnaireActions` grid | `questionnaire.actions()`, a wrapping row, so long labels and large text fit a narrow screen |
| `QuestionnairePrevious`, `Skip`, `Next`, `Submit` on `button()`, `render` state | `questionnaire.previous()`, `skip()`, `next()` and `submit()` on your buttons, beside `button()`; `data-status`, `data-visible` and `data-pending` for the state, and `disabled` keeps the keys from it too |
| `aria-keyshortcuts` on the item, answers and actions | The same, once it runs, on your own controls too, after any keys you gave them |
| `ring-3` focus on the row, `data-checked:bg-muted`, `hover:bg-muted/50`, `dark:bg-input/20` | The theme's 2px outline on the row, the same colors through `light-dark()`, a checked row that keeps a 2px edge in forced colors. The hover fill sits inside `@media (hover: hover)`, as Tailwind's `hover:` does, so a tap on a touch screen leaves none behind (#1658). In dark, a choice keeps its own fill under the mouse, picked or not, as shadcn's `dark:` fills win there (#1666) |
| `data-active:animate-in` in the Animated example | `@starting-style` with the motion tokens, so reduced motion shows it at once |
| Examples: Standalone, Card, Dialog, No description, Disabled; docs: demo, multiple, freeform, skip, shortcuts, validation, controlled, resume, conditional, navigation state, progress, animated, card, dialog | `QuestionnaireDemo`, `QuestionnaireMultiple`, `QuestionnaireFreeform`, `QuestionnaireSkipExample`, `QuestionnaireShortcuts`, `QuestionnaireValidation` (the same cross-field rule, rejected as a `QuestionnaireSubmitError` instead of parsed with Zod), `QuestionnaireControlled`, `QuestionnaireResume`, `QuestionnaireConditional`, `QuestionnaireNavigationState`, `QuestionnaireCustomProgress`, `QuestionnaireAnimated`, `QuestionnaireCard`, `QuestionnaireDialog`, `QuestionnaireDisabled`, plus `QuestionnaireAsyncValidation` (an async lookup through `validate`), `QuestionnaireSubmitting`, `QuestionnaireNativeForm` and `QuestionnaireRightToLeft`. A status line replaces the toasts |

## Accessibility checks

Automated (`bun run test`, `bun run test:browser`, `bun run test:e2e`). The browser and end-to-end tests run in Chromium, Firefox and WebKit:

- axe-core: no WCAG 2.2 A or AA violations on the examples, before and after hydration, in light and dark.
- Mixins on plain elements: the server HTML of `form()`, `item()` and the actions on a plain form, fieldset and buttons, a form that takes over and lets go when it unmounts, and a plain choice's key.
- Server HTML: your one form, fieldsets with legends, your named native radios, checkboxes and inputs, the default answers' statuses, progress and actions from `items`, descriptions and server-side errors in `aria-describedby`, keys in order, disabled questions out of the flow, and unique ids for two questionnaires and for question ids with spaces. Hydration: no console errors or warnings, no duplicate ids, no nested forms, no references to missing ids, no empty alerts.
- Answers: single, multiple and freeform answers, a freeform answer your own component renders, also through hydration, a freeform answer that replaces a choice and back, an emptied box beside a picked choice, skips, disabled choices, choices removed or replaced under the same question, answers a person changed before hydration and only those, and a snapshot with its `FormData`.
- Navigation: a question's own `required`, `disabled` and `multiple` over `items`, also on the server, Next on a required and an optional question, Previous that keeps answers, Skip, a submit that goes back to the first question without an answer, a controlled question that focus follows, a canceled question change, questions turned off or replaced, a reset, and two questionnaires that stay apart.
- Checks and submits: an async check that waits, ignores presses, shows its message or its rejection, and aborts when the answer changes; a check that ends after the question changed; the browser's own checks with `nativeValidation`; a pending submit that sends once; a Next or a submit dropped when an answer changes while its checks run, also a skip taken back; a submit listener that cancels without waiting; a rejection that keeps the answers, shows an alert and keeps focus, also where the person moved it while the submit ran; a refused answer that sends the person back; a native post after the checks, also without JavaScript.
- Keyboard: Tab, Up and Down, Left and Right (swapped in right-to-left text), Space, Enter, Control or Command and Enter, letter and number keys, keys paused while typing, keys kept from a Next or Submit you disabled, each answer's own `aria-keyshortcuts` as the answer and the keys change, and Enter in a field that sends nothing before the script runs.
- Names: each question's group is named by its legend, or by its heading through `aria-labelledby` in the Dialog example, also after Next moves focus to it.
- Pointer: a click anywhere on a choice, and the hand over the whole of an enabled one, its radio or checkbox too. In light, its hover fill shows under a mouse. In dark, also where the page's theme isn't the device's, it keeps its own fill, picked or not. In Chromium's touch emulation, no hover fill stays after a tap.
- Without JavaScript: every question shows, navigation and keys hide, and the browser validates and posts the form.
- Cleanup: a running check aborts when the questionnaire goes away.
- Focus and colors: the theme's 2px outline on a choice's row and on the question, also in forced colors, where the rows keep their edges, the checked row a 2px edge, and the controls keep their borders; the answer keys' badges at 4.5:1 or more; text at 4.5:1 or more in both themes. Reduced motion: no transitions, and the Animated example's question shows at once. Reflow: 320px wide without scrolling sideways, also at 200% text.

Not checked yet:

- Screen readers. Nobody has listened to the questions, the progress or the alerts in NVDA, JAWS, VoiceOver or TalkBack.
- Real touch devices, Safari itself and Windows High Contrast. Forced colors were emulated, and WebKit runs in CI only.
- A page that starts past an unanswered required question, submitted before the script runs: the browser may refuse the submit without showing the hidden question, until the script runs.

These checks show how the component behaves in three browser engines. They're not an accessibility certification.
