# Checkpoint

An AI Elements pattern: a point in the conversation you can return to. It is a separator [Marker](marker.md) after a turn, with its label and a Restore button. Restore keeps that turn and drops every message after it.

- Source: `registry/examples/checkpoint.tsx`, a pattern that installs in your components directory. It exposes `checkpoint` and its event from `registry/lib/checkpoint-mixins.tsx`. Needs `registry/ui/marker.tsx`, `button.tsx`, `message.tsx` and `bubble.tsx`, and `registry/lib/icons.tsx`. Message and Bubble are for the demo.
- Run the examples with `bun run turn-examples` (http://localhost:4524/).
- Upstream: shadcn/ui's [Checkpoint page](https://ui.shadcn.com/docs/ai-elements/base/checkpoint), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/checkpoint.mdx) and its demo in `apps/v4/examples/base/checkpoint-demo.tsx`.

## Usage

```tsx
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { BookmarkIcon, checkpoint, onCheckpointRestore } from '#remixcn/components/checkpoint.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { marker } from '#remixcn/ui/marker.tsx'

interface Turn {
  id: string
  text: string
  /** What the conversation had reached after this turn, such as "Button renamed". */
  label: string
}

export const Turns = clientEntry(import.meta.url, function Turns(handle: Handle<{ turns: Turn[] }>) {
  let turns = handle.props.turns

  // Keep the turn and drop every one after it, such as with the AI SDK's setMessages.
  let restore = (id: string) => {
    turns = turns.slice(0, turns.findIndex((turn) => turn.id === id) + 1)
    void handle.update()
  }

  return () => (
    <div mix={onCheckpointRestore((event) => restore(event.messageId))}>
      {turns.map((turn, index) => [
        <p key={turn.id}>{turn.text}</p>,
        <checkpoint.Context key={`${turn.id}-checkpoint`}>
          <div mix={checkpoint.root()}>
            <span mix={checkpoint.content()}>
              <span mix={marker.icon()}>
                <BookmarkIcon />
              </span>
              {turn.label}
              {index < turns.length - 1 ? (
                <button
                  aria-label={`Restore to ${turn.label}`}
                  mix={[button({ variant: 'outline', size: 'xs' }), checkpoint.restore(turn.id)]}
                >
                  Restore
                </button>
              ) : null}
              <span mix={checkpoint.status(`Restored to ${turn.label}`)} />
            </span>
          </div>
        </checkpoint.Context>,
      ])}
    </div>
  )
})
```

You render every element after the turn, inside your client entry. `checkpoint.Context` holds what one checkpoint's parts share, and renders nothing: key it by its message's id.

Render Restore only while something follows the turn, so it never offers a press that restores nothing. A press announces an event, and nothing changes until you drop the later messages. Restore then leaves, and the checkpoint takes its focus and says it restored.

## API

| Mixin | Element | What it does |
| --- | --- | --- |
| `checkpoint.root()` | `<div>` | A separator Marker. It takes the focus of a pressed Restore that leaves |
| `checkpoint.content()` | `<span>` | Marker's content with room for an icon, the label and the button |
| `checkpoint.restore(messageId)` | `<button>` | Announces `CheckpointRestoreEvent` with the id. Add its look with `button()`, and name it with `aria-label` |
| `checkpoint.status(text)` | an empty `<span>` | A hidden `role="status"` that says `text` once the conversation went back here, until something follows again |
| `onCheckpointRestore(listener)` | the checkpoint, or the whole thread | Hears the event, whose `messageId` names the turn to keep |

`checkpoint.root()` and `checkpoint.status()` need a `checkpoint.Context`. `checkpoint.restore()` also works in a plain `marker()`: it then only announces the event, and where focus goes afterwards is yours.

`CheckpointRestoreEvent` bubbles. Cancel it with `event.preventDefault()` when you don't restore, and the checkpoint neither takes focus nor says it did. `BookmarkIcon` is the demo's icon.

## How it runs

Restore stays disabled until your client entry runs in the browser, so server HTML never shows a button that does nothing. `CheckpointDemo` is a client entry without props: it plays a scripted conversation from timers, and Continue sends the next message again.

Take `checkpoint.status()` off an element that stays, and the words it said go with it, while your own content in the element stays. Put it back, and it says the checkpoint's current state again.

## Differences from shadcn

- shadcn's page composes Marker and Button in place. So do you, with mixins that add the event with the turn's id, the focus and the status, and with AI SDK Elements' icon.
- When Restore had focus and goes away, focus moves to the checkpoint, and a status says it restored.
- The demo keeps Continue in place, disabled but focusable, while a reply streams and once the script ends, where shadcn hides it: removing the focused button would drop keyboard focus to the page.
- The demo plays from timers instead of `useChat` and a scripted transport.

## Accessibility

- Name Restore after its checkpoint, such as "Restore to Button renamed", so a list of checkpoints reads apart.
- The checkpoint takes focus with `tabindex="-1"` only when a pressed Restore goes away with focus, and a hidden `role="status"` says "Restored to Button renamed".
- The separator lines are borders, which forced colors keep, and a long label wraps between them.
