// RemixCN Bar Chart - Negative: https://remixcn.com/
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
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  chart,
  ChartTooltipContent,
  LabelList,
  XAxis,
  YAxis,
} from '#remixcn/ui/chart.tsx'
import type { ChartConfig } from '#remixcn/ui/chart.tsx'

const chartData = [
  { month: 'January', visitors: 186 },
  { month: 'February', visitors: 205 },
  { month: 'March', visitors: -207 },
  { month: 'April', visitors: 173 },
  { month: 'May', visitors: -209 },
  { month: 'June', visitors: 214 },
]

const chartConfig = {
  visitors: {
    label: 'Visitors',
  },
} satisfies ChartConfig
// As far below zero as above it, with room for each bar's label. It fits these
// visitors: for your own data, set another domain, or leave it out.
const visitorsDomain: [number, number] = [-300, 300]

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

function TrendingUpIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </Icon>
  )
}

/** Bars above and below zero, colored by their sign, with each month's name beyond its bar. */
export const ChartBarNegative = clientEntry(import.meta.url, function ChartBarNegative(handle: Handle) {
  return () => (
    <div mix={[card(), cardStyles]}>
      <div mix={card.header()}>
        <h3 id={`${handle.id}-title`} mix={card.title()}>
          Bar Chart - Negative
        </h3>
        <div mix={card.description()}>January - June 2024</div>
      </div>
      <div mix={card.content()}>
        <chart.Context config={chartConfig}>
          <div mix={chart.container()}>
            <BarChart data={chartData} aria-labelledby={`${handle.id}-title`}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" hide />
              <YAxis hide domain={visitorsDomain} />
              <div mix={chart.tooltip({ cursor: false })}>
                <ChartTooltipContent hideLabel hideIndicator />
              </div>
              <Bar dataKey="visitors">
                <LabelList position="top" dataKey="month" />
                {chartData.map((item) => (
                  <Cell key={item.month} fill={item.visitors > 0 ? 'var(--chart-1)' : 'var(--chart-2)'} />
                ))}
              </Bar>
            </BarChart>
          </div>
        </chart.Context>
      </div>
      <div mix={[card.footer(), footerStyles]}>
        <div mix={trendStyles}>
          Trending up by 5.2% this month <TrendingUpIcon />
        </div>
        <div mix={mutedStyles}>Showing total visitors for the last 6 months</div>
      </div>
    </div>
  )
})
