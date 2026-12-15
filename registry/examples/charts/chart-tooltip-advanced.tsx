// RemixCN Tooltip - Advanced: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { formatCivilDate } from '#remixcn/lib/civil-date.ts'
import type { CivilDate } from '#remixcn/lib/civil-date.ts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'
import { Bar, BarChart, chart, ChartTooltipContent, XAxis } from '#remixcn/ui/chart.tsx'
import type { ChartConfig } from '#remixcn/ui/chart.tsx'

const chartData = [
  { date: '2024-07-15', running: 450, swimming: 300 },
  { date: '2024-07-16', running: 380, swimming: 420 },
  { date: '2024-07-17', running: 520, swimming: 120 },
  { date: '2024-07-18', running: 140, swimming: 550 },
  { date: '2024-07-19', running: 600, swimming: 350 },
  { date: '2024-07-20', running: 480, swimming: 400 },
]

const chartConfig = {
  date: { label: 'Date' },
  running: { label: 'Running', color: 'var(--chart-1)' },
  swimming: { label: 'Swimming', color: 'var(--chart-2)' },
} satisfies ChartConfig

const weekday = (value: unknown) => formatCivilDate(String(value) as CivilDate, 'en-US', { weekday: 'short' })
const cardStyles = css({ width: '100%' })
const valueStyles = css({
  display: 'flex',
  alignItems: 'baseline',
  gap: '0.125rem',
  marginInlineStart: 'auto',
  fontFamily: 'var(--font-mono)',
  fontWeight: 500,
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--foreground)',
})
const unitStyles = css({ fontWeight: 400, color: 'var(--muted-foreground)' })
const tooltipStyles = css({ width: '11.25rem' })
const swatchStyles = css({
  width: '0.625rem',
  height: '0.625rem',
  flexShrink: 0,
  borderRadius: '2px',
  backgroundColor: 'var(--color-bg)',
})
const totalStyles = css({
  display: 'flex',
  flexBasis: '100%',
  alignItems: 'center',
  marginBlockStart: '0.375rem',
  paddingBlockStart: '0.375rem',
  borderBlockStart: '1px solid var(--border)',
  fontSize: 'var(--text-xs)',
  fontWeight: 500,
  color: 'var(--foreground)',
})

type Row = (typeof chartData)[number]

const formatter = (value: number | string, name: string, _item: unknown, index: number, row: object) => (
  <>
    <div mix={swatchStyles} style={{ '--color-bg': `var(--color-${name})` }} />
    {chartConfig[name as keyof typeof chartConfig]?.label ?? name}
    <div mix={valueStyles}>
      {value}
      <span mix={unitStyles}>kcal</span>
    </div>
    {index === 1 ? (
      <div mix={totalStyles}>
        Total
        <div mix={valueStyles}>
          {(row as Row).running + (row as Row).swimming}
          <span mix={unitStyles}>kcal</span>
        </div>
      </div>
    ) : null}
  </>
)

/** Each row drawn by `formatter`, with a total under the last one. */
export const ChartTooltipAdvanced = clientEntry(import.meta.url, function ChartTooltipAdvanced(handle: Handle) {
  return () => (
    <Card mix={cardStyles}>
      <CardHeader>
        <CardTitle level={3} id={`${handle.id}-title`}>
          Tooltip - Advanced
        </CardTitle>
        <CardDescription>Tooltip with custom formatter and total.</CardDescription>
      </CardHeader>
      <CardContent>
        <chart.Context config={chartConfig}>
          <div mix={chart.container()}>
            <BarChart data={chartData} aria-labelledby={`${handle.id}-title`}>
              <XAxis dataKey="date" tickLine={false} tickMargin={10} axisLine={false} tickFormatter={weekday} />
              <Bar dataKey="running" stackId="a" radius={[0, 0, 4, 4]} />
              <Bar dataKey="swimming" stackId="a" radius={[4, 4, 0, 0]} />
              <div mix={chart.tooltip({ cursor: false, defaultIndex: 1 })}>
                <ChartTooltipContent hideLabel mix={tooltipStyles} formatter={formatter} />
              </div>
            </BarChart>
          </div>
        </chart.Context>
      </CardContent>
    </Card>
  )
})
