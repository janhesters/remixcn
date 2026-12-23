# Message

One row of a conversation: an avatar beside a header, the message surface, and a footer, at the start or the end.

- Source: `registry/ui/message.tsx`, which exposes `registry/lib/message-mixins.ts`. Needs `registry/lib/theme.css`.
- Examples: `registry/examples/message-example.tsx`. Run them with `bun run conversation-examples`.
- Upstream: shadcn/ui [`message.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/message.tsx) and its [docs](https://ui.shadcn.com/docs/components/base/message).

## Usage

```tsx
import { avatar } from '#remixcn/ui/avatar.tsx'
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
</div>
```

## API

Each part is a mixin for the element you render. It adds its look and `data-slot`, unless your element names its own slot, and keeps every attribute, role and mixin of yours; a `css()` mixed in after it wins.

| Mixin | On | Notes |
| --- | --- | --- |
| `message(options?)` | A `<div>`, or an `<li>` or `<article>` | `from`: `'assistant'` (default), any other sender at the start, or `'user'`, the person reading, at the end, with the avatar and every part of its content. Renders `data-from` and `data-align`. No role. In the browser, it measures its own footer, so the avatar lines up with the bubble however many rows the footer wraps onto |
| `message.group()` | A `<div>` | Stacks consecutive messages from one sender |
| `message.avatar()` | A `<div>` | At the bottom of the row, beside the bubble when a footer follows it. Leave it empty on the earlier messages of a group |
| `message.content()` | A `<div>` | Holds the header, the bubbles or attachments, and the footer |
| `message.header()` | A `<div>` | A line above, such as the sender and the time. Wraps |
| `message.footer()` | A `<div>` | A line below, such as a status and actions. Ends at the end of a user message. Wraps |

`messageSenders` lists the senders.

## Composition

- **Semantics.** Message is a layout. Give the conversation its own semantics, such as a list (`role="list"` on the group, `role="listitem"` on each message) or a log, and name each sender in text: an avatar alone isn't a name.
- **Status in text.** Say a delivery status in words, such as "Delivered" or "Failed to send", with an icon where it helps, not only with a color. The Actions example puts it in a status, so a change is announced.
- **Actions.** Put Copy, feedback and Retry in the footer, each with a name. Copy is a `<button>` with Code Block's `codeBlock.copy(text)`, which shows Copied only after the clipboard confirms and says when the browser refuses. Feedback buttons are toggles with `aria-pressed`.
- **Running replies.** Show a step that runs with `marker()` on an element with `role="status"`, then the reply, as the Status example does.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `MessageGroup`, `Message`, `MessageAvatar`, `MessageContent`, `MessageHeader`, `MessageFooter`, components | `message.group()`, `message()` and its other roles, mixins on the elements you render | Same data slots |
| `align="end"` | `from: 'user'` | Names the sender, as AI Elements' `from` does, and still renders `data-align` |
| `data-[align=end]:flex-row-reverse` | Same | Mirrors in right-to-left text |
| Content `*:data-slot:self-end` in an end row | Same | Bubble agrees from its own rule |
| Avatar `-translate-y-8` when the message has a footer anywhere | Lifted by the height of the message's own footer and the gap above it, which `message()` measures in the browser and measures again when either changes; 2rem before that and without JavaScript | A footer that wraps onto several rows, as on a narrow screen with large text, keeps the avatar beside the bubble. A nested message's footer doesn't move it |
| Header and footer `px-0` when the message has any `data-variant="ghost"` | Only next to a ghost Bubble | A ghost button in the footer used to remove the padding too |
| Header and footer on one line | They wrap | So a long name or several actions fit a narrow screen |
| `wrap-break-word` | `overflow-wrap: anywhere` | |
| Docs: the demo, Avatar, Group, Header and Footer, Actions, Attachment, in that order and with the same text | `MessageDemo`, `MessageWithAvatar`, `MessageGroupExample`, `MessageHeaderFooter`, `MessageActions`, `MessageAttachment` (#254) | Plus `MessageDefault`, `MessageGroupChat`, `MessageStatus`, `MessageUntrusted` and `MessageRtl`. Avatars and the workspace image are invented inline SVG drawings, not photos. Copy, Like, Dislike and Retry work: Copy says Copied or Couldn't copy, Like and Dislike are toggles, and Retry sends again |
| Examples: the AI SDK message parts | Not ported | The examples use invented messages, no model SDK |

## Accessibility checks

Automated: names and text escape on the server; copy confirms or reports a refusal in a status; feedback toggles report `aria-pressed`, and each instance keeps its own state; a failed send says so in text with an icon and announces Retry's result; header and footer text reach 4.5:1 in both themes with more contrast; avatars line up with the bubble above a footer of any height, also when it wraps at 320px with text at 200%, and mirror in right-to-left text; the page passes axe-core's WCAG 2.2 A and AA rules and fits 320px with text at 200%. This isn't an accessibility certification.

Manual gaps: reading order and announcements of a whole conversation were not checked with a screen reader.
