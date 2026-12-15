// RemixCN Bar Chart - Stacked + Legend: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'
import {
  Bar,
  BarChart,
  CartesianGrid,
  chart,
  ChartLegend,
  ChartLegendContent,
  ChartTooltipContent,
  XAxis,
} from '#remixcn/ui/chart.tsx'
import type { ChartConfig } from '#remixcn/ui/chart.tsx'

const chartData = [
  { month: 'January', desktop: 186, mobile: 80 },
  { month: 'February', desktop: 305, mobile: 200 },
  { month: 'March', desktop: 237, mobile: 120 },
  { month: 'April', desktop: 73, mobile: 190 },
  { month: 'May', desktop: 209, mobile: 130 },
  { month: 'June', desktop: 214, mobile: 140 },
]

const chartConfig = {
  desktop: {
    label: 'Desktop',
    color: 'var(--chart-1)',
  },
  mobile: {
    label: 'Mobile',
    color: 'var(--chart-2)',
  },
} satisfies ChartConfig

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const cardStyles = css({ width: '100%' })
const footerStyles = css({ flexDirection: 'column', alignItems: 'start', gap: space(2), fontSize: 'var(--text-sm)' })
const trendStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: space(2),
  fontWeight: 500,
  lineHeight: 1,
  '& svg': { width: space(4), height: space(4), flex: 'none' },
})
const mutedStyles = css({ color: 'var(--muted-foreground)', lineHeight: 1 })

const shortMonth = (value: unknown) => String(value).slice(0, 3)

function TrendingUpIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </Icon>
  )
}

/** Two series stacked in each month, with a legend and the cursor band behind the bars. */
export const ChartBarStacked = clientEntry(import.meta.url, function ChartBarStacked(handle: Handle) {
  return () => (
    <Card mix={cardStyles}>
      <CardHeader>
        <CardTitle level={3} id={`${handle.id}-title`}>
          Bar Chart - Stacked + Legend
        </CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <chart.Context config={chartConfig}>
          <div mix={chart.container()}>
            <BarChart data={chartData} aria-labelledby={`${handle.id}-title`}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} tickFormatter={shortMonth} />
              <div mix={chart.tooltip()}>
                <ChartTooltipContent hideLabel />
              </div>
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="desktop" stackId="a" radius={[0, 0, 4, 4]} />
              <Bar dataKey="mobile" stackId="a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </div>
        </chart.Context>
      </CardContent>
      <CardFooter mix={footerStyles}>
        <div mix={trendStyles}>
          Trending up by 5.2% this month <TrendingUpIcon />
        </div>
        <div mix={mutedStyles}>Showing total visitors for the last 6 months</div>
      </CardFooter>
    </Card>
  )
})
