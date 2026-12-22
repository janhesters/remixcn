import * as examples from '../../../../../registry/examples/chat.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

/** A complete client entry, which test/cli.test.ts compiles and renders in a clean app. */
export const usage = `// npx shadcn@latest add @remixcn/chat installs it in your components directory.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { chat, ChatMessages, onChatSend, onChatStop, StopIcon } from '#remixcn/components/chat.tsx'
import type { ChatMessage, ChatStatus } from '#remixcn/components/chat.tsx'
import { ArrowUpIcon } from '#remixcn/components/model-selector.tsx'
import { promptInput } from '#remixcn/components/prompt-input.tsx'
import { ArrowDownIcon } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'
import { messageScroller } from '#remixcn/ui/message-scroller.tsx'

// Chat fills its parent, so give the parent a height.
export const Conversation = clientEntry(
  import.meta.url,
  function Conversation(handle: Handle<{ messages: ChatMessage[] }>) {
    let messages = handle.props.messages
    let status: ChatStatus = 'ready'

    return () => (
      <chat.Context status={status}>
        <div
          mix={[
            chat(),
            // Send event.text and event.files, such as with the AI SDK's sendMessage(), and keep its messages and status.
            onChatSend((event) => {
              event.preventDefault()
              event.clear()
              messages = [...messages, { id: crypto.randomUUID(), role: 'user', text: event.text }]
              status = 'submitted'
              void handle.update()
            }),
            onChatStop(() => {
              status = 'ready'
              void handle.update()
            }),
          ]}
        >
          <div mix={chat.thread()}>
            <messageScroller.Context autoScroll>
              <div mix={messageScroller.root()}>
                <div aria-label="Messages" mix={messageScroller.viewport()}>
                  <div mix={[messageScroller.content(), chat.transcript()]}>
                    <ChatMessages messages={messages} status={status} retry={false} />
                  </div>
                </div>
                <button
                  aria-label="Scroll to the latest message"
                  mix={[button({ variant: 'secondary', size: 'icon-sm' }), messageScroller.toBottom()]}
                >
                  <ArrowDownIcon />
                </button>
              </div>
            </messageScroller.Context>
          </div>
          <div mix={chat.composer()}>
            <promptInput.Context>
              <form method="post" action="/chat" mix={promptInput()}>
                <div mix={inputGroup()}>
                  <textarea
                    name="text"
                    aria-label="Message"
                    mix={[inputGroup.control(), promptInput.textarea(), chat.field()]}
                  />
                  <div mix={inputGroup.addon({ align: 'block-end' })}>
                    <div mix={promptInput.tools()}>
                      {status === 'submitted' || status === 'streaming' ? (
                        <button
                          aria-label="Stop"
                          mix={[inputGroup.button({ size: 'icon-sm', variant: 'outline' }), chat.stop()]}
                        >
                          <StopIcon />
                        </button>
                      ) : null}
                    </div>
                    <button
                      type="submit"
                      aria-label="Send"
                      mix={[
                        inputGroup.button({ size: 'icon-sm', variant: 'default' }),
                        promptInput.submit(),
                        chat.send(),
                      ]}
                    >
                      <ArrowUpIcon />
                    </button>
                  </div>
                </div>
              </form>
            </promptInput.Context>
            <p mix={chat.notice('The agent is still answering. Stop it, or send once it ends.')} />
          </div>
        </div>
      </chat.Context>
    )
  },
)`

export const page = componentPage({
  name: 'chat',
  keywords: ['conversation', 'assistant', 'chatbot', 'stream', 'transcript', 'useChat', 'ai'],
  usage,
  usageNotes: () => (
    <>
      <P>
        A whole conversation on the elements you render: a{' '}
        <A to="docs/components/message-scroller/">Message Scroller</A> of{' '}
        <A to="docs/ai-elements/ai-message/">AI Messages</A>, <A to="docs/ai-elements/suggestion/">Suggestions</A> and a{' '}
        <A to="docs/ai-elements/prompt-input/">Prompt Input</A> with Stop, inside a <Code>chat.Context</Code> that holds
        the status. <Code>ChatMessages</Code> renders the turns from your messages. Chat fills its parent, so give the
        parent a height.
      </P>
      <P>
        Chat holds no conversation of its own. Keep the messages and the status, and update them as the reply arrives:
        append the question, set <Code>submitted</Code>, append the reply with a stable <Code>id</Code>, grow its{' '}
        <Code>text</Code> while <Code>streaming</Code>, then set <Code>ready</Code>. Its parts announce bubbling events
        in place of callbacks, so one listener on the element with <Code>chat()</Code> hears them all:{' '}
        <Code>onChatSend()</Code> for a message or a suggestion, <Code>onChatStop()</Code>, and AI Message's{' '}
        <Code>onAiMessageRetry()</Code>, <Code>onAiMessageRate()</Code> and <Code>onAiMessageEdit()</Code>.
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
        The transcript is a scroll area you name, such as Messages, around a log that <Code>chat.transcript()</Code>{' '}
        marks <Code>aria-busy</Code> while a reply streams, so screen readers wait for it to settle.
      </li>
      <li>
        While the agent answers, <Code>chat.send()</Code> turns Send off, as in AI Elements' Chat, and Stop sits beside
        it. Enter keeps the text, and <Code>chat.notice()</Code> says to stop the agent or wait. The field stays
        enabled, so focus never drops.
      </li>
      <li>Edit puts the question back in the field and focuses it.</li>
    </List>
  ),
  forms: () => (
    <P>
      The field is Prompt Input's native form. With an <Code>action</Code>, it posts the text and files there before the
      script runs and without JavaScript, and once it runs, whenever no listener cancels the field's{' '}
      <Code>ChatSendEvent</Code>. A picked suggestion only announces the event, so it never posts once the script runs,
      and the draft stays.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      The saved messages render on the server, and the field posts to its form's <Code>action</Code>. The actions,
      suggestions and Stop wait for your client entry.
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
        While the agent answers, <Code>chat()</Code> holds every send, suggestion and Retry, so none starts beside a
        running reply. Their events reach no listener inside its element and no bubbling listener on it or around it.
        Only a capture listener on that element or around it still sees them.
      </li>
      <li>A picked suggestion goes alone, with the form's other controls, such as the model; the draft stays.</li>
    </List>
  ),
  replaces: [
    ['ai', 'Your `ChatMessage` data and status, the AI SDK’s statuses by name.'],
    [
      '@ai-sdk/react',
      'Your client entry, which keeps the messages and listens with `onChatSend()` and `onChatStop()`.',
    ],
    ['lucide-react', 'The icons RemixCN draws itself, such as `StopIcon` and `ChatEmptyIcon`.'],
    ['motion', 'Message Scroller’s native scrolling and CSS transitions.'],
  ],
  related: ['message-scroller', 'ai-message', 'prompt-input', 'suggestion'],
})
