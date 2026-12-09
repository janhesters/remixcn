# Checkpoint

An AI Elements pattern: a point in the conversation you can return to. It is a separator [Marker](marker.md) after a turn, with its label and a Restore button. Restore keeps that turn and drops every message after it.

- Source: `registry/examples/checkpoint.tsx`, a pattern that installs in your components directory. Needs `registry/ui/marker.tsx`, `button.tsx`, `message.tsx` and `bubble.tsx`, and `registry/lib/icons.tsx` and `styles.ts`. Message and Bubble are for the demo.
- Run the examples with `bun run turn-examples` (http://localhost:4524/).
- Upstream: shadcn/ui's [Checkpoint page](https://ui.shadcn.com/docs/ai-elements/base/checkpoint), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/checkpoint.mdx) and its demo in `apps/v4/examples/base/checkpoint-demo.tsx`.

## Usage

Render it after the turn, inside your client entry, where it can call you back:

```tsx
// npx shadcn@latest add @remixcn/checkpoint installs it in your components directory.
import { Checkpoint } from './checkpoint.tsx'

<Checkpoint
  messageId={message.id}
  label={part.data.label}
  canRestore={index < messages.length - 1}
  onRestore={(id) => {
    let index = messages.findIndex((message) => message.id === id)
    setMessages(messages.slice(0, index + 1))
  }}
/>
```

Restore shows only while you pass `onRestore`, also with `canRestore`, so it never offers a press that restores nothing. Set `canRestore={false}` on the latest turn, which nothing follows, and Restore hides.

## API

### `Checkpoint`

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `messageId` | `string` | required | The turn it follows. `onRestore` gets it back |
| `label` | `string` | required | What the conversation had reached, such as "Button renamed" |
| `onRestore` | `(messageId: string) => void` | | Shows Restore, and is called when the person presses it |
| `canRestore` | `boolean` | `true` | Whether there is anything to restore. Restore still needs `onRestore` |
| `icon` | `RemixNode` | a bookmark | The icon before the label |
| `labels` | `Partial<CheckpointLabels>` | `checkpointLabels` | The button's text, its name, and the restored status |
| `mix` | `MixValue` | | Mixins for the Marker |

`CheckpointLabels` holds `restore` ("Restore"), `restoreTo(label)` ("Restore to Button renamed") and `restored(label)` ("Restored to Button renamed").

## How it runs

Restore stays disabled until the component runs in the browser inside your client entry, so server HTML never shows a button that does nothing. `CheckpointDemo` is a client entry without props: it plays a scripted conversation from timers, and Continue sends the next message again.

## Differences from shadcn

- shadcn's page composes Marker and Button in place. RemixCN ships them as the `Checkpoint` part with the turn's id and a callback, and adds AI SDK Elements' icon.
- When Restore had focus and goes away, focus moves to the checkpoint, and a status says it restored.
- The demo keeps Continue in place, disabled but focusable, while a reply streams and once the script ends, where shadcn hides it: removing the focused button would drop keyboard focus to the page.
- The demo plays from timers instead of `useChat` and a scripted transport.

## Accessibility

- Restore is named after its checkpoint, such as "Restore to Button renamed", so a list of checkpoints reads apart.
- The checkpoint takes focus with `tabindex="-1"` only when Restore goes away with focus, and a hidden `role="status"` says "Restored to Button renamed".
- The separator lines are borders, which forced colors keep, and a long label wraps between them.
