// RemixCN Radial Chart - Text: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'
import { chart, ChartCenterLabel, PolarGrid, RadialBar, RadialBarChart } from '#remixcn/ui/chart.tsx'
import type { ChartConfig } from '#remixcn/ui/chart.tsx'

const chartData = [{ browser: 'safari', visitors: 200, fill: 'var(--color-safari)' }]

const chartConfig = {
  visitors: {
    label: 'Visitors',
  },
  safari: {
    label: 'Safari',
    color: 'var(--chart-2)',
  },
} satisfies ChartConfig

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const cardStyles = css({ width: '100%' })
const headerStyles = css({ justifyItems: 'center', textAlign: 'center' })
const contentStyles = css({ flex: '1 1 auto' })
const containerStyles = css({ marginInline: 'auto', aspectRatio: '1', maxHeight: '15.625rem' })
const footerStyles = css({ flexDirection: 'column', gap: space(2), fontSize: 'var(--text-sm)', textAlign: 'center' })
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

/** One ring over its track, with its value in the center. */
export const ChartRadialText = clientEntry(import.meta.url, function ChartRadialText(handle: Handle) {
  return () => (
    <Card mix={cardStyles}>
      <CardHeader mix={headerStyles}>
        <CardTitle level={3} id={`${handle.id}-title`}>
          Radial Chart - Text
        </CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent mix={contentStyles}>
        <chart.Context config={chartConfig}>
          <div mix={[chart.container(), containerStyles]}>
            <RadialBarChart
              data={chartData}
              startAngle={0}
              endAngle={250}
              innerRadius={80}
              outerRadius={90}
              aria-labelledby={`${handle.id}-title`}
            >
              <PolarGrid
                gridType="circle"
                radialLines={false}
                stroke="none"
                polarRadius={[90, 80]}
                fill={['var(--muted)', 'var(--background)']}
              />
              <RadialBar dataKey="visitors" nameKey="browser" background cornerRadius={10} />
              <ChartCenterLabel value={chartData[0]!.visitors.toLocaleString('en-US')} caption="Visitors" size="lg" />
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
