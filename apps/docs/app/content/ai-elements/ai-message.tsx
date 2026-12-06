import * as examples from '../../../../../registry/examples/ai-message.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'ai-message',
  title: 'Message',
  keywords: ['ai message', 'message', 'reply', 'copy', 'retry', 'rating', 'feedback', 'edit', 'stream', 'chat', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/ai-message installs it in your components directory.
import { AiMessage } from '#remixcn/components/ai-message.tsx'

{messages.map((message) => (
  <AiMessage
    key={message.id}
    messageId={message.id}
    from={message.role}
    text={textOf(message)}
    streaming={status === 'streaming' && message === messages.at(-1)}
    onRate={(rating, id) => saveFeedback(id, rating)}
    onRetry={(id) => regenerate({ messageId: id })}
  />
))}`,
  usageNotes: () => (
    <>
      <P>
        The AI Elements Message pattern: one turn of a conversation, the person's question or the agent's reply, with
        Copy, Edit, Good response, Bad response and Retry. It builds on the base{' '}
        <A to="docs/components/message/">Message component</A>, so it installs as <Code>ai-message</Code> and its parts
        start with <Code>AiMessage</Code>, and both fit in one app. Render it inside your client entry, where it can
        call you back. An action shows when you pass its callback.
      </P>
      <P>
        Without children, the message shows its <Code>text</Code>: paragraphs, and fenced code in a{' '}
        <A to="docs/components/code-block/">Code Block</A>. Every character renders as text. Pass children to render the
        reply yourself, such as from Markdown.
      </P>
    </>
  ),
  examples: {
    module: examples,
    only: ['AiMessageDemo', 'AiMessageCustomContent'],
    titles: { AiMessageDemo: 'Demo', AiMessageCustomContent: 'Custom content' },
  },
  keyboard: [
    ['Tab', 'Reaches each action, and each Code Block’s copy button.'],
    ['Enter, Space', 'Run the action. Good and Bad response toggle.'],
  ],
  accessibility: () => (
    <List>
      <li>
        Each action is a ghost icon button named by its label, with a tooltip that shows the label on hover and keyboard
        focus. The ratings toggle with <Code>aria-pressed</Code>.
      </li>
      <li>
        While it streams, the reply is <Code>aria-busy="true"</Code>, and the ratings and Retry stay focusable but do
        nothing, so focus never falls to the page.
      </li>
      <li>Copy says “Copied” in a status, or says when the browser refuses.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The text and code render on the server. The actions stay disabled until the component runs in the browser inside
      your client entry, so the server's HTML never shows a button that does nothing.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        A new chunk updates the same message: its rating, its copy feedback and the focus on its actions stay. Key each
        message by its id.
      </li>
      <li>
        While a fence is still open, the code runs to the end of the text, so a streaming reply shows its code as it
        arrives.
      </li>
      <li>
        <Code>{'<script>'}</Code> in a reply shows as written. Only fenced code is read as Markdown.
      </li>
    </List>
  ),
  related: ['message', 'bubble', 'code-block', 'chat'],
})
