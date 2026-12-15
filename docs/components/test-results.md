# Test Results

A test run an agent starts, as a Trace row. The line counts what passed and failed. Open it for a row per suite, a line per test, and each failure's error. There's no new component: the recipe composes Trace and Code Block, as shadcn's page does.

- Source: `registry/examples/test-results.tsx`, an AI Elements pattern that installs as a recipe. Needs `registry/ui/trace.tsx`, `code-block.tsx`, `collapsible.tsx` and `button.tsx`, and `registry/lib/icons.tsx`.
- Run the examples with `bun run terminal-examples` (http://localhost:4433/), which serves Terminal and Test Results together.
- Upstream: shadcn/ui's [Test Results page](https://ui.shadcn.com/docs/ai-elements/base/test-results), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/test-results.mdx), and the `test-results-demo` and `test-results-suites` examples.

## Usage

```tsx
// npx shadcn@latest add @remixcn/test-results installs it in your components directory.
import { trace } from './ui/trace.tsx'
import { TestResults } from './test-results.tsx'
import type { TestSuiteResult } from './test-results.tsx'

let suites: TestSuiteResult[] = [
  { name: 'cart.test.ts', tests: [{ name: 'adds an item', status: 'passed' }] },
  { name: 'payment.test.ts', tests: [{ name: 'retries a declined card', status: 'failed', error: 'Expected 2 charge attempts, received 1' }] },
]

<div mix={trace({ announce: true })}>
  <TestResults command="pnpm test checkout" running={running} suites={running ? undefined : suites} />
</div>
```

The parts run in the browser inside your client entry. Before that, and on a page that renders only on the server, they show their first state as text.

```text
collapsible.Context > <div>: the run (data-test-results: the state)
├── trace.trigger() > trace.line(): "Ran 4 tests, 1 failed"
└── trace.content()
    └── trace()
        └── TestSuite: a row per file, open when a test failed
            └── trace()
                ├── TestCase: trace.line() for a passed or skipped test
                └── TestCase: a row for a failure, with its error in a CodeBlock
```

## States

`summarizeTestResults(run)` gives the state, the Trace status, the title and the counts:

| The run | `state` | `status` | Title | Detail |
| --- | --- | --- | --- | --- |
| Runs | `running` | `running` | Running pnpm test | Waiting for results |
| Every test passed or was skipped | `passed` | none | Ran 3 tests, 1 skipped | The suites |
| A test failed | `failed` | `error` | Ran 5 tests, 1 failed | The suites, open |
| No tests | `empty` | none | Found no tests for pnpm test | No tests matched |
| Couldn't run (`error`), or no suites | `error` | `error` | Failed to run pnpm test | The error, open |

The run stays one row from its start to its results, so its line stays in place and an announcing Trace reads the change. Titles that count failures add no hidden "failed"; a failed test's line does.

## Parts

| Export | Props | |
| --- | --- | --- |
| `TestResults` | `command`, `suites`, `running`, `error`, `open`, `defaultOpen`, `onOpenChange` | The run. Opens by itself when it failed, unless the reader opened or closed it during that run. `id` and `disabled` reach the row's `collapsible.Context`, and other props its `<div>`. An `onCollapsibleChange()` listener that calls `preventDefault()`, in `mix` or on any ancestor, keeps it as it is, without calling `onOpenChange` |
| `TestSuite` | `suite`, `defaultOpen` (whether a test failed) | A file's tests. Keeps its tests' rows while it's closed |
| `TestCase` | `test`, `defaultOpen` (true) | A test. A failure with an `error` is a row; a skipped test's title starts with "Skipped" |
| `countTests`, `formatTestCounts` | | "14 tests, 2 failed, 1 skipped", leaving out zeros |

Types: `TestCaseResult` (`name`, `status`: `passed`, `failed` or `skipped`, `error`), `TestSuiteResult` (`name`, `tests`), `TestRun`, `TestRunSummary`.

### The examples

| Export | What it shows | Props |
| --- | --- | --- |
| `TestResultsDemo` | shadcn's demo: the checkout tests with one failure. Replay runs them again | `delay`: milliseconds the tests run, 1500 |
| `TestResultsSuites` | Three suites, two failures and a skipped test | |
| `TestResultsStates` | Passed, running, no tests found, and couldn't run | |

## Source and behavior map

| shadcn | RemixCN |
| --- | --- |
| A TraceCollapsible for the run and each suite, `defaultOpen` on failures, `keepMounted` contents | `TestResults` and `TestSuite`, the same, with closed contents always kept in the document |
| `TestRow`: a failed test as a row with its error, a skipped one titled "Skipped …" | `TestCase` |
| `countTests` and `formatCounts` | `countTests` and `formatTestCounts`, with "1 test" in the singular |
| While running, a line; after, a new row | One row throughout, so an announcing list reads the change, and a reader's choice holds until the next run |
| lucide's FlaskConical, FileCode, Check, X and CircleDashed | Icons drawn on RemixCN's 24 by 24 grid |

AI SDK Elements' durations, progress bar and per-suite stats aren't ported, as shadcn's page leaves them out.

## Accessibility checks

- Each row's trigger is a native button named by its title, so Enter and Space open it, and failures say so in words, not only in red.
- Errors render as text in a focusable Code Block that scrolls past 16rem.
- `test/terminal.test.e2e.ts` checks keyboard use, the announced results, the server HTML with and without JavaScript, axe's WCAG 2.2 A and AA rules in both themes, and reflow at 320px with text at 200%.
