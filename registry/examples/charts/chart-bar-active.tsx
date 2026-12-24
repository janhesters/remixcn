// RemixCN Bar Chart - Active: https://remixcn.com/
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
  chart,
  ChartTooltipContent,
  Rectangle,
  XAxis,
  YAxis,
} from '#remixcn/ui/chart.tsx'
import type { BarShapeProps, ChartConfig } from '#remixcn/ui/chart.tsx'

const chartData = [
  { browser: 'chrome', visitors: 187, fill: 'var(--color-chrome)' },
  { browser: 'safari', visitors: 200, fill: 'var(--color-safari)' },
  { browser: 'firefox', visitors: 275, fill: 'var(--color-firefox)' },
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
// The scale ends just above the tallest bar. It fits these visitors: for your
// own data, set another domain, or leave it out.
const visitorsDomain: [number, number] = [0, 280]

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

const browserLabel = (value: unknown) => chartConfig[value as keyof typeof chartConfig]?.label ?? String(value)

const ACTIVE_INDEX = 2

/** Draws the bar of ACTIVE_INDEX lighter, with a dashed edge in its own color. */
function activeBar({ index, ...props }: BarShapeProps) {
  return index === ACTIVE_INDEX ? (
    <Rectangle {...props} fillOpacity={0.8} stroke={props.fill} strokeDasharray={4} strokeDashoffset={4} />
  ) : (
    <Rectangle {...props} />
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

/** One bar per browser, with the third drawn lighter and outlined to stand out. */
export const ChartBarActive = clientEntry(import.meta.url, function ChartBarActive(handle: Handle) {
  return () => (
    <div mix={[card(), cardStyles]}>
      <div mix={card.header()}>
        <h3 id={`${handle.id}-title`} mix={card.title()}>
          Bar Chart - Active
        </h3>
        <div mix={card.description()}>January - June 2024</div>
      </div>
      <div mix={card.content()}>
        <chart.Context config={chartConfig}>
          <div mix={chart.container()}>
            <BarChart data={chartData} margin={{ bottom: 2 }} aria-labelledby={`${handle.id}-title`}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="browser" tickLine={false} tickMargin={16} axisLine={false} tickFormatter={browserLabel} />
              <YAxis hide domain={visitorsDomain} />
              <div mix={chart.tooltip({ cursor: false })}>
                <ChartTooltipContent hideLabel />
              </div>
              <Bar dataKey="visitors" strokeWidth={2} radius={8} shape={activeBar} />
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
