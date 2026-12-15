# Chain of Thought

A summary row, such as "Researched in 3 steps", that opens into the steps an agent took. Each step is a line, a link, or a row that opens its detail, such as search results, a log or a chart. It's an AI Elements pattern built on [Trace](trace.md): the parts are Trace lines and rows with names of their own.

- Source: `registry/examples/chain-of-thought.tsx`, a pattern. Needs `registry/ui/trace.tsx`, `collapsible.tsx`, `badge.tsx`, `code-block.tsx`, `spinner.tsx` and `button.tsx`, and `registry/lib/icons.tsx` and `styles.ts`.
- Run the examples with `bun run thinking-examples`.
- Upstream: the AI Elements [Chain of Thought page](https://ui.shadcn.com/docs/ai-elements/base/chain-of-thought), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/chain-of-thought.mdx) and [demo](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/chain-of-thought-demo.tsx).

## Usage

```tsx
// npx shadcn@latest add @remixcn/chain-of-thought installs it in your components directory.
import { ChainOfThought, ChainOfThoughtContent, ChainOfThoughtHeader, ChainOfThoughtStep } from './chain-of-thought.tsx'
import { trace } from './ui/trace.tsx'

<div mix={trace()}>
  <ChainOfThought status={running ? 'running' : failed > 0 ? 'error' : undefined}>
    <ChainOfThoughtHeader>{running ? 'Researching' : `Researched in ${steps.length} steps`}</ChainOfThoughtHeader>
    <ChainOfThoughtContent>
      {steps.map((step) => (
        <ChainOfThoughtStep key={step.id} label={step.label} status={step.status}>
          {step.results ? <SearchResults results={step.results} /> : null}
        </ChainOfThoughtStep>
      ))}
    </ChainOfThoughtContent>
  </ChainOfThought>
</div>
```

The parts run in the browser inside your client entry, which owns the stream: render them again with the new steps as each one arrives. Before the script runs, and on a page that only renders on the server, they show the state they start in.

## Parts

| Part | Renders | Props |
| --- | --- | --- |
| `ChainOfThought` | The summary row: a Trace row in a `collapsible.Context` once it has steps, a plain wrapper before | `status` (`'running' \| 'error' \| 'pending'`, or none when done), `open`, `defaultOpen`, `onOpenChange(open)` |
| `ChainOfThoughtHeader` | The summary's line, in a button with `trace.trigger()` once there are steps | children (the title), `icon`, `description` |
| `ChainOfThoughtContent` | A panel with `trace.content()`, which stays in the document while closed, and a list with `trace()` for the steps | `div` props and `collapsible.panel()`'s options |
| `ChainOfThoughtStep` | A `trace.line()`; a link with `href`; a row that opens with children | `label`, `status`, `description`, `icon`, `href`, `defaultOpen`, children (the detail) |
| `ChainOfThoughtSearchResults` | A wrapping row for results | `div` props |
| `ChainOfThoughtSearchResult` | A `<span>` with `badge({ variant: 'secondary' })` | `span` props and `variant` |
| `ChainOfThoughtImage` | A `figure` with a muted frame and a `figcaption` | `caption`, children (an `img` or `svg`) |
| `ChainOfThoughtStatusIcon` | A spinner, an alert, an empty circle or a check | `status` |

Write each label in the tense of its status: "Searching the web" while it runs, "Searched the web" once it's done, "Failed to search the web" when it failed.

## Behavior

- **Open state.** The summary opens while its status is `running` and closes when the run ends. Once the reader opens or closes it, their choice wins over the status until the next run starts, so new steps never undo it. `open` makes it controlled; `defaultOpen` sets a starting choice.
- **Nothing to open.** While `ChainOfThoughtContent` holds no steps, the summary is a plain line, not a button. It becomes a button once the first step arrives.
- **Steps keep their state.** The steps stay in the document, hidden, while the summary is closed, so a step the reader opened is still open when the summary opens again. A step with detail opens and closes on its own, and its state survives new steps arriving.
- **Status.** A status adds color, motion and hidden words to its line, such as "(in progress)" or "(failed)", as Trace does. Icons are hidden from assistive technology.
- **Announcements.** Wrap the summary in a list with `trace({ announce: true })` to announce each step's change of status through a polite live region.
- **Keyboard.** Each summary and step with detail is a native button: Tab reaches it, Enter and Space open and close it. A link step is a native link. Plain lines aren't tab stops.
- **Without JavaScript.** The rows show their first state, and their buttons do nothing.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `ChainOfThought` (AI SDK Elements, a Trace with a TraceCollapsible) | `ChainOfThought` | The open state follows `status` until the reader chooses, as upstream's `open ?? running` |
| `ChainOfThoughtHeader` | `ChainOfThoughtHeader` | Its icon follows the status unless you pass one |
| `ChainOfThoughtContent` | `ChainOfThoughtContent` | Always kept in the document, as the page's `keepMounted` asks |
| `ChainOfThoughtStep` with `status` `active`, `pending`, `complete` | `ChainOfThoughtStep` with Trace's `running`, `pending`, or none | The page's mapping; adds `error` and `href` for the page's failed and link steps |
| `ChainOfThoughtSearchResults`, `ChainOfThoughtSearchResult` | Same | A wrapping row and a `secondary` Badge |
| `ChainOfThoughtImage` | Same | A `figure` with a `figcaption` |
| `useChat`, tool parts and `useState` | Your data, `status` and `onOpenChange` | No AI SDK: pass the steps you have |
| `lucide-react` icons | `icons.tsx` and `Spinner` | Drawn for RemixCN |
| `chain-of-thought-demo` | `ChainOfThoughtDemo` | Played from a script; the question is plain text instead of a Bubble |

## Examples

| Export | What it shows |
| --- | --- |
| `ChainOfThoughtFinished` | Done and open, with a log, search results, a link, files and a chart |
| `ChainOfThoughtCollapsed` | Done and closed |
| `ChainOfThoughtInProgress` | Open while it runs: one step done, one running, one not started |
| `ChainOfThoughtFailed` | A failed step, and a summary that says so |
| `ChainOfThoughtEmpty` | Started, with no steps yet: a line with nothing to open |
| `ChainOfThoughtDemo` | A run played from a script, with Run and Run again |
| `ChainOfThoughtPreview` | The client entry behind them, from plain JSON seed props |

## Accessibility checks

Automated in Chromium, Firefox and WebKit (`test/thinking.test.e2e.ts`): each named state, the summary and its steps with Enter, Space and the pointer, Tab past the results to the link step, a step's state kept while the summary is closed, the open state while it runs and after the reader closes it, the first state through hydration and without JavaScript, axe-core's WCAG 2.2 A and AA rules in both color schemes, right-to-left text, and a 320px window with text at 200%.
