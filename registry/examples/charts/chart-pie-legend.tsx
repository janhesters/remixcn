// RemixCN Pie Chart - Legend: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'
import { chart, ChartLegend, ChartLegendContent, Pie, PieChart } from '#remixcn/ui/chart.tsx'
import type { ChartConfig } from '#remixcn/ui/chart.tsx'

const chartData = [
  { browser: 'chrome', visitors: 275, fill: 'var(--color-chrome)' },
  { browser: 'safari', visitors: 200, fill: 'var(--color-safari)' },
  { browser: 'firefox', visitors: 187, fill: 'var(--color-firefox)' },
  { browser: 'edge', visitors: 173, fill: 'var(--color-edge)' },
  { browser: 'other', visitors: 90, fill: 'var(--color-other)' },
]

const chartConfig = {
  visitors: {
    label: 'Visitors',
  },
  chrome: {
    label: 'Chrome',
    color: 'var(--chart-1)',
  },
  safari: {
    label: 'Safari',
    color: 'var(--chart-2)',
  },
  firefox: {
    label: 'Firefox',
    color: 'var(--chart-3)',
  },
  edge: {
    label: 'Edge',
    color: 'var(--chart-4)',
  },
  other: {
    label: 'Other',
    color: 'var(--chart-5)',
  },
} satisfies ChartConfig

const cardStyles = css({ width: '100%' })
const headerStyles = css({ justifyItems: 'center', textAlign: 'center' })
const contentStyles = css({ flex: '1 1 auto' })
const containerStyles = css({ marginInline: 'auto', aspectRatio: '1', maxHeight: '18.75rem' })

/** A pie of five slices with a legend of the browsers below it. */
export const ChartPieLegend = clientEntry(import.meta.url, function ChartPieLegend(handle: Handle) {
  return () => (
    <Card mix={cardStyles}>
      <CardHeader mix={headerStyles}>
        <CardTitle level={3} id={`${handle.id}-title`}>
          Pie Chart - Legend
        </CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent mix={contentStyles}>
        <chart.Context config={chartConfig}>
          <div mix={[chart.container(), containerStyles]}>
            <PieChart aria-labelledby={`${handle.id}-title`}>
              <Pie data={chartData} dataKey="visitors" nameKey="browser" />
              <ChartLegend content={<ChartLegendContent nameKey="browser" />} />
            </PieChart>
          </div>
        </chart.Context>
      </CardContent>
    </Card>
  )
})
