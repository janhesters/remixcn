import * as examples from '../../../../../registry/examples/trace-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'trace',
  keywords: ['agent', 'steps', 'tool calls', 'log', 'thinking', 'activity', 'timeline', 'ai'],
  usage: `import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceLine,
  TraceTitle,
} from '#remixcn/ui/trace.tsx'

<Trace>
  <TraceLine>
    <TraceTitle>Searched for minimumReleaseAge</TraceTitle>
  </TraceLine>
  <TraceCollapsible>
    <TraceCollapsibleTrigger>
      <TraceLine status="error">
        <TraceTitle>Failed to run pnpm --version</TraceTitle>
      </TraceLine>
    </TraceCollapsibleTrigger>
    <TraceCollapsibleContent>command not found: pnpm</TraceCollapsibleContent>
  </TraceCollapsible>
</Trace>`,
  usageNotes: () => (
    <>
      <P>
        A trace lists the steps an agent takes, such as calling a tool, reading a file or thinking. A{' '}
        <Code>TraceLine</Code> holds icons, a title and a description, and is always text. To make a line do something,
        wrap it: in a <Code>TraceCollapsible</Code> to expand it, in an <Code>{'<a href>'}</Code> to link it, or in a{' '}
        button with <A to="docs/components/dialog/">dialog.trigger()</A>, for a dialog or a sheet, or{' '}
        <A to="docs/components/drawer/">drawer.trigger()</A> to open more.
      </P>
      <P>
        Use Trace for the steps, <A to="docs/components/message/">Message</A> for the reply, and{' '}
        <A to="docs/components/marker/">Marker</A> for notes between turns. The AI Elements patterns built on Trace,
        such as Plan and Tool, have pages of their own.
      </P>
    </>
  ),
  examples: {
    // Base UI's order, for the demos it shows too.
    lead: 'TraceDemo',
    order: [
      'TraceStatic',
      'TraceStatus',
      'TraceDescriptionDemo',
      'TraceCollapsibleDemo',
      'TraceOpen',
      'TraceLink',
      'TraceDialog',
      'TraceSheet',
      'TraceGroupDemo',
      'TraceSources',
      'TraceSteps',
      'TraceCommit',
      'TraceTurn',
      'TraceThinking',
      'TraceToolCalls',
    ],
    // The reference's previews grow with their content (h-auto), and its demos are at most max-w-sm wide:
    // the ones that fill that width take it here, and the others size themselves.
    alignStart: true,
    widths: Object.fromEntries(
      [
        'TraceDemo',
        'TraceCollapsibleDemo',
        'TraceOpen',
        'TraceSources',
        'TraceSteps',
        'TraceTurn',
        'TraceThinking',
        'TraceToolCalls',
      ].map((name) => [name, '24rem']),
    ),
    module: examples,
  },
  keyboard: [
    ['Tab', 'Reaches each row that expands, links or opens something. A plain line isn’t a tab stop.'],
    ['Enter, Space', 'Expand or collapse a row, or open its dialog.'],
  ],
  accessibility: () => (
    <List>
      <li>
        <Code>TraceCollapsibleTrigger</Code> is a native button with <Code>aria-expanded</Code> and a chevron.
      </li>
      <li>
        Colors and the shimmer show a status, and hidden words after the title, such as “in progress” or “failed”, say
        it when someone reads the line. A change of status isn't read aloud by default, so a busy list doesn't talk over
        everything else; put a summary in a status of your own where it matters.
      </li>
      <li>
        For a link to another site, add an arrow icon and hidden “(opens in a new tab)” text inside the title, as the
        Sources example does.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The lines, icons, titles and descriptions only render. Before the script runs, each expandable row shows as it
      starts, open or closed, and its trigger does nothing; hydration keeps that state. A link row is a native link, so
      it works at once.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        To open a row while it streams and let the reader's click win, keep the reader's choice and pass{' '}
        <Code>open={'{choice ?? running}'}</Code>, as the Thinking example does.
      </li>
      <li>
        Nested rows each toggle only themselves. A row's change event bubbles through the rows around it, so check{' '}
        <Code>event.target === event.currentTarget</Code>.
      </li>
    </List>
  ),
  related: ['collapsible', 'marker', 'message', 'code-block'],
})
