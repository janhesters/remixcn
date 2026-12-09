import * as examples from '../../../../../registry/examples/checkpoint.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'checkpoint',
  keywords: ['restore', 'undo', 'history', 'turn', 'marker', 'conversation', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/checkpoint installs it in your components directory.
import { Checkpoint } from '#remixcn/components/checkpoint.tsx'

<Checkpoint
  messageId={message.id}
  label={part.data.label}
  canRestore={index < messages.length - 1}
  onRestore={(id) => restoreTo(id)}
/>`,
  usageNotes: () => (
    <P>
      A mark after a turn, such as “Button renamed”, with Restore, which drops every message after it. It's a{' '}
      <A to="docs/components/marker/">Marker</A> with a button. Render it inside your client entry. Restore shows only
      while you pass <Code>onRestore</Code>; set <Code>canRestore={'{false}'}</Code> on the latest turn.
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
        When Restore goes away with focus, the checkpoint takes focus with <Code>tabindex="-1"</Code>, and a hidden{' '}
        <Code>role="status"</Code> says “Restored to Button renamed”.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The checkpoint renders on the server. Restore stays disabled until the component runs in the browser inside your
      client entry.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>A long label wraps between the separator lines, which are borders that forced colors keep.</li>
      <li>
        The demo keeps Continue in place, disabled but focusable, while a reply streams, so keyboard focus never falls
        to the page.
      </li>
    </List>
  ),
  replaces: [
    ['ai', 'Your messages and the turn’s id.'],
    ['@ai-sdk/react', 'Your client entry, whose `onRestore` drops the later messages, such as with `setMessages`.'],
  ],
  related: ['marker', 'ai-message', 'chat'],
})
