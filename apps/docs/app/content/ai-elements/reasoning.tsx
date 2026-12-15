import * as examples from '../../../../../registry/examples/reasoning.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'reasoning',
  keywords: ['thinking', 'thought', 'duration', 'stream', 'trace', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/reasoning installs it in your components directory.
import { Reasoning, ReasoningContent, ReasoningTrigger } from '#remixcn/components/reasoning.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

<div mix={trace()}>
  {parts.map((part, index) => (
    <Reasoning key={index} streaming={part.streaming} duration={part.seconds}>
      <ReasoningTrigger />
      <ReasoningContent>{part.text}</ReasoningContent>
    </Reasoning>
  ))}
</div>`,
  usageNotes: () => (
    <P>
      The model's thinking as one row of a <A to="docs/components/trace/">Trace</A>: “Thinking” while it streams, then
      “Thought” with the time it took. Give each reasoning part its own <Code>Reasoning</Code> in the same Trace. The AI
      SDK doesn't time reasoning, so measure it on the server and pass <Code>duration</Code> in seconds.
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
        The row is a native button with <Code>aria-expanded</Code>, named by its title.
      </li>
      <li>
        While it streams, the title shimmers and hidden words say “(in progress)”. Reduced motion stops the spinner and
        the shimmer.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>The row shows its first state, with its text, and its button does nothing until your entry runs.</P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Left alone, the row is open while <Code>streaming</Code> and closes once it ends. Once the reader opens or
        closes it, their choice wins until the next stream starts.
      </li>
      <li>While there's no text, the row is a plain line that says “Thinking”, not a button.</li>
      <li>
        The text keeps its line breaks and renders as text. Render Markdown yourself if you need it, as children of{' '}
        <Code>ReasoningContent</Code>.
      </li>
    </List>
  ),
  replaces: [['@ai-sdk/react', 'Your client entry, which passes each part’s text, `streaming` and `duration`.']],
  related: ['trace', 'chain-of-thought', 'collapsible'],
})
