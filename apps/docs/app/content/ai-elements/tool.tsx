import * as examples from '../../../../../registry/examples/tool.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

/** A complete client entry, which test/cli.test.ts compiles and renders in a clean app. */
export const usage = `// npx shadcn@latest add @remixcn/tool installs it in your components directory.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { tool, toolDetail, ToolLine, toolView } from '#remixcn/components/tool.tsx'
import type { ToolPart } from '#remixcn/components/tool.tsx'
import { codeBlock, CodeBlockContent } from '#remixcn/ui/code-block.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

interface ToolCallsProps {
  calls: ToolPart[]
  /** Whether the chat still streams the message. */
  streaming: boolean
}

export const ToolCalls = clientEntry(import.meta.url, function ToolCalls(handle: Handle<ToolCallsProps>) {
  return () => {
    let { calls, streaming } = handle.props

    return (
      <div mix={trace({ announce: true })}>
        {calls.map((part) => {
          let { input, result, failed } = toolDetail(part, toolView(part, { streaming }))
          let state = { state: part.state, approved: part.approved, streaming }
          let line = <ToolLine key={part.id} part={part} streaming={streaming} />
          if (input === undefined && result === undefined) return line

          return (
            <collapsible.Context key={part.id}>
              <div mix={trace()}>
                <button mix={[tool.trigger(state), collapsible.trigger()]}>{line}</button>
                <div mix={[tool.content(), collapsible.panel()]}>
                  {input === undefined ? null : (
                    <div mix={tool.code()}>
                      <div mix={codeBlock.header()}>
                        <span mix={codeBlock.title()}>Input</span>
                      </div>
                      <CodeBlockContent wrap mix={tool.text()}>
                        {input}
                      </CodeBlockContent>
                    </div>
                  )}
                  {result === undefined ? null : (
                    <div mix={tool.code({ failed })}>
                      <div mix={codeBlock.header()}>
                        <span mix={codeBlock.title()}>{failed ? 'Error' : 'Output'}</span>
                      </div>
                      <CodeBlockContent wrap mix={tool.text()}>
                        {result}
                      </CodeBlockContent>
                    </div>
                  )}
                </div>
              </div>
            </collapsible.Context>
          )
        })}
      </div>
    )
  }
})`

export const page = componentPage({
  name: 'tool',
  keywords: ['tool call', 'command', 'input', 'output', 'approval', 'agent', 'trace', 'mixin', 'ai'],
  usage,
  usageNotes: () => (
    <>
      <P>
        A tool call as a row of a <A to="docs/components/trace/">Trace</A>: a line while there's nothing to show, and a
        row that opens its input and its result or error, each in a small Code Block, once there is.
      </P>
      <P>
        You render the elements: <Code>tool.trigger({'{ state }'})</Code> gives the call's button its state and status,{' '}
        <Code>ToolLine</Code> draws its line with <Code>tool.line({'{ state }'})</Code>, and{' '}
        <A to="docs/components/collapsible/">Collapsible</A>'s mixins open and close its detail. Each open and close is
        a <Code>CollapsibleChangeEvent</Code> that bubbles and that you may cancel, which{' '}
        <Code>onCollapsibleChange()</Code> listens to.
      </P>
      <P>
        The mixins read no AI SDK types. Map each tool part to a <Code>ToolPart</Code>: its id, its state, the action in
        a few words, and its input, output or error as text. <Code>toolView()</Code> maps each state to the row's status
        and title, such as “Running”, “Waiting for approval to run” or “Failed to run”, and <Code>toolDetail()</Code> to
        the text its detail holds.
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
        A row is a native button with <Code>aria-expanded</Code>, named by its line's title and status, such as “Failed
        to run pnpm --version (failed)”. A plain line is text, not a tab stop.
      </li>
      <li>
        <Code>{'<div mix={trace({ announce: true })}>'}</Code> around the rows reads each finished call once. Give the
        input from the start, so the row keeps its button while it runs, and pass the new state to{' '}
        <Code>tool.trigger()</Code> and the line, so they keep their nodes. A trigger with text of its own reads its
        change itself.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      Rows render on the server as they start. A closed row's detail stays in the page, hidden, and its button does
      nothing until your client entry runs.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        A call that waits for approval is a pending line; show a <A to="docs/ai-elements/confirmation/">Confirmation</A>{' '}
        for it. A tool that runs in the browser waits with <Code>waiting</Code> instead of failing once the chat stops.
      </li>
      <li>
        Input, output and errors render as text, never as markup. Put your own failure in the detail in place of the
        error's block, such as a <A to="docs/ai-elements/stack-trace/">Stack Trace</A> detail; the row keeps its button,
        focus and open state.
      </li>
    </List>
  ),
  replaces: [
    ['ai', 'Your `ToolPart` data, mapped from the AI SDK’s tool parts.'],
    ['@ai-sdk/react', 'Your client entry, which passes each call and `streaming`.'],
    ['lucide-react', 'The terminal icon `ToolIcon`, and the icons in `registry/lib/icons.tsx`.'],
  ],
  related: ['trace', 'collapsible', 'code-block', 'confirmation', 'stack-trace'],
})
