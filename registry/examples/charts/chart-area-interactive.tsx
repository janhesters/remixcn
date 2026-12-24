// RemixCN Area Chart - Interactive: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { addDays, compareDates, formatCivilDate } from '#remixcn/lib/civil-date.ts'
import type { CivilDate } from '#remixcn/lib/civil-date.ts'
import { card } from '#remixcn/ui/card.tsx'
import {
  Area,
  AreaChart,
  CartesianGrid,
  chart,
  ChartLegend,
  ChartLegendContent,
  ChartTooltipContent,
  LinearGradient,
  XAxis,
} from '#remixcn/ui/chart.tsx'
import type { ChartConfig } from '#remixcn/ui/chart.tsx'
import { onSelectChange, select } from '#remixcn/ui/select.tsx'

const chartData: Array<{ date: CivilDate; desktop: number; mobile: number }> = [
  { date: '2024-04-01', desktop: 222, mobile: 150 },
  { date: '2024-04-02', desktop: 97, mobile: 180 },
  { date: '2024-04-03', desktop: 167, mobile: 120 },
  { date: '2024-04-04', desktop: 242, mobile: 260 },
  { date: '2024-04-05', desktop: 373, mobile: 290 },
  { date: '2024-04-06', desktop: 301, mobile: 340 },
  { date: '2024-04-07', desktop: 245, mobile: 180 },
  { date: '2024-04-08', desktop: 409, mobile: 320 },
  { date: '2024-04-09', desktop: 59, mobile: 110 },
  { date: '2024-04-10', desktop: 261, mobile: 190 },
  { date: '2024-04-11', desktop: 327, mobile: 350 },
  { date: '2024-04-12', desktop: 292, mobile: 210 },
  { date: '2024-04-13', desktop: 342, mobile: 380 },
  { date: '2024-04-14', desktop: 137, mobile: 220 },
  { date: '2024-04-15', desktop: 120, mobile: 170 },
  { date: '2024-04-16', desktop: 138, mobile: 190 },
  { date: '2024-04-17', desktop: 446, mobile: 360 },
  { date: '2024-04-18', desktop: 364, mobile: 410 },
  { date: '2024-04-19', desktop: 243, mobile: 180 },
  { date: '2024-04-20', desktop: 89, mobile: 150 },
  { date: '2024-04-21', desktop: 137, mobile: 200 },
  { date: '2024-04-22', desktop: 224, mobile: 170 },
  { date: '2024-04-23', desktop: 138, mobile: 230 },
  { date: '2024-04-24', desktop: 387, mobile: 290 },
  { date: '2024-04-25', desktop: 215, mobile: 250 },
  { date: '2024-04-26', desktop: 75, mobile: 130 },
  { date: '2024-04-27', desktop: 383, mobile: 420 },
  { date: '2024-04-28', desktop: 122, mobile: 180 },
  { date: '2024-04-29', desktop: 315, mobile: 240 },
  { date: '2024-04-30', desktop: 454, mobile: 380 },
  { date: '2024-05-01', desktop: 165, mobile: 220 },
  { date: '2024-05-02', desktop: 293, mobile: 310 },
  { date: '2024-05-03', desktop: 247, mobile: 190 },
  { date: '2024-05-04', desktop: 385, mobile: 420 },
  { date: '2024-05-05', desktop: 481, mobile: 390 },
  { date: '2024-05-06', desktop: 498, mobile: 520 },
  { date: '2024-05-07', desktop: 388, mobile: 300 },
  { date: '2024-05-08', desktop: 149, mobile: 210 },
  { date: '2024-05-09', desktop: 227, mobile: 180 },
  { date: '2024-05-10', desktop: 293, mobile: 330 },
  { date: '2024-05-11', desktop: 335, mobile: 270 },
  { date: '2024-05-12', desktop: 197, mobile: 240 },
  { date: '2024-05-13', desktop: 197, mobile: 160 },
  { date: '2024-05-14', desktop: 448, mobile: 490 },
  { date: '2024-05-15', desktop: 473, mobile: 380 },
  { date: '2024-05-16', desktop: 338, mobile: 400 },
  { date: '2024-05-17', desktop: 499, mobile: 420 },
  { date: '2024-05-18', desktop: 315, mobile: 350 },
  { date: '2024-05-19', desktop: 235, mobile: 180 },
  { date: '2024-05-20', desktop: 177, mobile: 230 },
  { date: '2024-05-21', desktop: 82, mobile: 140 },
  { date: '2024-05-22', desktop: 81, mobile: 120 },
  { date: '2024-05-23', desktop: 252, mobile: 290 },
  { date: '2024-05-24', desktop: 294, mobile: 220 },
  { date: '2024-05-25', desktop: 201, mobile: 250 },
  { date: '2024-05-26', desktop: 213, mobile: 170 },
  { date: '2024-05-27', desktop: 420, mobile: 460 },
  { date: '2024-05-28', desktop: 233, mobile: 190 },
  { date: '2024-05-29', desktop: 78, mobile: 130 },
  { date: '2024-05-30', desktop: 340, mobile: 280 },
  { date: '2024-05-31', desktop: 178, mobile: 230 },
  { date: '2024-06-01', desktop: 178, mobile: 200 },
  { date: '2024-06-02', desktop: 470, mobile: 410 },
  { date: '2024-06-03', desktop: 103, mobile: 160 },
  { date: '2024-06-04', desktop: 439, mobile: 380 },
  { date: '2024-06-05', desktop: 88, mobile: 140 },
  { date: '2024-06-06', desktop: 294, mobile: 250 },
  { date: '2024-06-07', desktop: 323, mobile: 370 },
  { date: '2024-06-08', desktop: 385, mobile: 320 },
  { date: '2024-06-09', desktop: 438, mobile: 480 },
  { date: '2024-06-10', desktop: 155, mobile: 200 },
  { date: '2024-06-11', desktop: 92, mobile: 150 },
  { date: '2024-06-12', desktop: 492, mobile: 420 },
  { date: '2024-06-13', desktop: 81, mobile: 130 },
  { date: '2024-06-14', desktop: 426, mobile: 380 },
  { date: '2024-06-15', desktop: 307, mobile: 350 },
  { date: '2024-06-16', desktop: 371, mobile: 310 },
  { date: '2024-06-17', desktop: 475, mobile: 520 },
  { date: '2024-06-18', desktop: 107, mobile: 170 },
  { date: '2024-06-19', desktop: 341, mobile: 290 },
  { date: '2024-06-20', desktop: 408, mobile: 450 },
  { date: '2024-06-21', desktop: 169, mobile: 210 },
  { date: '2024-06-22', desktop: 317, mobile: 270 },
  { date: '2024-06-23', desktop: 480, mobile: 530 },
  { date: '2024-06-24', desktop: 132, mobile: 180 },
  { date: '2024-06-25', desktop: 141, mobile: 190 },
  { date: '2024-06-26', desktop: 434, mobile: 380 },
  { date: '2024-06-27', desktop: 448, mobile: 490 },
  { date: '2024-06-28', desktop: 149, mobile: 200 },
  { date: '2024-06-29', desktop: 103, mobile: 160 },
  { date: '2024-06-30', desktop: 446, mobile: 400 },
]

const chartConfig = {
  visitors: {
    label: 'Visitors',
  },
  desktop: {
    label: 'Desktop',
    color: 'var(--chart-1)',
  },
  mobile: {
    label: 'Mobile',
    color: 'var(--chart-2)',
  },
} satisfies ChartConfig

/** The last day of the data, which the ranges count back from. */
const lastDay: CivilDate = '2024-06-30'

type TimeRange = '90d' | '30d' | '7d'

const ranges: Array<{ value: TimeRange; days: number; label: string }> = [
  { value: '90d', days: 90, label: 'Last 3 months' },
  { value: '30d', days: 30, label: 'Last 30 days' },
  { value: '7d', days: 7, label: 'Last 7 days' },
]

const rangeLabels = Object.fromEntries(ranges.map((range) => [range.value, range.label]))

const isRange = (value: unknown): value is TimeRange => ranges.some((range) => range.value === value)

/** The days of a range: those from `days` before the last day on. */
function daysInRange(range: TimeRange) {
  let days = ranges.find((entry) => entry.value === range)!.days
  let first = addDays(lastDay, -days)
  return chartData.filter((row) => compareDates(row.date, first) >= 0)
}

const shortDate = (value: unknown) =>
  formatCivilDate(String(value) as CivilDate, 'en-US', { month: 'short', day: 'numeric' })

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const cardStyles = css({ width: '100%', paddingBlockStart: 0 })
const headerStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: space(2),
  paddingBlock: space(5),
  borderBlockEnd: '1px solid var(--border)',
})
const titleStyles = css({ display: 'grid', flex: '1 1 0%', gap: space(1) })
// As in shadcn, the select shows from 40rem.
const selectStyles = css({
  display: 'none',
  width: '10rem',
  marginInlineStart: 'auto',
  '@media (width >= 40rem)': { display: 'flex' },
})
const contentStyles = css({
  paddingInline: space(2),
  paddingBlockStart: space(4),
  '@media (width >= 40rem)': { paddingInline: space(6), paddingBlockStart: space(6) },
})
const containerStyles = css({ aspectRatio: 'auto', height: '15.625rem', width: '100%' })

/** A stacked area chart of each day's visitors, filled with fading gradients, whose select picks the last 3 months, 30 days or 7 days. */
export const ChartAreaInteractive = clientEntry(import.meta.url, function ChartAreaInteractive(handle: Handle) {
  let timeRange: TimeRange = '90d'

  return () => (
    <div mix={[card(), cardStyles]}>
      <div mix={[card.header(), headerStyles]}>
        <div mix={titleStyles}>
          <h3 id={`${handle.id}-title`} mix={card.title()}>
            Area Chart - Interactive
          </h3>
          <div mix={card.description()}>Showing total visitors for the last 3 months</div>
        </div>
        <select.Context value={timeRange} items={rangeLabels}>
          <button
            aria-label="Select a value"
            mix={[
              select.trigger(),
              selectStyles,
              onSelectChange(({ value }) => {
                if (!isRange(value)) return
                timeRange = value
                void handle.update()
              }),
            ]}
          >
            <span mix={select.value({ placeholder: 'Last 3 months' })} />
          </button>
          <select.Portal>
            <div mix={select.content()}>
              <div mix={select.scrollButton({ direction: 'up' })} />
              {ranges.map((range) => (
                <div key={range.value} mix={select.item({ value: range.value })}>
                  {range.label}
                </div>
              ))}
              <div mix={select.scrollButton({ direction: 'down' })} />
            </div>
          </select.Portal>
          <select mix={select.hiddenInput()}>
            <select.Options />
          </select>
        </select.Context>
      </div>
      <div mix={[card.content(), contentStyles]}>
        {/* Labels may use their chart's parent's padding. This one has none, so the last date stays inside the chart. */}
        <div>
          <chart.Context config={chartConfig}>
            <div mix={[chart.container(), containerStyles]}>
              <AreaChart data={daysInRange(timeRange)} margin={{ bottom: 4 }} aria-labelledby={`${handle.id}-title`}>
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
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={14}
                  minTickGap={32}
                  tickFormatter={shortDate}
                />
                <div mix={chart.tooltip({ cursor: false })}>
                  <ChartTooltipContent labelFormatter={(label) => shortDate(label)} indicator="dot" />
                </div>
                <Area
                  dataKey="mobile"
                  type="natural"
                  fill="url(#fillMobile)"
                  stroke="var(--color-mobile)"
                  stackId="a"
                />
                <Area
                  dataKey="desktop"
                  type="natural"
                  fill="url(#fillDesktop)"
                  stroke="var(--color-desktop)"
                  stackId="a"
                />
                <ChartLegend content={<ChartLegendContent />} />
              </AreaChart>
            </div>
          </chart.Context>
        </div>
      </div>
    </div>
  )
})
