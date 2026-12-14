import * as examples from '../../../../../registry/examples/message-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'message',
  keywords: ['chat', 'conversation', 'avatar', 'reply', 'thread', 'row'],
  usage: `import { avatar } from '#remixcn/ui/avatar.tsx'
import { bubble } from '#remixcn/ui/bubble.tsx'
import { message } from '#remixcn/ui/message.tsx'

<div mix={message({ from: 'assistant' })}>
  <div mix={message.avatar()}>
    <span mix={avatar()}>
      <span mix={avatar.fallback()}>OL</span>
    </span>
  </div>
  <div mix={message.content()}>
    <div mix={message.header()}>Olivia</div>
    <div mix={bubble({ variant: 'secondary' })}>
      <div mix={bubble.content()}>How can I help you today?</div>
    </div>
    <div mix={message.footer()}>Delivered</div>
  </div>
</div>`,
  usageNotes: () => (
    <P>
      A message is one row of a conversation on your own elements: an avatar beside a header, the message surface, and a
      footer, at the start, or at the end with <Code>{"from: 'user'"}</Code>. Group rows by sender with{' '}
      <Code>message.group()</Code>. Put a <A to="docs/components/bubble/">Bubble</A>, an{' '}
      <A to="docs/components/attachment/">Attachment</A> or your own content in <Code>message.content()</Code>, and
      scroll a long thread with the <A to="docs/components/message-scroller/">Message Scroller</A>.
    </P>
  ),
  examples: { fill: true, module: examples },
  keyboard: [['Tab', 'Reaches the actions in a footer, such as Copy and feedback.']],
  accessibility: () => (
    <List>
      <li>
        Message is a layout. Give the conversation its own semantics, such as a list or a log, and name each sender in
        text: an avatar alone isn't a name.
      </li>
      <li>
        Say a delivery status in words, such as “Failed to send”, not only with a color. The Actions example puts it in
        a status, so a change is announced.
      </li>
      <li>
        Feedback buttons are toggles with <Code>aria-pressed</Code>. Copy shows Copied only after the clipboard
        confirms.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The mixins are markup and styles: no script needed. In a client entry, <Code>message()</Code> also lines the
      avatar up with a footer that wraps. Actions in the footer run once your client entry does.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Show a step that runs with a marker that has <Code>role="status"</Code>, then the reply, as the Status example
        does.
      </li>
      <li>
        Text from other people or a model is data: Remix escapes it, so markup in it shows as text, as the Untrusted
        example shows.
      </li>
    </List>
  ),
  related: ['ai-message', 'bubble', 'marker', 'message-scroller', 'avatar'],
})
