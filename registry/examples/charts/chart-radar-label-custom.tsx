// RemixCN Radar Chart - Custom Label: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'
import { chart, ChartTooltipContent, PolarAngleAxis, PolarGrid, Radar, RadarChart } from '#remixcn/ui/chart.tsx'
import type { ChartConfig, PolarAngleTickProps } from '#remixcn/ui/chart.tsx'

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
const headerStyles = css({ justifyItems: 'center', textAlign: 'center' })
const contentStyles = css({ flex: '1 1 auto' })
// Each label's two lines, in pixels, reach past the radar's spokes. A narrow card keeps room for them beside the
// chart, until the card's own padding, which grows with the text, gives it.
const containerStyles = css({
  marginInline: 'auto',
  aspectRatio: '1',
  width: 'min(100% - max(0px, 80px - 2rem), 15.625rem)',
  maxHeight: '15.625rem',
})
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
const tickStyles = css({ fill: 'var(--foreground)' })
const mutedTickStyles = css({ fill: 'var(--muted-foreground)' })

/** Each month's desktop and mobile visitors, then its name below them. */
function monthTick({ x, y, textAnchor, index }: PolarAngleTickProps) {
  let row = chartData[index]!
  return (
    <text
      x={x}
      y={y + (index === 0 ? -10 : 0)}
      text-anchor={textAnchor}
      font-size={13}
      font-weight={500}
      mix={tickStyles}
    >
      <tspan>{row.desktop}</tspan>
      <tspan mix={mutedTickStyles}>/</tspan>
      <tspan>{row.mobile}</tspan>
      <tspan x={x} dy="1rem" font-size={12} mix={mutedTickStyles}>
        {row.month}
      </tspan>
    </text>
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

/** A radar whose labels show each month's desktop and mobile visitors above its name. */
export const ChartRadarLabelCustom = clientEntry(import.meta.url, function ChartRadarLabelCustom(handle: Handle) {
  return () => (
    <Card mix={cardStyles}>
      <CardHeader mix={headerStyles}>
        <CardTitle level={3} id={`${handle.id}-title`}>
          Radar Chart - Custom Label
        </CardTitle>
        <CardDescription>Showing total visitors for the last 6 months</CardDescription>
      </CardHeader>
      <CardContent mix={contentStyles}>
        <chart.Context config={chartConfig}>
          <div mix={[chart.container(), containerStyles]}>
            <RadarChart
              data={chartData}
              margin={{ top: 10, right: 10, bottom: 10, left: 10 }}
              aria-labelledby={`${handle.id}-title`}
            >
              <div mix={chart.tooltip({ cursor: false })}>
                <ChartTooltipContent indicator="line" />
              </div>
              <PolarAngleAxis dataKey="month" tick={monthTick} />
              <PolarGrid />
              <Radar dataKey="desktop" fill="var(--color-desktop)" fillOpacity={0.6} />
              <Radar dataKey="mobile" fill="var(--color-mobile)" />
            </RadarChart>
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
