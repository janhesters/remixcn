import * as examples from '../../../../../registry/examples/trace-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'trace',
  keywords: ['agent', 'steps', 'tool calls', 'log', 'thinking', 'activity', 'timeline', 'ai'],
  usage: `import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { trace, traceStatusWords } from '#remixcn/ui/trace.tsx'

<div mix={trace({ announce: true })}>
  <span mix={trace.line()}>
    <span mix={trace.title()}>Searched for minimumReleaseAge</span>
  </span>
  <collapsible.Context id="pnpm-version">
    <div>
      <button mix={[trace.trigger(), collapsible.trigger()]}>
        <span mix={trace.line({ status: 'error' })}>
          <span mix={trace.title()}>Failed to run pnpm --version</span>
          <span mix={trace.status()}>{traceStatusWords('error')}</span>
        </span>
      </button>
      <div mix={[trace.content(), collapsible.panel()]}>command not found: pnpm</div>
    </div>
  </collapsible.Context>
</div>`,
  usageNotes: () => (
    <P>
      A trace lists the steps an agent takes. You render each element and give it a role: <Code>trace()</Code> on the
      list, <Code>trace.line()</Code> on a line, and <Code>trace.icon()</Code>, <Code>trace.title()</Code>,{' '}
      <Code>trace.description()</Code> and <Code>trace.status()</Code> on its parts. A line is text. To make it do
      something, wrap it in a row's trigger, beside its panel in a <Code>collapsible.Context</Code>, in an{' '}
      <Code>{'<a href>'}</Code>, or in a <A to="docs/components/dialog/">dialog.trigger()</A> or{' '}
      <A to="docs/components/drawer/">drawer.trigger()</A> button. The AI Elements patterns, such as Plan and Tool,
      build on it.
    </P>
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
        A row's trigger is your native button, with <Code>aria-expanded</Code> and <Code>aria-controls</Code> from{' '}
        <Code>collapsible.trigger()</Code>, and a chevron that <Code>trace.trigger()</Code> draws.
      </li>
      <li>
        Colors and the shimmer show a status, and hidden words after the title, such as “in progress” or “failed”, say
        it when someone reads the line. With <Code>trace({'{ announce: true }'})</Code>, the list reads each line whose
        status changes through a polite live region it adds in the browser.
      </li>
      <li>
        For a link to another site, add an arrow icon and hidden “(opens in a new tab)” text inside the title, as the
        Sources example does.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The lines, icons, titles, descriptions and status words are in the server's HTML, and so is the detail of a closed
      row, hidden. Before the script runs, each expandable row shows as it starts, open or closed, and its trigger is a{' '}
      <Code>type="button"</Code> that does nothing; hydration keeps that state. A link row is a native link, so it works
      at once.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        To open a row while it streams and let the reader's click win, keep the reader's choice and pass{' '}
        <Code>open={'{choice ?? running}'}</Code>, as the Thinking example does.
      </li>
      <li>
        Nested rows each toggle only themselves. A row's <Code>onCollapsibleChange()</Code> event bubbles from its
        trigger or panel through the rows around it, so a listener on the row's element checks that the event's target
        is one of its own children.
      </li>
    </List>
  ),
  related: ['collapsible', 'marker', 'message', 'code-block'],
})
