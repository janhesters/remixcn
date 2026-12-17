import * as examples from '../../../../../registry/examples/terminal.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

/** A complete client entry, which test/cli.test.ts compiles and renders in a clean app. */
export const usage = `// npx shadcn@latest add @remixcn/terminal installs it in your components directory.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { summarizeTerminal, terminal, TerminalIcon } from '#remixcn/components/terminal.tsx'
import type { TerminalRun } from '#remixcn/components/terminal.tsx'
import { codeBlock, CodeBlockContent } from '#remixcn/ui/code-block.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { trace, traceStatusWords } from '#remixcn/ui/trace.tsx'

export const Commands = clientEntry(import.meta.url, function Commands(handle: Handle<{ runs: TerminalRun[] }>) {
  return () => (
    <div mix={trace({ announce: true })}>
      {handle.props.runs.map((run) => {
        let { status, title } = summarizeTerminal(run)
        let output = run.error ?? run.output ?? ''

        return (
          <collapsible.Context key={run.command} defaultOpen={run.running || run.exitCode !== 0}>
            <button mix={[terminal.trigger(run), collapsible.trigger()]}>
              <span mix={trace.icon()}>
                <TerminalIcon />
              </span>
              <span mix={trace.title()}>{title}</span>
              {run.error === undefined ? <span mix={trace.status()}>{traceStatusWords(status)}</span> : null}
            </button>
            <div mix={[trace.content(), collapsible.panel()]}>
              {output === '' ? (
                <p mix={terminal.empty()}>{run.running ? 'Waiting for output' : 'No output'}</p>
              ) : (
                <div mix={codeBlock({ size: 'sm' })}>
                  <CodeBlockContent wrap mix={terminal.output({ running: run.running })}>
                    {output}
                  </CodeBlockContent>
                </div>
              )}
            </div>
          </collapsible.Context>
        )
      })}
    </div>
  )
})`

export const page = componentPage({
  name: 'terminal',
  keywords: ['command', 'shell', 'output', 'exit code', 'stream', 'logs', 'trace', 'ai'],
  usage,
  usageNotes: () => (
    <P>
      A command an agent ran, as a row of a <A to="docs/components/trace/">Trace</A> that opens its output. You render
      the row's button and its output's <Code>{'<pre>'}</Code> in a <Code>collapsible.Context</Code>, and{' '}
      <Code>terminal</Code>'s mixins give them their look: <Code>terminal.trigger()</Code> colors and announces the
      command's state, and <Code>terminal.output()</Code> follows new lines. <Code>summarizeTerminal()</Code> gives the
      title from the state: “Running pnpm build”, “Ran pnpm build”, “pnpm lint exited with code 1” or “Failed to run
      pnpm”. Each open or close is an <Code>onCollapsibleChange()</Code> event that bubbles from the button, in place of{' '}
      <Code>onOpenChange</Code>.
    </P>
  ),
  examples: {
    module: examples,
    alignStart: true,
    only: ['TerminalDemo', 'TerminalError', 'TerminalStates'],
    titles: { TerminalDemo: 'Demo', TerminalError: 'Exit code', TerminalStates: 'States' },
  },
  keyboard: [
    ['Tab', 'Reaches each row, then its output, which scrolls by keyboard.'],
    ['Enter, Space', 'Open or close a row.'],
    ['Arrow Up, Page Up, Home in the output', 'Scroll back, which stops following new lines until you reach the end.'],
  ],
  accessibility: () => (
    <List>
      <li>The trigger is a native button named by its title and status, so the status never rests on color.</li>
      <li>
        In an announcing Trace, each change of state is read once, such as “Ran pnpm build”. The streamed output isn't a
        live region, so screen readers aren't flooded.
      </li>
      <li>The output is a focusable, left-to-right region, also on right-to-left pages.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders each row's button and its output in the HTML: an open row's output reads before your entry
      runs, and a closed row's stays in the page, hidden, until it runs.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        The output starts at its newest line and follows each new one while the reader is at the end. Once they scroll
        back, with the wheel, touch or the keyboard, it stays where they are.
      </li>
      <li>
        A command that couldn't run shows the tool's error in place of the output. Without output, there's text, not an
        empty box.
      </li>
      <li>
        Keep the row's <Code>open</Code> in your state to open it with the first output, as the demo does, and follow
        the reader with <Code>onCollapsibleChange()</Code>. A listener that calls <Code>preventDefault()</Code> keeps it
        as it is.
      </li>
    </List>
  ),
  replaces: [
    ['ai', 'Your own data: the command, its output and its exit code.'],
    ['@ai-sdk/react', 'Your client entry, which passes the output it holds as it streams.'],
    ['lucide-react', 'An icon drawn on RemixCN’s 24 by 24 grid.'],
  ],
  related: ['trace', 'test-results', 'tool', 'code-block'],
})
