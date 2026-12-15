# Plan

The steps an agent plans to take, and how far it got: a row such as "Plan: migrate to Base UI, 2 of 4 done" that opens into its steps. Each step is done, running or not started. It's an AI Elements pattern built on [Trace](trace.md).

- Source: `registry/examples/plan.tsx`, a pattern. Needs `registry/ui/trace.tsx`, `collapsible.tsx` and `button.tsx`, and `registry/lib/icons.tsx` and `styles.ts`.
- Run the examples with `bun run thinking-examples`.
- Upstream: the AI Elements [Plan page](https://ui.shadcn.com/docs/ai-elements/base/plan), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/plan.mdx) and [demo](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/plan-demo.tsx).

## Usage

```tsx
// npx shadcn@latest add @remixcn/plan installs it in your components directory.
import { Plan, PlanContent, PlanDescription, PlanHeader, planProgress, PlanStep, PlanTitle } from './plan.tsx'
import { trace } from './ui/trace.tsx'

<div mix={trace()}>
  <Plan streaming={streaming} defaultOpen>
    <PlanHeader>
      <PlanTitle>{plan.title}</PlanTitle>
      <PlanDescription>{planProgress(plan.steps)}</PlanDescription>
    </PlanHeader>
    <PlanContent>
      {plan.steps.map((step) => (
        <PlanStep key={step.title} status={step.status}>
          {step.title}
        </PlanStep>
      ))}
    </PlanContent>
  </Plan>
</div>
```

Stream the plan as one piece of data that you replace as it changes, as the AI SDK does with a data part that keeps its `id`, and render the parts again. They run in the browser inside your client entry. Before the script runs, and on a page that only renders on the server, they show the state they start in.

## Parts

| Part | Renders | Props |
| --- | --- | --- |
| `Plan` | The row: a Trace row in a `collapsible.Context` once it has steps, a plain wrapper before | `streaming`, `open`, `defaultOpen`, `onOpenChange(open)` |
| `PlanHeader` | A route icon and its children in a `trace.line()`, in a button with `trace.trigger()` once there are steps; its `PlanAction` children after the trigger | `icon`; other props reach the trigger |
| `PlanTitle` | A span with `trace.title()` | `span` props |
| `PlanDescription` | A span with `trace.description()`, such as "2 of 4 done" | `span` props |
| `PlanAction` | A row of buttons beside the header's trigger | `div` props |
| `PlanTrigger` | Its children only, since the whole line opens the plan | children |
| `PlanContent` | A panel with `trace.content()` and a list with `trace()`; a description may go above the steps | `div` props and `collapsible.panel()`'s options |
| `PlanStep` | A `trace.line()` with a check, a dot or a circle | `status`: `'done' \| 'running' \| 'pending'` |
| `PlanFooter` | A row under the steps | `div` props |
| `planProgress` | "2 of 4 done" | the steps |

## Behavior

- **Open state.** The reader opens and closes the plan, and a streamed update never does: the plan stays as the reader left it while steps change, also through a moment without steps, such as when a new run starts. `open` makes it controlled.
- **Nothing to open.** While `PlanContent` has no steps, the header is a plain line, not a button.
- **Streaming.** While `streaming`, the header's line and the running step shimmer and say "(in progress)". A step not started says "(not started)" and dims its icon. Once the stream stops, a step left running says "(not finished)".
- **Actions.** A button can't sit inside another, so `PlanAction` goes after the header's trigger, not inside it.
- **Keyboard.** The header is a native button: Tab reaches it, Enter and Space open and close it. Steps aren't tab stops.
- **Without JavaScript.** The plan shows its first state, and its button does nothing.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Plan` with `isStreaming`, `open`, `defaultOpen`, `onOpenChange` (a Card in AI SDK Elements) | `Plan` with `streaming`, `open`, `defaultOpen`, `onOpenChange` | A row for your `Trace`, as the page asks |
| `PlanHeader`, `PlanTitle`, `PlanDescription` | Same | Trace's running status instead of the Shimmer |
| `PlanTrigger` | Renders its children only | The whole line opens the plan |
| `PlanAction` | After the trigger | Buttons can't sit inside a trigger |
| `PlanContent`, `PlanFooter` | Same | |
| The demo's step lines | `PlanStep` | Adds "(not finished)" for a step left running |
| `useChat` and the `data-plan` part | Your data | No AI SDK |
| `lucide-react` icons | Drawn in the file and in `icons.tsx` | |
| `plan-demo` | `PlanDemo` | Played from a script; the question is plain text instead of a Bubble |

## Examples

| Export | What it shows |
| --- | --- |
| `PlanInProgress` | Streaming and open: two steps done, one running, one not started |
| `PlanFinished` | Done and open, with a description above the steps |
| `PlanCollapsed` | Done and closed |
| `PlanEmpty` | Streaming with no steps yet: a line with nothing to open |
| `PlanWithActions` | An Approve action beside the header and a footer |
| `PlanDemo` | A plan played from a script, with Run and Run again |
| `PlanPreview` | The client entry behind them, from plain JSON seed props |

## Accessibility checks

Automated in Chromium, Firefox and WebKit (`test/thinking.test.e2e.ts`): each named state and the steps' words, the plan staying as the reader left it while steps stream in, the action outside the trigger, the first state through hydration and without JavaScript, axe-core's WCAG 2.2 A and AA rules in both color schemes, right-to-left text, and a 320px window with text at 200%.
