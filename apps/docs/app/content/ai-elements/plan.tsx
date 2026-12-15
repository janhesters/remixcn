import * as examples from '../../../../../registry/examples/plan.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'plan',
  keywords: ['steps', 'todo', 'progress', 'approval', 'agent', 'trace', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/plan installs it in your components directory.
import { plan, PlanIcon, planProgress, PlanStepIcon, planStepWords } from '#remixcn/components/plan.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { trace, traceStatusWords } from '#remixcn/ui/trace.tsx'

<div mix={trace()}>
  <collapsible.Context defaultOpen>
    <div mix={plan()}>
      <button mix={[plan.trigger(), collapsible.trigger()]}>
        <span mix={trace.line({ status: streaming ? 'running' : undefined })}>
          <span mix={trace.icon()}>
            <PlanIcon />
          </span>
          <span mix={trace.title()}>{title}</span>
          <span mix={trace.description()}>{planProgress(steps)}</span>
          <span mix={trace.status()}>{traceStatusWords(streaming ? 'running' : undefined)}</span>
        </span>
      </button>
      <ol mix={[plan.content(), collapsible.panel()]}>
        {steps.map(({ title, status }) => (
          <li key={title} mix={plan.step({ status, streaming })}>
            <span mix={trace.icon()}>
              <PlanStepIcon status={status} />
            </span>
            <span mix={trace.title()}>{title}</span>
            <span mix={trace.status()}>{planStepWords({ status, streaming })}</span>
          </li>
        ))}
      </ol>
    </div>
  </collapsible.Context>
</div>`,
  usageNotes: () => (
    <P>
      The steps an agent plans to take, as a row of a <A to="docs/components/trace/">Trace</A> that a{' '}
      <A to="docs/components/collapsible/">collapsible.Context</A> opens. Stream the plan as one piece of data you
      replace as it changes, and render the row again inside your client entry. For buttons beside the trigger, put both
      in a <Code>plan.header()</Code>, with the buttons in a <Code>plan.action()</Code>.
    </P>
  ),
  examples: {
    module: examples,
    // Every example that shows a panel, now or after its run; Empty has none.
    alignStart: ['PlanDemo', 'PlanInProgress', 'PlanFinished', 'PlanCollapsed', 'PlanWithActions'],
    only: ['PlanDemo', 'PlanInProgress', 'PlanFinished', 'PlanCollapsed', 'PlanEmpty', 'PlanWithActions'],
    titles: { PlanDemo: 'Demo' },
  },
  keyboard: [
    ['Tab', 'Reaches the header, then each action beside it. Steps aren’t tab stops.'],
    ['Enter, Space', 'Open or close the plan.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The trigger is your native button with <Code>aria-expanded</Code>. <Code>plan.action()</Code> sits after it,
        since a button can't sit inside another.
      </li>
      <li>
        The steps are an ordered list. Each says its status in the hidden words <Code>planStepWords()</Code> gives: “(in
        progress)”, “(not started)”, or “(not finished)” for a step left active once the stream stops.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The plan shows its first state, with a closed plan's steps hidden in the page, and its button does nothing until
      your entry runs.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        The reader opens and closes the plan, and a streamed update never does. Keep the Context mounted through a
        moment without steps, and their choice lasts.
      </li>
      <li>While it has no steps, render the line alone, without the button and the list.</li>
      <li>
        <Code>onCollapsibleChange()</Code> on the row hears each change as a bubbling event, and{' '}
        <Code>preventDefault()</Code> keeps the state. Pass the Context <Code>open</Code> to control it.
      </li>
    </List>
  ),
  replaces: [
    ['ai', 'Your own data: the plan’s title and steps.'],
    ['@ai-sdk/react', 'Your client entry, which renders the plan again as it streams.'],
    ['lucide-react', 'Icons drawn in the file and in `registry/lib/icons.tsx`.'],
  ],
  related: ['trace', 'collapsible', 'chain-of-thought', 'task', 'queue'],
})
