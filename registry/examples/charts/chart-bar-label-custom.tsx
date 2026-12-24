// RemixCN Bar Chart - Custom Label: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { card } from '#remixcn/ui/card.tsx'
import { Bar, BarChart, CartesianGrid, chart, ChartTooltipContent, LabelList, YAxis } from '#remixcn/ui/chart.tsx'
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
    color: 'var(--chart-2)',
  },
  mobile: {
    label: 'Mobile',
    color: 'var(--chart-2)',
  },
  label: {
    color: 'var(--background)',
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

function TrendingUpIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </Icon>
  )
}

/** Horizontal bars with each month's name inside its bar and its value after it. */
export const ChartBarLabelCustom = clientEntry(import.meta.url, function ChartBarLabelCustom(handle: Handle) {
  return () => (
    <div mix={[card(), cardStyles]}>
      <div mix={card.header()}>
        <h3 id={`${handle.id}-title`} mix={card.title()}>
          Bar Chart - Custom Label
        </h3>
        <div mix={card.description()}>January - June 2024</div>
      </div>
      <div mix={card.content()}>
        <chart.Context config={chartConfig}>
          <div mix={chart.container()}>
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 0, bottom: 0, left: 0, right: 16 }}
              aria-labelledby={`${handle.id}-title`}
            >
              <CartesianGrid horizontal={false} />
              <YAxis dataKey="month" hide />
              <div mix={chart.tooltip({ cursor: false })}>
                <ChartTooltipContent indicator="line" />
              </div>
              <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4}>
                <LabelList dataKey="month" position="insideLeft" offset={8} fill="var(--color-label)" fontSize={12} />
                <LabelList dataKey="desktop" position="right" offset={8} fill="var(--foreground)" fontSize={12} />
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
