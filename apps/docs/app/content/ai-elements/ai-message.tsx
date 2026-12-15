import * as examples from '../../../../../registry/examples/ai-message.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

/** A complete client entry, which test/cli.test.ts compiles and renders in a clean app. */
export const usage = `// npx shadcn@latest add @remixcn/ai-message installs it in your components directory.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import {
  aiMessage,
  AiMessageText,
  onAiMessageEdit,
  onAiMessageRate,
  onAiMessageRetry,
  PencilIcon,
  RetryIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
} from '#remixcn/components/ai-message.tsx'
import { bubble } from '#remixcn/ui/bubble.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { message } from '#remixcn/ui/message.tsx'

interface ThreadProps {
  question: { id: string; text: string }
  reply: { id: string; text: string }
  /** Whether the reply is still arriving. */
  streaming?: boolean
}

export const Thread = clientEntry(import.meta.url, function Thread(handle: Handle<ThreadProps>) {
  let status = ''
  let show = (next: string) => {
    status = next
    void handle.update()
  }

  return () => {
    let { question, reply, streaming } = handle.props
    let action = button({ variant: 'ghost', size: 'icon-sm' })

    return (
      <div
        mix={[
          // Put event.text back in your field.
          onAiMessageEdit((event) => show(\`Edit \${event.messageId}\`)),
          // Save event.rating: 'up', 'down' or null.
          onAiMessageRate((event) => show(\`Rated \${event.messageId}: \${event.rating ?? 'none'}\`)),
          // Answer again, such as with the AI SDK's regenerate({ messageId: event.messageId }).
          onAiMessageRetry((event) => show(\`Retry \${event.messageId}\`)),
        ]}
      >
        <aiMessage.Context key={question.id} messageId={question.id} text={question.text}>
          <div mix={message({ from: 'user' })}>
            <div mix={aiMessage.content()}>
              <div mix={bubble({ align: 'end', variant: 'muted' })}>
                <div mix={[bubble.content(), aiMessage.text()]}>{question.text}</div>
              </div>
              <div mix={aiMessage.actions()}>
                <button aria-label="Edit" mix={[action, aiMessage.edit()]}>
                  <PencilIcon />
                </button>
              </div>
            </div>
          </div>
        </aiMessage.Context>
        <aiMessage.Context key={reply.id} messageId={reply.id} text={reply.text} streaming={streaming}>
          <div mix={message({ from: 'assistant' })}>
            <div mix={aiMessage.content()}>
              <div mix={aiMessage.body()}>
                <AiMessageText text={reply.text} />
              </div>
              <div mix={aiMessage.actions()}>
                <button aria-label="Copy" mix={[action, aiMessage.copy()]} />
                <button aria-label="Good response" mix={[action, aiMessage.rate('up')]}>
                  <ThumbsUpIcon />
                </button>
                <button aria-label="Bad response" mix={[action, aiMessage.rate('down')]}>
                  <ThumbsDownIcon />
                </button>
                <button aria-label="Retry" mix={[action, aiMessage.retry()]}>
                  <RetryIcon />
                </button>
              </div>
            </div>
          </div>
        </aiMessage.Context>
        <p role="status">{status}</p>
      </div>
    )
  }
})`

export const page = componentPage({
  name: 'ai-message',
  title: 'Message',
  keywords: ['ai message', 'message', 'reply', 'copy', 'retry', 'rating', 'feedback', 'edit', 'stream', 'chat', 'ai'],
  usage,
  usageNotes: () => (
    <>
      <P>
        The AI Elements Message pattern: one turn of a conversation, the person's question or the agent's reply, with
        Copy, Edit, Good response, Bad response and Retry. You render the elements, with the base{' '}
        <A to="docs/components/message/">Message</A> and <A to="docs/components/bubble/">Bubble</A>, and{' '}
        <Code>aiMessage</Code>'s mixins turn your buttons into the actions. <Code>aiMessage.Context</Code> holds what
        they share: the message's id and text, whether it streams, and its rating. The pattern installs as{' '}
        <Code>ai-message</Code>, so both fit in one app.
      </P>
      <P>
        Edit, the ratings and Retry announce events that bubble, so one <Code>onAiMessageEdit()</Code>,{' '}
        <Code>onAiMessageRate()</Code> and <Code>onAiMessageRetry()</Code> on the thread hear every message, and each
        event names its <Code>messageId</Code>. Add <A to="docs/components/tooltip/">Tooltip</A>'s{' '}
        <Code>{'tooltip.trigger({ describe: false })'}</Code> to a button to show its name on hover and focus, as the
        demo does.
      </P>
      <P>
        <Code>AiMessageText</Code> shows plain text: paragraphs, and fenced code in a{' '}
        <A to="docs/components/code-block/">Code Block</A>. Every character renders as text. Put your own elements in{' '}
        <Code>aiMessage.body()</Code> instead to render the reply yourself, such as from Markdown.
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
        Name each icon button with <Code>aria-label</Code>. In the demo, a tooltip shows that name on hover and keyboard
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
      The text and code render on the server. The actions stay disabled until your client entry runs in the browser, so
      the server's HTML never shows a button that does nothing.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        A new chunk updates the same message: its rating, its copy feedback and the focus on its actions stay. Key each{' '}
        <Code>aiMessage.Context</Code> by its message's id.
      </li>
      <li>
        Pass <Code>rating</Code> to hold the rating yourself, and update it from the event. Without it, the message
        keeps the rating, and <Code>event.preventDefault()</Code> keeps the current one.
      </li>
      <li>
        Retry clears the rating the message keeps and Copy's result, since a new reply follows. Disable it, such as
        while another reply streams, and it stays focusable but does nothing.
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
  related: ['message', 'bubble', 'code-block', 'tooltip', 'chat'],
})
