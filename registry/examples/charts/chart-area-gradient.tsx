// RemixCN Area Chart - Gradient: https://remixcn.com/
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
  ChartTooltipContent,
  LinearGradient,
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

/** Two stacked areas, each filled with a gradient of its color that fades toward the bottom. */
export const ChartAreaGradient = clientEntry(import.meta.url, function ChartAreaGradient(handle: Handle) {
  return () => (
    <div mix={[card(), cardStyles]}>
      <div mix={card.header()}>
        <h3 id={`${handle.id}-title`} mix={card.title()}>
          Area Chart - Gradient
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
                <ChartTooltipContent />
              </div>
              <LinearGradient
                id="fillDesktop"
                stops={[
                  { offset: '5%', color: 'var(--color-desktop)', opacity: 0.8 },
                  { offset: '95%', color: 'var(--color-desktop)', opacity: 0.1 },
                ]}
              />
              <LinearGradient
                id="fillMobile"
                stops={[
                  { offset: '5%', color: 'var(--color-mobile)', opacity: 0.8 },
                  { offset: '95%', color: 'var(--color-mobile)', opacity: 0.1 },
                ]}
              />
              <Area
                dataKey="mobile"
                type="natural"
                fill="url(#fillMobile)"
                fillOpacity={0.4}
                stroke="var(--color-mobile)"
                stackId="a"
              />
              <Area
                dataKey="desktop"
                type="natural"
                fill="url(#fillDesktop)"
                fillOpacity={0.4}
                stroke="var(--color-desktop)"
                stackId="a"
              />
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
