import * as examples from '../../../../../registry/examples/test-results.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'test-results',
  keywords: ['tests', 'suites', 'failed', 'passed', 'skipped', 'ci', 'trace', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/test-results installs it in your components directory.
import { TestResults } from '#remixcn/components/test-results.tsx'
import type { TestSuiteResult } from '#remixcn/components/test-results.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

let suites: TestSuiteResult[] = [
  { name: 'cart.test.ts', tests: [{ name: 'adds an item', status: 'passed' }] },
]

<div mix={trace({ announce: true })}>
  <TestResults command="pnpm test checkout" running={running} suites={running ? undefined : suites} />
</div>`,
  usageNotes: () => (
    <P>
      A test run an agent started, as one row of a <A to="docs/components/trace/">Trace</A> from its start to its
      results: “Running pnpm test”, then “Ran 5 tests, 1 failed”, opening into a row per file and a row per failure with
      its error. <Code>summarizeTestResults()</Code> gives the state, the status and the title.
    </P>
  ),
  examples: {
    module: examples,
    alignStart: true,
    only: ['TestResultsDemo', 'TestResultsSuites', 'TestResultsStates'],
    titles: { TestResultsDemo: 'Demo', TestResultsSuites: 'Suites', TestResultsStates: 'States' },
  },
  keyboard: [
    ['Tab', 'Reaches the run, each file, each failure and its error, which scrolls by keyboard.'],
    ['Enter, Space', 'Open or close a row.'],
  ],
  accessibility: () => (
    <List>
      <li>Each row's trigger is a native button named by its title, and failures say so in words, not only in red.</li>
      <li>
        The run stays one row, so an announcing Trace reads the change from running to its results. Errors render as
        text in a focusable Code Block.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      Before your entry runs, and on a page that renders only on the server, the rows show their first state as text,
      with a failed run and its failing files open.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        A run that failed opens by itself, unless the reader opened or closed it during that run. A file with a failure
        starts open.
      </li>
      <li>
        No tests says “Found no tests for …”, and a run that couldn't start shows its <Code>error</Code>, open.
      </li>
      <li>A skipped test's title starts with “Skipped”.</li>
    </List>
  ),
  replaces: [
    ['ai', 'Your own data: the suites and their tests.'],
    ['@ai-sdk/react', 'Your client entry, which passes the results once the run ends.'],
    ['lucide-react', 'Icons drawn on RemixCN’s 24 by 24 grid.'],
  ],
  related: ['trace', 'terminal', 'code-block', 'collapsible'],
})
