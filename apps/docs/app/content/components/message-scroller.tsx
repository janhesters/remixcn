import * as examples from '../../../../../registry/examples/message-scroller-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'message-scroller',
  keywords: ['chat', 'transcript', 'thread', 'scroll', 'streaming', 'auto scroll', 'conversation', 'log'],
  usage: `import { css } from 'remix/component'
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from '#remixcn/ui/message-scroller.tsx'

<div mix={css({ height: '32rem' })}>
  <MessageScrollerProvider autoScroll>
    <MessageScroller>
      <MessageScrollerViewport>
        <MessageScrollerContent>
          {messages.map((message) => (
            <MessageScrollerItem key={message.id} messageId={message.id} scrollAnchor={message.role === 'user'}>
              <YourMessage message={message} />
            </MessageScrollerItem>
          ))}
        </MessageScrollerContent>
      </MessageScrollerViewport>
      <MessageScrollerButton />
    </MessageScroller>
  </MessageScrollerProvider>
</div>`,
  usageNotes: () => (
    <>
      <P>
        A chat transcript in a native scroll container. It opens a saved thread at the end or at its last question,
        follows a streamed reply only while you stay at the end, starts a new turn near the top with a peek of the
        message before it, and keeps the message you're reading in place when content changes. Messages are your data:
        the scroller fetches nothing and connects to no AI.
      </P>
      <P>
        The frame fills its parent, so give the parent a height. Wrap every row in a <Code>MessageScrollerItem</Code>,
        and mark the row that starts a turn, usually your own message, with <Code>scrollAnchor</Code>. Upstream's hooks
        become <Code>getMessageScroller(handle)</Code>, <Code>watchMessageScrollerScrollable(handle)</Code> and{' '}
        <Code>watchMessageScrollerVisibility(handle)</Code>, for any component inside the provider.
      </P>
    </>
  ),
  examples: {
    // Base UI's order, for the demos it shows too.
    order: ['MessageScrollerOpeningPosition', 'MessageScrollerLoadHistory', 'MessageScrollerCommands'],
    fill: true,
    module: examples,
  },
  keyboard: [
    ['Tab', 'Reaches the viewport, a labelled region with a focus ring, and the jump button when it shows.'],
    ['Arrow keys, Page Up, Page Down, Home, End', 'Scroll the focused viewport natively, and pause following.'],
    ['Enter on the jump button', 'Scrolls to the end, resumes following, and moves focus to the viewport.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The content is a <Code>log</Code> that announces new rows, not every streamed word. Pass{' '}
        <Code>aria-busy="true"</Code> on the content while a reply streams if announcements should wait for the whole
        message.
      </li>
      <li>
        The scroller never moves focus while it scrolls, so following never takes focus from a composer. A jump button
        moves focus to the viewport, since the button goes away once it arrives.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      Every message is on the page, and the keyboard, the wheel and touch scroll it; it shows the start, since the
      server can't scroll. The jump buttons stay hidden. With scripting, a transcript that opens at the end stays hidden
      until the browser has scrolled it, and shows at the start after two seconds if its script never loads.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        With <Code>autoScroll</Code>, the wheel, touch, the scroll keys and the scrollbar pause following, also while a
        reply streams. The end button, or <Code>scrollToEnd()</Code>, resumes it.
      </li>
      <li>
        Rows added above the first message, such as from a “load earlier” row, keep the message you're reading in place,
        and so do images and rows above it that change size.
      </li>
      <li>
        Key rows by their message and give message rows a stable <Code>messageId</Code>, so{' '}
        <Code>scrollToMessage()</Code> finds them.
      </li>
    </List>
  ),
  replaces: [
    [
      '@shadcn/react',
      'The scroller’s own parts, with the primitive’s rules and numbers, and helpers that take your `handle` in place of its hooks.',
    ],
  ],
  related: ['message', 'scroll-area', 'marker'],
})
