import * as examples from '../../../../../registry/examples/confirmation.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

/** A complete client entry, which test/cli.test.ts compiles and renders in a clean app. */
export const usage = `// npx shadcn@latest add @remixcn/confirmation installs it in your components directory.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { confirmation, onConfirmationDecision } from '#remixcn/components/confirmation.tsx'
import { CheckIcon, XIcon } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { item } from '#remixcn/ui/item.tsx'

interface ApprovalProps {
  /** The approval's id, such as the AI SDK's part.approval.id. */
  approvalId: string
  command: string
  /** The answer once you know it, such as after a reload. */
  approved?: boolean
}

export const Approval = clientEntry(import.meta.url, function Approval(handle: Handle<ApprovalProps>) {
  return () => {
    let { approvalId, command, approved } = handle.props

    return (
      <confirmation.Context approvalId={approvalId} approved={approved}>
        <div
          mix={[
            item({ variant: 'outline', size: 'sm' }),
            confirmation(),
            // Answer the call your way, such as with addToolApprovalResponse({ id: event.approvalId, approved: event.approved }).
            onConfirmationDecision((event) => console.log(event.approvalId, event.approved)),
          ]}
        >
          <div mix={item.content()}>
            <div mix={[item.title(), confirmation.title()]}>Run {command}?</div>
            <p mix={[item.description(), confirmation.description()]}>The command runs in this project.</p>
          </div>
          <div mix={item.actions()}>
            <button mix={[button({ variant: 'outline', size: 'sm' }), confirmation.deny()]}>Deny</button>
            <button mix={[button({ size: 'sm' }), confirmation.approve()]}>Approve</button>
            <span mix={confirmation.status()}>
              <span mix={confirmation.answer('approved')}>
                <CheckIcon />
                Approved
              </span>
              <span mix={confirmation.answer('denied')}>
                <XIcon />
                Denied
              </span>
            </span>
          </div>
        </div>
      </confirmation.Context>
    )
  }
})`

export const page = componentPage({
  name: 'confirmation',
  keywords: ['approval', 'approve', 'deny', 'human in the loop', 'tool call', 'mixin', 'ai'],
  usage,
  usageNotes: () => (
    <>
      <P>
        A question before an agent runs a tool. You render an <A to="docs/components/item/">Item</A> with Deny and
        Approve inside a <Code>confirmation.Context</Code>, in your client entry, and give each element its role.
      </P>
      <P>
        A press announces <Code>ConfirmationDecisionEvent</Code>, with the <Code>approvalId</Code> and whether it's{' '}
        <Code>approved</Code>, once per approval id. It bubbles, so <Code>onConfirmationDecision()</Code> can listen on
        the question or on the whole thread, as can <Code>on(confirmationDecisionType, …)</Code>. Cancel it with{' '}
        <Code>event.preventDefault()</Code> to keep the question waiting. The question then shows the answer. Pass{' '}
        <Code>approved</Code> to the Context when you know the answer from elsewhere, such as after a reload.
      </P>
      <P>
        Without a Context, <Code>confirmation()</Code>, <Code>confirmation.approve()</Code> and{' '}
        <Code>confirmation.deny()</Code> still work on your elements, but every press announces, with an empty{' '}
        <Code>approvalId</Code>, and your own state takes one answer and shows it.
      </P>
    </>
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
        The question is a <Code>role="group"</Code> named by <Code>confirmation.title()</Code> and described by{' '}
        <Code>confirmation.description()</Code>, so Deny and Approve are heard in context.
      </li>
      <li>
        The answer is said in <Code>confirmation.status()</Code>, a <Code>role="status"</Code> region. Give each{' '}
        <Code>confirmation.answer()</Code> words beside its icon, so it doesn't rest on color.
      </li>
      <li>
        Deny and Approve are native buttons with <Code>type="button"</Code>, so a question inside a form never submits
        it.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The buttons stay disabled until your client entry runs in the browser, so the server's HTML never shows a button
      that does nothing.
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
        question with its focused button would drop keyboard focus to the page.
      </li>
    </List>
  ),
  replaces: [
    ['ai', 'Your approval id and `ConfirmationDecisionEvent`, which you answer the tool call with.'],
    ['@ai-sdk/react', 'Your client entry, which calls `addToolApprovalResponse` or your own API.'],
    ['lucide-react', 'The icons RemixCN draws itself in `registry/lib/icons.tsx`.'],
  ],
  related: ['tool', 'item', 'button', 'trace'],
})
