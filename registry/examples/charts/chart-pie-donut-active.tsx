// RemixCN Pie Chart - Donut Active: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'
import { chart, ChartTooltipContent, Pie, PieChart, Sector } from '#remixcn/ui/chart.tsx'
import type { ChartConfig, SectorShapeProps } from '#remixcn/ui/chart.tsx'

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

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const cardStyles = css({ width: '100%' })
const headerStyles = css({ justifyItems: 'center', textAlign: 'center' })
const contentStyles = css({ flex: '1 1 auto' })
const containerStyles = css({ marginInline: 'auto', aspectRatio: '1', maxHeight: '15.625rem' })
const footerStyles = css({ flexDirection: 'column', textAlign: 'center', gap: space(2), fontSize: 'var(--text-sm)' })
const trendStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: space(2),
  fontWeight: 500,
  lineHeight: 1,
  '& svg': { width: space(4), height: space(4), flex: 'none' },
})
const mutedStyles = css({ color: 'var(--muted-foreground)', lineHeight: 1 })

const ACTIVE_INDEX = 0

/** Draws the slice of ACTIVE_INDEX 10 pixels wider than the others. */
function activeSlice({ index, outerRadius, ...props }: SectorShapeProps) {
  return index === ACTIVE_INDEX ? (
    <Sector {...props} outerRadius={outerRadius + 10} />
  ) : (
    <Sector {...props} outerRadius={outerRadius} />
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

/** A donut whose first slice reaches out past the others. */
export const ChartPieDonutActive = clientEntry(import.meta.url, function ChartPieDonutActive(handle: Handle) {
  return () => (
    <Card mix={cardStyles}>
      <CardHeader mix={headerStyles}>
        <CardTitle level={3} id={`${handle.id}-title`}>
          Pie Chart - Donut Active
        </CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent mix={contentStyles}>
        <chart.Context config={chartConfig}>
          <div mix={[chart.container(), containerStyles]}>
            <PieChart aria-labelledby={`${handle.id}-title`}>
              <div mix={chart.tooltip({ cursor: false })}>
                <ChartTooltipContent hideLabel />
              </div>
              <Pie
                data={chartData}
                dataKey="visitors"
                nameKey="browser"
                innerRadius={60}
                strokeWidth={5}
                shape={activeSlice}
              />
            </PieChart>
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
