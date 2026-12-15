import * as examples from '../../../../../registry/examples/terminal.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'terminal',
  keywords: ['command', 'shell', 'output', 'exit code', 'stream', 'logs', 'trace', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/terminal installs it in your components directory.
import { Terminal } from '#remixcn/components/terminal.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

<div mix={trace({ announce: true })}>
  {commands.map((command) => (
    <Terminal
      key={command.id}
      command={command.line}
      output={command.output}
      running={command.running}
      exitCode={command.exitCode}
      error={command.toolError}
    />
  ))}
</div>`,
  usageNotes: () => (
    <P>
      A command an agent ran, as a row of a <A to="docs/components/trace/">Trace</A> that opens its output. Pass the
      whole output so far on each render, inside your client entry. <Code>summarizeTerminal()</Code> gives the title
      from the state: “Running pnpm build”, “Ran pnpm build”, “pnpm lint exited with code 1” or “Failed to run pnpm”.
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
      Before your entry runs, and on a page that renders only on the server, each row shows its first state as text,
      with its output when it starts open.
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
        The row opens with the first output and stays as the reader leaves it; a new run starts from{' '}
        <Code>defaultOpen</Code> again.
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
