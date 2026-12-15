// RemixCN Radial Chart - Stacked: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'
import { chart, ChartCenterLabel, ChartTooltipContent, RadialBar, RadialBarChart } from '#remixcn/ui/chart.tsx'
import type { ChartConfig } from '#remixcn/ui/chart.tsx'

const chartData = [{ month: 'january', mobile: 570, desktop: 1260 }]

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
const headerStyles = css({ justifyItems: 'center', textAlign: 'center' })
const contentStyles = css({ display: 'flex', flex: '1 1 auto', alignItems: 'center', paddingBlockEnd: 0 })
const containerStyles = css({ marginInline: 'auto', aspectRatio: '1', width: '100%', maxWidth: '15.625rem' })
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
const totalStyles = css({ fill: 'var(--foreground)', fontSize: 'var(--text-2xl)', fontWeight: 700 })
const captionStyles = css({ fill: 'var(--muted-foreground)' })

const totalVisitors = chartData[0]!.desktop + chartData[0]!.mobile

function TrendingUpIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </Icon>
  )
}

/** A half ring of mobile and desktop visitors that follow each other, with their total in the middle. */
export const ChartRadialStacked = clientEntry(import.meta.url, function ChartRadialStacked(handle: Handle) {
  return () => (
    <Card mix={cardStyles}>
      <CardHeader mix={headerStyles}>
        <CardTitle level={3} id={`${handle.id}-title`}>
          Radial Chart - Stacked
        </CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent mix={contentStyles}>
        <chart.Context config={chartConfig}>
          <div mix={[chart.container(), containerStyles]}>
            <RadialBarChart
              data={chartData}
              endAngle={180}
              innerRadius={80}
              outerRadius={110}
              aria-labelledby={`${handle.id}-title`}
            >
              <div mix={chart.tooltip({ cursor: false })}>
                <ChartTooltipContent hideLabel />
              </div>
              <RadialBar dataKey="mobile" fill="var(--color-mobile)" stackId="a" cornerRadius={5} />
              <RadialBar dataKey="desktop" stackId="a" cornerRadius={5} fill="var(--color-desktop)" />
              <ChartCenterLabel
                content={({ cx, cy }) => (
                  <text x={cx} y={cy} text-anchor="middle">
                    <tspan x={cx} y={cy - 16} mix={totalStyles}>
                      {totalVisitors.toLocaleString('en-US')}
                    </tspan>
                    <tspan x={cx} y={cy + 4} mix={captionStyles}>
                      Visitors
                    </tspan>
                  </text>
                )}
              />
            </RadialBarChart>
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
