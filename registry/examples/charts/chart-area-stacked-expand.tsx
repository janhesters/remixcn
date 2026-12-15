// RemixCN Area Chart - Stacked Expanded: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'
import { Area, AreaChart, CartesianGrid, chart, ChartTooltipContent, XAxis } from '#remixcn/ui/chart.tsx'
import type { ChartConfig } from '#remixcn/ui/chart.tsx'

const chartData = [
  { month: 'January', desktop: 186, mobile: 80, other: 45 },
  { month: 'February', desktop: 305, mobile: 200, other: 100 },
  { month: 'March', desktop: 237, mobile: 120, other: 150 },
  { month: 'April', desktop: 73, mobile: 190, other: 50 },
  { month: 'May', desktop: 209, mobile: 130, other: 100 },
  { month: 'June', desktop: 214, mobile: 140, other: 160 },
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
  other: {
    label: 'Other',
    color: 'var(--chart-3)',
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

/** Three stacked areas drawn as each month's shares, so the stack always fills the chart. */
export const ChartAreaStackedExpand = clientEntry(import.meta.url, function ChartAreaStackedExpand(handle: Handle) {
  return () => (
    <Card mix={cardStyles}>
      <CardHeader>
        <CardTitle level={3} id={`${handle.id}-title`}>
          Area Chart - Stacked Expanded
        </CardTitle>
        <CardDescription>Showing total visitors for the last 6months</CardDescription>
      </CardHeader>
      <CardContent>
        <chart.Context config={chartConfig}>
          <div mix={chart.container()}>
            <AreaChart
              data={chartData}
              margin={{ left: 12, right: 12, top: 12 }}
              stackOffset="expand"
              aria-labelledby={`${handle.id}-title`}
            >
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={shortMonth} />
              <div mix={chart.tooltip({ cursor: false })}>
                <ChartTooltipContent indicator="line" />
              </div>
              <Area
                dataKey="other"
                type="natural"
                fill="var(--color-other)"
                fillOpacity={0.1}
                stroke="var(--color-other)"
                stackId="a"
              />
              <Area
                dataKey="mobile"
                type="natural"
                fill="var(--color-mobile)"
                fillOpacity={0.4}
                stroke="var(--color-mobile)"
                stackId="a"
              />
              <Area
                dataKey="desktop"
                type="natural"
                fill="var(--color-desktop)"
                fillOpacity={0.4}
                stroke="var(--color-desktop)"
                stackId="a"
              />
            </AreaChart>
          </div>
        </chart.Context>
      </CardContent>
      <CardFooter mix={footerStyles}>
        <div mix={trendStyles}>
          Trending up by 5.2% this month <TrendingUpIcon />
        </div>
        <div mix={mutedStyles}>January - June 2024</div>
      </CardFooter>
    </Card>
  )
})
