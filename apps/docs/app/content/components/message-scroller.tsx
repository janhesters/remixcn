import * as examples from '../../../../../registry/examples/message-scroller-example.tsx'
import { Toaster } from '../../../../../registry/ui/sonner.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'message-scroller',
  keywords: ['chat', 'transcript', 'thread', 'scroll', 'streaming', 'auto scroll', 'conversation', 'log'],
  usage: `import { css } from 'remix/component'
import { ArrowDownIcon } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { messageScroller } from '#remixcn/ui/message-scroller.tsx'

<div mix={css({ height: '32rem' })}>
  <messageScroller.Context autoScroll>
    <div mix={messageScroller.root()}>
      <div mix={messageScroller.viewport()}>
        <div mix={messageScroller.content()}>
          {messages.map((message) => (
            <div
              key={message.id}
              mix={messageScroller.item({ messageId: message.id, scrollAnchor: message.role === 'user' })}
            >
              <YourMessage message={message} />
            </div>
          ))}
        </div>
      </div>
      <button mix={[button({ variant: 'secondary', size: 'icon-sm' }), messageScroller.toBottom()]}>
        <ArrowDownIcon />
      </button>
    </div>
  </messageScroller.Context>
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
        You render each element and mix in its role. <Code>messageScroller.Context</Code> holds the scroll state the
        parts share and renders nothing of its own. <Code>messageScroller.viewport()</Code> makes your element the
        native scroll container, <Code>messageScroller.content()</Code> the log of rows, and{' '}
        <Code>messageScroller.item()</Code> each row; mark the row that starts a turn, usually your own message, with{' '}
        <Code>scrollAnchor</Code>. <Code>messageScroller.toBottom()</Code> and <Code>messageScroller.toTop()</Code> turn
        your button into a jump that shows only while there's somewhere to go. The root fills its parent, so give the
        parent a height. Without a root, give the element around the viewport a height and{' '}
        <Code>position: relative</Code>. Following uses the shared <Code>scroll-follow.ts</Code> helper, so{' '}
        <Code>onScrollFollowChange()</Code> on the viewport hears each change and may cancel it. Upstream's hooks become{' '}
        <Code>getMessageScroller(handle)</Code>, <Code>watchMessageScrollerScrollable(handle)</Code> and{' '}
        <Code>watchMessageScrollerVisibility(handle)</Code>, for any component inside the Context.
      </P>
    </>
  ),
  examples: { fill: true, module: examples },
  extras: () => <Toaster position="top-center" />,
  keyboard: [
    ['Tab', 'Reaches the viewport, a labelled region with a focus ring, and the jump button when it shows.'],
    ['Arrow keys, Page Up, Page Down, Home, End', 'Scroll the focused viewport natively.'],
    ['Arrow Up, Page Up, Home', 'Pause following, since they scroll toward older messages.'],
    ['Enter on the jump button', 'Scrolls to the end, resumes following, and moves focus to the viewport.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The content is a <Code>log</Code>. In the browser, one live region reads each new row once, not every streamed
        word. Set <Code>aria-busy="true"</Code> on the content while a reply streams, and it's read once it's whole,
        also when a retry writes it into the same row again. Your own <Code>aria-live</Code> on the content turns that
        off.
      </li>
      <li>Words in a jump button name it. With only an arrow, it's named “Scroll to end” or “Scroll to start”.</li>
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
        With <Code>autoScroll</Code>, scrolling toward older messages with the wheel, touch, the keys or the scrollbar
        pauses following, also while a reply streams. Reaching the end again, the end button, or{' '}
        <Code>scrollToEnd()</Code> resumes it.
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
      'Mixins for your own elements, with the primitive’s rules and numbers, and helpers that take your `handle` in place of its hooks.',
    ],
  ],
  related: ['message', 'scroll-area', 'marker'],
})
