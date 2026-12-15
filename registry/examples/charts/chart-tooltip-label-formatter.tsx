// RemixCN Tooltip - Label Formatter: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { formatCivilDate } from '#remixcn/lib/civil-date.ts'
import type { CivilDate } from '#remixcn/lib/civil-date.ts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'
import { Bar, BarChart, chart, ChartTooltipContent, XAxis } from '#remixcn/ui/chart.tsx'
import type { ChartConfig } from '#remixcn/ui/chart.tsx'

const chartData = [
  { date: '2024-07-15', running: 450, swimming: 300 },
  { date: '2024-07-16', running: 380, swimming: 420 },
  { date: '2024-07-17', running: 520, swimming: 120 },
  { date: '2024-07-18', running: 140, swimming: 550 },
  { date: '2024-07-19', running: 600, swimming: 350 },
  { date: '2024-07-20', running: 480, swimming: 400 },
]

const chartConfig = {
  date: { label: 'Date' },
  running: { label: 'Running', color: 'var(--chart-1)' },
  swimming: { label: 'Swimming', color: 'var(--chart-2)' },
} satisfies ChartConfig

const weekday = (value: unknown) => formatCivilDate(String(value) as CivilDate, 'en-US', { weekday: 'short' })
const longDate = (label: string | undefined) =>
  formatCivilDate(String(label) as CivilDate, 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })
const cardStyles = css({ width: '100%' })

/** The day written out in full by `labelFormatter`. */
export const ChartTooltipLabelFormatter = clientEntry(
  import.meta.url,
  function ChartTooltipLabelFormatter(handle: Handle) {
    return () => (
      <Card mix={cardStyles}>
        <CardHeader>
          <CardTitle level={3} id={`${handle.id}-title`}>
            Tooltip - Label Formatter
          </CardTitle>
          <CardDescription>Tooltip with label formatter.</CardDescription>
        </CardHeader>
        <CardContent>
          <chart.Context config={chartConfig}>
            <div mix={chart.container()}>
              <BarChart data={chartData} aria-labelledby={`${handle.id}-title`}>
                <XAxis dataKey="date" tickLine={false} tickMargin={10} axisLine={false} tickFormatter={weekday} />
                <Bar dataKey="running" stackId="a" radius={[0, 0, 4, 4]} />
                <Bar dataKey="swimming" stackId="a" radius={[4, 4, 0, 0]} />
                <div mix={chart.tooltip({ cursor: false, defaultIndex: 1 })}>
                  <ChartTooltipContent labelFormatter={longDate} />
                </div>
              </BarChart>
            </div>
          </chart.Context>
        </CardContent>
      </Card>
    )
  },
)
