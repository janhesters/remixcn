import * as examples from '../../../../../registry/examples/chat.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'chat',
  keywords: ['conversation', 'assistant', 'chatbot', 'stream', 'transcript', 'useChat', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/chat installs it in your components directory.
import { Chat } from '#remixcn/components/chat.tsx'

<div style="height: 36rem">
  <Chat
    messages={messages}
    status={status}
    suggestions={['Fix the failing build']}
    onSend={({ text, files }) => send(text, files)}
    onStop={() => controller.abort()}
    onRetry={(id) => retry(id)}
  />
</div>`,
  usageNotes: () => (
    <>
      <P>
        A whole conversation: a <A to="docs/components/message-scroller/">Message Scroller</A> of{' '}
        <A to="docs/ai-elements/ai-message/">AI Messages</A>, <A to="docs/ai-elements/suggestion/">Suggestions</A> while
        it's empty, and a <A to="docs/ai-elements/prompt-input/">Prompt Input</A> with Stop. Chat fills its parent, so
        give the parent a height.
      </P>
      <P>
        Chat holds no conversation of its own. Keep the messages and the status, and update them as the reply arrives:
        append the question, set <Code>submitted</Code>, append the reply with a stable <Code>id</Code>, grow its{' '}
        <Code>text</Code> while <Code>streaming</Code>, then set <Code>ready</Code>. It runs inside your client entry,
        which passes the callbacks.
      </P>
    </>
  ),
  examples: {
    module: examples,
    only: ['ChatDemo'],
    titles: { ChatDemo: 'Demo' },
  },
  keyboard: [
    ['Enter', 'Sends. Shift+Enter adds a new line.'],
    ['Tab', 'Reaches the messages’ actions, the jump button, the suggestions, the field, Stop and Send.'],
    ['Enter, Space on Stop', 'Ends the reply, and focus moves to the field.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The transcript is a scroll area named Messages around a log that's <Code>aria-busy</Code> while a reply streams,
        so screen readers wait for it to settle.
      </li>
      <li>
        While the agent answers, Send is off, as in AI Elements' Chat, and Stop sits beside it. Enter keeps the text,
        and a polite status says to stop the agent or wait. The field stays enabled, so focus never drops.
      </li>
      <li>Edit puts the question back in the field and focuses it.</li>
    </List>
  ),
  forms: () => (
    <P>
      The field is Prompt Input's native form. With <Code>action</Code>, it posts the text and files there before the
      script runs and without JavaScript.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      The saved messages render on the server, and the field posts to its <Code>action</Code> when you give one. The
      actions, suggestions and Send wait for your client entry.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Each question is the scroll anchor of its turn, so a sent question moves near the top and the reply grows under
        it. Once the reader scrolls back, the transcript keeps their place, and the jump button takes them to the end.
      </li>
      <li>
        A reply stopped before its first chunk keeps its row, empty and marked Stopped, so Retry answers the same turn.
        It offers Retry alone, since it has nothing to copy or rate.
      </li>
      <li>
        While the agent answers, every reply's Retry waits, focusable, so a retry never starts beside a running reply.
      </li>
      <li>Without messages, an Empty state and the suggestions take the transcript's place.</li>
    </List>
  ),
  replaces: [
    ['ai', 'Your `ChatMessage` data and status, the AI SDK’s statuses by name.'],
    ['@ai-sdk/react', 'Your client entry, which keeps the messages and passes `onSend`, `onStop` and `onRetry`.'],
    ['lucide-react', 'The icons RemixCN draws itself, such as `StopIcon` and `ChatEmptyIcon`.'],
    ['motion', 'Message Scroller’s native scrolling and CSS transitions.'],
  ],
  related: ['message-scroller', 'ai-message', 'prompt-input', 'suggestion'],
})
