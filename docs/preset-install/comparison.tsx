// What an app composes from the components and preset files `remixcn init
// --preset` installs, to set beside Create's canvases (#266): Canvas 01's
// Preferences and Contribution History cards, Canvas 02's Traffic channels
// card's Buttons and its Button Group with an open Dropdown Menu at the card's
// foot, with the same content, on the grid both canvases lay out. The style
// rules are the app's own, with Create's inputs: the bar radius the shared
// Chart takes from its caller, square under Lyra and Sera, the separators
// Preferences omits under Sera, and the smaller grid of Lyra and Mira.
// capture.tsx copies it into each installed app, where the
// `#remixcn/` imports resolve to the installed files. Invented data only.
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { buttonGroup } from '#remixcn/ui/button-group.tsx'
import { card } from '#remixcn/ui/card.tsx'
import {
  Bar,
  BarChart,
  CartesianGrid,
  chart,
  ChartLegend,
  ChartLegendContent,
  ChartTooltipContent,
  XAxis,
} from '#remixcn/ui/chart.tsx'
import type { ChartConfig } from '#remixcn/ui/chart.tsx'
import { menu } from '#remixcn/ui/dropdown-menu.tsx'
import { item } from '#remixcn/ui/item.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { select } from '#remixcn/ui/select.tsx'
import { switchControl } from '#remixcn/ui/switch.tsx'
import { ChevronDownIcon, XIcon } from '#remixcn/lib/icons.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

/** Whether a style rounds a bar chart's bars, as Create's cards decide it: Lyra and Sera draw them square. */
const barRadius = (style: string, radius: number): [number, number, number, number] | 0 =>
  style === 'lyra' || style === 'sera' ? 0 : [radius, radius, 0, 0]

/** Lyra and Mira lay the grid out smaller, as Create's canvases do. */
const compact = (style: string) => style === 'lyra' || style === 'mira'

const styles = {
  shell: css({ backgroundColor: 'light-dark(var(--muted), var(--background))', color: 'var(--foreground)' }),
  grid: (style: string) =>
    css({
      boxSizing: 'border-box',
      display: 'grid',
      width: compact(style) ? '2600px' : '3000px',
      gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
      alignItems: 'start',
      gap: compact(style) ? space(6) : space(10),
      padding: compact(style) ? space(6) : space(10),
    }),
  column: css({ display: 'flex', flexDirection: 'column', minWidth: 0, padding: '4px' }),
  full: css({ width: '100%' }),
  pushEnd: css({ marginInlineStart: 'auto' }),
  dismiss: css({ backgroundColor: 'var(--muted)' }),
  separatorTight: css({ marginBlock: `calc(var(--spacing) * -4)` }),
  chart: (height: string) => css({ aspectRatio: 'auto', width: '100%', height, '--chart-min-height': '0px' }),
  pairWide: css({ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: space(3), width: '100%' }),
  stacked: css({ flexDirection: 'column', alignItems: 'stretch' }),
  gap1: css({ gap: space(1) }),
  overline: css({
    fontSize: 'var(--text-xs)',
    lineHeight: 'var(--text-xs--line-height)',
    fontWeight: 500,
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    color: 'var(--muted-foreground)',
  }),
  plan: css({
    fontFamily: 'var(--font-heading, var(--font-sans))',
    fontSize: 'var(--text-lg)',
    lineHeight: 'var(--text-lg--line-height)',
    fontWeight: 600,
  }),
  muted: css({
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    color: 'var(--muted-foreground)',
  }),
  lead: css({ fontSize: 'var(--text-lg)', lineHeight: 'var(--text-lg--line-height)' }),
  clamp: css({
    fontSize: 'var(--text-sm)',
    lineHeight: 1.375,
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
  }),
  stack: css({ display: 'flex', flexDirection: 'column', gap: space(4), paddingBlockStart: 0 }),
  totals: css({ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', width: '100%', margin: 0 }),
  total: css({
    paddingInline: space(2),
    textAlign: 'center',
    '& + &': { borderInlineStart: '1px solid color-mix(in oklab, var(--border) 60%, transparent)' },
  }),
  totalLabel: css({ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--muted-foreground)' }),
  totalValue: css({
    margin: 0,
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    fontWeight: 500,
    fontVariantNumeric: 'tabular-nums',
  }),
  row: css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) }),
  up: css({ display: 'inline-flex', rotate: '180deg' }),
  actionsMenu: css({ width: 'max-content' }),
  // Canvas 02 sets its Button Group at the foot of a tall card, so its menu opens above it.
  menuStack: css({ display: 'flex', flexDirection: 'column', gap: space(4) }),
  room: css({ height: '22rem' }),
}

const currencies = [
  { label: 'USD — United States Dollar', value: 'usd' },
  { label: 'EUR — Euro', value: 'eur' },
  { label: 'GBP — British Pound', value: 'gbp' },
  { label: 'JPY — Japanese Yen', value: 'jpy' },
]

const contributions = [
  { month: 'Dec', amount: 800 },
  { month: 'Jan', amount: 1200 },
  { month: 'Feb', amount: 900 },
  { month: 'Mar', amount: 1300 },
  { month: 'Apr', amount: 750 },
  { month: 'May', amount: 1400 },
]
const contributionConfig = { amount: { label: 'Contribution', color: 'var(--chart-2)' } } satisfies ChartConfig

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
const totals = [
  { label: 'Desktop', value: desktopTotal.toLocaleString('en-US') },
  { label: 'Mobile', value: mobileTotal.toLocaleString('en-US') },
  { label: 'Mix Delta', value: `${mixDelta > 0 ? '+' : ''}${mixDelta}%` },
]
const shortMonth = (value: unknown) => String(value).slice(0, 3)

function Preferences(handle: Handle<{ style: string }>) {
  return () => {
    let separated = handle.props.style !== 'sera'
    return (
      <div data-compare="preferences" mix={card()}>
        <div mix={card.header()}>
          <h2 mix={card.title()}>Preferences</h2>
          <div mix={card.description()}>Manage your account settings and notifications.</div>
          <div mix={card.action()}>
            <button
              aria-label="Dismiss preferences"
              mix={[button({ variant: 'ghost', size: 'icon-sm' }), styles.dismiss]}
            >
              <XIcon />
            </button>
          </div>
        </div>
        <div mix={card.content()}>
          <div mix={field.group()}>
            <div mix={field()}>
              <label for="default-currency" mix={field.label()}>
                Default Currency
              </label>
              <select.Context items={currencies} defaultValue="usd">
                <button id="default-currency" mix={[select.trigger(), styles.full]}>
                  <span mix={select.value()} />
                </button>
                <select.Portal>
                  <div mix={select.content()}>
                    <div mix={select.scrollButton({ direction: 'up' })} />
                    <div mix={select.group()}>
                      {currencies.map((item) => (
                        <div key={item.value} mix={select.item({ value: item.value })}>
                          {item.label}
                        </div>
                      ))}
                    </div>
                    <div mix={select.scrollButton({ direction: 'down' })} />
                  </div>
                </select.Portal>
                <select mix={select.hiddenInput()}>
                  <select.Options />
                </select>
              </select.Context>
            </div>
            {separated ? <hr mix={[field.separator(), styles.separatorTight]} /> : null}
            <div mix={field({ orientation: 'horizontal' })}>
              <div mix={field.content()}>
                <label for="public-statistics" mix={field.label()}>
                  Public Statistics
                </label>
                <p mix={field.description()}>Allow others to see your total stream count and listening activity</p>
              </div>
              <input type="checkbox" role="switch" id="public-statistics" defaultChecked mix={switchControl()} />
            </div>
            {separated ? <hr mix={[field.separator(), styles.separatorTight]} /> : null}
            <div mix={field({ orientation: 'horizontal' })}>
              <div mix={field.content()}>
                <label for="email-notifications" mix={field.label()}>
                  Email Notifications
                </label>
                <p mix={field.description()}>Monthly royalty reports and distribution updates</p>
              </div>
              <input type="checkbox" role="switch" id="email-notifications" defaultChecked mix={switchControl()} />
            </div>
          </div>
        </div>
        <div mix={card.footer()}>
          <button mix={button({ variant: 'outline' })}>Reset</button>
          <button mix={[button(), styles.pushEnd]}>Save Preferences</button>
        </div>
      </div>
    )
  }
}

function ContributionHistory(handle: Handle<{ style: string }>) {
  return () => (
    <div data-compare="contribution-history" mix={card()}>
      <div mix={card.header()}>
        <h2 id="contribution-title" mix={card.title()}>
          Contribution History
        </h2>
        <div mix={card.description()}>Last 6 months of activity</div>
      </div>
      <div mix={card.content()}>
        <chart.Context config={contributionConfig}>
          <div mix={[chart.container(), styles.chart('12.5rem')]}>
            <BarChart
              data={contributions}
              margin={{ left: 0, right: 0, top: 8, bottom: 0 }}
              aria-labelledby="contribution-title"
            >
              <XAxis dataKey="month" tickLine={false} tickMargin={8} axisLine={false} />
              <div mix={chart.tooltip({ cursor: false })}>
                <ChartTooltipContent hideLabel />
              </div>
              <Bar dataKey="amount" radius={barRadius(handle.props.style, 6)} />
            </BarChart>
          </div>
        </chart.Context>
      </div>
      <div mix={card.content()}>
        <div mix={styles.pairWide}>
          {[
            { label: 'Upcoming', value: 'May 25, 2024', note: '$1,000 scheduled' },
            { label: 'Auto-Save Plan', value: 'Accelerated', note: 'Recurring weekly' },
          ].map((fact) => (
            <div key={fact.label} mix={[item({ variant: 'muted' }), styles.stacked]}>
              <div mix={[item.content(), styles.gap1]}>
                <p mix={[item.description(), styles.overline]}>{fact.label}</p>
                <span mix={styles.plan}>{fact.value}</span>
                <span mix={styles.muted}>{fact.note}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div mix={card.footer()}>
        <button mix={[button(), styles.full]}>View Full Report</button>
      </div>
    </div>
  )
}

function TrafficChannels(handle: Handle<{ style: string }>) {
  return () => {
    let radius = barRadius(handle.props.style, 6)
    return (
      <div data-compare="traffic-channels" mix={card()}>
        <div mix={card.header()}>
          <div id="traffic-title" mix={[card.title(), styles.lead]}>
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
              <BarChart
                data={traffic}
                margin={{ left: 0, right: 0, top: 8, bottom: 0 }}
                aria-labelledby="traffic-title"
              >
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
            {totals.map((total) => (
              <div key={total.label} mix={styles.total}>
                <dt mix={styles.totalLabel}>{total.label}</dt>
                <dd mix={styles.totalValue}>{total.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div mix={card.footer()}>
          <button mix={[button(), styles.full]}>View report</button>
        </div>
      </div>
    )
  }
}

function MenuCard() {
  return () => (
    <div data-compare="menu" mix={card()}>
      <div mix={[card.content(), styles.menuStack]}>
        <div mix={styles.row}>
          <button mix={button()}>Button</button>
          <button mix={button({ variant: 'secondary' })}>Secondary</button>
          <button mix={button({ variant: 'outline' })}>Outline</button>
          <button mix={button({ variant: 'ghost' })}>Ghost</button>
        </div>
        <div mix={styles.room} />
        <div mix={styles.row}>
          <div mix={buttonGroup()}>
            <button mix={button({ variant: 'outline' })}>Button Group</button>
            <menu.Context>
              <button
                aria-label="Conversation actions"
                mix={[button({ variant: 'outline', size: 'icon' }), menu.trigger()]}
              >
                <span mix={styles.up}>
                  <ChevronDownIcon />
                </span>
              </button>
              <div mix={[menu.content({ align: 'end', side: 'top' }), styles.actionsMenu]}>
                <div mix={menu.group()}>
                  <div mix={menu.label()}>Quick Actions</div>
                  <button mix={menu.item()}>Mute Conversation</button>
                  <button mix={menu.item()}>Mark as Read</button>
                  <button mix={menu.item()}>Block User</button>
                </div>
                <hr mix={menu.separator()} />
                <div mix={menu.group()}>
                  <div mix={menu.label()}>Conversation</div>
                  <button mix={menu.item()}>Share Conversation</button>
                  <button mix={menu.item()}>Copy Conversation</button>
                  <button mix={menu.item()}>Report Conversation</button>
                </div>
                <hr mix={menu.separator()} />
                <div mix={menu.group()}>
                  <button mix={menu.item({ variant: 'destructive' })}>Delete Conversation</button>
                </div>
              </div>
            </menu.Context>
          </div>
          <input
            type="checkbox"
            role="switch"
            defaultChecked
            aria-label="Notifications"
            mix={[switchControl(), styles.pushEnd]}
          />
        </div>
      </div>
    </div>
  )
}

/** The compositions on the canvases' grid, one per column, for the preset's `style`. */
export const PresetComparison = clientEntry(
  import.meta.url,
  function PresetComparison(handle: Handle<{ style: string }>) {
    return () => {
      let { style } = handle.props
      return (
        <div data-compare="shell" mix={styles.shell}>
          <div data-compare="grid" mix={styles.grid(style)}>
            <div mix={styles.column}>
              <Preferences style={style} />
            </div>
            <div mix={styles.column}>
              <ContributionHistory style={style} />
            </div>
            <div mix={styles.column}>
              <TrafficChannels style={style} />
            </div>
            <div mix={styles.column}>
              <MenuCard />
            </div>
          </div>
        </div>
      )
    }
  },
)
