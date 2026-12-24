import * as examples from '../../../../../registry/examples/chart-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'
import type { ExampleStep } from '../../ui.tsx'

const firstChart = 'example-chart.tsx'

/** Adds parts to the first chart: their import, then the parts among the chart's children. */
function addParts(names: string[], imports: string, parts: string, where: ExampleStep['text']): ExampleStep[] {
  let named = names.map((name, index) => (
    <>
      {index === 0 ? null : ' and '}
      <Code>{name}</Code>
    </>
  ))
  return [
    { title: <>Import {named}</>, snippet: { title: firstChart, code: imports, label: 'the import' } },
    {
      title: <>Add {names.length === 1 ? 'it' : 'them'} to your chart</>,
      text: where,
      snippet: { title: firstChart, code: parts, label: 'the parts to add' },
    },
  ]
}

export const page = componentPage({
  name: 'chart',
  keywords: ['graph', 'bar', 'line', 'area', 'pie', 'radar', 'radial', 'svg', 'recharts', 'tooltip', 'legend'],
  usage: `import { clientEntry } from 'remix/component'

import { Bar, BarChart, CartesianGrid, chart, ChartLegend, ChartLegendContent, ChartTooltipContent, XAxis } from '#remixcn/ui/chart.tsx'
import type { ChartConfig } from '#remixcn/ui/chart.tsx'

const data = [
  { month: 'January', desktop: 186, mobile: 80 },
  { month: 'February', desktop: 305, mobile: 200 },
]

const config = {
  month: { label: 'Month' },
  desktop: { label: 'Desktop', color: 'var(--chart-1)' },
  mobile: { label: 'Mobile', color: 'var(--chart-2)' },
} satisfies ChartConfig

export const Visitors = clientEntry(import.meta.url, function Visitors() {
  return () => (
    <chart.Context config={config}>
      <div mix={chart.container()}>
        <BarChart data={data} aria-label="Visitors per month">
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <div mix={chart.tooltip()}>
            <ChartTooltipContent />
          </div>
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="desktop" radius={4} />
          <Bar dataKey="mobile" radius={4} />
        </BarChart>
      </div>
    </chart.Context>
  )
})`,
  usageNotes: () => (
    <>
      <P>
        <Code>chart.Context</Code> holds your config. Inside it, you render the chart's element, such as a{' '}
        <Code>div</Code>, with <Code>chart.container()</Code>, which sets the config's colors and the chart's box. In
        that element goes a chart root, such as <Code>BarChart</Code>, <Code>LineChart</Code>, <Code>AreaChart</Code>,{' '}
        <Code>PieChart</Code>, <Code>RadarChart</Code> or <Code>RadialBarChart</Code>, with parts such as{' '}
        <Code>CartesianGrid</Code>, <Code>XAxis</Code>, <Code>Bar</Code> and <Code>ChartLegend</Code> as its children.
        The parts are RemixCN's own native SVG, named after the Recharts components they replace.
      </P>
      <P>
        The tooltip is an element of yours among the chart's parts, such as a <Code>div</Code> with{' '}
        <Code>chart.tooltip()</Code>. Its children are what it shows, usually <Code>ChartTooltipContent</Code>. The
        chart draws it over the SVG. Its options replace Recharts' props:{' '}
        <Code>{'chart.tooltip({ cursor: false })'}</Code> leaves the pointer's row unmarked, and{' '}
        <Code>defaultIndex</Code> shows a row from the start; the keyboard still starts at the first.
      </P>
      <P>
        The server draws the whole chart. In the browser, inside your client entry, it measures its box, draws at that
        size, and the pointer or the arrow keys inspect each value. Wrap a chart in a{' '}
        <A to="docs/components/card/">Card</A> and name it with <Code>aria-labelledby</Code>, as the examples do.
      </P>
    </>
  ),
  examples: {
    // Base UI's page opens with the interactive bar chart, builds a first chart
    // step by step, then shows the tooltip and right to left.
    lead: 'ChartBarInteractiveExample',
    order: [
      'ChartStepBars',
      'ChartStepGrid',
      'ChartStepAxis',
      'ChartStepTooltip',
      'ChartStepLegend',
      'ChartTooltipExample',
      'ChartRtlExample',
    ],
    titles: {
      ChartStepBars: 'Your first chart',
      ChartStepGrid: 'Add a grid',
      ChartStepAxis: 'Add an axis',
      ChartStepTooltip: 'Add tooltip',
      ChartStepLegend: 'Add legend',
    },
    steps: {
      ChartStepBars: [
        {
          title: 'Start by defining your data',
          text: (
            <>
              One row per month, with the number of desktop and mobile visitors. Your rows can have any shape: a part's{' '}
              <Code>dataKey</Code> names the field it draws.
            </>
          ),
          snippet: {
            title: firstChart,
            code: `const months = [
  { month: 'January', desktop: 186, mobile: 80 },
  { month: 'February', desktop: 305, mobile: 200 },
  { month: 'March', desktop: 237, mobile: 120 },
  { month: 'April', desktop: 73, mobile: 190 },
  { month: 'May', desktop: 209, mobile: 130 },
  { month: 'June', desktop: 214, mobile: 140 },
]`,
            label: 'the data',
          },
        },
        {
          title: 'Define your chart config',
          text: 'The config names each field for people, and gives each series its color.',
          snippet: {
            title: firstChart,
            code: `import type { ChartConfig } from '#remixcn/ui/chart.tsx'

const config = {
  month: { label: 'Month' },
  desktop: { label: 'Desktop', color: '#2563eb' },
  mobile: { label: 'Mobile', color: '#60a5fa' },
} satisfies ChartConfig`,
            label: 'the config',
          },
        },
        {
          title: 'Build your chart',
          text: (
            <>
              Give the element with <Code>chart.container()</Code> a <Code>minHeight</Code>, which the chart needs to
              follow its width.
            </>
          ),
        },
      ],
      ChartStepGrid: addParts(
        ['CartesianGrid'],
        `import { Bar, BarChart, CartesianGrid, chart, XAxis } from '#remixcn/ui/chart.tsx'`,
        `<CartesianGrid vertical={false} />`,
        'It goes first in the chart, so its lines sit behind the bars.',
      ),
      ChartStepAxis: addParts(
        ['XAxis'],
        `import { Bar, BarChart, CartesianGrid, chart, XAxis } from '#remixcn/ui/chart.tsx'`,
        `<XAxis
  dataKey="month"
  tickLine={false}
  tickMargin={16}
  axisLine={false}
  tickFormatter={(value) => String(value).slice(0, 3)}
/>`,
        <>
          It replaces the hidden axis, which only named the months for the summary and the table. Give the chart{' '}
          <Code>{'margin={{ bottom: 2 }}'}</Code> too, which evens out the room the labels take.
        </>,
      ),
      ChartStepTooltip: addParts(
        ['chart', 'ChartTooltipContent'],
        `import { chart, ChartTooltipContent } from '#remixcn/ui/chart.tsx'`,
        `<div mix={chart.tooltip()}>
  <ChartTooltipContent />
</div>`,
        'It goes after the axis. Hover the chart, or focus it and press an arrow key, to see it.',
      ),
      ChartStepLegend: addParts(
        ['ChartLegend', 'ChartLegendContent'],
        `import { ChartLegend, ChartLegendContent } from '#remixcn/ui/chart.tsx'`,
        `<ChartLegend content={<ChartLegendContent />} />`,
        'It goes after the tooltip.',
      ),
    },
    fill: true,
    module: examples,
  },
  keyboard: [
    ['Tab', 'The chart is one tab stop once it runs. Focus shows the first row, or the last one inspected.'],
    ['Arrow keys', 'The previous or next row, stopping at the ends. Along a reversed axis they swap.'],
    ['Home, End', 'The first or last row.'],
    ['Escape', 'Hides the tooltip. A second Escape is the page’s.'],
  ],
  accessibility: () => (
    <List>
      <li>
        Every chart describes its data in a text summary and a table that only assistive technology reads, so no value
        relies on color or the pointer.
      </li>
      <li>
        Once it runs, the chart has the role <Code>application</Code>, described by the summary and a keyboard hint.
        Each keyboard move is said in a status, such as “February: Desktop 305, Mobile 200”; the pointer stays quiet.
      </li>
      <li>
        The pointer can move onto the tooltip to read it up close, and Escape closes it, as WCAG 1.4.13 asks. Legend
        labels come from the config, so every series is named in text.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The chart is an SVG image with the role <Code>img</Code>, named like the interactive one, at its Context's initial
      size and scaled to fit, with the same summary and table. Nothing can be inspected. A chart outside any client
      entry stays that way.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        <Code>null</Code> or a missing field is no value: a line breaks there, a bar or slice isn't drawn, and the table
        shows “–”. Without rows, the chart isn't focusable.
      </li>
      <li>
        Rendering throws a <Code>ChartError</Code> that says what to fix, also on the server: data that isn't an array
        of objects, a value that isn't a finite number, a negative value in a pie, two series with one key, or an unsafe
        color. Check data you don't control with <Code>isChartKey()</Code>, <Code>isChartColor()</Code> and{' '}
        <Code>Number.isFinite()</Code>.
      </li>
      <li>
        New <Code>data</Code> redraws the chart in place. At 320px, also with text at 200%, the legend wraps and the
        plot keeps its minimum height.
      </li>
    </List>
  ),
  replaces: [
    [
      'recharts',
      'Chart’s own SVG parts with Recharts’ names, and `niceTicks`, `curvePath` and `sectorPath` to draw your own.',
    ],
  ],
  related: ['card', 'table', 'tooltip'],
})
