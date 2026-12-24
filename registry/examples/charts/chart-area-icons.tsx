// RemixCN Area Chart - Icons: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { card } from '#remixcn/ui/card.tsx'
import {
  Area,
  AreaChart,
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
    icon: TrendingDownIcon,
  },
  mobile: {
    label: 'Mobile',
    color: 'var(--chart-2)',
    icon: TrendingUpIcon,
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

function TrendingDownIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
      <polyline points="16 17 22 17 22 11" />
    </Icon>
  )
}

function TrendingUpIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </Icon>
  )
}

/** Two stacked areas, with the config's icons in the tooltip and the legend. */
export const ChartAreaIcons = clientEntry(import.meta.url, function ChartAreaIcons(handle: Handle) {
  return () => (
    <div mix={[card(), cardStyles]}>
      <div mix={card.header()}>
        <h3 id={`${handle.id}-title`} mix={card.title()}>
          Area Chart - Icons
        </h3>
        <div mix={card.description()}>Showing total visitors for the last 6 months</div>
      </div>
      <div mix={card.content()}>
        <chart.Context config={chartConfig}>
          <div mix={chart.container()}>
            <AreaChart
              data={chartData}
              margin={{ top: 0, bottom: -1, left: 12, right: 12 }}
              aria-labelledby={`${handle.id}-title`}
            >
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={14} tickFormatter={shortMonth} />
              <div mix={chart.tooltip({ cursor: false })}>
                <ChartTooltipContent indicator="line" />
              </div>
              <Area dataKey="mobile" type="natural" fillOpacity={0.4} stackId="a" />
              <Area dataKey="desktop" type="natural" fillOpacity={0.4} stackId="a" />
              <ChartLegend content={<ChartLegendContent />} />
            </AreaChart>
          </div>
        </chart.Context>
      </div>
      <div mix={[card.footer(), footerStyles]}>
        <div mix={trendStyles}>
          Trending up by 5.2% this month <TrendingUpIcon />
        </div>
        <div mix={mutedStyles}>January - June 2024</div>
      </div>
    </div>
  )
})
