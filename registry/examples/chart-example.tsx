// RemixCN Chart examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import { mergeStyles, transition } from '#remixcn/lib/styles.ts'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { card } from '#remixcn/ui/card.tsx'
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
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  XAxis,
  YAxis,
} from '#remixcn/ui/chart.tsx'
import type { ChartConfig, ChartPayloadItem } from '#remixcn/ui/chart.tsx'

// Each example is a client entry, so its chart measures its box and the
// pointer and keyboard inspect its values. Without it, the chart stays as the
// server drew it, with its summary and table.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const cardStyles = css({ width: '100%' })
const footerStyles = css({
  display: 'grid',
  gap: space(2),
  justifyItems: 'start',
  fontSize: 'var(--text-sm)',
  '&[data-centered]': { justifyItems: 'center', marginInline: 'auto', textAlign: 'center' },
})
const trendStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: space(2),
  margin: 0,
  fontWeight: 500,
  lineHeight: 1.25,
  '& svg': { width: space(4), height: space(4), flex: 'none' },
})
const mutedStyles = css({ margin: 0, color: 'var(--muted-foreground)', lineHeight: 1.25 })
const centered = css({ justifyItems: 'center', textAlign: 'center' })
const tooltipPartsStyles = css({ display: 'block', aspectRatio: 'auto' })
const square = (maxHeight: string) => css({ marginInline: 'auto', aspectRatio: '1', maxHeight })
const tallStyles = css({ aspectRatio: 'auto', height: '15.625rem', width: '100%' })

const months = [
  { month: 'January', desktop: 186, mobile: 80 },
  { month: 'February', desktop: 305, mobile: 200 },
  { month: 'March', desktop: 237, mobile: 120 },
  { month: 'April', desktop: 73, mobile: 190 },
  { month: 'May', desktop: 209, mobile: 130 },
  { month: 'June', desktop: 214, mobile: 140 },
]

const visitsConfig = {
  month: { label: 'Month' },
  desktop: { label: 'Desktop', color: 'var(--chart-1)' },
  mobile: { label: 'Mobile', color: 'var(--chart-2)' },
} satisfies ChartConfig

const shortMonth = (value: unknown) => String(value).slice(0, 3)

function TrendingUpIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 17l6-6 4 4 8-8" />
      <path d="M15 7h6v6" />
    </Icon>
  )
}

function Trend(handle: Handle<{ centered?: boolean; children?: RemixNode }>) {
  return () => (
    <div data-centered={handle.props.centered ? '' : undefined} mix={footerStyles}>
      <p mix={trendStyles}>
        Trending up by 5.2% this month <TrendingUpIcon />
      </p>
      <p mix={mutedStyles}>{handle.props.children}</p>
    </div>
  )
}

// shadcn's "Your First Chart" builds one bar chart up step by step: the bars,
// then a grid, an axis, a tooltip and a legend. Its config sets the colors
// itself, so these charts look the same in every theme.
const firstChartConfig = {
  month: { label: 'Month' },
  desktop: { label: 'Desktop', color: '#2563eb' },
  mobile: { label: 'Mobile', color: '#60a5fa' },
} satisfies ChartConfig
// Under a hidden tick line, shadcn's charts still keep the line's 6px, so each
// axis here adds them to its tickMargin. The chart's bottom margin keeps the
// plot's height. Without a fixed height, the axis grows with the text size.
const firstChartStyles = css({ minHeight: '200px', width: '100%' })
const firstChartName = 'Desktop and mobile visitors, January to June 2024'

/** Your first chart: two series of bars from the data and a config with their labels and colors. A hidden axis names the months for the summary and table. */
export const ChartStepBars = clientEntry(import.meta.url, function ChartStepBars() {
  return () => (
    <chart.Context config={firstChartConfig}>
      <div mix={[chart.container(), firstChartStyles]}>
        <BarChart data={months} aria-label={firstChartName}>
          <XAxis dataKey="month" hide />
          <Bar dataKey="desktop" radius={4} />
          <Bar dataKey="mobile" radius={4} />
        </BarChart>
      </div>
    </chart.Context>
  )
})

/** Add a grid: horizontal lines behind the bars. */
export const ChartStepGrid = clientEntry(import.meta.url, function ChartStepGrid() {
  return () => (
    <chart.Context config={firstChartConfig}>
      <div mix={[chart.container(), firstChartStyles]}>
        <BarChart data={months} aria-label={firstChartName}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" hide />
          <Bar dataKey="desktop" radius={4} />
          <Bar dataKey="mobile" radius={4} />
        </BarChart>
      </div>
    </chart.Context>
  )
})

/** Add an axis: the months under the bars, cut to three letters. */
export const ChartStepAxis = clientEntry(import.meta.url, function ChartStepAxis() {
  return () => (
    <chart.Context config={firstChartConfig}>
      <div mix={[chart.container(), firstChartStyles]}>
        <BarChart data={months} margin={{ bottom: 2 }} aria-label={firstChartName}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} tickMargin={16} axisLine={false} tickFormatter={shortMonth} />
          <Bar dataKey="desktop" radius={4} />
          <Bar dataKey="mobile" radius={4} />
        </BarChart>
      </div>
    </chart.Context>
  )
})

/** Add a tooltip: the pointer or the arrow keys show each month's values. */
export const ChartStepTooltip = clientEntry(import.meta.url, function ChartStepTooltip() {
  return () => (
    <chart.Context config={firstChartConfig}>
      <div mix={[chart.container(), firstChartStyles]}>
        <BarChart data={months} margin={{ bottom: 2 }} aria-label={firstChartName}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} tickMargin={16} axisLine={false} tickFormatter={shortMonth} />
          <div mix={chart.tooltip()}>
            <ChartTooltipContent />
          </div>
          <Bar dataKey="desktop" radius={4} />
          <Bar dataKey="mobile" radius={4} />
        </BarChart>
      </div>
    </chart.Context>
  )
})

/** Add a legend: the config's labels and colors under the chart. */
export const ChartStepLegend = clientEntry(import.meta.url, function ChartStepLegend() {
  return () => (
    <chart.Context config={firstChartConfig}>
      <div mix={[chart.container(), firstChartStyles]}>
        <BarChart data={months} margin={{ bottom: 2 }} aria-label={firstChartName}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} tickMargin={16} axisLine={false} tickFormatter={shortMonth} />
          <div mix={chart.tooltip()}>
            <ChartTooltipContent />
          </div>
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="desktop" radius={4} />
          <Bar dataKey="mobile" radius={4} />
        </BarChart>
      </div>
    </chart.Context>
  )
})

const days = [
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
]

const daysConfig = {
  views: { label: 'Page Views' },
  date: { label: 'Date' },
  desktop: { label: 'Desktop', color: 'var(--chart-2)' },
  mobile: { label: 'Mobile', color: 'var(--chart-1)' },
} satisfies ChartConfig

const dayLabel = (value: unknown, options: Intl.DateTimeFormatOptions = {}) =>
  new Date(`${String(value)}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
    ...options,
  })

// shadcn's chart demo: the header splits into the title and one button per
// series, which sit beside the title from 40rem (its sm) and under it below.
// The card draws no edge of its own: its page frames it.
const interactiveCardStyles = css({
  gap: space(6),
  fontSize: 'inherit',
  width: '100%',
  paddingBlock: `0 ${space(4)}`,
  border: 0,
  boxShadow: 'none',
})
const interactiveHeaderStyles = css({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: space(2),
  padding: 0,
  borderBlockEnd: '1px solid var(--border)',
  '@media (min-width: 40rem)': { flexDirection: 'row' },
})
const interactiveHeadingStyles = css({ fontSize: 'inherit', lineHeight: 1, fontWeight: 600 })
const interactiveTitleStyles = css({
  display: 'flex',
  flex: '1 1 0%',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: space(1),
  padding: `${space(4)} ${space(6)} ${space(3)}`,
  '@media (min-width: 40rem)': { paddingBlock: 0 },
})
const seriesButtonsStyles = css({ display: 'flex' })
const seriesButtonStyles = css({
  position: 'relative',
  zIndex: 30,
  display: 'flex',
  flex: '1 1 0%',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: space(1),
  margin: 0,
  border: 0,
  borderBlockStart: '1px solid var(--border)',
  padding: `${space(4)} ${space(6)}`,
  backgroundColor: 'transparent',
  color: 'inherit',
  font: 'inherit',
  textAlign: 'start',
  '& + &': { borderInlineStart: '1px solid var(--border)' },
  '&[aria-pressed="true"]': { backgroundColor: 'color-mix(in oklab, var(--muted) 50%, transparent)' },
  '@media (min-width: 40rem)': {
    borderBlockStart: 0,
    borderInlineStart: '1px solid var(--border)',
    padding: `${space(6)} ${space(8)}`,
  },
})
const seriesLabelStyles = css({
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-xs)',
  lineHeight: 'var(--text-xs--line-height)',
})
const seriesTotalStyles = css({
  fontSize: 'var(--text-lg)',
  lineHeight: 1,
  fontWeight: 700,
  '@media (min-width: 40rem)': { fontSize: 'var(--text-3xl)' },
})
const interactiveContentStyles = css({
  paddingInline: space(2),
  '@media (min-width: 40rem)': { padding: space(6) },
})
const interactiveTooltipStyles = css({ width: '150px' })
// Both series keep one scale, so their bars compare as the buttons switch
// them. It fits these days: for your own data, set another domain, or leave
// the YAxis out and the scale follows the values.
const viewsDomain: [number, number] = [0, 600]

/**
 * shadcn's chart demo: a button per series shows its total for the month and
 * switches the bars to it, so the chart takes new props in place.
 */
export const ChartBarInteractiveExample = clientEntry(
  import.meta.url,
  function ChartBarInteractiveExample(handle: Handle) {
    let shown: 'desktop' | 'mobile' = 'desktop'
    let totals = {
      desktop: days.reduce((sum, day) => sum + day.desktop, 0),
      mobile: days.reduce((sum, day) => sum + day.mobile, 0),
    }

    return () => (
      <div mix={[card(), interactiveCardStyles]}>
        <div mix={[card.header(), interactiveHeaderStyles]}>
          <div mix={interactiveTitleStyles}>
            <h3 id={`${handle.id}-title`} mix={[card.title(), interactiveHeadingStyles]}>
              Bar Chart - Interactive
            </h3>
            <div mix={card.description()}>Total visitors, April 1–30, 2024</div>
          </div>
          <div mix={seriesButtonsStyles}>
            {(['desktop', 'mobile'] as const).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={shown === key ? 'true' : 'false'}
                data-series={key}
                mix={[
                  seriesButtonStyles,
                  on('click', () => {
                    shown = key
                    void handle.update()
                  }),
                ]}
              >
                <span mix={seriesLabelStyles}>{daysConfig[key].label}</span>
                <span mix={seriesTotalStyles}>{totals[key].toLocaleString('en-US')}</span>
              </button>
            ))}
          </div>
        </div>
        <div mix={[card.content(), interactiveContentStyles]}>
          {/* Labels may use their chart's parent's padding. This one has none, so the last date stays inside the chart. */}
          <div>
            <chart.Context config={daysConfig}>
              <div mix={[chart.container(), tallStyles]}>
                <BarChart
                  data={days}
                  margin={{ top: 0, bottom: -1, left: 12, right: 12 }}
                  aria-labelledby={`${handle.id}-title`}
                >
                  <CartesianGrid vertical={false} />
                  <YAxis hide domain={viewsDomain} />
                  <XAxis
                    dataKey="date"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={14}
                    minTickGap={32}
                    tickFormatter={(value) => dayLabel(value)}
                  />
                  <div mix={chart.tooltip()}>
                    <ChartTooltipContent
                      nameKey="views"
                      labelFormatter={(label) => dayLabel(label, { year: 'numeric' })}
                      mix={interactiveTooltipStyles}
                    />
                  </div>
                  <Bar dataKey={shown} />
                </BarChart>
              </div>
            </chart.Context>
          </div>
        </div>
      </div>
    )
  },
)

const monthKeys = months.map((row) => ({ ...row, month: row.month.toLowerCase() }))

const chartConfig = (labels: Record<string, string>): ChartConfig => ({
  ...Object.fromEntries(Object.entries(labels).map(([key, label]) => [key, { label }])),
  desktop: { label: labels.desktop, color: 'var(--chart-2)' },
  mobile: { label: labels.mobile, color: 'var(--chart-1)' },
})

const chartTexts = {
  ar: {
    locale: 'ar-EG-u-nu-latn',
    name: 'مخطط شريطي - متعدد',
    summary: 'زيارات سطح المكتب والجوال لستة أشهر، من يناير إلى يونيو.',
    keyboardHint: 'استخدم مفاتيح الأسهم لقراءة كل قيمة.',
    config: chartConfig({
      month: 'الشهر',
      january: 'يناير',
      february: 'فبراير',
      march: 'مارس',
      april: 'أبريل',
      may: 'مايو',
      june: 'يونيو',
      desktop: 'سطح المكتب',
      mobile: 'الجوال',
    }),
  },
  he: {
    locale: 'he-IL',
    name: 'תרשים עמודות - מרובה',
    summary: 'ביקורים ממחשב ומנייד במשך שישה חודשים, מינואר עד יוני.',
    keyboardHint: 'השתמש במקשי החצים כדי לקרוא כל ערך.',
    config: chartConfig({
      month: 'חודש',
      january: 'ינואר',
      february: 'פברואר',
      march: 'מרץ',
      april: 'אפריל',
      may: 'מאי',
      june: 'יוני',
      desktop: 'מחשב',
      mobile: 'נייד',
    }),
  },
  en: {
    locale: 'en-US',
    name: 'Bar chart - multiple',
    summary: 'Desktop and mobile visits over six months, from January to June.',
    keyboardHint: 'Use the arrow keys to read each value.',
    config: chartConfig({
      month: 'Month',
      january: 'January',
      february: 'February',
      march: 'March',
      april: 'April',
      may: 'May',
      june: 'June',
      desktop: 'Desktop',
      mobile: 'Mobile',
    }),
  },
}

/**
 * Right to left: the categories run from right to left with `reversed`, and
 * the config's labels translate the months, the series and the table. The
 * axis cuts each month to three letters, as shadcn's does; the tooltip, the
 * table and the summary say it in full, with Western digits, as shadcn's do.
 * In English, the categories run from left to right.
 */
export const ChartRtlExample = clientEntry(
  import.meta.url,
  function ChartRtlExample(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    return () => {
      let { language = 'ar' } = handle.props
      let text = chartTexts[language]
      let monthLabel = (value: unknown) => String(text.config[String(value)]?.label ?? value)
      return (
        <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={cardStyles}>
          <chart.Context config={text.config} locale={text.locale}>
            <div mix={[chart.container(), firstChartStyles]}>
              <BarChart
                data={monthKeys}
                margin={{ bottom: 2 }}
                aria-label={text.name}
                summary={text.summary}
                keyboardHint={text.keyboardHint}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={16}
                  axisLine={false}
                  reversed={language !== 'en'}
                  tickFormatter={(value) => monthLabel(value).slice(0, 3)}
                />
                <div mix={chart.tooltip()}>
                  <ChartTooltipContent />
                </div>
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="desktop" radius={4} />
                <Bar dataKey="mobile" radius={4} />
              </BarChart>
            </div>
          </chart.Context>
        </div>
      )
    }
  },
)

const tooltipPayload = (items: Array<[name: string, value: number, color: string]>): ChartPayloadItem[] =>
  items.map(([name, value, color]) => ({ dataKey: name, name, value, color, payload: {} }))

// shadcn's tooltip demo: four tooltips in cells of 224 by 137px, two columns
// from 48rem (its md), with hand-drawn arrows that name the parts. The third
// cell shows from 48rem only. The Name cell's `items-end` loses to the grid's
// `[&>div]:items-center` there, so its tooltip stays centered under the arrow.
const tooltipGridStyles = css({
  display: 'grid',
  justifyContent: 'center',
  width: '100%',
  marginInline: 'auto',
  maxWidth: '28rem',
  aspectRatio: '16 / 9',
  color: 'var(--foreground)',
  '@media (min-width: 48rem)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
})
const tooltipCellStyles = css({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '224px',
  height: '137px',
  padding: space(4),
  '&[data-place="start"]': { alignItems: 'flex-start', justifyContent: 'flex-start' },
  '&[data-wide-only]': { display: 'none', '@media (min-width: 48rem)': { display: 'flex' } },
})
const tooltipNoteStyles = css({
  position: 'absolute',
  zIndex: 10,
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  fontWeight: 500,
})
const tooltipArrowStyles = css({ position: 'absolute', zIndex: 10 })
const tooltipLift = (width: string) =>
  css(mergeStyles({ width, '&:hover': { transform: 'translateY(-0.125rem)' } }, transition('transform')))
const narrowTooltip = tooltipLift('8rem')
const wideTooltip = tooltipLift('9rem')

function TooltipArrow(handle: Handle<{ viewBox: string; width: number; height: number; d: string; style: string }>) {
  return () => {
    let { viewBox, width, height, d, style } = handle.props
    return (
      <svg
        aria-hidden="true"
        viewBox={viewBox}
        width={width}
        height={height}
        fill="none"
        style={style}
        mix={tooltipArrowStyles}
      >
        <path fill="currentColor" d={d} />
      </svg>
    )
  }
}

/**
 * The tooltip's parts on their own, as shadcn's tooltip demo labels them: a
 * label, a name, an indicator and a value, with the label hidden or nested,
 * and each indicator style.
 */
export const ChartTooltipExample = clientEntry(import.meta.url, function ChartTooltipExample() {
  return () => (
    <chart.Context config={{}}>
      <div mix={[chart.container(), tooltipPartsStyles]}>
        <div mix={tooltipGridStyles}>
          <div mix={tooltipCellStyles}>
            <div style="top: 45px; left: -35px" mix={tooltipNoteStyles}>
              Label
            </div>
            <TooltipArrow
              viewBox="0 0 193 40"
              width={50}
              height={12}
              style="top: 50px; left: 5px"
              d="M173.928 21.13C115.811 44.938 58.751 45.773 0 26.141c4.227-4.386 7.82-2.715 10.567-1.88 21.133 5.64 42.9 6.266 64.457 7.101 31.066 1.253 60.441-5.848 89.183-17.335 1.268-.418 2.325-1.253 4.861-2.924-14.582-2.924-29.165 2.089-41.845-3.76.212-.835.212-1.879.423-2.714 9.51-.627 19.231-1.253 28.742-2.089 9.51-.835 18.808-1.88 28.318-2.506 6.974-.418 9.933 2.924 7.397 9.19-3.17 8.145-7.608 15.664-11.623 23.391-.423.836-1.057 1.88-1.902 2.298-2.325.835-4.65 1.044-7.186 1.67-.422-2.088-1.479-4.386-1.268-6.265.423-2.506 1.902-4.595 3.804-9.19Z"
            />
            <ChartTooltipContent
              active
              label="Page Views"
              mix={narrowTooltip}
              payload={tooltipPayload([
                ['Desktop', 186, 'var(--chart-1)'],
                ['Mobile', 80, 'var(--chart-2)'],
              ])}
            />
          </div>
          <div mix={tooltipCellStyles}>
            <div style="top: 0; left: 122px" mix={tooltipNoteStyles}>
              Name
            </div>
            <TooltipArrow
              viewBox="0 0 122 148"
              width={35}
              height={42}
              style="top: 10px; left: 85px; transform: scaleX(-1)"
              d="M0 2.65c6.15-4.024 12.299-2.753 17.812-.847a115.56 115.56 0 0 1 21.84 10.59C70.4 32.727 88.849 61.744 96.483 97.54c1.908 9.108 2.544 18.639 3.817 29.017 8.481-4.871 12.934-14.402 21.416-19.909 1.061 4.236-1.06 6.989-2.756 9.319-6.998 9.531-14.207 19.062-21.63 28.382-3.604 4.448-6.36 4.871-10.177 1.059-8.058-7.837-12.935-17.368-14.42-28.382 0-.424.636-1.059 1.485-2.118 9.118 2.33 6.997 13.979 14.843 18.215 3.393-14.614.848-28.593-2.969-42.149-4.029-14.19-9.33-27.746-17.812-39.82-8.27-11.86-18.66-21.392-30.11-30.287C26.93 11.758 14.207 6.039 0 2.65Z"
            />
            <ChartTooltipContent
              active
              hideLabel
              indicator="dashed"
              mix={narrowTooltip}
              payload={tooltipPayload([
                ['Chrome', 1286, 'var(--chart-3)'],
                ['Firefox', 1000, 'var(--chart-4)'],
              ])}
            />
          </div>
          <div data-wide-only mix={tooltipCellStyles}>
            <ChartTooltipContent
              active
              label="Page Views"
              indicator="line"
              mix={wideTooltip}
              payload={tooltipPayload([['Desktop', 12486, 'var(--chart-3)']])}
            />
          </div>
          <div data-place="start" mix={tooltipCellStyles}>
            <div style="top: 60px; left: 50px" mix={tooltipNoteStyles}>
              Indicator
            </div>
            <ChartTooltipContent
              active
              hideLabel
              mix={narrowTooltip}
              payload={tooltipPayload([['Chrome', 1286, 'var(--chart-1)']])}
            />
            <TooltipArrow
              viewBox="0 0 75 175"
              width={15}
              height={34}
              style="top: 38px; left: 30px; transform: rotate(-40deg)"
              d="M20.187 175c-4.439-2.109-7.186-2.531-8.032-4.008-3.17-5.484-6.763-10.968-8.454-17.084-5.073-16.242-4.439-32.694-1.057-49.146 5.707-28.053 18.388-52.942 34.24-76.565 1.692-2.531 3.171-5.063 4.862-7.805 0-.21-.211-.632-.634-1.265-4.65 1.265-9.511 2.53-14.161 3.585-2.537.422-5.496.422-8.032-.421-1.48-.422-3.593-2.742-3.593-4.219 0-1.898 1.48-4.218 2.747-5.906 1.057-1.054 2.96-1.265 4.65-1.687C35.406 7.315 48.088 3.729 60.98.776c10.99-2.53 14.584 1.055 13.95 11.812-.634 11.18-.846 22.358-1.268 33.326-.212 3.375-.846 6.96-1.268 10.757-8.878-4.007-8.878-4.007-12.048-38.177C47.03 33.259 38.153 49.289 29.91 65.741 21.667 82.193 16.17 99.49 13.212 117.84c-2.959 18.984.634 36.912 6.975 57.161Z"
            />
          </div>
        </div>
      </div>
    </chart.Context>
  )
})

/** An area under one series, with a natural curve and a line indicator in its tooltip. */
export const ChartAreaExample = clientEntry(import.meta.url, function ChartAreaExample(handle: Handle) {
  return () => (
    <div mix={[card(), cardStyles]}>
      <div mix={card.header()}>
        <h3 id={`${handle.id}-title`} mix={card.title()}>
          Area Chart
        </h3>
        <div mix={card.description()}>Showing total visitors for the last 6 months</div>
      </div>
      <div mix={card.content()}>
        <chart.Context config={visitsConfig}>
          <div mix={chart.container()}>
            <AreaChart
              data={months}
              margin={{ top: 0, bottom: -1, left: 12, right: 12 }}
              aria-labelledby={`${handle.id}-title`}
            >
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={14} tickFormatter={shortMonth} />
              <div mix={chart.tooltip({ cursor: false })}>
                <ChartTooltipContent indicator="line" />
              </div>
              <Area dataKey="desktop" type="natural" fillOpacity={0.4} />
            </AreaChart>
          </div>
        </chart.Context>
      </div>
      <div mix={card.footer()}>
        <Trend>January - June 2024</Trend>
      </div>
    </div>
  )
})

/** Two series side by side in each month, with a dashed indicator in the tooltip. */
export const ChartBarExample = clientEntry(import.meta.url, function ChartBarExample(handle: Handle) {
  return () => (
    <div mix={[card(), cardStyles]}>
      <div mix={card.header()}>
        <h3 id={`${handle.id}-title`} mix={card.title()}>
          Bar Chart - Multiple
        </h3>
        <div mix={card.description()}>January - June 2024</div>
      </div>
      <div mix={card.content()}>
        <chart.Context config={visitsConfig}>
          <div mix={chart.container()}>
            <BarChart data={months} margin={{ bottom: 2 }} aria-labelledby={`${handle.id}-title`}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} tickMargin={16} axisLine={false} tickFormatter={shortMonth} />
              <div mix={chart.tooltip({ cursor: false })}>
                <ChartTooltipContent indicator="dashed" />
              </div>
              <Bar dataKey="desktop" radius={4} />
              <Bar dataKey="mobile" radius={4} />
            </BarChart>
          </div>
        </chart.Context>
      </div>
      <div mix={card.footer()}>
        <Trend>Showing total visitors for the last 6 months</Trend>
      </div>
    </div>
  )
})

/** Two series stacked in each month, with a legend and the cursor band behind the bars. */
export const ChartBarStackedExample = clientEntry(import.meta.url, function ChartBarStackedExample(handle: Handle) {
  return () => (
    <div mix={[card(), cardStyles]}>
      <div mix={card.header()}>
        <h3 id={`${handle.id}-title`} mix={card.title()}>
          Bar Chart - Stacked + Legend
        </h3>
        <div mix={card.description()}>January - June 2024</div>
      </div>
      <div mix={card.content()}>
        <chart.Context config={visitsConfig}>
          <div mix={chart.container()}>
            <BarChart data={months} margin={{ bottom: 2 }} aria-labelledby={`${handle.id}-title`}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} tickMargin={16} axisLine={false} tickFormatter={shortMonth} />
              <div mix={chart.tooltip()}>
                <ChartTooltipContent hideLabel />
              </div>
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="desktop" stackId="a" radius={[0, 0, 4, 4]} />
              <Bar dataKey="mobile" stackId="a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </div>
        </chart.Context>
      </div>
      <div mix={card.footer()}>
        <Trend>Showing total visitors for the last 6 months</Trend>
      </div>
    </div>
  )
})

const profits = [
  { month: 'January', profit: 186 },
  { month: 'February', profit: 205 },
  { month: 'March', profit: -207 },
  { month: 'April', profit: 173 },
  { month: 'May', profit: -209 },
  { month: 'June', profit: 214 },
]

const profitConfig = {
  month: { label: 'Month' },
  profit: { label: 'Profit', color: 'var(--chart-2)' },
} satisfies ChartConfig
// As far below zero as above it, with room for each bar's label. It fits these
// profits: for your own data, set another domain, or leave it out.
const profitDomain: [number, number] = [-300, 300]

/** Values below zero hang down from the zero line, with a value axis and a label on each bar. */
export const ChartBarNegativeExample = clientEntry(import.meta.url, function ChartBarNegativeExample(handle: Handle) {
  return () => (
    <div mix={[card(), cardStyles]}>
      <div mix={card.header()}>
        <h3 id={`${handle.id}-title`} mix={card.title()}>
          Bar Chart - Negative
        </h3>
        <div mix={card.description()}>January - June 2024</div>
      </div>
      <div mix={card.content()}>
        <chart.Context config={profitConfig}>
          <div mix={chart.container()}>
            <BarChart data={profits} aria-labelledby={`${handle.id}-title`}>
              <CartesianGrid vertical={false} />
              <YAxis tickLine={false} axisLine={false} domain={profitDomain} />
              <div mix={chart.tooltip({ cursor: false })}>
                <ChartTooltipContent hideLabel hideIndicator />
              </div>
              <Bar dataKey="profit" radius={4} label />
            </BarChart>
          </div>
        </chart.Context>
      </div>
      <div mix={card.footer()}>
        <Trend>Profit in thousands of francs</Trend>
      </div>
    </div>
  )
})

/** Two lines with a monotone curve and no dots; the active dot follows the pointer and keyboard. */
export const ChartLineExample = clientEntry(import.meta.url, function ChartLineExample(handle: Handle) {
  return () => (
    <div mix={[card(), cardStyles]}>
      <div mix={card.header()}>
        <h3 id={`${handle.id}-title`} mix={card.title()}>
          Line Chart - Multiple
        </h3>
        <div mix={card.description()}>January - June 2024</div>
      </div>
      <div mix={card.content()}>
        <chart.Context config={visitsConfig}>
          <div mix={chart.container()}>
            <LineChart
              data={months}
              margin={{ top: 0, bottom: -1, left: 12, right: 12 }}
              aria-labelledby={`${handle.id}-title`}
            >
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={14} tickFormatter={shortMonth} />
              <div mix={chart.tooltip({ cursor: false })}>
                <ChartTooltipContent />
              </div>
              <Line dataKey="desktop" type="monotone" strokeWidth={2} dot={false} />
              <Line dataKey="mobile" type="monotone" strokeWidth={2} dot={false} />
            </LineChart>
          </div>
        </chart.Context>
      </div>
      <div mix={card.footer()}>
        <Trend>Showing total visitors for the last 6 months</Trend>
      </div>
    </div>
  )
})

/** Two areas stacked, with a legend above and a value axis. */
export const ChartAreaStackedExample = clientEntry(import.meta.url, function ChartAreaStackedExample(handle: Handle) {
  return () => (
    <div mix={[card(), cardStyles]}>
      <div mix={card.header()}>
        <h3 id={`${handle.id}-title`} mix={card.title()}>
          Area Chart - Stacked
        </h3>
        <div mix={card.description()}>Showing total visitors for the last 6 months</div>
      </div>
      <div mix={card.content()}>
        <chart.Context config={visitsConfig}>
          <div mix={chart.container()}>
            <AreaChart data={months} margin={{ bottom: -1, left: 0, right: 12 }} aria-labelledby={`${handle.id}-title`}>
              <CartesianGrid vertical={false} />
              <YAxis tickLine={false} axisLine={false} tickCount={4} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={14} tickFormatter={shortMonth} />
              <div mix={chart.tooltip()}>
                <ChartTooltipContent indicator="dot" />
              </div>
              <ChartLegend verticalAlign="top" content={<ChartLegendContent />} />
              <Area dataKey="mobile" type="natural" stackId="a" fillOpacity={0.4} />
              <Area dataKey="desktop" type="natural" stackId="a" fillOpacity={0.4} />
            </AreaChart>
          </div>
        </chart.Context>
      </div>
      <div mix={card.footer()}>
        <Trend>January - June 2024</Trend>
      </div>
    </div>
  )
})

const browsers = [
  { browser: 'chrome', visitors: 275, fill: 'var(--color-chrome)' },
  { browser: 'safari', visitors: 200, fill: 'var(--color-safari)' },
  { browser: 'firefox', visitors: 287, fill: 'var(--color-firefox)' },
  { browser: 'edge', visitors: 173, fill: 'var(--color-edge)' },
  { browser: 'other', visitors: 190, fill: 'var(--color-other)' },
]

const browserConfig = {
  browser: { label: 'Browser' },
  visitors: { label: 'Visitors' },
  chrome: { label: 'Chrome', color: 'var(--chart-1)' },
  safari: { label: 'Safari', color: 'var(--chart-2)' },
  firefox: { label: 'Firefox', color: 'var(--chart-3)' },
  edge: { label: 'Edge', color: 'var(--chart-4)' },
  other: { label: 'Other', color: 'var(--chart-5)' },
} satisfies ChartConfig

/** A donut of five slices with the total in its center and a legend below. */
export const ChartPieExample = clientEntry(import.meta.url, function ChartPieExample(handle: Handle) {
  return () => {
    let total = browsers.reduce((sum, row) => sum + row.visitors, 0)

    return (
      <div mix={[card(), cardStyles]}>
        <div mix={[card.header(), centered]}>
          <h3 id={`${handle.id}-title`} mix={card.title()}>
            Pie Chart - Donut with Text
          </h3>
          <div mix={card.description()}>January - June 2024</div>
        </div>
        <div mix={card.content()}>
          <chart.Context config={browserConfig}>
            <div mix={[chart.container(), square('17.5rem')]}>
              <PieChart aria-labelledby={`${handle.id}-title`}>
                <div mix={chart.tooltip()}>
                  <ChartTooltipContent hideLabel />
                </div>
                <Pie data={browsers} dataKey="visitors" nameKey="browser" innerRadius={60} />
                <ChartCenterLabel value={total.toLocaleString('en-US')} caption="Visitors" />
                <ChartLegend content={<ChartLegendContent nameKey="browser" />} />
              </PieChart>
            </div>
          </chart.Context>
        </div>
        <div mix={card.footer()}>
          <Trend centered>Showing total visitors for the last 6 months</Trend>
        </div>
      </div>
    )
  }
})

const safari = [{ browser: 'safari', visitors: 1260, fill: 'var(--color-safari)' }]

const radialConfig = {
  browser: { label: 'Browser' },
  visitors: { label: 'Visitors' },
  safari: { label: 'Safari', color: 'var(--chart-2)' },
} satisfies ChartConfig

/** One ring whose end angle shows the share, over a muted track, with the value in its center. */
export const ChartRadialExample = clientEntry(import.meta.url, function ChartRadialExample(handle: Handle) {
  return () => (
    <div mix={[card(), cardStyles]}>
      <div mix={[card.header(), centered]}>
        <h3 id={`${handle.id}-title`} mix={card.title()}>
          Radial Chart - Shape
        </h3>
        <div mix={card.description()}>January - June 2024</div>
      </div>
      <div mix={card.content()}>
        <chart.Context config={radialConfig}>
          <div mix={[chart.container(), square('13.125rem')]}>
            <RadialBarChart
              data={safari}
              endAngle={100}
              innerRadius={64}
              outerRadius={94}
              aria-labelledby={`${handle.id}-title`}
            >
              <PolarGrid
                gridType="circle"
                radialLines={false}
                stroke="none"
                polarRadius={[86, 74]}
                fill={['var(--muted)', 'var(--card)']}
              />
              <div mix={chart.tooltip()}>
                <ChartTooltipContent hideLabel nameKey="browser" />
              </div>
              <RadialBar dataKey="visitors" nameKey="browser" />
              <ChartCenterLabel value={safari[0].visitors.toLocaleString('en-US')} caption="Visitors" size="lg" />
            </RadialBarChart>
          </div>
        </chart.Context>
      </div>
      <div mix={card.footer()}>
        <Trend centered>Showing total visitors for the last 6 months</Trend>
      </div>
    </div>
  )
})

/** Two series over six spokes, one translucent over the other. */
export const ChartRadarExample = clientEntry(import.meta.url, function ChartRadarExample(handle: Handle) {
  return () => (
    <div mix={[card(), cardStyles]}>
      <div mix={[card.header(), centered]}>
        <h3 id={`${handle.id}-title`} mix={card.title()}>
          Radar Chart - Multiple
        </h3>
        <div mix={card.description()}>Showing total visitors for the last 6 months</div>
      </div>
      <div mix={card.content()}>
        <chart.Context config={visitsConfig}>
          <div mix={[chart.container(), square('15.625rem')]}>
            <RadarChart data={months} aria-labelledby={`${handle.id}-title`}>
              <div mix={chart.tooltip({ cursor: false })}>
                <ChartTooltipContent indicator="line" />
              </div>
              <PolarAngleAxis dataKey="month" />
              <PolarGrid />
              <Radar dataKey="desktop" fillOpacity={0.6} />
              <Radar dataKey="mobile" />
            </RadarChart>
          </div>
        </chart.Context>
      </div>
      <div mix={card.footer()}>
        <Trend centered>January - June 2024</Trend>
      </div>
    </div>
  )
})
