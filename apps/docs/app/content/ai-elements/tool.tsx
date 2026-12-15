import * as examples from '../../../../../registry/examples/tool.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'tool',
  keywords: ['tool call', 'command', 'input', 'output', 'approval', 'agent', 'trace', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/tool installs it in your components directory.
import { Tool } from '#remixcn/components/tool.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

<div mix={trace({ announce: true })}>
  {calls.map((part) => (
    <Tool key={part.id} part={part} streaming={streaming} />
  ))}
</div>`,
  usageNotes: () => (
    <>
      <P>
        A tool call as a row of a <A to="docs/components/trace/">Trace</A>: a line while there's nothing to show, and a
        row that opens its input and its result or error, each in a small Code Block, once there is.
      </P>
      <P>
        <Code>Tool</Code> reads no AI SDK types. Map each tool part to a <Code>ToolPart</Code>: its id, its state, the
        action in a few words, and its input, output or error as text. <Code>toolView()</Code> maps each state to the
        row's status and title, such as “Running”, “Waiting for approval to run” or “Failed to run”.
      </P>
    </>
  ),
  examples: {
    module: examples,
    alignStart: true,
    only: ['ToolDemo', 'ToolStates', 'ToolInputOutput'],
    titles: { ToolDemo: 'Demo', ToolStates: 'States', ToolInputOutput: 'Input and output' },
  },
  keyboard: [
    ['Tab', 'Reaches each row with something to show, and each Code Block, which scrolls by keyboard.'],
    ['Enter, Space', 'Open or close a row.'],
  ],
  accessibility: () => (
    <List>
      <li>
        A row is a native button with <Code>aria-expanded</Code>, named by its title and status, such as “Failed to run
        pnpm --version (failed)”. A plain line is text, not a tab stop.
      </li>
      <li>
        <Code>{'<div mix={trace({ announce: true })}>'}</Code> reads each finished call once. Give the input from the
        start, so the row keeps its shape while it runs.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      Rows render on the server as they start. A row opens once the browser runs it inside your client entry; before
      that, its button does nothing.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        A call that waits for approval is a pending line; show a <A to="docs/ai-elements/confirmation/">Confirmation</A>{' '}
        for it. A tool that runs in the browser waits with <Code>waiting</Code> instead of failing once the chat stops.
      </li>
      <li>
        Input, output and errors render as text, never as markup. Pass <Code>error</Code>, such as a{' '}
        <A to="docs/ai-elements/stack-trace/">Stack Trace</A> detail, to show a failure your way; the row keeps its
        button, focus and open state.
      </li>
    </List>
  ),
  replaces: [
    ['ai', 'Your `ToolPart` data, mapped from the AI SDK’s tool parts.'],
    ['@ai-sdk/react', 'Your client entry, which passes each call and `streaming`.'],
    ['lucide-react', 'The terminal icon `ToolIcon`, and the icons in `registry/lib/icons.tsx`.'],
  ],
  related: ['trace', 'code-block', 'confirmation', 'stack-trace'],
})
