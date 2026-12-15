import * as examples from '../../../../../registry/examples/reasoning.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

/** A complete client entry, which test/cli.test.ts compiles and renders in a clean app. */
export const usage = `// npx shadcn@latest add @remixcn/reasoning installs it in your components directory.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { reasoning, ReasoningLine } from '#remixcn/components/reasoning.tsx'
import { collapsible, onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'

interface ThinkingProps {
  text: string
  streaming: boolean
  seconds?: number
}

export const Thinking = clientEntry(import.meta.url, function Thinking(handle: Handle<ThinkingProps>) {
  // The reader's choice. Until they make one, the row is open while it streams.
  let choice: boolean | undefined
  let streaming = false
  // A listener around the row may still cancel the change, so the choice counts once the dispatch is over.
  let onChoice = onCollapsibleChange((event) => {
    queueMicrotask(() => {
      if (event.defaultPrevented) return
      choice = event.open
      void handle.update()
    })
  })

  return () => {
    let { text, seconds } = handle.props
    // A new stream starts with the row following it again.
    if (handle.props.streaming && !streaming) choice = undefined
    streaming = handle.props.streaming

    let line = <ReasoningLine streaming={streaming} seconds={seconds} />
    if (!text) return <div mix={reasoning({ streaming })}>{line}</div>

    return (
      <collapsible.Context open={choice ?? streaming}>
        <div mix={reasoning({ streaming })}>
          <button mix={[reasoning.trigger({ streaming, seconds }), collapsible.trigger(), onChoice]}>{line}</button>
          <div mix={[reasoning.content(), collapsible.panel()]}>{text}</div>
        </div>
      </collapsible.Context>
    )
  }
})`

export const page = componentPage({
  name: 'reasoning',
  keywords: ['thinking', 'thought', 'duration', 'stream', 'trace', 'ai'],
  usage,
  usageNotes: () => (
    <P>
      The model's thinking as one row of a <A to="docs/components/trace/">Trace</A>: “Thinking” while it streams, then
      “Thought” with the time it took. You render the elements: <Code>reasoning</Code>'s mixins give them their look and
      status, <Code>ReasoningLine</Code> draws the line, and <A to="docs/components/collapsible/">Collapsible</A>'s open
      and close the text. Each open and close is an <Code>onCollapsibleChange()</Code> event that bubbles, and that you
      may cancel. The AI SDK doesn't time reasoning, so measure it on the server and pass <Code>seconds</Code>.
    </P>
  ),
  examples: {
    module: examples,
    // Every example that shows a panel, now or after its run; Empty has none.
    alignStart: ['ReasoningDemo', 'ReasoningFinished', 'ReasoningInProgress', 'ReasoningCollapsed'],
    only: ['ReasoningDemo', 'ReasoningFinished', 'ReasoningInProgress', 'ReasoningCollapsed', 'ReasoningEmpty'],
    titles: { ReasoningDemo: 'Demo' },
  },
  keyboard: [
    ['Tab', 'Reaches the row once it has text.'],
    ['Enter, Space', 'Open or close the row.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The row is a native button with <Code>aria-expanded</Code>, named by its line.
      </li>
      <li>
        While it streams, the title shimmers and hidden words say “(in progress)”. Reduced motion stops the spinner and
        the shimmer. With <Code>announce</Code>, a polite live region reads the change once it's done.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The row shows its first state. A closed row's text stays in the page, hidden, and its button does nothing until
      your entry runs.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        In the examples, the row is open while <Code>streaming</Code> and closes once it ends. Once the reader opens or
        closes it, their choice wins until the next stream starts.
      </li>
      <li>While there's no text, the row is a plain line that says “Thinking”, not a button.</li>
      <li>
        The text keeps its line breaks and renders as text. Render Markdown yourself if you need it, inside the element
        with <Code>reasoning.content()</Code>.
      </li>
    </List>
  ),
  replaces: [['@ai-sdk/react', 'Your client entry, which passes each part’s text, `streaming` and `seconds`.']],
  related: ['trace', 'chain-of-thought', 'collapsible'],
})
