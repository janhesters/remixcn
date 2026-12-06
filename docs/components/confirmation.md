# Confirmation

An AI Elements pattern: asks the person to approve or deny a tool call before it runs. The question is an outlined [Item](item.md) with Deny and Approve. Once the person answers, the call goes on as a [Tool](tool.md) row.

- Source: `registry/examples/confirmation.tsx`, a pattern that installs in your components directory. Needs `registry/ui/item.tsx`, `button.tsx`, `trace.tsx`, `message.tsx` and `bubble.tsx`, `registry/lib/icons.tsx`, and the Tool pattern. Trace, Message, Bubble and Tool are for the demo.
- Run the examples with `bun run tool-examples` (http://localhost:4520/).
- Upstream: shadcn/ui's [Confirmation page](https://ui.shadcn.com/docs/ai-elements/base/confirmation), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/confirmation.mdx) and its demo in `apps/v4/examples/base/confirmation-demo.tsx`.

## Usage

Render it inside your client entry, where it can call you back:

```tsx
// npx shadcn@latest add @remixcn/confirmation installs it in your components directory.
import { Confirmation } from './confirmation.tsx'

<Confirmation
  approvalId={part.approval.id}
  title={`Run ${part.input.command}?`}
  description="The command runs in this project."
  onDecision={({ approvalId, approved }) => addToolApprovalResponse({ id: approvalId, approved })}
/>
```

`onDecision` runs once per approval id. Presses that come before the next render, such as a double click or Enter pressed twice, send nothing more, and neither does a press after you passed the answer back as `approved`. A new `approvalId` asks again, and an id it answered before shows that answer.

## States

| State | `data-confirmation` | Shows |
| --- | --- | --- |
| Waiting | `pending` | Deny and Approve |
| Approved | `approved` | A check and "Approved" |
| Denied | `denied` | A cross and "Denied" |

The component shows the answer given in it. Pass `approved` when you know the answer from elsewhere, such as an `approval-responded` part after a reload.

## API

### `Confirmation`

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `approvalId` | `string` | required | The approval it asks about. Each id takes one decision |
| `title` | `RemixNode` | required | The question. It names the group |
| `description` | `RemixNode` | | What happens if the person approves. It describes the group |
| `approved` | `boolean` | not set: waiting | The answer, once you know it |
| `onDecision` | `(decision: ConfirmationDecision) => void` | | Called once per approval id with `{ approvalId, approved }` |
| `disabled` | `boolean` | `false` | Disables both buttons, such as while the chat can't take an answer |
| `labels` | `Partial<ConfirmationLabels>` | `confirmationLabels` | The words of the buttons and the answers |
| `icon` | `RemixNode` | a terminal prompt | The icon before the question |
| `mix` | `MixValue` | | Mixins for the Item |

## How it runs

The buttons stay disabled until the component runs in the browser inside your client entry, so server HTML never shows a button that does nothing. `ConfirmationStates` and `ConfirmationDemo` are client entries without props.

## Differences from shadcn

- shadcn's page composes Item and Button in place. RemixCN ships them as the `Confirmation` part, with the approval id, a single decision per id, and the decided state from AI SDK Elements' Confirmation.
- The demo keeps the answered question above the Tool row, where shadcn replaces it: removing the focused button would drop keyboard focus to the page.
- The demo plays from timers instead of `useChat`, and runs no command.

## Accessibility

- The Item is a `role="group"` named by the question and described by the description, so Deny and Approve are heard in context.
- The answer is said in a `role="status"` region. When a button had focus, focus moves to the answer, so it never falls to the page.
- Deny and Approve are native buttons with `type="button"`, so a question inside a form never submits it.
