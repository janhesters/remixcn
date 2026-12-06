import * as examples from '../../../../../registry/examples/confirmation.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'confirmation',
  keywords: ['approval', 'approve', 'deny', 'human in the loop', 'tool call', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/confirmation installs it in your components directory.
import { Confirmation } from '#remixcn/components/confirmation.tsx'

<Confirmation
  approvalId={part.approval.id}
  title={\`Run \${part.input.command}?\`}
  description="The command runs in this project."
  onDecision={({ approvalId, approved }) => addToolApprovalResponse({ id: approvalId, approved })}
/>`,
  usageNotes: () => (
    <P>
      A question before an agent runs a tool, with Deny and Approve. Render it inside your client entry, where it can
      call you back. <Code>onDecision</Code> runs once per approval id, and the component then shows the answer. Pass{' '}
      <Code>approved</Code> when you know the answer from elsewhere, such as after a reload.
    </P>
  ),
  examples: {
    module: examples,
    only: ['ConfirmationDemo', 'ConfirmationStates'],
    titles: { ConfirmationDemo: 'Demo', ConfirmationStates: 'States' },
  },
  keyboard: [
    ['Tab', 'Reaches Deny, then Approve.'],
    ['Enter, Space', 'Answer. Focus moves to the answer, so it never falls to the page.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The question is a <Code>role="group"</Code> named by its title and described by its description, so Deny and
        Approve are heard in context.
      </li>
      <li>
        The answer is said in a <Code>role="status"</Code> region, with a check or a cross and words, not color alone.
      </li>
      <li>
        Deny and Approve are native buttons with <Code>type="button"</Code>, so a question inside a form never submits
        it.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The buttons stay disabled until the component runs in the browser inside your client entry, so the server's HTML
      never shows a button that does nothing.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Presses before the next render, such as a double click or Enter pressed twice, send nothing more. A new{' '}
        <Code>approvalId</Code> asks again, and an id it answered before shows that answer.
      </li>
      <li>
        Keep the answered question above its <A to="docs/ai-elements/tool/">Tool</A> row, as the demo does: removing the
        focused button would drop keyboard focus to the page.
      </li>
    </List>
  ),
  replaces: [
    ['ai', 'Your approval id and `onDecision`, which answers the tool call your way.'],
    ['@ai-sdk/react', 'Your client entry, which calls `addToolApprovalResponse` or your own API.'],
    ['lucide-react', 'The icons RemixCN draws itself in `registry/lib/icons.tsx`.'],
  ],
  related: ['tool', 'item', 'button', 'trace'],
})
