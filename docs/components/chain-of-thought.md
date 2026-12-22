# Chain of Thought

A summary row, such as "Researched in 3 steps", that opens into the steps an agent took. Each step is a line, a link, or a row that opens its detail, such as search results, a log or a chart. It's an AI Elements pattern: you render the elements, and `chainOfThought`'s mixins, with [Trace](trace.md)'s and Collapsible's roles, give them their look and behavior.

- Source: `registry/examples/chain-of-thought.tsx`, which exposes `chainOfThought` and `chainOfThoughtStatusWords()` from `registry/lib/chain-of-thought-mixins.ts`. Needs `registry/ui/trace.tsx`, `collapsible.tsx`, `badge.tsx`, `code-block.tsx`, `spinner.tsx` and `button.tsx`, and `registry/lib/icons.tsx` and `styles.ts`.
- Run the examples with `bun run thinking-examples`.
- Upstream: the AI Elements [Chain of Thought page](https://ui.shadcn.com/docs/ai-elements/base/chain-of-thought), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/chain-of-thought.mdx) and [demo](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/chain-of-thought-demo.tsx).

## Usage

```tsx
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { chainOfThought, chainOfThoughtStatusWords } from '#remixcn/components/chain-of-thought.tsx'
import type { ChainOfThoughtStatus } from '#remixcn/components/chain-of-thought.tsx'
import { collapsible, onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

interface ResearchProps {
  running: boolean
  steps: { id: string; label: string; status: ChainOfThoughtStatus }[]
}

export const Research = clientEntry(import.meta.url, function Research(handle: Handle<ResearchProps>) {
  // The reader's choice. Until they make one, the summary is open while it runs.
  let choice: boolean | undefined
  let onChoice = onCollapsibleChange((event) => {
    // Listeners around the summary hear the event next and may still cancel it.
    queueMicrotask(() => {
      if (event.defaultPrevented) return
      choice = event.open
      void handle.update()
    })
  })

  return () => {
    let { running, steps } = handle.props

    return (
      <collapsible.Context open={choice ?? running}>
        <div mix={chainOfThought({ status: running ? 'running' : 'done', announce: true })}>
          <button mix={[chainOfThought.header(), collapsible.trigger(), onChoice]}>
            {running ? 'Researching' : `Researched in ${steps.length} steps`}
          </button>
          <ol mix={[chainOfThought.content(), collapsible.panel()]}>
            {steps.map(({ id, label, status }) => (
              <li key={id} mix={chainOfThought.step({ status })}>
                <span mix={trace.line()}>
                  <span mix={trace.title()}>{label}</span>
                  <span mix={trace.status()}>{chainOfThoughtStatusWords(status)}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </collapsible.Context>
    )
  }
})
```

Before the script runs, and on a page that only renders on the server, the parts show the state they start in.

## Roles

| Export | What it is |
| --- | --- |
| `chainOfThought({ status, announce })` | The summary row, on the element around its button and steps, in a `collapsible.Context`. Its line takes the status; `announce` reads each change through a polite live region |
| `chainOfThought.header()` | The summary's `<button>`, beside `collapsible.trigger()`, with Trace's chevron. It holds text or a `trace.line()` |
| `chainOfThought.content()` | The steps, on an `<ol>` beside `collapsible.panel()`, which stays in the document while closed |
| `chainOfThought.step({ status })` | One step, on an `<li>`: a `trace.line()`, an `<a>` around one, or a `collapsible.Context` with a `trace.trigger()` and a `trace.content()` |
| `chainOfThought.searchResults()`, `searchResult({ variant })` | A wrapping row, and a Badge in it, secondary by default |
| `chainOfThought.image()`, `imageFrame()`, `imageCaption()` | A `<figure>`, the muted frame around its `<img>` or `<svg>`, and its `<figcaption>` |
| `chainOfThoughtStatusWords(status)` | The hidden words for `trace.status()`, such as " (failed)", and none once it's done |
| `ChainOfThoughtStatusIcon` | A spinner, an alert, an empty circle or a check for a `status` |
| `ChainOfThoughtStatus` | `'running' \| 'error' \| 'pending' \| 'done'`. Leaving it out means done |

Write each label in the tense of its status: "Searching the web" while it runs, "Searched the web" once it's done, "Failed to search the web" when it failed.

## Behavior

- **Open state.** The `collapsible.Context` holds it: pass `defaultOpen`, or `open` and update it from `onCollapsibleChange()`. The examples pass `open={choice ?? running}`, as upstream does, so the summary opens while it runs and closes when the run ends, unless the reader chose. They forget the choice when the next run starts.
- **Events.** Each open and close is a `CollapsibleChangeEvent`, which bubbles and can be canceled. While you own `open`, apply the change in a microtask and only if it isn't `defaultPrevented`, as the usage does, so a listener around the summary can still veto it. It replaces `onOpenChange`. A step's change bubbles through the summary too, so listen on the summary's button to hear only its own.
- **Nothing to open.** While there are no steps, render the summary's line without a button, as the Empty example does.
- **Steps keep their state.** The steps stay in the document, hidden, while the summary is closed, so a step the reader opened is still open when the summary opens again.
- **Status.** A status on the summary or a step colors its line, as `trace({ status })` does, and shimmers its `trace.title()` while it runs. A mixin can't add text, so render the words with `trace.status()`. Icons are hidden from assistive technology.
- **Announcements.** `chainOfThought({ announce: true })` reads each change of status, the summary's and its steps', through one polite live region. It reads the row's `trace.line()` or its button's text.
- **Keyboard.** Each summary and step with detail is a native button: Tab reaches it, Enter and Space open and close it. A link step is a native link. Plain lines aren't tab stops.
- **Without JavaScript.** The rows show their first state, and their buttons do nothing. Link steps work, and a closed summary's steps are in the HTML, hidden.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `ChainOfThought` (AI SDK Elements, a Trace with a TraceCollapsible) | `chainOfThought()` in a `collapsible.Context` | The caller holds the open state, as upstream's `open ?? running` |
| `ChainOfThoughtHeader` | `chainOfThought.header()` beside `collapsible.trigger()` | On your own `<button>` |
| `ChainOfThoughtContent` | `chainOfThought.content()` beside `collapsible.panel()` | Always kept in the document, as the page's `keepMounted` asks. The panel is the list, without a Trace inside it |
| `ChainOfThoughtStep` with `status` `active`, `pending`, `complete` | `chainOfThought.step()` with `running`, `pending`, `done` | Adds `error` for the page's failed steps. A link step is your own `<a>` |
| `ChainOfThoughtSearchResults`, `ChainOfThoughtSearchResult` | `chainOfThought.searchResults()`, `searchResult()` | A wrapping row and a `secondary` Badge |
| `ChainOfThoughtImage` | `chainOfThought.image()`, `imageFrame()`, `imageCaption()` | On a `<figure>`, its frame and its `<figcaption>` |
| `useChat`, tool parts and `useState` | Your data, `status` and `onCollapsibleChange()` | No AI SDK: pass the steps you have |
| `lucide-react` icons | `icons.tsx` and `Spinner` | Lucide's paths, and one of its own |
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

`registry/lib/chain-of-thought-mixins.test.browser.tsx` mounts each mixin on plain elements. Automated in Chromium, Firefox and WebKit (`test/thinking.test.e2e.ts`): each named state, the summary and its steps with Enter, Space and the pointer, Tab past the results to the link step, a step's state kept while the summary is closed, the open state while it runs and after the reader closes it, the first state through hydration and without JavaScript, axe-core's WCAG 2.2 A and AA rules in both color schemes, right-to-left text, and a 320px window with text at 200%.
