// The last three columns of the Create editor's default canvas: the account,
// card, transfer, artwork, payout, power, calendar, shades, stock, milestone,
// links and notification cards of shadcn/ui's preview-02 block (MIT,
// Copyright (c) 2023 shadcn), at the commit SOURCES.md pins, built from
// RemixCN's components with invented names and figures. The calendar starts
// on the `today` the page passes, never the clock. The artwork picker reads
// only the chosen file's name, and nothing leaves the page.
import { css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import type { CivilDate } from '../../../../registry/lib/civil-date.ts'
import { badge } from '../../../../registry/ui/badge.tsx'
import { button } from '../../../../registry/ui/button.tsx'
import { Calendar } from '../../../../registry/ui/calendar.tsx'
import { card } from '../../../../registry/ui/card.tsx'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  chart,
  ChartTooltipContent,
  XAxis,
} from '../../../../registry/ui/chart.tsx'
import type { ChartConfig } from '../../../../registry/ui/chart.tsx'
import { checkbox } from '../../../../registry/ui/checkbox.tsx'
import { combobox, onComboboxChange } from '../../../../registry/ui/combobox.tsx'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '../../../../registry/ui/empty.tsx'
import { field } from '../../../../registry/ui/field.tsx'
import { input } from '../../../../registry/ui/input.tsx'
import { inputGroup } from '../../../../registry/ui/input-group.tsx'
import { item } from '../../../../registry/ui/item.tsx'
import { label } from '../../../../registry/ui/label.tsx'
import { progress } from '../../../../registry/ui/progress.tsx'
import { radio, radioGroup } from '../../../../registry/ui/radio-group.tsx'
import { select } from '../../../../registry/ui/select.tsx'
import { separator } from '../../../../registry/ui/separator.tsx'
import { skeleton } from '../../../../registry/ui/skeleton.tsx'
import { onSliderChange, slider } from '../../../../registry/ui/slider.tsx'
import { onToggleGroupChange, toggleGroup } from '../../../../registry/ui/toggle-group.tsx'
import { barRadius, canvasStyles as s, DismissButton, space, SummaryRow, text } from './canvas-01-kit.tsx'
import type { CanvasCardProps } from './canvas-01-kit.tsx'
import { presetIcon } from './preset-icon.tsx'
import { MilestoneCard } from './showcase-cards.tsx'

// The icons upstream's cards name, drawn by the preset's icon library.
const AudioLinesIcon = presetIcon('audio-lines')
const CameraIcon = presetIcon('camera')
const CirclePlusIcon = presetIcon('circle-plus')
const CloudIcon = presetIcon('cloud')
const ImageIcon = presetIcon('image')
const AlertIcon = presetIcon('alert-circle')
const ArrowRightIcon = presetIcon('arrow-right-item')
const CardIcon = presetIcon('credit-card')
const GlobeIcon = presetIcon('globe')
const LockIcon = presetIcon('lock-keyhole')

// The trend line carries the card's meaning, so it keeps the chart color's hue but reaches 3:1 against the card:
// no lighter than L 0.6 in light themes and no darker in dark ones.
const trendColor = 'light-dark(oklch(from var(--chart-1) min(l, 0.6) c h), oklch(from var(--chart-1) max(l, 0.6) c h))'

const fitCell = (size: string) => `min(${size}, calc((100cqi - ${space(4)}) / 7))`

const styles = {
  // The chart's plot keeps a 6rem minimum by default; these charts are as tall as upstream's.
  chart: (height: string) => css({ aspectRatio: 'auto', width: '100%', height, '--chart-min-height': '0px' }),
  forgot: css({
    ...text('xs'),
    fontWeight: 500,
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    color: 'var(--muted-foreground)',
    textDecoration: 'none',
    '&:hover': { color: 'var(--foreground)' },
  }),
  danger: css({ color: 'var(--destructive)' }),
  dangerLink: css({ width: '100%', textDecoration: 'none', color: 'inherit' }),
  pairTight: css({ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: space(3) }),
  spanBoth: css({ gridColumn: 'span 2 / span 2' }),
  small: css({ ...text('2xl'), fontVariantNumeric: 'tabular-nums' }),
  between: css({ display: 'flex', flex: '1 1 auto', flexDirection: 'column', justifyContent: 'space-between' }),
  payEarly: css({ marginBlockStart: space(3), width: '100%' }),
  activityAxis: css({ fontSize: '0.625rem' }),
  coverLabel: css({
    ...text('xs'),
    justifyContent: 'center',
    fontWeight: 400,
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    color: 'var(--muted-foreground)',
  }),
  dropZone: css({ aspectRatio: '1', padding: 0 }),
  dropLabel: css({
    display: 'flex',
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    color: 'color-mix(in oklab, var(--muted-foreground) 50%, transparent)',
    '& svg': { width: space(10), height: space(10) },
  }),
  visuallyHidden: css({
    position: 'absolute',
    width: '1px',
    height: '1px',
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    whiteSpace: 'nowrap',
  }),
  // The file input is hidden, so the button that labels it shows the focus ring the keys give the input.
  uploadButton: css({
    width: '100%',
    cursor: 'pointer',
    ':where([data-canvas-cover-art-card]:has(#c01-cover-art:focus-visible)) &': {
      outline: '2px solid var(--ring)',
      outlineOffset: '2px',
    },
  }),
  fileNote: css({ ...text('xs'), textAlign: 'center' }),
  chosen: css({
    margin: 0,
    ...text('xs'),
    textAlign: 'center',
    color: 'var(--muted-foreground)',
    overflowWrap: 'anywhere',
  }),
  skeletonTitle: css({ height: space(5), width: space(32) }),
  skeletonLine: css({ height: space(4), width: space(48) }),
  skeletonMedia: css({ height: space(32), width: '100%', borderRadius: 'var(--radius-lg)' }),
  skeletonFull: css({ height: space(4), width: '100%' }),
  skeletonThreeQuarters: css({ height: space(4), width: '75%' }),
  skeletonHalf: css({ height: space(4), width: '50%' }),
  skeletonButtons: css({ display: 'flex', gap: space(2) }),
  skeletonButton: css({ height: space(9), flex: '1 1 0', borderRadius: 'var(--radius-md)' }),
  methods: css({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    alignItems: 'start',
    gap: space(3),
    '@media (width >= 48rem)': {
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      ':where([data-style="sera"]) &': { gridTemplateColumns: 'minmax(0, 1fr)' },
    },
  }),
  methodField: css({ paddingBlockEnd: space(2.5) }),
  facts: css({ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: space(4) }),
  fact: css({ display: 'flex', flexDirection: 'column', gap: space(0.5) }),
  factFigure: css({ ...text('lg'), fontWeight: 600, fontVariantNumeric: 'tabular-nums' }),
  // Upstream colors the figure in --chart-1, which a light neutral chart color leaves below 4.5:1, so a swatch carries the color.
  solar: css({
    display: 'inline-flex',
    alignItems: 'center',
    gap: space(1.5),
    '&::before': {
      content: '""',
      width: '0.5rem',
      height: '0.5rem',
      borderRadius: '9999px',
      backgroundColor: 'var(--chart-1)',
    },
  }),
  battery: css({ flexDirection: 'column', alignItems: 'flex-start', gap: space(1) }),
  batteryRow: css({ display: 'flex', width: '100%', alignItems: 'center', gap: space(2) }),
  emptyPadding: css({ padding: space(4) }),
  trend: css({ '--c01-trend': trendColor }),
  calendarFrame: css({ justifyContent: 'center', containerType: 'inline-size' }),
  // Upstream's cell size, but never wider than a seventh of the frame less the calendar's padding, so the
  // narrower columns of Lyra and Mira still show all seven days and both month buttons.
  calendar: css({
    width: '100%',
    '--cell-size': fitCell(space(8)),
    '@media (width >= 48rem)': {
      '--cell-size': fitCell(space(10)),
      ':where([data-style="sera"]) &': { '--cell-size': fitCell(space(9)) },
    },
  }),
  shade: css({
    display: 'flex',
    height: space(32),
    flexDirection: 'column',
    overflow: 'hidden',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    backgroundColor: 'var(--muted)',
  }),
  shadeFabric: css({
    backgroundColor: 'var(--muted-foreground)',
    transition: 'height var(--duration-normal, 300ms) var(--ease-in-out, ease)',
  }),
  shadeRow: css({ display: 'flex', alignItems: 'center', gap: space(3) }),
  fullGroup: css({ display: 'flex', width: '100%' }),
  grow: css({ flex: '1 1 0' }),
  footerEnd: css({
    justifyContent: 'flex-end',
    gap: space(2),
    ':where([data-style="sera"]) &': { justifyContent: 'center' },
  }),
  growInSera: css({ ':where([data-style="sera"]) &': { flex: '1 1 0' } }),
}

/** An email and a password filled in, a link for a forgotten password, and a Danger Zone link. */
export function AccountAccess() {
  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <h2 mix={card.title()}>Account Access</h2>
        <div mix={card.description()}>Update your credentials or re-authenticate.</div>
      </div>
      <div mix={card.content()}>
        <div mix={field.group()}>
          <div mix={field()}>
            <label for="c01-email-address" mix={field.label()}>
              Email Address
            </label>
            <input
              id="c01-email-address"
              type="email"
              autocomplete="off"
              defaultValue="artist@studio.example"
              mix={input()}
            />
          </div>
          <div mix={field()}>
            <div mix={s.spread}>
              <label for="c01-current-password" mix={field.label()}>
                Current Password
              </label>
              <a href="#" mix={styles.forgot}>
                Forgot?
              </a>
            </div>
            <input
              id="c01-current-password"
              type="password"
              autocomplete="off"
              defaultValue="demo-password"
              mix={input()}
            />
          </div>
        </div>
      </div>
      <div mix={[card.footer(), s.footerStackWide]}>
        <button mix={[button(), s.full]}>
          <LockIcon data-icon="inline-start" />
          Update Security
        </button>
        <a href="#" mix={[item({ variant: 'muted' }), styles.dangerLink]}>
          <div mix={[item.media({ variant: 'icon' }), styles.danger]}>
            <AlertIcon />
          </div>
          <div mix={item.content()}>
            <div mix={item.title()}>Danger Zone</div>
            <p mix={[item.description(), s.clamp]}>Archive account and remove catalog</p>
          </div>
          <span mix={s.onward}>
            <ArrowRightIcon />
          </span>
        </a>
      </div>
    </div>
  )
}

const activity = [
  { month: 'Jan', amount: 40 },
  { month: 'Feb', amount: 55 },
  { month: 'Mar', amount: 35 },
  { month: 'Apr', amount: 60 },
  { month: 'May', amount: 45 },
  { month: 'Jun', amount: 50 },
  { month: 'Jul', amount: 65 },
  { month: 'Aug', amount: 40 },
  { month: 'Sep', amount: 55 },
  { month: 'Oct', amount: 70 },
  { month: 'Nov', amount: 45 },
  { month: 'Dec', amount: 80 },
]

const activityConfig = { amount: { label: 'Activity', color: 'var(--chart-2)' } } satisfies ChartConfig

/** Three small cards: the balance, the next payment, and the year's activity in bars. */
export function CardOverview() {
  return () => (
    <div mix={styles.pairTight}>
      <div mix={card()}>
        <div mix={card.content()}>
          <div mix={card.description()}>Card Balance</div>
          <h2 mix={[card.title(), styles.small]}>US$12.94</h2>
          <div mix={[card.description(), s.tabular]}>US$11,337.06 Available</div>
        </div>
      </div>
      <div mix={card()}>
        <div mix={[card.content(), styles.between]}>
          <div mix={s.column2}>
            <div mix={card.description()}>Payment Due</div>
            <h2 mix={[card.title(), styles.small]}>1 Apr</h2>
          </div>
          <button mix={[button({ variant: 'outline', size: 'sm' }), styles.payEarly]}>Pay Early</button>
        </div>
      </div>
      <div mix={[card(), styles.spanBoth]}>
        <div mix={[card.content(), s.column2]}>
          <div mix={s.spread}>
            <div id="c01-activity-title" mix={card.description()}>
              Yearly Activity
            </div>
            <span mix={badge({ variant: 'secondary' })}>+US$0.25 Daily Rewards</span>
          </div>
          <chart.Context config={activityConfig}>
            <div mix={[chart.container(), styles.chart('5rem'), styles.activityAxis]}>
              <BarChart
                data={activity}
                margin={{ top: 4, right: 0, bottom: 0, left: 0 }}
                aria-labelledby="c01-activity-title"
              >
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={4}
                  axisLine={false}
                  tickFormatter={(value) => String(value).slice(0, 1)}
                />
                <div mix={chart.tooltip({ cursor: false })}>
                  <ChartTooltipContent hideLabel />
                </div>
                <Bar dataKey="amount" radius={[3, 3, 0, 0]} />
              </BarChart>
            </div>
          </chart.Context>
        </div>
      </div>
    </div>
  )
}

const fromAccounts = [
  { label: 'Main Checking (··8402) — $12,450.00', value: 'checking' },
  { label: 'Business (··7731) — $8,920.00', value: 'business' },
]

const toAccounts = [
  { label: 'High Yield Savings (··1192) — $42,100.00', value: 'savings' },
  { label: 'Investment (··3349) — $18,200.00', value: 'investment' },
]

function AccountSelect(handle: Handle<{ id: string; accounts: typeof fromAccounts; defaultValue: string }>) {
  return () => (
    <select.Context items={handle.props.accounts} defaultValue={handle.props.defaultValue}>
      <button id={handle.props.id} mix={[select.trigger(), s.full]}>
        <span mix={select.value()} />
      </button>
      <select.Portal>
        <div mix={select.content()}>
          <div mix={select.scrollButton({ direction: 'up' })} />
          <div mix={select.group()}>
            {handle.props.accounts.map((item) => (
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

/** An amount, the accounts to move it between, and what the transfer costs. */
export function TransferFunds() {
  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <h2 mix={card.title()}>Transfer Funds</h2>
        <div mix={card.description()}>Move money between your connected accounts.</div>
        <div mix={card.action()}>
          <DismissButton label="Dismiss transfer funds" />
        </div>
      </div>
      <div mix={card.content()}>
        <div mix={field.group()}>
          <div mix={field()}>
            <label for="c01-transfer-amount" mix={field.label()}>
              Amount to Transfer
            </label>
            <div mix={inputGroup()}>
              <div mix={inputGroup.addon()}>
                <span mix={inputGroup.text()}>$</span>
              </div>
              <input id="c01-transfer-amount" defaultValue="1,200.00" autocomplete="off" mix={inputGroup.control()} />
            </div>
          </div>
          <div mix={field()}>
            <label for="c01-from-account" mix={field.label()}>
              From Account
            </label>
            <AccountSelect id="c01-from-account" accounts={fromAccounts} defaultValue="checking" />
          </div>
          <div mix={field()}>
            <label for="c01-to-account" mix={field.label()}>
              To Account
            </label>
            <AccountSelect id="c01-to-account" accounts={toAccounts} defaultValue="savings" />
          </div>
          <div mix={[item({ variant: 'muted' }), s.stacked]}>
            <div mix={[item.content(), s.gap3]}>
              <SummaryRow label="Estimated arrival" value="Today, Apr 14" />
              <div role="none" mix={separator()} />
              <SummaryRow label="Transaction fee" value="$0.00" />
              <div role="none" mix={separator()} />
              <SummaryRow label="Total amount" value="$1,200.00" strong labelStrong />
            </div>
          </div>
        </div>
      </div>
      <div mix={card.footer()}>
        <button mix={[button(), s.full]}>Confirm Transfer</button>
      </div>
    </div>
  )
}

/** A drop zone and a button, both labels of one file input, which names the image chosen and uploads nothing. */
export function CoverArt(handle: Handle) {
  let chosen = ''

  return () => (
    <div data-canvas-cover-art-card="" mix={card()}>
      <div mix={[card.content(), s.column3]}>
        <label for="c01-cover-art" mix={[label(), styles.coverLabel]}>
          Cover Art
        </label>
        <div mix={[item({ variant: 'outline' }), styles.dropZone]}>
          <label for="c01-cover-art" mix={styles.dropLabel}>
            <ImageIcon />
            <span mix={styles.visuallyHidden}>Choose artwork</span>
          </label>
        </div>
        <input
          id="c01-cover-art"
          type="file"
          accept="image/jpeg,image/png"
          aria-describedby="c01-cover-art-hint"
          mix={[
            styles.visuallyHidden,
            on('change', (event) => {
              let file = (event.currentTarget as HTMLInputElement).files?.[0]
              chosen = file ? `Chosen: ${file.name}. Nothing was uploaded.` : ''
              void handle.update()
            }),
          ]}
        />
      </div>
      <div mix={[card.footer(), s.footerStack]}>
        <label for="c01-cover-art" mix={[button({ variant: 'secondary' }), styles.uploadButton]}>
          Upload Artwork
        </label>
        <div id="c01-cover-art-hint" mix={[card.description(), styles.fileNote]}>
          Minimum 3000 × 3000px
          <br />
          JPEG or PNG only
        </div>
        <p role="status" data-canvas-cover-art="" mix={styles.chosen}>
          {chosen}
        </p>
      </div>
    </div>
  )
}

/** A card that waits for its content: skeletons of a title, a picture, three lines and two buttons. */
export function LoadingCard() {
  return () => (
    <div role="status" aria-busy="true" aria-label="Loading" mix={card()}>
      <div mix={card.header()}>
        <div aria-hidden="true" mix={[skeleton(), styles.skeletonTitle]} />
        <div aria-hidden="true" mix={[skeleton(), styles.skeletonLine]} />
      </div>
      <div mix={[card.content(), s.column]}>
        <div aria-hidden="true" mix={[skeleton(), styles.skeletonMedia]} />
        <div mix={s.column2}>
          <div aria-hidden="true" mix={[skeleton(), styles.skeletonFull]} />
          <div aria-hidden="true" mix={[skeleton(), styles.skeletonThreeQuarters]} />
          <div aria-hidden="true" mix={[skeleton(), styles.skeletonHalf]} />
        </div>
        <div mix={styles.skeletonButtons}>
          <div aria-hidden="true" mix={[skeleton(), styles.skeletonButton]} />
          <div aria-hidden="true" mix={[skeleton(), styles.skeletonButton]} />
        </div>
      </div>
    </div>
  )
}

const methods = [
  { value: 'bank', title: 'Bank Transfer', description: 'SWIFT / IBAN' },
  { value: 'wallet', title: 'Digital Wallet', description: 'Instant Payout' },
]

/** An account holder, two receiving methods as choice cards, and an IBAN, whose Save stays disabled. */
export function ReceivingMethod() {
  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <div mix={card.description()}>Payout Preferences</div>
        <h2 mix={card.title()}>Receiving Method</h2>
        <div mix={card.action()}>
          <DismissButton label="Dismiss receiving method" />
        </div>
      </div>
      <div mix={card.content()}>
        <div mix={field.group()}>
          <div mix={field()}>
            <label for="c01-account-holder" mix={field.label()}>
              Account Holder Name
            </label>
            <input
              id="c01-account-holder"
              autocomplete="off"
              defaultValue="Synthetic Horizons Music LLC"
              mix={input()}
            />
          </div>
          <fieldset mix={field.set()}>
            <legend mix={field.legend({ variant: 'label' })}>Receiving Method</legend>
            <div role="radiogroup" aria-label="Receiving Method" mix={[radioGroup(), styles.methods]}>
              {methods.map((method) => (
                <label key={method.value} for={`c01-method-${method.value}`} mix={field.label()}>
                  <div mix={[field({ orientation: 'horizontal' }), styles.methodField]}>
                    <input
                      type="radio"
                      name="c01-receiving-method"
                      id={`c01-method-${method.value}`}
                      value={method.value}
                      defaultChecked={method.value === 'bank'}
                      aria-labelledby={`c01-method-${method.value}-title`}
                      aria-describedby={`c01-method-${method.value}-hint`}
                      mix={radio()}
                    />
                    <div mix={field.content()}>
                      <div id={`c01-method-${method.value}-title`} mix={field.title()}>
                        {method.title}
                      </div>
                      <p id={`c01-method-${method.value}-hint`} mix={[field.description(), s.clamp]}>
                        {method.description}
                      </p>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </fieldset>
          <div mix={field()}>
            <label for="c01-iban" mix={field.label()}>
              IBAN / Account Number
            </label>
            <input id="c01-iban" autocomplete="off" placeholder="DE89 3704 0044 ...." mix={input()} />
          </div>
        </div>
      </div>
      <div mix={card.footer()}>
        <button disabled mix={[button(), s.full]}>
          Save Payout Settings
        </button>
      </div>
    </div>
  )
}

const usage = [
  { hour: '6a', usage: 1.2 },
  { hour: '8a', usage: 2.8 },
  { hour: '10a', usage: 3.1 },
  { hour: '12p', usage: 2.4 },
  { hour: '2p', usage: 3.4 },
  { hour: '4p', usage: 2.9 },
  { hour: '6p', usage: 3.8 },
  { hour: '8p', usage: 3.2 },
]

const usageConfig = { usage: { label: 'Usage (kW)', color: 'var(--chart-2)' } } satisfies ChartConfig

/** A day's power use in bars, what the home uses and makes now, and the battery's level. */
export function PowerUsage(handle: Handle<CanvasCardProps>) {
  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <h2 id="c01-power-title" mix={card.title()}>
          Power Usage
        </h2>
        <div mix={card.description()}>Whole Home</div>
      </div>
      <div mix={[card.content(), s.column]}>
        <chart.Context config={usageConfig}>
          <div mix={[chart.container(), styles.chart('8.75rem')]}>
            <BarChart data={usage} margin={{ left: 0, right: 0, top: 4, bottom: 0 }} aria-labelledby="c01-power-title">
              <XAxis dataKey="hour" tickLine={false} tickMargin={6} axisLine={false} />
              <div mix={chart.tooltip({ cursor: false })}>
                <ChartTooltipContent hideLabel />
              </div>
              <Bar dataKey="usage" radius={barRadius(handle.props.style, 4)} />
            </BarChart>
          </div>
        </chart.Context>
        <div role="none" mix={separator()} />
        <div mix={styles.facts}>
          <div mix={styles.fact}>
            <span mix={s.muted}>Currently Using</span>
            <span mix={styles.factFigure}>3.4 kW</span>
          </div>
          <div mix={styles.fact}>
            <span mix={s.muted}>Solar Gen</span>
            <span mix={[styles.factFigure, styles.solar]}>+1.2 kW</span>
          </div>
        </div>
      </div>
      <div mix={[card.footer(), styles.battery]}>
        <span id="c01-battery" mix={s.muted}>
          Battery Level
        </span>
        <div mix={styles.batteryRow}>
          <div aria-labelledby="c01-battery" mix={[progress({ value: 85 }), s.grow]}>
            <div mix={progress.indicator()} />
          </div>
          <span mix={s.amount}>85%</span>
        </div>
      </div>
    </div>
  )
}

/** An empty payout method that asks to set one up. */
export function EmptyConnectBank() {
  return () => (
    <div mix={card()}>
      <div mix={card.content()}>
        <Empty mix={styles.emptyPadding}>
          <EmptyMedia variant="icon">
            <CardIcon />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle level={2}>Connect Bank</EmptyTitle>
            <EmptyDescription>
              Link your payout method to receive monthly royalty distributions automatically.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <button mix={button()}>Set Up Payouts</button>
          </EmptyContent>
        </Empty>
      </div>
    </div>
  )
}

const upcoming = [
  { title: 'Streaming Subscription', date: 'Apr 15, 2024', amount: '$19.99' },
  { title: 'Rent Payment', date: 'Apr 1, 2024', amount: '$2,400.00' },
  { title: 'Auto Insurance', date: 'Apr 22, 2024', amount: '$186.00' },
]

/** A calendar that starts on today, and three payments due. Picking a day only moves the selection. */
export function UpcomingPayments(handle: Handle<{ today: CivilDate }>) {
  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <h2 mix={card.title()}>Upcoming Payments</h2>
        <div mix={card.description()}>Select a date to view scheduled payments.</div>
      </div>
      <div mix={[card.content(), s.column]}>
        <div mix={[item({ variant: 'outline' }), styles.calendarFrame]}>
          <Calendar
            mode="single"
            today={handle.props.today}
            defaultValue={handle.props.today}
            aria-label="Payment calendar"
            mix={styles.calendar}
          />
        </div>
        <div role="list" mix={[item.group(), s.full]}>
          {upcoming.map((payment) => (
            <div key={payment.title} role="listitem" mix={item({ variant: 'muted' })}>
              <div mix={item.content()}>
                <div mix={item.title()}>{payment.title}</div>
                <p mix={item.description()}>{payment.date}</p>
              </div>
              <span mix={badge({ variant: 'secondary' })}>{payment.amount}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

type ShadePreset = 'open' | 'half' | 'closed'

/** The toggle a shade's position reads as: open up to 10%, closed from 90%, half between. */
export const shadePreset = (position: number): ShadePreset =>
  position <= 10 ? 'open' : position >= 90 ? 'closed' : 'half'

const presetPositions: Record<ShadePreset, number> = { open: 0, half: 50, closed: 100 }

/** A roller shade whose fabric follows the slider, and three presets that set it and follow it. */
export function RollerShades(handle: Handle) {
  let position = 50

  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <h2 mix={card.title()}>Living Room</h2>
        <div mix={card.description()}>Roller Shades</div>
      </div>
      <div mix={[card.content(), s.column]}>
        <div mix={styles.shade} aria-hidden="true">
          <div data-canvas-shade="" mix={styles.shadeFabric} style={{ height: `${position}%` }} />
        </div>
        <div mix={styles.shadeRow}>
          <span aria-hidden="true" mix={s.overline}>
            Open
          </span>
          <slider.Context value={position} max={100}>
            <div
              mix={[
                slider.root(),
                s.grow,
                onSliderChange((event) => {
                  position = event.values[0] ?? position
                  void handle.update()
                }),
              ]}
            >
              <div mix={slider.track()}>
                <div mix={slider.range()} />
              </div>
              <input type="range" aria-label="Shade position" mix={slider.thumb()} />
            </div>
          </slider.Context>
          <span aria-hidden="true" mix={s.overline}>
            Close
          </span>
        </div>
      </div>
      <div mix={card.footer()}>
        <toggleGroup.Context value={[shadePreset(position)]} variant="outline" spacing={1}>
          <div
            aria-label="Shade presets"
            mix={[
              toggleGroup.root(),
              styles.fullGroup,
              onToggleGroupChange((event) => {
                let next = event.value[0] as ShadePreset | undefined
                if (!next) {
                  event.preventDefault()
                  return
                }
                position = presetPositions[next]
                void handle.update()
              }),
            ]}
          >
            <button mix={[toggleGroup.item({ value: 'open' }), styles.grow]}>Open</button>
            <button mix={[toggleGroup.item({ value: 'half' }), styles.grow]}>Half</button>
            <button mix={[toggleGroup.item({ value: 'closed' }), styles.grow]}>Closed</button>
          </div>
        </toggleGroup.Context>
      </div>
    </div>
  )
}

const tickers = ['NWX', 'NWD', 'FBK', 'CTS', 'ADV', 'TLS', 'WGI']

const prices: Record<string, { month: string; price: number }[]> = {
  NWX: [
    { month: 'Jan', price: 412 },
    { month: 'Feb', price: 438 },
    { month: 'Mar', price: 395 },
    { month: 'Apr', price: 450 },
    { month: 'May', price: 420 },
    { month: 'Jun', price: 462 },
  ],
  FBK: [
    { month: 'Jan', price: 185 },
    { month: 'Feb', price: 210 },
    { month: 'Mar', price: 172 },
    { month: 'Apr', price: 198 },
    { month: 'May', price: 178 },
    { month: 'Jun', price: 215 },
  ],
}

const defaultPrices = [
  { month: 'Jan', price: 100 },
  { month: 'Feb', price: 118 },
  { month: 'Mar', price: 95 },
  { month: 'Apr', price: 125 },
  { month: 'May', price: 108 },
  { month: 'Jun', price: 130 },
]

/** The prices a ticker shows: its own, or the shared sample for the others, as upstream's card has it. */
export const pricesOf = (ticker: string) => prices[ticker] ?? defaultPrices

const priceConfig = { price: { label: 'Price', color: 'var(--c01-trend)' } } satisfies ChartConfig

/** A ticker combobox and its six months of prices as an area under a monotone line. */
export function StockPerformance(handle: Handle<CanvasCardProps>) {
  let ticker = 'NWX'

  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <h2 mix={card.title()}>Stock Performance</h2>
        <div mix={card.description()}>6-month price history.</div>
      </div>
      <div mix={[card.content(), s.column]}>
        <div mix={field.group()}>
          <div mix={field()}>
            <label for="c01-ticker-select" mix={field.label()}>
              Ticker
            </label>
            <combobox.Context items={tickers} value={ticker}>
              <div mix={[inputGroup(), combobox.box()]}>
                <input
                  id="c01-ticker-select"
                  placeholder="Search ticker..."
                  mix={[
                    inputGroup.control(),
                    combobox.input(),
                    onComboboxChange(({ value }) => {
                      if (value === null) return
                      ticker = value
                      void handle.update()
                    }),
                  ]}
                />
                <div mix={inputGroup.addon({ align: 'inline-end' })}>
                  <button aria-label="Show suggestions" mix={combobox.toggle()} />
                </div>
              </div>
              <combobox.Portal>
                <div mix={combobox.content()}>
                  <div mix={combobox.empty()}>No tickers found.</div>
                  <div mix={combobox.list()}>
                    {tickers.map((item) => (
                      <div key={item} mix={combobox.item(item)}>
                        {item}
                      </div>
                    ))}
                  </div>
                  <div mix={combobox.status()} />
                </div>
              </combobox.Portal>
              <select mix={combobox.hiddenInput()}>
                <combobox.Options />
              </select>
            </combobox.Context>
          </div>
        </div>
        {handle.props.style === 'sera' ? null : <div role="none" mix={separator()} />}
        <chart.Context config={priceConfig}>
          <div mix={[chart.container(), styles.chart('12.5rem'), styles.trend]}>
            <AreaChart
              data={pricesOf(ticker)}
              margin={{ left: 0, right: 0, top: 8, bottom: 0 }}
              aria-label={`${ticker} price for the last 6 months`}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="month" hide />
              <div mix={chart.tooltip({ cursor: false })}>
                <ChartTooltipContent hideLabel />
              </div>
              <Area dataKey="price" type="monotone" strokeWidth={2} fillOpacity={0.15} />
            </AreaChart>
          </div>
        </chart.Context>
      </div>
    </div>
  )
}

/** An empty catalog that asks to check its releases. */
export function EmptyExploreCatalog() {
  return () => (
    <div mix={card()}>
      <div mix={card.content()}>
        <Empty mix={styles.emptyPadding}>
          <EmptyMedia variant="icon">
            <AudioLinesIcon />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle level={2}>Explore Catalog</EmptyTitle>
            <EmptyDescription>Check your ISRC codes, metadata, and visual assets before going live.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <button mix={button()}>View Catalog</button>
          </EmptyContent>
        </Empty>
      </div>
    </div>
  )
}

/** The gallery's goal card, with upstream's target date. */
export function NewMilestone() {
  return () => <MilestoneCard id="c01" targetDate="Dec 2025" level={2} />
}

const socialFields = [
  { id: 'streaming', label: 'Streaming Artist URL', icon: CirclePlusIcon, value: 'stream.example/artist/3j...2k' },
  { id: 'photos', label: 'Photo Handle', icon: CameraIcon, value: '@horizons_music' },
  { id: 'audio', label: 'Audio Profile URL', icon: CloudIcon, placeholder: 'audio.example/username' },
  { id: 'website', label: 'Website', icon: GlobeIcon, placeholder: 'https://yoursite.example' },
]

/** Four links, each in an input group with its icon. */
export function SocialLinks() {
  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <h2 mix={card.title()}>Social Links</h2>
      </div>
      <div mix={card.content()}>
        <div mix={field.group()}>
          {socialFields.map((social) => {
            let FieldIcon = social.icon
            return (
              <div key={social.id} mix={field()}>
                <label for={`c01-social-${social.id}`} mix={field.label()}>
                  {social.label}
                </label>
                <div mix={inputGroup()}>
                  <div mix={inputGroup.addon()}>
                    <FieldIcon />
                  </div>
                  <input
                    id={`c01-social-${social.id}`}
                    autocomplete="off"
                    defaultValue={social.value}
                    placeholder={social.placeholder}
                    mix={inputGroup.control()}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <div mix={[card.footer(), styles.footerEnd]}>
        <button mix={[button({ variant: 'secondary' }), styles.growInSera]}>Discard</button>
        <button mix={[button(), styles.growInSera]}>Save Changes</button>
      </div>
    </div>
  )
}

const notifications = [
  { id: 'transactions', label: 'Transaction alerts', description: 'Deposits, withdrawals, and transfers.', on: true },
  { id: 'security', label: 'Security alerts', description: 'Login attempts and account changes.', on: true },
  { id: 'goals', label: 'Goal milestones', description: 'Updates at 25%, 50%, 75%, and 100%.', on: false },
  { id: 'market', label: 'Market updates', description: 'Daily portfolio summary and price alerts.', on: false },
]

/** Whether Select all shows checked, mixed or clear for the boxes checked. */
export function selectAllState(checked: Record<string, boolean>): 'all' | 'some' | 'none' {
  let count = notifications.filter((item) => checked[item.id]).length
  return count === notifications.length ? 'all' : count > 0 ? 'some' : 'none'
}

/** Four notification boxes and a Select all box that shows them all, some, or none, and sets them all. */
export function NotificationSettings(handle: Handle) {
  let checked: Record<string, boolean> = Object.fromEntries(notifications.map((item) => [item.id, item.on]))

  return () => {
    let state = selectAllState(checked)
    return (
      <div mix={card()}>
        <div mix={card.header()}>
          <h2 mix={card.title()}>Notifications</h2>
          <div mix={card.description()}>Choose what you want to be notified about.</div>
        </div>
        <div mix={card.content()}>
          <div mix={field.group()}>
            <div mix={field({ orientation: 'horizontal' })}>
              <input
                type="checkbox"
                id="c01-notify-all"
                checked={state === 'all'}
                mix={[
                  checkbox({ indeterminate: state === 'some' }),
                  on('change', (event) => {
                    let value = (event.currentTarget as HTMLInputElement).checked
                    checked = Object.fromEntries(notifications.map((item) => [item.id, value]))
                    void handle.update()
                  }),
                ]}
              />
              <div mix={field.content()}>
                <label for="c01-notify-all" mix={field.label()}>
                  Select all
                </label>
              </div>
            </div>
            {notifications.map((item) => (
              <div key={item.id} mix={field({ orientation: 'horizontal' })}>
                <input
                  type="checkbox"
                  id={`c01-notify-${item.id}`}
                  checked={checked[item.id] === true}
                  aria-describedby={`c01-notify-${item.id}-hint`}
                  mix={[
                    checkbox(),
                    on('change', (event) => {
                      checked = { ...checked, [item.id]: (event.currentTarget as HTMLInputElement).checked }
                      void handle.update()
                    }),
                  ]}
                />
                <div mix={field.content()}>
                  <label for={`c01-notify-${item.id}`} mix={field.label()}>
                    {item.label}
                  </label>
                  <p id={`c01-notify-${item.id}-hint`} mix={field.description()}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div mix={card.footer()}>
          <button mix={[button(), s.full]}>Save Preferences</button>
        </div>
      </div>
    )
  }
}
