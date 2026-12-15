// RemixCN Pie Chart - Interactive: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'
import { chart, ChartCenterLabel, chartStyle, ChartTooltipContent, Pie, PieChart, Sector } from '#remixcn/ui/chart.tsx'
import type { ChartConfig, SectorShapeProps } from '#remixcn/ui/chart.tsx'
import { onSelectChange, select } from '#remixcn/ui/select.tsx'

const desktopData = [
  { month: 'january', desktop: 186, fill: 'var(--color-january)' },
  { month: 'february', desktop: 305, fill: 'var(--color-february)' },
  { month: 'march', desktop: 237, fill: 'var(--color-march)' },
  { month: 'april', desktop: 173, fill: 'var(--color-april)' },
  { month: 'may', desktop: 209, fill: 'var(--color-may)' },
]

const chartConfig = {
  visitors: {
    label: 'Visitors',
  },
  desktop: {
    label: 'Desktop',
  },
  mobile: {
    label: 'Mobile',
  },
  january: {
    label: 'January',
    color: 'var(--chart-1)',
  },
  february: {
    label: 'February',
    color: 'var(--chart-2)',
  },
  march: {
    label: 'March',
    color: 'var(--chart-3)',
  },
  april: {
    label: 'April',
    color: 'var(--chart-4)',
  },
  may: {
    label: 'May',
    color: 'var(--chart-5)',
  },
} satisfies ChartConfig

const months = desktopData.map((item) => item.month)
const monthLabels = Object.fromEntries(
  months.map((month) => [month, chartConfig[month as keyof typeof chartConfig].label]),
)

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const cardStyles = css({ width: '100%' })
const headerStyles = css({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'start',
  paddingBlockEnd: 0,
})
const titleStyles = css({ display: 'grid', gap: space(1) })
const selectStyles = css({
  width: '8.125rem',
  marginInlineStart: 'auto',
  paddingInlineStart: space(2.5),
})
const itemStyles = css({ display: 'flex', alignItems: 'center', gap: space(2), fontSize: 'var(--text-xs)' })
const swatchStyles = css({
  display: 'flex',
  width: space(3),
  height: space(3),
  flexShrink: 0,
  borderRadius: 'var(--radius-xs)',
})
const contentStyles = css({ display: 'flex', flex: '1 1 auto', justifyContent: 'center', paddingBlockEnd: 0 })
const containerStyles = css({ marginInline: 'auto', aspectRatio: '1', width: '100%', maxWidth: '18.75rem' })

/** A donut whose select picks a month: its slice reaches out with a ring around it, and its visitors show in the middle. */
export const ChartPieInteractive = clientEntry(import.meta.url, function ChartPieInteractive(handle: Handle) {
  let activeMonth = desktopData[0]!.month

  /** Draws the picked month's slice 10 pixels wider, with a thin ring around it. */
  function monthSlice({ index, outerRadius, ...props }: SectorShapeProps) {
    if (desktopData[index]?.month !== activeMonth) return <Sector {...props} outerRadius={outerRadius} />
    return (
      <g>
        <Sector {...props} outerRadius={outerRadius + 10} />
        <Sector {...props} outerRadius={outerRadius + 25} innerRadius={outerRadius + 12} />
      </g>
    )
  }

  return () => {
    let active = desktopData.find((item) => item.month === activeMonth)!

    return (
      <Card mix={cardStyles} style={chartStyle(chartConfig)}>
        <CardHeader mix={headerStyles}>
          <div mix={titleStyles}>
            <CardTitle level={3} id={`${handle.id}-title`}>
              Pie Chart - Interactive
            </CardTitle>
            <CardDescription>January - June 2024</CardDescription>
          </div>
          <select.Context value={activeMonth} items={monthLabels}>
            <button
              aria-label="Select a value"
              mix={[
                select.trigger({ size: 'sm' }),
                selectStyles,
                onSelectChange(({ value }) => {
                  if (typeof value !== 'string' || !months.includes(value)) return
                  activeMonth = value
                  void handle.update()
                }),
              ]}
            >
              <span mix={select.value({ placeholder: 'Select month' })} />
            </button>
            <select.Portal>
              <div mix={select.content()}>
                <div mix={select.scrollButton({ direction: 'up' })} />
                {months.map((month) => (
                  <div key={month} mix={select.item({ value: month })}>
                    <span mix={itemStyles}>
                      <span mix={swatchStyles} style={{ backgroundColor: `var(--color-${month})` }} />
                      {monthLabels[month]}
                    </span>
                  </div>
                ))}
                <div mix={select.scrollButton({ direction: 'down' })} />
              </div>
            </select.Portal>
            <select mix={select.hiddenInput()}>
              <select.Options />
            </select>
          </select.Context>
        </CardHeader>
        <CardContent mix={contentStyles}>
          <chart.Context config={chartConfig}>
            <div mix={[chart.container(), containerStyles]}>
              <PieChart aria-labelledby={`${handle.id}-title`}>
                <div mix={chart.tooltip({ cursor: false })}>
                  <ChartTooltipContent hideLabel />
                </div>
                <Pie
                  data={desktopData}
                  dataKey="desktop"
                  nameKey="month"
                  innerRadius={60}
                  strokeWidth={5}
                  shape={monthSlice}
                />
                <ChartCenterLabel value={active.desktop.toLocaleString('en-US')} caption="Visitors" />
              </PieChart>
            </div>
          </chart.Context>
        </CardContent>
      </Card>
    )
  }
})
