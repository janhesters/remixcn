// The first two columns of the Create editor's default canvas: the finance
// and home cards of shadcn/ui's preview-02 block (MIT, Copyright (c) 2023
// shadcn), at the commit SOURCES.md pins, built from RemixCN's components
// with invented names and figures. A card keeps upstream's controls live,
// such as its sliders, selects, switches and scenes, and its other buttons do
// nothing, as upstream's do. Nothing leaves the page.
import { css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { badge } from '../../../../registry/ui/badge.tsx'
import { button } from '../../../../registry/ui/button.tsx'
import { card } from '../../../../registry/ui/card.tsx'
import {
  Bar,
  BarChart,
  chart,
  ChartCenterLabel,
  ChartTooltipContent,
  Pie,
  PieChart,
  XAxis,
} from '../../../../registry/ui/chart.tsx'
import type { ChartConfig } from '../../../../registry/ui/chart.tsx'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '../../../../registry/ui/empty.tsx'
import { field } from '../../../../registry/ui/field.tsx'
import { item } from '../../../../registry/ui/item.tsx'
import { select } from '../../../../registry/ui/select.tsx'
import { separator } from '../../../../registry/ui/separator.tsx'
import { onSliderChange, slider } from '../../../../registry/ui/slider.tsx'
import { Spinner } from '../../../../registry/ui/spinner.tsx'
import { switchControl } from '../../../../registry/ui/switch.tsx'
import { textarea } from '../../../../registry/ui/textarea.tsx'
import { onToggleGroupChange, toggleGroup } from '../../../../registry/ui/toggle-group.tsx'
import { barRadius, canvasStyles as s, DismissButton, space, SummaryRow, text } from './canvas-01-kit.tsx'
import type { CanvasCardProps } from './canvas-01-kit.tsx'
import { presetIcon } from './preset-icon.tsx'

// The icons upstream's cards name, drawn by the preset's icon library.
const PlusIcon = presetIcon('add')
const SunIcon = presetIcon('sun')
const ThermometerIcon = presetIcon('thermometer')
const VolumeIcon = presetIcon('volume')
const TimerIcon = presetIcon('timer')

const styles = {
  // The chart's plot keeps a 6rem minimum by default; these charts are as tall as upstream's.
  chart: (height: string) => css({ aspectRatio: 'auto', width: '100%', height, '--chart-min-height': '0px' }),
  tooltipWide: css({ minWidth: '10rem' }),
  pairWide: css({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: space(3),
    width: '100%',
    '@media (width >= 48rem)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
  }),
  plan: css({ ...text('lg'), fontWeight: 600 }),
  miniChart: css({
    display: 'none',
    aspectRatio: 'auto',
    width: space(24),
    height: space(8),
    '--chart-min-height': '0px',
    '@media (width >= 48rem)': { display: 'block' },
  }),
  miniAmount: css({
    display: 'none',
    ...text('sm'),
    fontWeight: 600,
    fontVariantNumeric: 'tabular-nums',
    '@media (width >= 48rem)': { display: 'block' },
  }),
  // Upstream's item content may shrink to nothing, so the chart and the amount stay on its row.
  holdingContent: css({ minWidth: 0, flexBasis: '0%' }),
  emptyPadding: css({ padding: space(4) }),
  flush: css({ padding: 0 }),
  qrContent: css({ display: 'flex', justifyContent: 'center', paddingBlockStart: space(6) }),
  qrFrame: css({
    padding: space(4),
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-xl)',
    backgroundColor: 'white',
  }),
  qr: css({ display: 'block', width: space(40), height: space(40), color: 'black' }),
  relaxed: css({ marginBlockStart: space(3), ...text('sm'), lineHeight: 1.625 }),
  figure: css({ ...text('2xl'), fontWeight: 600, fontVariantNumeric: 'tabular-nums' }),
  notes: css({ minHeight: '6.25rem' }),
  // Tailwind's text-5xl, which the theme has no token for.
  balance: css({ fontSize: '3rem', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }),
  pending: css({
    width: space(2),
    height: space(2),
    borderRadius: '9999px',
    backgroundColor: 'oklch(0.795 0.184 86.047)',
  }),
  separatorTight: css({ marginBlock: `calc(var(--spacing) * -4)` }),
  donut: css({ marginInline: 'auto', aspectRatio: '1', maxHeight: '13.75rem' }),
  facts: css({ flexDirection: 'column', gap: 0 }),
  fact: css({
    display: 'flex',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBlock: space(3),
  }),
  scenes: css({ flexWrap: 'wrap' }),
  sliderRow: css({ flexDirection: 'row', alignItems: 'center', gap: space(3) }),
  noShrink: css({ flexShrink: 0 }),
  sliderSlot: css({ flex: '1 1 0', minWidth: 0 }),
  visuallyHidden: css({
    position: 'absolute',
    width: '1px',
    height: '1px',
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    whiteSpace: 'nowrap',
  }),
}

const contributions = [
  { month: 'Dec', amount: 800 },
  { month: 'Jan', amount: 1100 },
  { month: 'Feb', amount: 900 },
  { month: 'Mar', amount: 1300 },
  { month: 'Apr', amount: 750 },
  { month: 'May', amount: 1400 },
]

const contributionConfig = { amount: { label: 'Contribution', color: 'var(--chart-2)' } } satisfies ChartConfig

/** Six months of contributions in a bar chart, with the next one and the savings plan below. */
export function ContributionHistory(handle: Handle<CanvasCardProps>) {
  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <h2 id="c01-contribution-title" mix={card.title()}>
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
              aria-labelledby="c01-contribution-title"
            >
              <XAxis dataKey="month" tickLine={false} tickMargin={8} axisLine={false} />
              <div mix={chart.tooltip({ cursor: false })}>
                <ChartTooltipContent hideLabel mix={styles.tooltipWide} />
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
            <div key={fact.label} mix={[item({ variant: 'muted' }), s.stacked]}>
              <div mix={[item.content(), s.gap1]}>
                <p mix={[item.description(), s.overline]}>{fact.label}</p>
                <span mix={[s.headingFont, styles.plan]}>{fact.value}</span>
                <span mix={s.muted}>{fact.note}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div mix={card.footer()}>
        <button mix={[button(), s.full]}>View Full Report</button>
      </div>
    </div>
  )
}

/** An empty catalog that asks for the first release. */
export function EmptyDistributeTrack() {
  return () => (
    <div mix={card()}>
      <div mix={card.content()}>
        <Empty mix={styles.emptyPadding}>
          <EmptyMedia variant="icon">
            <PlusIcon />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle level={2}>Distribute Track</EmptyTitle>
            <EmptyDescription>
              Upload your first master to start reaching listeners on every major streaming service.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <button mix={button()}>Create Release</button>
          </EmptyContent>
        </Empty>
      </div>
    </div>
  )
}

// A QR code of https://example.com/connect/jd-4829, a reserved fixture
// domain, from qrencode at level M without a margin, as upstream's card
// draws https://ledger.app/connect/jd-4829 with react-qr-code at level M.
const qrCells = [
  '11111110100011110010001111111',
  '10000010110001110101001000001',
  '10111010100101100010101011101',
  '10111010011000111101101011101',
  '10111010100001010011001011101',
  '10000010001001100000101000001',
  '11111110101010101010101111111',
  '00000000000010100010100000000',
  '10011111100001100101010010111',
  '01100100101110111011010110110',
  '00001110100100110100010010100',
  '10100101001000111101101001001',
  '11100111000111110000101100001',
  '01011001110010010010101111111',
  '10101010011110111111100110101',
  '11010101001001101000001010101',
  '01100111100010001001100101000',
  '10111100001110011101100010110',
  '11110110011101111101001111001',
  '11011101010011001010010001100',
  '11011111110011010110111111110',
  '00000000100111011110100011000',
  '11111110100111011001101011000',
  '10000010111011000101100010010',
  '10111010101011001001111111011',
  '10111010110110110110000100001',
  '10111010000100111111010110111',
  '10000010011110100010010111101',
  '11111110101001010001111010000',
]

/** The fixture link the QR code holds. */
const qrValue = 'https://example.com/connect/jd-4829'

const qrSize = qrCells.length
const qrPath = qrCells
  .flatMap((row, y) => [...row].map((cell, x) => (cell === '1' ? `M${x} ${y}h1v1h-1z` : '')))
  .join('')

/** A QR code that links a phone, with the steps to scan it. */
export function QrConnect() {
  return () => (
    <div mix={card()}>
      <div mix={[card.content(), styles.qrContent]}>
        <div mix={styles.qrFrame}>
          <svg
            viewBox={`0 0 ${qrSize} ${qrSize}`}
            role="img"
            aria-label={`QR code of ${qrValue}`}
            shape-rendering="crispEdges"
            data-canvas-qr={qrValue}
            mix={styles.qr}
          >
            <rect width={qrSize} height={qrSize} fill="white" />
            <path d={qrPath} fill="currentColor" />
          </svg>
        </div>
      </div>
      <div mix={[card.header(), s.centered]}>
        <h2 mix={card.title()}>Scan to connect your mobile device</h2>
        <div mix={card.description()}>Open the companion mobile app and scan this code to link your device.</div>
      </div>
      <div mix={card.footer()}>
        <button mix={[button({ variant: 'secondary' }), s.full]}>Got it</button>
      </div>
    </div>
  )
}

const holdings = [
  {
    name: 'Northwind Dividend NWD',
    shares: '450 Shares',
    amount: '$1,842.10',
    data: [
      { q: 'Q1', value: 380 },
      { q: 'Q2', value: 420 },
      { q: 'Q3', value: 390 },
      { q: 'Q4', value: 652 },
    ],
  },
  {
    name: 'Contoso 500 CFI',
    shares: '112 Shares',
    amount: '$928.40',
    data: [
      { q: 'Q1', value: 180 },
      { q: 'Q2', value: 210 },
      { q: 'Q3', value: 320 },
      { q: 'Q4', value: 218 },
    ],
  },
  {
    name: 'Fabrikam FBK',
    shares: '85 Shares',
    amount: '$340.00',
    data: [
      { q: 'Q1', value: 60 },
      { q: 'Q2', value: 70 },
      { q: 'Q3', value: 120 },
      { q: 'Q4', value: 90 },
    ],
  },
  {
    name: 'Harbor Realty',
    shares: '320 Shares',
    amount: '$1,139.50',
    data: [
      { q: 'Q1', value: 240 },
      { q: 'Q2', value: 260 },
      { q: 'Q3', value: 280 },
      { q: 'Q4', value: 360 },
    ],
  },
]

const dividendConfig = { value: { label: 'Dividend', color: 'var(--chart-2)' } } satisfies ChartConfig

/** Four holdings, each with its quarters in a small bar chart and its total, from 48rem wide. */
export function DividendIncome(handle: Handle<CanvasCardProps>) {
  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <h2 mix={card.title()}>Q2 Dividend Income</h2>
        <div mix={card.description()}>Quarterly dividend payouts across your portfolio holdings.</div>
        <div mix={card.action()}>
          <DismissButton label="Dismiss dividend income" />
        </div>
      </div>
      <div mix={card.content()}>
        <div role="list" mix={item.group()}>
          {holdings.map((holding) => (
            <div key={holding.name} role="listitem" mix={item({ variant: 'muted' })}>
              <div mix={[item.content(), styles.holdingContent]}>
                <div mix={item.title()}>{holding.name}</div>
                <p mix={item.description()}>{holding.shares}</p>
              </div>
              <chart.Context config={dividendConfig}>
                <div mix={[chart.container(), styles.miniChart]}>
                  <BarChart
                    data={holding.data}
                    margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
                    aria-label={`${holding.name} dividends by quarter`}
                  >
                    <XAxis dataKey="q" hide />
                    <div mix={chart.tooltip({ cursor: false })}>
                      <ChartTooltipContent hideLabel />
                    </div>
                    <Bar dataKey="value" radius={barRadius(handle.props.style, 3)} />
                  </BarChart>
                </div>
              </chart.Context>
              <span mix={styles.miniAmount}>{holding.amount}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/** A short article with a link that stays on the page. */
export function IndexInvesting() {
  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <h2 mix={card.title()}>Dollar-Cost Averaging</h2>
        <div mix={card.description()}>A strategy for building wealth over time.</div>
      </div>
      <div mix={card.content()}>
        <div mix={[card.description(), styles.relaxed]}>
          <a href="#" mix={s.link}>
            Over time
          </a>
          , this smooths out the average cost of your investments. When prices drop, your fixed amount buys more shares.
          When prices rise, you buy fewer. The result is a lower average cost per share compared to lump-sum investing
          during volatile periods.
        </div>
      </div>
    </div>
  )
}

/** A loading state: a spinner and what it waits for. */
export function SyncingState() {
  return () => (
    <div mix={card()}>
      <div mix={[card.content(), styles.flush]}>
        <Empty mix={styles.emptyPadding}>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Spinner />
            </EmptyMedia>
            <EmptyTitle level={2}>Syncing your accounts</EmptyTitle>
            <EmptyDescription>
              We're pulling in your latest transactions. This usually takes a few seconds.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <button mix={button({ variant: 'outline' })}>Cancel</button>
          </EmptyContent>
        </Empty>
      </div>
    </div>
  )
}

const currencies = [
  { label: 'USD — United States Dollar', value: 'usd' },
  { label: 'EUR — Euro', value: 'eur' },
  { label: 'GBP — British Pound', value: 'gbp' },
  { label: 'JPY — Japanese Yen', value: 'jpy' },
]

/** A Select of the currencies, as the payout and preference cards offer them. */
function CurrencySelect(handle: Handle<{ id: string }>) {
  return () => (
    <select.Context items={currencies} defaultValue="usd">
      <button id={handle.props.id} mix={[select.trigger(), s.full]}>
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
  )
}

/** A currency, a minimum payout on a slider whose amount follows it, and notes. */
export function PayoutThreshold(handle: Handle) {
  let amount = 2500

  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <h2 mix={card.title()}>Payout Threshold</h2>
        <div mix={card.description()}>Set the minimum balance required before a payout is triggered.</div>
        <div mix={card.action()}>
          <DismissButton label="Dismiss payout threshold" />
        </div>
      </div>
      <div mix={card.content()}>
        <div mix={field.group()}>
          <div mix={field()}>
            <label for="c01-preferred-currency" mix={field.label()}>
              Preferred Currency
            </label>
            <CurrencySelect id="c01-preferred-currency" />
          </div>
          <div mix={field()}>
            <div mix={s.baseline}>
              <label for="c01-min-payout" mix={field.label()}>
                Minimum Payout Amount
              </label>
              <span data-canvas-payout="" mix={styles.figure}>
                ${amount.toFixed(2)}
              </span>
            </div>
            <slider.Context
              value={amount}
              min={50}
              max={10000}
              step={50}
              format={{ style: 'currency', currency: 'USD' }}
              locale="en-US"
            >
              <div
                mix={[
                  slider.root(),
                  onSliderChange((event) => {
                    amount = event.values[0] ?? amount
                    void handle.update()
                  }),
                ]}
              >
                <div mix={slider.track()}>
                  <div mix={slider.range()} />
                </div>
                <input type="range" id="c01-min-payout" mix={slider.thumb()} />
              </div>
            </slider.Context>
            <div mix={s.spread}>
              <p mix={field.description()}>$50 (MIN)</p>
              <p mix={field.description()}>$10,000 (MAX)</p>
            </div>
          </div>
          <div mix={field()}>
            <label for="c01-payout-notes" mix={field.label()}>
              Notes
            </label>
            <textarea
              id="c01-payout-notes"
              placeholder="Add any notes for this payout configuration..."
              mix={[textarea(), styles.notes]}
            />
          </div>
        </div>
      </div>
      <div mix={card.footer()}>
        <button mix={[button(), s.full]}>Save Threshold</button>
      </div>
    </div>
  )
}

/** A balance that waits for a bank: every figure is zero until payouts are set up. */
export function ClaimableBalance() {
  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <div mix={card.description()}>Claimable Balance</div>
        <h2 mix={[card.title(), styles.balance]}>$0.00</h2>
        <span mix={badge({ variant: 'outline' })}>
          <span aria-hidden="true" mix={styles.pending} />
          Pending Setup
        </span>
      </div>
      <div mix={[card.content(), s.fillDown]}>
        <div mix={[item({ variant: 'muted' }), s.stacked]}>
          <div mix={[item.content(), s.gap3]}>
            <SummaryRow label="Net Royalties" value="$0.00" />
            <SummaryRow label="Processing Fee" value="-$0.00" />
            <div role="none" mix={separator()} />
            <SummaryRow label="Total Ready to Claim" value="$0.00 USD" strong />
          </div>
        </div>
      </div>
      <div mix={card.footer()}>
        <div mix={card.description()}>
          Once your bank is connected, balances over $10.00 are automatically eligible for monthly distribution on the
          15th of each month.
        </div>
      </div>
    </div>
  )
}

/** A default currency and two switches, both on, between separators. */
export function Preferences(handle: Handle<CanvasCardProps>) {
  return () => {
    let separated = handle.props.style !== 'sera'
    return (
      <div mix={card()}>
        <div mix={card.header()}>
          <h2 mix={card.title()}>Preferences</h2>
          <div mix={card.description()}>Manage your account settings and notifications.</div>
          <div mix={card.action()}>
            <DismissButton label="Dismiss preferences" />
          </div>
        </div>
        <div mix={card.content()}>
          <div mix={field.group()}>
            <div mix={field()}>
              <label for="c01-default-currency" mix={field.label()}>
                Default Currency
              </label>
              <CurrencySelect id="c01-default-currency" />
            </div>
            {separated ? <hr mix={[field.separator(), styles.separatorTight]} /> : null}
            <div mix={field({ orientation: 'horizontal' })}>
              <div mix={field.content()}>
                <label for="c01-public-statistics" mix={field.label()}>
                  Public Statistics
                </label>
                <p mix={field.description()}>Allow others to see your total stream count and listening activity</p>
              </div>
              <input type="checkbox" role="switch" id="c01-public-statistics" defaultChecked mix={switchControl()} />
            </div>
            {separated ? <hr mix={[field.separator(), styles.separatorTight]} /> : null}
            <div mix={field({ orientation: 'horizontal' })}>
              <div mix={field.content()}>
                <label for="c01-email-notifications" mix={field.label()}>
                  Email Notifications
                </label>
                <p mix={field.description()}>Monthly royalty reports and distribution updates</p>
              </div>
              <input type="checkbox" role="switch" id="c01-email-notifications" defaultChecked mix={switchControl()} />
            </div>
          </div>
        </div>
        <div mix={card.footer()}>
          <button mix={button({ variant: 'outline' })}>Reset</button>
          <button mix={[button(), s.pushEnd]}>Save Preferences</button>
        </div>
      </div>
    )
  }
}

const savings = [
  { name: 'saved', value: 24000, fill: 'var(--color-saved)' },
  { name: 'remaining', value: 6000, fill: 'var(--color-remaining)' },
]

const savingsConfig = {
  saved: { label: 'Saved', color: 'var(--chart-2)' },
  remaining: { label: 'Remaining', color: 'var(--chart-1)' },
} satisfies ChartConfig

/** A donut of saved against remaining, from twelve o'clock clockwise, with the total in its center. */
export function SavingsProgress() {
  return () => (
    <div mix={card()}>
      <div mix={card.content()}>
        <chart.Context config={savingsConfig}>
          <div mix={[chart.container(), styles.donut]}>
            <PieChart aria-label="Savings progress: $24,000 saved of $30,000">
              <div mix={chart.tooltip({ cursor: false })}>
                <ChartTooltipContent hideLabel />
              </div>
              <Pie
                data={savings}
                dataKey="value"
                nameKey="name"
                innerRadius={70}
                outerRadius={95}
                strokeWidth={0}
                startAngle={90}
                endAngle={-270}
              />
              <ChartCenterLabel value="$24,000" caption="80% of $30,000" />
            </PieChart>
          </div>
        </chart.Context>
      </div>
      <div mix={[card.footer(), styles.facts]}>
        <div mix={styles.fact}>
          <span mix={s.muted}>Projected Finish</span>
          <span mix={s.strong}>October 2024</span>
        </div>
        <div role="none" mix={separator()} />
        <div mix={styles.fact}>
          <span mix={s.muted}>Monthly Average</span>
          <span mix={s.strong}>$1,250</span>
        </div>
        <div role="none" mix={separator()} />
        <div mix={styles.fact}>
          <span mix={s.muted}>Top Contributor</span>
          <span mix={s.strong}>Auto-Transfer</span>
        </div>
      </div>
    </div>
  )
}

type Scene = 'cooking' | 'dining' | 'nightlight' | 'focus'
type Light = 'brightness' | 'colorTemp' | 'volume' | 'fade'

/** Each scene's levels, as upstream's card sets them. */
const scenes: Record<Scene, Record<Light, number>> = {
  cooking: { brightness: 90, colorTemp: 70, volume: 30, fade: 0 },
  dining: { brightness: 50, colorTemp: 40, volume: 20, fade: 60 },
  nightlight: { brightness: 15, colorTemp: 20, volume: 0, fade: 80 },
  focus: { brightness: 100, colorTemp: 85, volume: 0, fade: 0 },
}

const sceneLabels: Record<Scene, string> = {
  cooking: 'Cooking',
  dining: 'Dining',
  nightlight: 'Nightlight',
  focus: 'Focus',
}

const lights: { key: Light; title: string; icon: typeof SunIcon }[] = [
  { key: 'brightness', title: 'Brightness', icon: SunIcon },
  { key: 'colorTemp', title: 'Color Temp', icon: ThermometerIcon },
  { key: 'volume', title: 'Volume', icon: VolumeIcon },
  { key: 'fade', title: 'Fade', icon: TimerIcon },
]

/**
 * A lamp: its switch turns every control on or off, a scene sets all four
 * levels, and each slider moves its own level.
 */
export function KitchenIsland(handle: Handle) {
  let enabled = true
  let scene: Scene = 'cooking'
  let levels: Record<Light, number> = { ...scenes.cooking }

  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <h2 mix={card.title()}>Kitchen Island</h2>
        <div mix={card.description()}>Color Ambient</div>
        <div mix={card.action()}>
          <input
            type="checkbox"
            role="switch"
            aria-label="Kitchen Island lights"
            checked={enabled}
            mix={[
              switchControl(),
              switchControl(),
              on('change', (event) => {
                enabled = (event.currentTarget as HTMLInputElement).checked
                void handle.update()
              }),
            ]}
          />
        </div>
      </div>
      <div mix={[card.content(), s.column]}>
        <div mix={s.column2}>
          <span id="c01-scenes" mix={styles.visuallyHidden}>
            Scenes
          </span>
          <toggleGroup.Context value={[scene]} variant="outline" spacing={1}>
            <div
              aria-labelledby="c01-scenes"
              mix={[
                toggleGroup.root(),
                styles.scenes,
                onToggleGroupChange((event) => {
                  let next = event.value[0] as Scene | undefined
                  // A scene stays chosen: pressing it again keeps it, as upstream's card does.
                  if (!next) {
                    event.preventDefault()
                    return
                  }
                  scene = next
                  levels = { ...scenes[next] }
                  void handle.update()
                }),
              ]}
            >
              {(Object.keys(sceneLabels) as Scene[]).map((value) => (
                <button key={value} disabled={!enabled} mix={toggleGroup.item({ value })}>
                  {sceneLabels[value]}
                </button>
              ))}
            </div>
          </toggleGroup.Context>
        </div>
        <div role="list" mix={item.group()}>
          {lights.map((light) => {
            let LightIcon = light.icon
            return (
              <div key={light.key} role="listitem" mix={item({ size: 'sm', variant: 'outline' })}>
                <div mix={item.media({ variant: 'icon' })}>
                  <LightIcon />
                </div>
                <div mix={[item.content(), styles.sliderRow]}>
                  <div id={`c01-light-${light.key}`} mix={[item.title(), styles.noShrink]}>
                    {light.title}
                  </div>
                </div>
                <div mix={[item.actions(), styles.sliderSlot]}>
                  <slider.Context value={levels[light.key]} max={100} disabled={!enabled}>
                    <div
                      mix={[
                        slider.root(),
                        s.full,
                        onSliderChange((event) => {
                          levels = { ...levels, [light.key]: event.values[0] ?? levels[light.key] }
                          void handle.update()
                        }),
                      ]}
                    >
                      <div mix={slider.track()}>
                        <div mix={slider.range()} />
                      </div>
                      <input type="range" aria-labelledby={`c01-light-${light.key}`} mix={slider.thumb()} />
                    </div>
                  </slider.Context>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
