import * as examples from '../../../../../registry/examples/checkpoint.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

/** A complete client entry, which test/cli.test.ts compiles and renders in a clean app. */
export const usage = `// npx shadcn@latest add @remixcn/checkpoint installs it in your components directory.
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
        <checkpoint.Context key={\`\${turn.id}-checkpoint\`}>
          <div mix={checkpoint.root()}>
            <span mix={checkpoint.content()}>
              <span mix={marker.icon()}>
                <BookmarkIcon />
              </span>
              {turn.label}
              {index < turns.length - 1 ? (
                <button
                  aria-label={\`Restore to \${turn.label}\`}
                  mix={[button({ variant: 'outline', size: 'xs' }), checkpoint.restore(turn.id)]}
                >
                  Restore
                </button>
              ) : null}
              <span mix={checkpoint.status(\`Restored to \${turn.label}\`)} />
            </span>
          </div>
        </checkpoint.Context>,
      ])}
    </div>
  )
})`

export const page = componentPage({
  name: 'checkpoint',
  keywords: ['restore', 'undo', 'history', 'turn', 'marker', 'conversation', 'ai'],
  usage,
  usageNotes: () => (
    <P>
      A mark after a turn, such as “Button renamed”, with Restore, which drops every message after it. It's a{' '}
      <A to="docs/components/marker/">Marker</A> with a button, and you render both inside your client entry. Restore
      announces an event that bubbles, so one <Code>onCheckpointRestore()</Code> on the thread hears every checkpoint.
      Leave Restore out on the latest turn, which nothing follows.
    </P>
  ),
  examples: {
    module: examples,
    only: ['CheckpointDemo'],
    titles: { CheckpointDemo: 'Demo' },
  },
  keyboard: [
    ['Tab', 'Reaches each Restore button.'],
    ['Enter, Space', 'Restore. Focus moves to the checkpoint, and a status says it restored.'],
  ],
  accessibility: () => (
    <List>
      <li>
        Restore is named after its checkpoint, such as “Restore to Button renamed”, so a list of checkpoints reads
        apart.
      </li>
      <li>
        When a pressed Restore goes away with focus, the checkpoint takes focus with <Code>tabindex="-1"</Code>, and{' '}
        <Code>checkpoint.status()</Code>, a hidden <Code>role="status"</Code>, says “Restored to Button renamed”.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>The checkpoint renders on the server. Restore stays disabled until your client entry runs in the browser.</P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Cancel the event with <Code>event.preventDefault()</Code> when you don't restore, and the checkpoint neither
        takes focus nor says it did.
      </li>
      <li>
        Key each <Code>checkpoint.Context</Code> by its message's id. In a plain <Code>marker()</Code>, outside a
        Context, <Code>checkpoint.restore()</Code> only announces the event, and focus is yours to keep.
      </li>
      <li>A long label wraps between the separator lines, which are borders that forced colors keep.</li>
      <li>
        The demo keeps Continue in place, disabled but focusable, while a reply streams, so keyboard focus never falls
        to the page.
      </li>
    </List>
  ),
  replaces: [
    ['ai', 'Your messages and the turn’s id.'],
    [
      '@ai-sdk/react',
      'Your client entry, which drops the later messages when it hears `CheckpointRestoreEvent`, such as with `setMessages`.',
    ],
  ],
  related: ['marker', 'ai-message', 'chat'],
})
