// The alternate canvas's chart cards, after the Bar Chart, Pie Chart, Sleep
// Report, Weekly Fitness Summary, Analytics and Visitors cards of
// shadcn/create's preview block (MIT, Copyright (c) 2023 shadcn; SOURCES.md
// names the files), drawn with RemixCN's Chart in the preset's chart colors.
// Their figures are upstream's made-up ones.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { badge } from '../../../../registry/ui/badge.tsx'
import { button } from '../../../../registry/ui/button.tsx'
import { card } from '../../../../registry/ui/card.tsx'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  chart,
  ChartCenterLabel,
  ChartLegend,
  ChartLegendContent,
  ChartTooltipContent,
  Pie,
  PieChart,
  XAxis,
} from '../../../../registry/ui/chart.tsx'
import type { ChartConfig } from '../../../../registry/ui/chart.tsx'
import { progress } from '../../../../registry/ui/progress.tsx'
import { barRadius } from './canvas-01-kit.tsx'
import { framePreset } from './create-canvas.tsx'
import { followPreset } from './create-preset.ts'
import { Status } from './showcase-cards.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: string) => ({ fontSize: `var(--text-${size})`, lineHeight: `var(--text-${size}--line-height)` })
const shortMonth = (value: unknown) => String(value).slice(0, 3)

const styles = {
  full: css({ width: '100%' }),
  pushEnd: css({ marginInlineStart: 'auto' }),
  stack: css({ display: 'flex', flexDirection: 'column', gap: space(4), paddingBlockStart: 0 }),
  stack3: css({ display: 'flex', flexDirection: 'column', gap: space(3) }),
  lead: css(text('lg')),
  clamp: css({
    ...text('sm'),
    lineHeight: 1.375,
    overflow: 'hidden',
    display: '-webkit-box',
    '--line-clamp': '2',
    WebkitLineClamp: 'var(--line-clamp)',
    WebkitBoxOrient: 'vertical',
  }),
  chart: (height: string) => css({ width: '100%', height, aspectRatio: 'auto' }),
  totals: css({ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', width: '100%', margin: 0 }),
  total: css({
    paddingInline: space(2),
    textAlign: 'center',
    '& + &': { borderInlineStart: '1px solid color-mix(in oklab, var(--border) 60%, transparent)' },
  }),
  totalLabel: css({ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--muted-foreground)' }),
  totalValue: css({ margin: 0, ...text('sm'), fontWeight: 500, fontVariantNumeric: 'tabular-nums' }),
  pieHeader: css({ paddingBlockEnd: 0 }),
  pieContent: css({ paddingBlockStart: 0 }),
  pie: css({ marginInline: 'auto', aspectRatio: '1', maxHeight: '250px' }),
  pieFooter: css({ flexDirection: 'column', alignItems: 'stretch', gap: space(2) }),
  share: css({ display: 'flex', alignItems: 'center', ...text('xs') }),
  shareName: css({ fontWeight: 500 }),
  shareValue: css({ marginInlineStart: 'auto', color: 'var(--muted-foreground)', fontVariantNumeric: 'tabular-nums' }),
  stats: css({ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: space(2), margin: 0 }),
  stat: css({ display: 'flex', flexDirection: 'column-reverse', textAlign: 'center' }),
  statValue: css({ margin: 0, ...text('sm'), fontWeight: 500, fontVariantNumeric: 'tabular-nums' }),
  statLabel: css({ ...text('xs'), color: 'var(--muted-foreground)' }),
  days: css({
    display: 'grid',
    gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
    gap: space(1.5),
    margin: 0,
    padding: 0,
  }),
  day: css({
    listStyle: 'none',
    padding: space(1.5),
    borderRadius: 'var(--radius-md)',
    boxShadow: '0 0 0 1px var(--border)',
    textAlign: 'center',
  }),
  dayName: css({ ...text('sm'), color: 'var(--muted-foreground)' }),
  dayTrack: css({
    position: 'relative',
    height: space(16),
    marginBlockStart: space(1),
    overflow: 'hidden',
    borderRadius: 'var(--radius-sm)',
    backgroundColor: 'var(--muted)',
  }),
  dayFill: css({
    position: 'absolute',
    insetInline: 0,
    insetBlockEnd: 0,
    borderRadius: 'var(--radius-sm)',
    backgroundColor: 'var(--chart-3)',
  }),
  analytics: css({ width: '100%', maxWidth: '24rem', marginInline: 'auto', paddingBlockEnd: 0 }),
  analyticsChart: css({ width: '100%', aspectRatio: '1 / 0.35' }),
  visitors: css({ paddingBlockEnd: 0 }),
  flush: css({ paddingInline: 0 }),
  hiddenLabel: css({
    position: 'absolute',
    width: '1px',
    height: '1px',
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    whiteSpace: 'nowrap',
  }),
}

/** A card action that says what an app would open. */
function opener(handle: Handle) {
  let message = ''
  return {
    message: () => message,
    on: (text: string) =>
      on<HTMLElement>('click', () => {
        message = text
        void handle.update()
      }),
  }
}

const traffic = [
  { month: 'January', desktop: 186, mobile: 80 },
  { month: 'February', desktop: 305, mobile: 200 },
  { month: 'March', desktop: 237, mobile: 120 },
  { month: 'April', desktop: 73, mobile: 190 },
  { month: 'May', desktop: 209, mobile: 130 },
  { month: 'June', desktop: 214, mobile: 140 },
]

const trafficConfig = {
  desktop: { label: 'Desktop', color: 'var(--chart-1)' },
  mobile: { label: 'Mobile', color: 'var(--chart-2)' },
} satisfies ChartConfig

const desktopTotal = traffic.reduce((sum, row) => sum + row.desktop, 0)
const mobileTotal = traffic.reduce((sum, row) => sum + row.mobile, 0)
const mixDelta = Math.round(((desktopTotal - mobileTotal) / mobileTotal) * 100)

/**
 * Desktop and mobile traffic side by side in each month, with a dashed
 * tooltip and a legend, the totals and their mix. The bars are square under
 * the Lyra and Sera styles, as upstream's are.
 */
export const BarChartCard = clientEntry(import.meta.url, function BarChartCard(handle: Handle) {
  let shown = followPreset(handle, framePreset)
  let report = opener(handle)

  return () => {
    let radius = barRadius(shown.preset().style, 6)
    let title = `${handle.id}-title`
    return (
      <div data-create-bar-chart="" data-square-bars={radius === 0 ? '' : undefined} mix={[card(), shown.follow]}>
        <div mix={card.header()}>
          <div id={title} mix={[card.title(), styles.lead]}>
            Traffic channels
          </div>
          <div mix={[card.description(), styles.clamp]}>
            Monthly desktop and mobile traffic for the last six months—compare volume and mix across platforms and
            devices at a glance.
          </div>
        </div>
        <div mix={[card.content(), styles.stack]}>
          <chart.Context config={trafficConfig} locale="en-US">
            <div mix={[chart.container(), styles.chart('180px')]}>
              <BarChart data={traffic} margin={{ left: 0, right: 0, top: 8, bottom: 0 }} aria-labelledby={title}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="month" tickLine={false} tickMargin={8} axisLine={false} tickFormatter={shortMonth} />
                <div mix={chart.tooltip({ cursor: false })}>
                  <ChartTooltipContent indicator="dashed" />
                </div>
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="desktop" radius={radius} />
                <Bar dataKey="mobile" radius={radius} />
              </BarChart>
            </div>
          </chart.Context>
          <dl mix={styles.totals}>
            {[
              { label: 'Desktop', value: desktopTotal.toLocaleString('en-US') },
              { label: 'Mobile', value: mobileTotal.toLocaleString('en-US') },
              { label: 'Mix Delta', value: `${mixDelta > 0 ? '+' : ''}${mixDelta}%` },
            ].map((total) => (
              <div key={total.label} mix={styles.total}>
                <dt mix={styles.totalLabel}>{total.label}</dt>
                <dd mix={styles.totalValue}>{total.value}</dd>
              </div>
            ))}
          </dl>
          <Status message={report.message()} />
        </div>
        <div mix={card.footer()}>
          <button mix={[button(), styles.full, report.on('The report opens in an app. This preview stays here.')]}>
            View report
          </button>
        </div>
      </div>
    )
  }
})

const browsers = [
  { browser: 'chrome', visitors: 275 },
  { browser: 'safari', visitors: 200 },
  { browser: 'firefox', visitors: 287 },
  { browser: 'edge', visitors: 173 },
]

const browserConfig = {
  visitors: { label: 'Visitors' },
  chrome: { label: 'Chrome', color: 'var(--chart-1)' },
  safari: { label: 'Safari', color: 'var(--chart-2)' },
  firefox: { label: 'Firefox', color: 'var(--chart-3)' },
  edge: { label: 'Edge', color: 'var(--chart-4)' },
} satisfies ChartConfig

const totalVisitors = browsers.reduce((sum, row) => sum + row.visitors, 0)
const topBrowser = browsers.reduce((top, row) => (row.visitors > top.visitors ? row : top))
const topShare = Math.round((topBrowser.visitors / totalVisitors) * 100)
const topLabel = browserConfig[topBrowser.browser as keyof typeof browserConfig].label

/** A donut of four browsers with the total in its middle and a legend, the top browser's badge and its share. */
export const PieChartCard = clientEntry(import.meta.url, function PieChartCard(handle: Handle) {
  return () => {
    let title = `${handle.id}-title`
    return (
      <div mix={card()}>
        <div mix={[card.header(), styles.pieHeader]}>
          <div id={title} mix={card.title()}>
            Browser Share
          </div>
          <div mix={card.description()}>January - June 2026</div>
          <div mix={card.action()}>
            <span mix={badge({ variant: 'outline' })}>{topLabel}</span>
          </div>
        </div>
        <div mix={[card.content(), styles.pieContent]}>
          <chart.Context config={browserConfig} locale="en-US">
            <div mix={[chart.container(), styles.pie]}>
              <PieChart aria-labelledby={title}>
                <div mix={chart.tooltip({ cursor: false })}>
                  <ChartTooltipContent hideLabel />
                </div>
                <Pie data={browsers} dataKey="visitors" nameKey="browser" innerRadius={50} strokeWidth={5} />
                <ChartCenterLabel value={totalVisitors.toLocaleString('en-US')} caption="Visitors" />
                <ChartLegend content={<ChartLegendContent nameKey="browser" />} />
              </PieChart>
            </div>
          </chart.Context>
        </div>
        <div mix={[card.footer(), styles.pieFooter]}>
          <div mix={styles.share}>
            <span mix={styles.shareName}>{topLabel}</span>
            <span mix={styles.shareValue}>{topShare}%</span>
          </div>
          <div
            aria-label={`${topLabel} share`}
            style={{ '--primary': 'var(--chart-3)' }}
            mix={progress({ value: topShare })}
          >
            <div mix={progress.indicator()} />
          </div>
        </div>
      </div>
    )
  }
})

const sleep = [
  { hour: '10pm', deep: 0, light: 30, rem: 0 },
  { hour: '11pm', deep: 20, light: 10, rem: 0 },
  { hour: '12am', deep: 40, light: 0, rem: 10 },
  { hour: '1am', deep: 30, light: 5, rem: 15 },
  { hour: '2am', deep: 10, light: 20, rem: 30 },
  { hour: '3am', deep: 25, light: 10, rem: 20 },
  { hour: '4am', deep: 15, light: 25, rem: 10 },
  { hour: '5am', deep: 5, light: 35, rem: 15 },
  { hour: '6am', deep: 0, light: 20, rem: 25 },
]

const sleepConfig = {
  deep: { label: 'Deep', color: 'var(--chart-1)' },
  light: { label: 'Light', color: 'var(--chart-2)' },
  rem: { label: 'REM', color: 'var(--chart-3)' },
} satisfies ChartConfig

const sleepStats = [
  { label: 'Deep', value: '2h 10m' },
  { label: 'Light', value: '3h 48m' },
  { label: 'REM', value: '1h 26m' },
  { label: 'Score', value: '84' },
]

/**
 * A night's sleep stages stacked by hour, only the top one rounded, four
 * figures, a Good badge and Details. Upstream fixes each bar at 16 pixels;
 * RemixCN's chart has no bar width, so the gap between bars sets it.
 */
export const SleepReport = clientEntry(import.meta.url, function SleepReport(handle: Handle) {
  let details = opener(handle)

  return () => {
    let title = `${handle.id}-title`
    return (
      <div mix={card()}>
        <div mix={card.header()}>
          <div id={title} mix={card.title()}>
            Sleep Report
          </div>
          <div mix={card.description()}>Last night · 7h 24m</div>
        </div>
        <div mix={[card.content(), styles.stack3]}>
          <chart.Context config={sleepConfig} locale="en-US">
            <div mix={[chart.container(), styles.chart(space(32))]}>
              <BarChart
                data={sleep}
                margin={{ left: 0, right: 0, top: 0, bottom: 0 }}
                barCategoryGap="25%"
                aria-labelledby={title}
              >
                <XAxis dataKey="hour" hide />
                <Bar dataKey="deep" stackId="a" radius={0} />
                <Bar dataKey="light" stackId="a" radius={0} />
                <Bar dataKey="rem" stackId="a" radius={[2, 2, 0, 0]} />
              </BarChart>
            </div>
          </chart.Context>
          <dl mix={styles.stats}>
            {sleepStats.map((stat) => (
              <div key={stat.label} mix={styles.stat}>
                <dt mix={styles.statLabel}>{stat.label}</dt>
                <dd mix={styles.statValue}>{stat.value}</dd>
              </div>
            ))}
          </dl>
          <Status message={details.message()} />
        </div>
        <div mix={card.footer()}>
          <span mix={badge({ variant: 'outline' })}>Good</span>
          <button
            mix={[
              button({ variant: 'outline', size: 'sm' }),
              styles.pushEnd,
              details.on('The night’s details open in an app. This preview stays here.'),
            ]}
          >
            Details
          </button>
        </div>
      </div>
    )
  }
})

const weeklyLoad = [
  { day: 'M', name: 'Monday', load: 84 },
  { day: 'T', name: 'Tuesday', load: 52 },
  { day: 'W', name: 'Wednesday', load: 73 },
  { day: 'T', name: 'Thursday', load: 66 },
  { day: 'F', name: 'Friday', load: 91 },
  { day: 'S', name: 'Saturday', load: 48 },
  { day: 'S', name: 'Sunday', load: 61 },
]

/** Seven days, each a bar of its workout load, and View details. */
export const WeeklyFitnessSummary = clientEntry(import.meta.url, function WeeklyFitnessSummary(handle: Handle) {
  let details = opener(handle)

  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <div mix={card.title()}>Weekly Fitness Summary</div>
        <div mix={card.description()}>Calories and workout load by day</div>
      </div>
      <div mix={[card.content(), styles.stack3]}>
        <ul aria-label="Workout load by day" mix={styles.days}>
          {weeklyLoad.map((day) => (
            <li key={day.name} mix={styles.day}>
              <span aria-hidden="true" mix={styles.dayName}>
                {day.day}
              </span>
              <span mix={styles.hiddenLabel}>
                {day.name}: {day.load}%
              </span>
              <div aria-hidden="true" mix={styles.dayTrack}>
                <div mix={styles.dayFill} style={{ height: `${day.load}%` }} />
              </div>
            </li>
          ))}
        </ul>
        <Status message={details.message()} />
      </div>
      <div mix={card.footer()}>
        <button
          mix={[button(), styles.full, details.on('The week’s details open in an app. This preview stays here.')]}
        >
          View details
        </button>
      </div>
    </div>
  )
})

const visits = [
  { month: 'January', visitors: 186 },
  { month: 'February', visitors: 305 },
  { month: 'March', visitors: 237 },
  { month: 'April', visitors: 73 },
  { month: 'May', visitors: 209 },
  { month: 'June', visitors: 214 },
]

const visitsConfig = { visitors: { label: 'Visitors', color: 'var(--chart-1)' } } satisfies ChartConfig

/** A small card: the visitor count with its change, View Analytics, and a straight-lined area of six months. */
export const AnalyticsCard = clientEntry(import.meta.url, function AnalyticsCard(handle: Handle) {
  let analytics = opener(handle)

  return () => {
    let title = `${handle.id}-title`
    return (
      <div mix={[card({ size: 'sm' }), styles.analytics]}>
        <div mix={card.header()}>
          <div id={title} mix={card.title()}>
            Analytics
          </div>
          <div mix={card.description()}>
            418.2K Visitors <span mix={badge()}>+10%</span>
          </div>
          <div mix={card.action()}>
            <button
              mix={[
                button({ variant: 'outline', size: 'sm' }),
                analytics.on('Analytics open in an app. This preview stays here.'),
              ]}
            >
              View Analytics
            </button>
          </div>
        </div>
        <div mix={card.content()}>
          <Status message={analytics.message()} />
        </div>
        <chart.Context config={visitsConfig} locale="en-US">
          <div mix={[chart.container(), styles.analyticsChart]}>
            <AreaChart data={visits} margin={{ left: 0, right: 0 }} aria-labelledby={title}>
              <XAxis dataKey="month" hide tickFormatter={shortMonth} />
              <div mix={chart.tooltip({ cursor: false })}>
                <ChartTooltipContent indicator="line" hideLabel />
              </div>
              <Area dataKey="visitors" type="linear" fillOpacity={0.4} />
            </AreaChart>
          </div>
        </chart.Context>
      </div>
    )
  }
})

const desktopVisits = [
  { month: 'January', desktop: 186 },
  { month: 'February', desktop: 305 },
  { month: 'March', desktop: 237 },
  { month: 'April', desktop: 73 },
  { month: 'May', desktop: 209 },
  { month: 'June', desktop: 214 },
]

const desktopConfig = { desktop: { label: 'Desktop', color: 'var(--chart-1)' } } satisfies ChartConfig

const latest = desktopVisits[desktopVisits.length - 1]!.desktop
const previous = desktopVisits[desktopVisits.length - 2]!.desktop
const trend = previous === 0 ? 0 : Math.round(((latest - previous) / previous) * 100)

/** Six months of visitors as a soft curve, with the change since last month as a badge. */
export const Visitors = clientEntry(import.meta.url, function Visitors(handle: Handle) {
  return () => {
    let title = `${handle.id}-title`
    return (
      <div mix={[card(), styles.visitors]}>
        <div mix={card.header()}>
          <div id={title} mix={card.title()}>
            Visitors
          </div>
          <div mix={card.description()}>Last 6 months</div>
          <div mix={card.action()}>
            <span mix={badge({ variant: trend >= 0 ? 'secondary' : 'destructive' })}>
              {trend > 0 ? '+' : ''}
              {trend}% vs last month
            </span>
          </div>
        </div>
        <div mix={[card.content(), styles.flush]}>
          <chart.Context config={desktopConfig} locale="en-US">
            <div mix={[chart.container(), styles.chart(space(48))]}>
              <AreaChart data={desktopVisits} margin={{ left: 0, right: 0, top: 6, bottom: 0 }} aria-labelledby={title}>
                <XAxis
                  dataKey="month"
                  hide
                  tickLine={false}
                  axisLine={false}
                  tickMargin={6}
                  tickFormatter={shortMonth}
                />
                <div mix={chart.tooltip({ cursor: false })}>
                  <ChartTooltipContent indicator="line" />
                </div>
                <Area dataKey="desktop" type="natural" fillOpacity={0.15} strokeWidth={2} />
              </AreaChart>
            </div>
          </chart.Context>
        </div>
      </div>
    )
  }
})
