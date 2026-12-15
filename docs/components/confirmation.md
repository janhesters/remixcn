# Confirmation

An AI Elements pattern: asks the person to approve or deny a tool call before it runs. The question is an outlined [Item](item.md) with Deny and Approve. Once the person answers, the call goes on as a [Tool](tool.md) row.

- Source: `registry/examples/confirmation.tsx`, a pattern that installs in your components directory, and `registry/lib/confirmation-mixins.tsx`, the `confirmation` mixins it exposes. Needs `registry/ui/item.tsx`, `button.tsx`, `trace.tsx`, `message.tsx` and `bubble.tsx`, `registry/lib/icons.tsx`, and the Tool pattern. Trace, Message, Bubble and Tool are for the demo.
- Run the examples with `bun run tool-examples` (http://localhost:4520/).
- Upstream: shadcn/ui's [Confirmation page](https://ui.shadcn.com/docs/ai-elements/base/confirmation), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/confirmation.mdx) and its demo in `apps/v4/examples/base/confirmation-demo.tsx`.

## Usage

```tsx
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { confirmation, onConfirmationDecision } from '#remixcn/components/confirmation.tsx'
import { CheckIcon, XIcon } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { item } from '#remixcn/ui/item.tsx'

interface ApprovalProps {
  /** The approval's id, such as the AI SDK's part.approval.id. */
  approvalId: string
  command: string
  /** The answer once you know it, such as after a reload. */
  approved?: boolean
}

export const Approval = clientEntry(import.meta.url, function Approval(handle: Handle<ApprovalProps>) {
  return () => {
    let { approvalId, command, approved } = handle.props

    return (
      <confirmation.Context approvalId={approvalId} approved={approved}>
        <div
          mix={[
            item({ variant: 'outline', size: 'sm' }),
            confirmation(),
            // Answer the call your way, such as with addToolApprovalResponse({ id: event.approvalId, approved: event.approved }).
            onConfirmationDecision((event) => console.log(event.approvalId, event.approved)),
          ]}
        >
          <div mix={item.content()}>
            <div mix={[item.title(), confirmation.title()]}>Run {command}?</div>
            <p mix={[item.description(), confirmation.description()]}>The command runs in this project.</p>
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
})
```

You render the elements. `confirmation()` goes on the question's element, beside `item()`, and `confirmation.title()` and `confirmation.description()` on its text. `confirmation.deny()` and `confirmation.approve()` go on your buttons, beside `button()`, and `confirmation.status()` on the element that says the answer, with a `confirmation.answer()` for each answer in your own words.

A press announces `ConfirmationDecisionEvent` from its button, which bubbles with the `approvalId` and whether it's `approved`. Listen with `onConfirmationDecision()`, or with `on(confirmationDecisionType, …)`, on the question or on a whole thread. `event.preventDefault()` keeps the question waiting.

The Context takes one decision per approval id. Presses that come before the next render, such as a double click or Enter pressed twice, announce nothing more, and neither does a press after you passed the answer back as `approved`. A new `approvalId` asks again, and an id it answered before shows that answer.

### Without a Context

`confirmation()`, `confirmation.approve()` and `confirmation.deny()` also work alone, for a question whose answer your own state takes and shows:

```tsx
<div aria-label="Run rm -rf dist?" mix={[item(), confirmation(), on(confirmationDecisionType, answer)]}>
  <button mix={[button(), confirmation.approve()]}>Approve</button>
</div>
```

Then every press announces, with an empty `approvalId`, and the group takes its name from your `aria-label`. The other parts need the Context.

## States

| State | `data-confirmation` | Shows |
| --- | --- | --- |
| Waiting | `pending` | Deny and Approve |
| Approved | `approved` | The status with `confirmation.answer('approved')` |
| Denied | `denied` | The status with `confirmation.answer('denied')` |

The question shows the answer given in it. Pass `approved` when you know the answer from elsewhere, such as an `approval-responded` part after a reload.

## API

### `confirmation.Context`

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `approvalId` | `string` | required | The approval it asks about. Each id takes one decision |
| `approved` | `boolean` | not set: waiting | The answer, once you know it |
| `disabled` | `boolean` | `false` | Disables both buttons, such as while the chat can't take an answer |

### Roles

| Mixin | On | What it does |
| --- | --- | --- |
| `confirmation()` | the question's element, beside `item()` | `role="group"`, named and described by the title and the description, with `data-confirmation`. Your own `aria-label`, `aria-labelledby` or `aria-describedby` wins |
| `confirmation.title()` | the question's text, beside `item.title()` | Names the group |
| `confirmation.description()` | what happens if the person approves, beside `item.description()` | Describes the group |
| `confirmation.approve()`, `confirmation.deny()` | your `<button>`s, beside `button()` | `type="button"`, disabled until your client entry runs, a press that announces the decision, and `hidden` once the question has its answer |
| `confirmation.status()` | the answer's element, such as a `<span>` | `role="status"`, hidden while the question waits. It takes the focus of the button that hides |
| `confirmation.answer(state)` | an element inside the status | Shows only for `'approved'` or `'denied'`, its icon beside its words |

### `ConfirmationDecisionEvent`

`remixcn:confirmation-decision`, which `confirmationDecisionType` holds. It bubbles and is cancelable.

| Field | Type | What it holds |
| --- | --- | --- |
| `approved` | `boolean` | The answer |
| `approvalId` | `string` | The Context's approval id, empty without a Context |

## How it runs

The buttons stay disabled until your client entry runs in the browser, so server HTML never shows a button that does nothing. `ConfirmationStates` and `ConfirmationDemo` are client entries without props.

## Differences from shadcn

- shadcn's page composes Item and Button in place. RemixCN ships the same composition as the `confirmation` mixins on the elements you render, with the approval id, a single decision per id, and the decided state from AI SDK Elements' Confirmation.
- The demo keeps the answered question above the Tool row, where shadcn replaces it: removing the question with its focused button would drop keyboard focus to the page.
- The demo plays from timers instead of `useChat`, and runs no command.

## Accessibility

- The question is a `role="group"` named by its title and described by its description, so Deny and Approve are heard in context.
- The answer is said in a `role="status"` region. When a button had focus, focus moves to the answer, so it never falls to the page.
- Deny and Approve are native buttons with `type="button"`, so a question inside a form never submits it.
