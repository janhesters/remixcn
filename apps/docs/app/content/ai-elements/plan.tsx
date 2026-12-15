import * as examples from '../../../../../registry/examples/plan.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'plan',
  keywords: ['steps', 'todo', 'progress', 'approval', 'agent', 'trace', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/plan installs it in your components directory.
import {
  Plan,
  PlanContent,
  PlanDescription,
  PlanHeader,
  planProgress,
  PlanStep,
  PlanTitle,
} from '#remixcn/components/plan.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

<div mix={trace()}>
  <Plan streaming={streaming} defaultOpen>
    <PlanHeader>
      <PlanTitle>{plan.title}</PlanTitle>
      <PlanDescription>{planProgress(plan.steps)}</PlanDescription>
    </PlanHeader>
    <PlanContent>
      {plan.steps.map((step) => (
        <PlanStep key={step.title} status={step.status}>
          {step.title}
        </PlanStep>
      ))}
    </PlanContent>
  </Plan>
</div>`,
  usageNotes: () => (
    <P>
      The steps an agent plans to take, as a row of a <A to="docs/components/trace/">Trace</A> such as “Plan: migrate to
      Base UI, 2 of 4 done”. Stream the plan as one piece of data you replace as it changes, and render the parts again
      inside your client entry.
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
        The header is a native button with <Code>aria-expanded</Code>. <Code>PlanAction</Code> sits after it, since a
        button can't sit inside another.
      </li>
      <li>
        Each step says its status in hidden words: “(in progress)”, “(not started)”, or “(not finished)” for a step left
        running once the stream stops.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>The plan shows its first state, with its steps, and its button does nothing until your entry runs.</P>
  ),
  edgeCases: () => (
    <List>
      <li>
        The reader opens and closes the plan, and a streamed update never does, also through a moment without steps.{' '}
        <Code>open</Code> makes it controlled.
      </li>
      <li>While it has no steps, the header is a plain line, not a button.</li>
    </List>
  ),
  replaces: [
    ['ai', 'Your own data: the plan’s title and steps.'],
    ['@ai-sdk/react', 'Your client entry, which renders the plan again as it streams.'],
    ['lucide-react', 'Icons drawn in the file and in `registry/lib/icons.tsx`.'],
  ],
  related: ['trace', 'chain-of-thought', 'task', 'queue'],
})
