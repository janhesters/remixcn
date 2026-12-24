# Plan

The steps an agent plans to take, and how far it got: a row such as "Plan: migrate to Base UI, 2 of 4 done" that opens into its steps. Each step is done, active or not started. It's an AI Elements pattern: you render the elements, and the `plan` roles style them beside [Trace](trace.md)'s and [Collapsible](collapsible.md)'s.

- Source: `registry/examples/plan.tsx`, which exposes `plan` and its helpers from `registry/lib/plan-mixins.ts`. Needs `registry/ui/trace.tsx`, `collapsible.tsx` and `button.tsx`, and `registry/lib/icons.tsx`.
- Run the examples with `bun run thinking-examples`.
- Upstream: the AI Elements [Plan page](https://ui.shadcn.com/docs/ai-elements/base/plan), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/plan.mdx) and [demo](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/plan-demo.tsx).

## Usage

```tsx
// npx shadcn@latest add @remixcn/plan installs it in your components directory.
import { plan, PlanIcon, planProgress, PlanStepIcon, planStepWords } from './plan.tsx'
import { collapsible } from './ui/collapsible.tsx'
import { trace, traceStatusWords } from './ui/trace.tsx'

<div mix={trace()}>
  <collapsible.Context defaultOpen>
    <div mix={plan()}>
      <button mix={[plan.trigger(), collapsible.trigger()]}>
        <span mix={trace.line({ status: streaming ? 'running' : undefined })}>
          <span mix={trace.icon()}>
            <PlanIcon />
          </span>
          <span mix={trace.title()}>{title}</span>
          <span mix={trace.description()}>{planProgress(steps)}</span>
          <span mix={trace.status()}>{traceStatusWords(streaming ? 'running' : undefined)}</span>
        </span>
      </button>
      <ol mix={[plan.content(), collapsible.panel()]}>
        {steps.map(({ title, status }) => (
          <li key={title} mix={plan.step({ status, streaming })}>
            <span mix={trace.icon()}>
              <PlanStepIcon status={status} />
            </span>
            <span mix={trace.title()}>{title}</span>
            <span mix={trace.status()}>{planStepWords({ status, streaming })}</span>
          </li>
        ))}
      </ol>
    </div>
  </collapsible.Context>
</div>
```

Stream the plan as one piece of data that you replace as it changes, as the AI SDK does with a data part that keeps its `id`, and render the row again inside your client entry. Before the script runs, and on a page that only renders on the server, the roles show the state they start in.

With a description above the steps, the panel is an element around both: `<div mix={[plan.content(), collapsible.panel()]}><p>…</p><ol>…</ol></div>`. With an action, the trigger and the action share a header: `<div mix={plan.header()}><button mix={[plan.trigger(), collapsible.trigger()]}>…</button><div mix={plan.action()}>…</div></div>`.

## Parts

| Export | What it is | Takes |
| --- | --- | --- |
| `plan()` | The plan's row, inside a `collapsible.Context` | |
| `plan.header()` | The line of a plan with an action: its trigger, then the action | |
| `plan.trigger()` | Your `<button>` beside `collapsible.trigger()`, with Trace's chevron | |
| `plan.action()` | Buttons after the trigger in the header | |
| `plan.content()` | Your `<ol>` of steps beside `collapsible.panel()`, or an element around a description and that `<ol>` | |
| `plan.step()` | An `<li>` as a line of Trace | `status`: `'done' \| 'active' \| 'pending'`, and `streaming`, true by default |
| `plan.footer()` | A row under the plan | |
| `planStepWords()` | A step's status in words, for `trace.status()` | `{ status, streaming }` |
| `planProgress()` | "2 of 4 done" | the steps |
| `planStepStatuses` | The three statuses | |
| `PlanIcon`, `PlanStepIcon` | The route before the title, and a step's check, dot or circle | `PlanStepIcon`: `status` |

The title, the progress and the icons' boxes are `trace.title()`, `trace.description()` and `trace.icon()`.

## Behavior

- **Open state.** `collapsible.Context` holds it. The reader opens and closes the plan, and a streamed update never does: the plan stays as the reader left it while steps change, also through a moment without steps, such as when a new run starts, as long as the Context stays mounted. Each change is a bubbling, cancelable `CollapsibleChangeEvent`, so `onCollapsibleChange()` on the row hears it. `open` on the Context makes it controlled.
- **Nothing to open.** While the plan has no steps, render the line alone, without the button and the list, as the examples do.
- **Streaming.** A line with `trace.line({ status: 'running' })` and the active step shimmer and say "(in progress)". A step not started says "(not started)" and is dimmed, its title only without `prefers-contrast: more`. Once the stream stops, pass `streaming: false`, and a step left active says "(not finished)".
- **Announcements.** In a list with `trace({ announce: true })`, a change of the line's or a step's status is read once.
- **Actions.** A button can't sit inside another, so `plan.action()` goes after the trigger, not inside it. It moves under the trigger before the title gets narrower than 10rem.
- **Keyboard.** The trigger is a native button: Tab reaches it, Enter and Space open and close it. Steps aren't tab stops.
- **Without JavaScript.** The plan shows its first state, a closed plan's steps stay in the page, hidden, and its button does nothing.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Plan` with `open`, `defaultOpen`, `onOpenChange` (a Card in AI SDK Elements) | `plan()` in a `collapsible.Context` with `open`, `defaultOpen` and `onCollapsibleChange()` | A row for your `trace()` list, as the page asks |
| `isStreaming` | `trace.line({ status })` and `plan.step({ status, streaming })` | Trace's running status instead of the Shimmer |
| `PlanHeader`, `PlanAction` | `plan.header()`, `plan.action()` | The action sits after the trigger, since a button can't hold another |
| `PlanTitle`, `PlanDescription` | `trace.title()`, `trace.description()` | |
| `PlanTrigger` | `plan.trigger()` beside `collapsible.trigger()` | The whole line opens the plan |
| `PlanContent`, `PlanFooter` | `plan.content()` beside `collapsible.panel()`, `plan.footer()` | |
| The demo's step lines | `plan.step()` on the `<li>` elements of an `<ol>` | Adds "(not finished)" for a step left active |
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

Automated in Chromium, Firefox and WebKit. `registry/lib/plan-mixins.test.browser.tsx` mounts the roles on plain elements: hydration, the change event and its cancellation, the reader's choice through a moment without steps, and a step's statuses. `test/thinking.test.e2e.ts` checks the examples: each named state and the steps' words, the plan staying as the reader left it while steps stream in, the action outside the trigger, the first state through hydration and without JavaScript, axe-core's WCAG 2.2 A and AA rules in both color schemes, right-to-left text, and a 320px window with text at 200%.
