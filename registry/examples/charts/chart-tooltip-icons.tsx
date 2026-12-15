// RemixCN Tooltip - Icons: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { formatCivilDate } from '#remixcn/lib/civil-date.ts'
import type { CivilDate } from '#remixcn/lib/civil-date.ts'
import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'
import { Bar, BarChart, chart, ChartTooltipContent, XAxis } from '#remixcn/ui/chart.tsx'
import type { ChartConfig } from '#remixcn/ui/chart.tsx'

function FootprintsIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z" />
      <path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z" />
      <path d="M16 17h4" />
      <path d="M4 13h4" />
    </Icon>
  )
}

function WavesIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    </Icon>
  )
}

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
  running: { label: 'Running', color: 'var(--chart-1)', icon: FootprintsIcon },
  swimming: { label: 'Swimming', color: 'var(--chart-2)', icon: WavesIcon },
} satisfies ChartConfig

const weekday = (value: unknown) => formatCivilDate(String(value) as CivilDate, 'en-US', { weekday: 'short' })
const cardStyles = css({ width: '100%' })

/** Each series' icon from the config, in place of its swatch. */
export const ChartTooltipIcons = clientEntry(import.meta.url, function ChartTooltipIcons(handle: Handle) {
  return () => (
    <Card mix={cardStyles}>
      <CardHeader>
        <CardTitle level={3} id={`${handle.id}-title`}>
          Tooltip - Icons
        </CardTitle>
        <CardDescription>Tooltip with icons.</CardDescription>
      </CardHeader>
      <CardContent>
        <chart.Context config={chartConfig}>
          <div mix={chart.container()}>
            <BarChart data={chartData} aria-labelledby={`${handle.id}-title`}>
              <XAxis dataKey="date" tickLine={false} tickMargin={10} axisLine={false} tickFormatter={weekday} />
              <Bar dataKey="running" stackId="a" radius={[0, 0, 4, 4]} />
              <Bar dataKey="swimming" stackId="a" radius={[4, 4, 0, 0]} />
              <div mix={chart.tooltip({ cursor: false, defaultIndex: 1 })}>
                <ChartTooltipContent hideLabel />
              </div>
            </BarChart>
          </div>
        </chart.Context>
      </CardContent>
    </Card>
  )
})
