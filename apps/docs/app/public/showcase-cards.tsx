// The home gallery's cards, after the cards of shadcn/ui's home page (MIT,
// Copyright (c) 2023 shadcn; SOURCES.md names the files), with made-up
// figures, and the icons the gallery draws for RemixCN. A card whose buttons
// promise an action is a client entry of its own, and each such button shows
// its result on the page: a status line, a report it opens, a dismissed card
// with Undo, or the field it needs filled. Nothing leaves the page.
import { clientEntry, css, on, ref } from 'remix/component'
import type { Handle, MixValue, Props, RemixNode } from 'remix/component'

import { Icon } from '../../../../registry/lib/icons.tsx'
import type { IconProps } from '../../../../registry/lib/icons.tsx'
import { badge } from '../../../../registry/ui/badge.tsx'
import { button } from '../../../../registry/ui/button.tsx'
import { card } from '../../../../registry/ui/card.tsx'
import { checkbox } from '../../../../registry/ui/checkbox.tsx'
import { empty } from '../../../../registry/ui/empty.tsx'
import { field, FieldError } from '../../../../registry/ui/field.tsx'
import { input } from '../../../../registry/ui/input.tsx'
import { item } from '../../../../registry/ui/item.tsx'
import { nativeSelect } from '../../../../registry/ui/native-select.tsx'
import { progress } from '../../../../registry/ui/progress.tsx'
import { separator } from '../../../../registry/ui/separator.tsx'
import { textarea } from '../../../../registry/ui/textarea.tsx'
import { visuallyHidden } from '../../../../registry/lib/styles.ts'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: string) => ({ fontSize: `var(--text-${size})`, lineHeight: `var(--text-${size}--line-height)` })

const styles = {
  overline: css({
    ...text('xs'),
    fontWeight: 500,
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    color: 'var(--muted-foreground)',
  }),
  figure: css({ ...text('3xl'), fontWeight: 600, fontVariantNumeric: 'tabular-nums', overflowWrap: 'anywhere' }),
  stacked: css({ flexDirection: 'column', alignItems: 'stretch' }),
  gap1: css({ gap: space(1) }),
  gap3: css({ gap: space(3) }),
  spread: css({ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: space(2) }),
  baseline: css({ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: space(2) }),
  muted: css({ ...text('sm'), color: 'var(--muted-foreground)' }),
  amount: css({ ...text('sm'), fontWeight: 500, fontVariantNumeric: 'tabular-nums' }),
  total: css({ ...text('sm'), fontWeight: 600, fontVariantNumeric: 'tabular-nums' }),
  heading: css({ ...text('base'), fontWeight: 600 }),
  balance: css({ ...text('4xl'), fontVariantNumeric: 'tabular-nums', overflowWrap: 'anywhere' }),
  pending: css({
    width: space(2),
    height: space(2),
    borderRadius: '9999px',
    backgroundColor: 'oklch(0.795 0.184 86.047)',
  }),
  bottom: css({ display: 'flex', flex: '1 1 auto', flexDirection: 'column', justifyContent: 'flex-end' }),
  bars: css({ display: 'flex', alignItems: 'flex-end', gap: space(3), width: '100%', height: '12.5rem' }),
  bar: css({
    display: 'flex',
    flex: '1 1 0',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    gap: space(2),
    height: '100%',
  }),
  barFill: css({ minHeight: space(2), borderRadius: 'var(--radius-lg)' }),
  barLabel: css({ ...text('xs'), textAlign: 'center', color: 'var(--muted-foreground)' }),
  pair: css({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: space(3),
    width: '100%',
    '@media (width >= 80rem)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
  }),
  wideOnly: css({ display: 'none', '@media (width >= 80rem)': { display: 'flex' } }),
  hourBars: css({ display: 'flex', alignItems: 'flex-end', gap: space(2), width: '100%', height: '8.75rem' }),
  hourBar: css({
    display: 'flex',
    flex: '1 1 0',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    gap: space(1.5),
    height: '100%',
  }),
  hourFill: css({
    minHeight: space(2),
    borderStartStartRadius: '0.25rem',
    borderStartEndRadius: '0.25rem',
    backgroundColor: 'var(--chart-2)',
  }),
  column: css({ display: 'flex', flexDirection: 'column', gap: space(4) }),
  facts: css({ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: space(4) }),
  fact: css({ display: 'flex', flexDirection: 'column', gap: space(0.5) }),
  factFigure: css({ ...text('lg'), fontWeight: 600, fontVariantNumeric: 'tabular-nums' }),
  emptyPadding: css({ padding: space(4) }),
  // The trend runs to the card's sides and its bottom edge.
  flushEnd: css({ paddingBlockEnd: 0 }),
  trend: css({ display: 'block', width: '100%', aspectRatio: '1 / 0.35', color: 'var(--chart-1)' }),
  sparkline: css({
    display: 'none',
    alignItems: 'flex-end',
    gap: space(1),
    width: space(24),
    height: space(8),
    '@media (width >= 48rem)': { display: 'flex' },
  }),
  sparkBar: css({
    flex: '1 1 0',
    minHeight: space(1),
    borderStartStartRadius: 'var(--radius-sm)',
    borderStartEndRadius: 'var(--radius-sm)',
    backgroundColor: 'var(--chart-2)',
  }),
  // As the reference's link looks, on a button, whose ::before makes the target 24px tall.
  forgot: css({
    position: 'relative',
    flexShrink: 0,
    margin: 0,
    padding: 0,
    border: 0,
    backgroundColor: 'transparent',
    font: 'inherit',
    ...text('xs'),
    fontWeight: 500,
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    color: 'var(--muted-foreground)',
    cursor: 'pointer',
    '&:hover': { color: 'var(--foreground)' },
    '&::before': { content: '""', position: 'absolute', inset: '-0.25rem' },
  }),
  dismiss: css({ backgroundColor: 'var(--muted)' }),
  qrFrame: css({
    padding: space(4),
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-xl)',
    backgroundColor: 'white',
  }),
  qr: css({ display: 'block', width: space(40), height: space(40), color: 'black' }),
  qrContent: css({ display: 'flex', justifyContent: 'center', paddingBlockStart: space(6) }),
  centered: css({ textAlign: 'center' }),
  balanced: css({ textWrap: 'balance' }),
  half: css({ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: space(3) }),
  footerStack: css({ flexDirection: 'column', alignItems: 'stretch', gap: space(2) }),
  footerStackWide: css({ flexDirection: 'column', alignItems: 'stretch', gap: space(4) }),
  full: css({ width: '100%' }),
  notes: css({ minHeight: '6.25rem' }),
  danger: css({ color: 'var(--destructive)' }),
  rowMedia: css({
    display: 'flex',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
    translate: '0 0.125rem',
    '& svg': { width: '1rem', height: '1rem', pointerEvents: 'none' },
  }),
  rowText: css({
    display: 'flex',
    flex: '1 1 0%',
    flexDirection: 'column',
    gap: space(1),
    minWidth: 'min(100%, 8rem)',
  }),
  rowTitle: css({ ...text('sm'), lineHeight: 1.375, fontWeight: 500, overflowWrap: 'anywhere' }),
  rowDescription: css({
    ...text('sm'),
    lineHeight: 1.5,
    color: 'var(--muted-foreground)',
    textAlign: 'start',
    overflowWrap: 'anywhere',
  }),
  rowButton: css({ width: '100%', textAlign: 'start', font: 'inherit', cursor: 'pointer' }),
  onward: css({ width: '1rem', height: '1rem', flexShrink: 0, color: 'var(--muted-foreground)' }),
  clamp: css({
    overflow: 'hidden',
    display: '-webkit-box',
    '--line-clamp': '1',
    WebkitLineClamp: 'var(--line-clamp)',
    WebkitBoxOrient: 'vertical',
  }),
  // Stays in the accessibility tree while empty, so a screen reader announces its first message.
  // In a card's header, it takes the whole row below the title and the action.
  status: css({
    gridColumn: '1 / -1',
    margin: 0,
    ...text('sm'),
    color: 'var(--muted-foreground)',
    '&:empty': visuallyHidden,
  }),
  report: css({
    display: 'grid',
    gap: space(1),
    margin: 0,
    padding: 0,
    listStyle: 'none',
    '& > li': { display: 'flex', justifyContent: 'space-between', gap: space(2), ...text('sm') },
    '& > li:last-child': { paddingBlockStart: space(1), borderBlockStart: '1px solid var(--border)', fontWeight: 600 },
  }),
}

/**
 * The icon at the start of a row that is a native button. A button holds only
 * phrasing content, so this and RowText are spans that draw what a muted
 * item's media, content, title and description roles draw.
 */
export function RowMedia(handle: Handle<{ mix?: MixValue; children?: RemixNode }>) {
  return () => <span mix={[styles.rowMedia, handle.props.mix]}>{handle.props.children}</span>
}

/** The title and description of a row that is a native button, on a line each. */
export function RowText(handle: Handle<{ title: string; description: string; clamp?: boolean }>) {
  return () => (
    <span mix={styles.rowText}>
      <span mix={styles.rowTitle}>{handle.props.title}</span>
      <span mix={[styles.rowDescription, handle.props.clamp ? styles.clamp : undefined]}>
        {handle.props.description}
      </span>
    </span>
  )
}

/** The line where a card says what its last action did. */
export function Status(handle: Handle<{ message: string }>) {
  return () => (
    <p role="status" data-docs-showcase-status="" mix={styles.status}>
      {handle.props.message}
    </p>
  )
}

/**
 * A card's Dismiss button and what it leaves: a line that says the card was
 * dismissed, with Undo, which brings it back. The dismissed card stays in the
 * page, hidden, so Undo brings back what the reader chose and typed in it.
 * Focus follows each step.
 */
function dismissible(handle: Handle, title: string) {
  let dismissed = false
  let undo: HTMLElement | undefined
  let dismiss: HTMLElement | undefined

  let toggle = async () => {
    dismissed = !dismissed
    await handle.update()
    ;(dismissed ? undo : dismiss)?.focus()
  }

  return {
    Card: (content: RemixNode) => (
      <>
        <div hidden={dismissed ? true : undefined}>{content}</div>
        {dismissed ? (
          <div mix={card()}>
            <div mix={[card.content(), styles.spread]}>
              <span role="status" mix={styles.muted}>
                {title} dismissed.
              </span>
              <button
                mix={[
                  button({ variant: 'outline', size: 'sm' }),
                  ref((node) => void (undo = node as HTMLElement)),
                  on('click', toggle),
                ]}
              >
                Undo
              </button>
            </div>
          </div>
        ) : null}
      </>
    ),
    Button: () => (
      <button
        aria-label={`Dismiss ${title.toLowerCase()}`}
        mix={[
          button({ variant: 'ghost', size: 'icon-sm' }),
          styles.dismiss,
          ref((node) => void (dismiss = node as HTMLElement)),
          on('click', toggle),
        ]}
      >
        <CloseIcon />
      </button>
    ),
  }
}

/** Reads the fields a card's ref mixins collected, by name. */
type Fields = Record<string, HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | undefined>

function collect(fields: Fields, name: string) {
  return ref((node) => void (fields[name] = node as HTMLInputElement))
}

/** An icon of stroke paths on Icon's 24 by 24 grid. */
function drawn(paths: string[]) {
  return function DrawnIcon(handle: Handle<IconProps>) {
    return () => (
      <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
        {paths.map((d) => (
          <path key={d} d={d} />
        ))}
      </Icon>
    )
  }
}

export const ArrowRightIcon = drawn(['M4.5 12h15M13.5 6l6 6-6 6'])
export const ArrowUpIcon = drawn(['M12 19.5v-15M6 10.5l6-6 6 6'])
export const ChartLineIcon = drawn(['M3.5 3.5v17h17', 'm7 15 4-4.5 3 3 5.5-6'])
export const TransferIcon = drawn(['M4 8.5h15M15.5 5l3.5 3.5-3.5 3.5', 'M20 15.5H5M8.5 12 5 15.5 8.5 19'])
export const TrendIcon = drawn(['m3.5 17 6-6 4 4 7-7.5', 'M15 7.5h5.5V13'])
export const BankIcon = drawn(['M3.5 9.5 12 4.5l8.5 5', 'M5 9.5v8M9.5 9.5v8M14.5 9.5v8M19 9.5v8M3.5 20h17'])
export const PieIcon = drawn(['M12 3.5a8.5 8.5 0 1 0 8.5 8.5H12V3.5Z', 'M15 3.8A8.5 8.5 0 0 1 20.2 9H15V3.8Z'])
export const FileIcon = drawn(['M6 3.5h8l4 4v13H6v-17Z', 'M14 3.5v4h4'])
export const WalletIcon = drawn([
  'M4 7.5a2 2 0 0 1 2-2h12v3',
  'M4 7.5v10a2 2 0 0 0 2 2h14v-11H6a2 2 0 0 1-2-2Z',
  'M16 14h.01',
])
export const BarsIcon = drawn(['M3.5 20.5h17', 'M6.5 17v-5M11 17V7M15.5 17v-7M20 17V4.5'])
export const TargetIcon = drawn([
  'M12 20.5a8.5 8.5 0 1 1 0-17 8.5 8.5 0 0 1 0 17Z',
  'M12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z',
  'M12 12h.01',
])
export const CalendarIcon = drawn(['M4.5 6h15v14h-15V6Z', 'M4.5 10.5h15M8.5 3.5v4M15.5 3.5v4'])
export const QuestionIcon = drawn([
  'M12 20.5a8.5 8.5 0 1 0-7.5-4.5L3.5 20.5l4.5-1a8.5 8.5 0 0 0 4 1Z',
  'M9.8 9.5a2.3 2.3 0 0 1 4.4.8c0 1.6-2.2 1.9-2.2 3.2M12 16.5h.01',
])
export const BookIcon = drawn([
  'M3.5 5.5c3-1 6-1 8.5 1v13c-2.5-2-5.5-2-8.5-1v-13Z',
  'M20.5 5.5c-3-1-6-1-8.5 1v13c2.5-2 5.5-2 8.5-1v-13Z',
])
export const ChatIcon = drawn(['M12 20.5a8.5 8.5 0 1 0-7.5-4.5L3.5 20.5l4.5-1a8.5 8.5 0 0 0 4 1Z'])
export const PulseIcon = drawn(['M3.5 12h4l2.5-6 4 12 2.5-6h4'])
export const GlobeIcon = drawn([
  'M12 20.5a8.5 8.5 0 1 1 0-17 8.5 8.5 0 0 1 0 17Z',
  'M3.5 12h17M12 3.5c2.5 2.5 3.5 5.3 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.3-3.5-8.5s1-6 3.5-8.5Z',
])
export const UserIcon = drawn(['M12 12a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z', 'M4.5 20.5a7.5 7.5 0 0 1 15 0'])
export const CardIcon = drawn(['M3 5.5h18v13H3v-13Z', 'M3 10h18M7 15h3'])
export const BellIcon = drawn(['M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15l1.5-2Z', 'M10 20.5a2.2 2.2 0 0 0 4 0'])
export const ShieldIcon = drawn(['M12 3.5 19.5 6v5.5c0 4.5-3.2 7.8-7.5 9-4.3-1.2-7.5-4.5-7.5-9V6L12 3.5Z'])
export const BrushIcon = drawn([
  'M19.5 4.5c-3 1-6.5 4.2-8.5 7l1.5 1.5c2.8-2 6-5.5 7-8.5Z',
  'M10.5 12.5c-2.5 0-4 1.5-4 4 0 1.5-1 2.5-2.5 3 3.5 1 7.5 0 8-3.5',
])
export const SettingsIcon = drawn([
  'M12 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z',
  'M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1',
])
export const RepeatIcon = drawn([
  'M4.5 11V9.5a3 3 0 0 1 3-3h12M16 3l3.5 3.5L16 10',
  'M19.5 13v1.5a3 3 0 0 1-3 3h-12M8 21l-3.5-3.5L8 14',
])
export const LockIcon = drawn(['M5 10.5h14v10H5v-10Z', 'M8 10.5V7.5a4 4 0 0 1 8 0v3'])
export const AlertIcon = drawn(['M12 20.5a8.5 8.5 0 1 1 0-17 8.5 8.5 0 0 1 0 17Z', 'M12 7.5v5.5M12 16.5h.01'])
export const CloseIcon = drawn(['M6 6l12 12M18 6 6 18'])
export const ChevronRightIcon = drawn(['m9.5 6 6 6-6 6'])
const PlusIcon = drawn(['M12 5v14M5 12h14'])

// A QR code of https://remixcn.com/, from qrencode at level M without a margin.
const qrCells = [
  '1111111001100100101111111',
  '1000001001100111101000001',
  '1011101010100010001011101',
  '1011101010110111001011101',
  '1011101010000100101011101',
  '1000001010100011001000001',
  '1111111010101010101111111',
  '0000000010100010100000000',
  '1011111000111100001111100',
  '0110010110011100000100010',
  '1101011111000111011011011',
  '0100110110111010111000001',
  '1010101110000000011110111',
  '1011110110101100100101010',
  '1010101001100111110111011',
  '1000110110001100011110001',
  '1011011011101011111110100',
  '0000000010100001100011000',
  '1111111000011000101010111',
  '1000001011110010100011001',
  '1011101011110001111110111',
  '1011101011101111011011111',
  '1011101011100111100001101',
  '1000001001001100100111001',
  '1111111010001010011111111',
]

const qrPath = qrCells
  .flatMap((row, y) => [...row].map((cell, x) => (cell === '1' ? `M${x} ${y}h1v1h-1z` : '')))
  .join('')

export function SavingsTargets() {
  let targets = [
    { name: 'Retirement', goal: '$420,000', value: 65, saved: '$273,000' },
    { name: 'Real Estate', goal: '$85,000', value: 32, saved: '$27,200' },
  ]

  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <h3 mix={card.title()}>Savings Targets</h3>
        <div mix={card.description()}>
          Active milestones for this year across your portfolio. Monitor how close you are to each savings goal.
        </div>
      </div>
      <div mix={card.content()}>
        <div role="list" mix={[item.group(), styles.gap3]}>
          {targets.map((target) => (
            <div key={target.name} role="listitem" mix={[item({ variant: 'muted' }), styles.stacked]}>
              <div mix={[item.content(), styles.gap3]}>
                <p mix={[item.description(), styles.overline]}>{target.name}</p>
                <span mix={styles.figure}>{target.goal}</span>
                <div aria-label={`${target.name} savings progress`} mix={progress({ value: target.value })}>
                  <div mix={progress.indicator()} />
                </div>
              </div>
              <div mix={item.footer()}>
                <span mix={styles.muted}>{target.value}% achieved</span>
                <span mix={styles.amount}>{target.saved}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div mix={card.footer()}>
        <div mix={[card.description(), styles.centered]}>You have not met your targets for this year.</div>
      </div>
    </div>
  )
}

const contributions = [
  { month: 'Nov', name: 'November', amount: 950 },
  { month: 'Dec', name: 'December', amount: 800 },
  { month: 'Jan', name: 'January', amount: 1100 },
  { month: 'Feb', name: 'February', amount: 900 },
  { month: 'Mar', name: 'March', amount: 1300 },
  { month: 'Apr', name: 'April', amount: 750 },
]

const barColors = [
  'var(--chart-1)',
  'var(--chart-2)',
  'var(--chart-3)',
  'var(--chart-4)',
  'var(--chart-5)',
  'var(--chart-2)',
]

const dollars = (value: number) => `$${value.toLocaleString('en-US')}`

/** Six months of bars, whose View Full Report lists each month's amount and their total. */
export const ContributionHistory = clientEntry(import.meta.url, function ContributionHistory(handle: Handle) {
  let most = Math.max(...contributions.map((item) => item.amount))
  let total = contributions.reduce((sum, item) => sum + item.amount, 0)
  let report = false

  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <h3 mix={card.title()}>Contribution History</h3>
        <div mix={card.description()}>Last 6 months of activity</div>
      </div>
      <div mix={card.content()}>
        <div role="img" aria-label="Last 6 months of contribution activity" mix={styles.bars}>
          {contributions.map((item, index) => (
            <div key={item.month} mix={styles.bar}>
              <div
                mix={[
                  styles.barFill,
                  css({ height: `${(item.amount / most) * 100}%`, backgroundColor: barColors[index] }),
                ]}
              />
              <span mix={styles.barLabel}>{item.month}</span>
            </div>
          ))}
        </div>
      </div>
      {report ? (
        <div mix={card.content()}>
          <ul id="showcase-contribution-report" aria-label="Contributions by month" mix={styles.report}>
            {contributions.map((item) => (
              <li key={item.month}>
                <span>{item.name}</span>
                <span>{dollars(item.amount)}</span>
              </li>
            ))}
            <li>
              <span>Total</span>
              <span>{dollars(total)}</span>
            </li>
          </ul>
        </div>
      ) : null}
      <div mix={card.content()}>
        <div mix={styles.pair}>
          <div mix={[item({ variant: 'muted' }), styles.stacked]}>
            <div mix={[item.content(), styles.gap1]}>
              <p mix={[item.description(), styles.overline]}>Upcoming</p>
              <span mix={styles.heading}>May 2027</span>
              <span mix={styles.muted}>Scheduled</span>
            </div>
          </div>
          <div mix={[item({ variant: 'muted' }), styles.stacked, styles.wideOnly]}>
            <div mix={[item.content(), styles.gap1]}>
              <p mix={[item.description(), styles.overline]}>Savings Plan</p>
              <span mix={styles.heading}>Accelerated</span>
              <span mix={styles.muted}>Recurring</span>
            </div>
          </div>
        </div>
      </div>
      <div mix={card.footer()}>
        <button
          aria-expanded={report ? 'true' : 'false'}
          aria-controls={report ? 'showcase-contribution-report' : undefined}
          mix={[
            button(),
            styles.full,
            on('click', () => {
              report = !report
              void handle.update()
            }),
          ]}
        >
          {report ? 'Hide Full Report' : 'View Full Report'}
        </button>
      </div>
    </div>
  )
})

const usd = (value: number) => value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export function ClaimableBalance() {
  let royalties = 1248.75
  let fee = 37.46
  let total = royalties - fee

  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <div mix={card.description()}>Claimable Balance</div>
        <h3 mix={[card.title(), styles.balance]}>${usd(total)}</h3>
        <span mix={badge({ variant: 'outline' })}>
          <span aria-hidden="true" mix={styles.pending} />
          Pending Setup
        </span>
      </div>
      <div mix={[card.content(), styles.bottom]}>
        <div mix={[item({ variant: 'muted' }), styles.stacked]}>
          <div mix={[item.content(), styles.gap3]}>
            <div mix={styles.spread}>
              <span mix={styles.muted}>Net Royalties</span>
              <span mix={styles.amount}>${usd(royalties)}</span>
            </div>
            <div mix={styles.spread}>
              <span mix={styles.muted}>Processing Fee</span>
              <span mix={styles.amount}>-${usd(fee)}</span>
            </div>
            <div role="none" mix={separator()} />
            <div mix={styles.spread}>
              <span mix={styles.muted}>Total Ready to Claim</span>
              <span mix={styles.total}>${usd(total)} USD</span>
            </div>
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

const holdings = [
  { name: 'Northwind Energy', shares: '450 Shares', data: [380, 420, 390, 652] },
  { name: 'Contoso Rail', shares: '112 Shares', data: [180, 210, 320, 218] },
  { name: 'Fabrikam Foods', shares: '85 Shares', data: [60, 70, 120, 90] },
  { name: 'Tailspin Realty', shares: '320 Shares', data: [240, 260, 280, 360] },
]

/** Four holdings with their quarters' dividends, which the reader can dismiss and bring back. */
export const DividendIncome = clientEntry(import.meta.url, function DividendIncome(handle: Handle) {
  let dismiss = dismissible(handle, 'Dividend income')

  return () =>
    dismiss.Card(
      <div mix={card()}>
        <div mix={card.header()}>
          <h3 mix={card.title()}>Q2 Dividend Income</h3>
          <div mix={card.description()}>Quarterly dividend payouts across your portfolio holdings.</div>
          <div mix={card.action()}>{dismiss.Button()}</div>
        </div>
        <div mix={card.content()}>
          <div role="list" mix={item.group()}>
            {holdings.map((holding) => {
              let most = Math.max(...holding.data)
              return (
                <div key={holding.name} role="listitem" mix={item({ variant: 'muted' })}>
                  <div mix={item.content()}>
                    <div mix={item.title()}>{holding.name}</div>
                    <p mix={item.description()}>{holding.shares}</p>
                  </div>
                  <div role="img" aria-label={`${holding.name} quarterly dividends`} mix={styles.sparkline}>
                    {holding.data.map((value, index) => (
                      <div key={index} mix={[styles.sparkBar, css({ height: `${(value / most) * 100}%` })]} />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>,
    )
})

/**
 * A goal's name, amount and date. Create Goal asks for a name, then says what
 * it created; Cancel resets the fields. The gallery and Create's Canvas 01
 * share it, each with its own ids, target date and heading level.
 */
export function MilestoneCard(handle: Handle<{ id: string; targetDate: string; level: 2 | 3 }>) {
  let fields: Fields = {}
  let missingName = false
  let message = ''

  let create = async () => {
    let name = fields.name?.value.trim() ?? ''
    missingName = name === ''
    message = missingName
      ? ''
      : `Created \u201c${name}\u201d: ${fields.amount?.value} by ${fields.date?.value}. Nothing left this page.`
    await handle.update()
    if (missingName) fields.name?.focus()
  }

  let cancel = () => {
    for (let field of Object.values(fields)) if (field instanceof HTMLInputElement) field.value = field.defaultValue
    missingName = false
    message = 'Cancelled. Nothing was saved.'
    void handle.update()
  }

  let typed = on<HTMLInputElement>('input', () => {
    if (!missingName) return
    missingName = false
    void handle.update()
  })

  return () => {
    let { id, targetDate, level } = handle.props
    return (
      <div mix={card()}>
        <div mix={card.header()}>
          {level === 2 ? (
            <h2 mix={card.title()}>Set a new milestone</h2>
          ) : (
            <h3 mix={card.title()}>Set a new milestone</h3>
          )}
          <div mix={card.description()}>Define your financial target and we'll help you pace your savings.</div>
        </div>
        <div mix={card.content()}>
          <div mix={field.group()}>
            <div mix={field({ invalid: missingName })}>
              <label for={`${id}-goal-name`} mix={field.label()}>
                Goal Name
              </label>
              <input
                id={`${id}-goal-name`}
                autocomplete="off"
                placeholder="e.g. New Car, Home Downpayment"
                aria-invalid={missingName ? 'true' : undefined}
                aria-describedby={missingName ? `${id}-goal-name-error` : undefined}
                mix={[input(), collect(fields, 'name'), typed]}
              />
              {missingName ? <FieldError id={`${id}-goal-name-error`}>Enter a name for the goal.</FieldError> : null}
            </div>
            <div mix={styles.half}>
              <div mix={field()}>
                <label for={`${id}-target-amount`} mix={field.label()}>
                  Target Amount
                </label>
                <input
                  id={`${id}-target-amount`}
                  autocomplete="off"
                  defaultValue="$15,000"
                  mix={[input(), collect(fields, 'amount')]}
                />
              </div>
              <div mix={field()}>
                <label for={`${id}-target-date`} mix={field.label()}>
                  Target Date
                </label>
                <input
                  id={`${id}-target-date`}
                  autocomplete="off"
                  defaultValue={targetDate}
                  mix={[input(), collect(fields, 'date')]}
                />
              </div>
            </div>
          </div>
        </div>
        <div mix={[card.footer(), styles.footerStack]}>
          <button mix={[button(), styles.full, on('click', create)]}>Create Goal</button>
          <button mix={[button({ variant: 'outline' }), styles.full, on('click', cancel)]}>Cancel</button>
          <Status message={message} />
        </div>
      </div>
    )
  }
}

/** The gallery's goal card. */
export const NewMilestone = clientEntry(import.meta.url, function NewMilestone() {
  return () => <MilestoneCard id="showcase" targetDate="Dec 2027" level={3} />
})

const payoutCurrencies = {
  usd: { name: 'USD — United States Dollar', sign: '$', decimals: 2 },
  eur: { name: 'EUR — Euro', sign: '€', decimals: 2 },
  gbp: { name: 'GBP — British Pound', sign: '£', decimals: 2 },
  jpy: { name: 'JPY — Japanese Yen', sign: '¥', decimals: 0 },
} as const

type PayoutCurrency = keyof typeof payoutCurrencies

const isPayoutCurrency = (value: string): value is PayoutCurrency => Object.hasOwn(payoutCurrencies, value)

/** An amount in a payout currency, such as €2,500.00, or €2,500 without cents. The yen has none. */
const payoutAmount = (currency: PayoutCurrency, amount: number, cents = true) => {
  let { sign, decimals } = payoutCurrencies[currency]
  let digits = cents ? decimals : 0
  return `${sign}${amount.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`
}

/**
 * The currency and minimum of a payout, which Save Threshold confirms, and
 * which the reader can dismiss. The amounts, the progress bar's text and the
 * confirmation all follow the currency the select shows, also one the browser
 * restored on a reload.
 */
export const PayoutThreshold = clientEntry(import.meta.url, function PayoutThreshold(handle: Handle) {
  let dismiss = dismissible(handle, 'Payout threshold')
  let currency: PayoutCurrency = 'usd'
  let message = ''

  let follow = (select: HTMLSelectElement | null | undefined) => {
    if (!select || !isPayoutCurrency(select.value) || select.value === currency) return
    currency = select.value
    void handle.update()
  }

  let save = () => {
    message = `Saved: payouts start at ${payoutAmount(currency, 2500)}, in ${payoutCurrencies[currency].name}. Nothing left this page.`
    void handle.update()
  }

  return () =>
    dismiss.Card(
      <div mix={card()}>
        <div mix={card.header()}>
          <h3 mix={card.title()}>Payout Threshold</h3>
          <div mix={card.description()}>Set the minimum balance required before a payout is triggered.</div>
          <div mix={card.action()}>{dismiss.Button()}</div>
        </div>
        <div mix={card.content()}>
          <div mix={field.group()}>
            <div mix={field()}>
              <label for="showcase-currency" mix={field.label()}>
                Preferred Currency
              </label>
              <select
                id="showcase-currency"
                mix={[
                  nativeSelect(),
                  styles.full,
                  ref((node) => follow(node as HTMLSelectElement)),
                  on('change', (event) => follow(event.currentTarget)),
                ]}
              >
                {Object.entries(payoutCurrencies).map(([value, { name }]) => (
                  <option key={value} value={value} mix={nativeSelect.option({ selected: value === 'usd' })}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
            <div mix={field()}>
              <div mix={styles.baseline}>
                <label id="showcase-payout-label" mix={field.label()}>
                  Minimum Payout Amount
                </label>
                <span mix={css({ ...text('2xl'), fontWeight: 600, fontVariantNumeric: 'tabular-nums' })}>
                  {payoutAmount(currency, 2500)}
                </span>
              </div>
              <div
                aria-labelledby="showcase-payout-label"
                aria-valuetext={`${payoutAmount(currency, 2500, false)} of ${payoutAmount(currency, 10000, false)}`}
                mix={progress({ value: 25 })}
              >
                <div mix={progress.indicator()} />
              </div>
              <div mix={styles.spread}>
                <p mix={field.description()}>{payoutAmount(currency, 50, false)} (MIN)</p>
                <p mix={field.description()}>{payoutAmount(currency, 10000, false)} (MAX)</p>
              </div>
            </div>
            <div mix={field()}>
              <label for="showcase-payout-notes" mix={field.label()}>
                Notes
              </label>
              <textarea
                id="showcase-payout-notes"
                placeholder="Add any notes for this payout configuration..."
                mix={[textarea(), styles.notes]}
              />
            </div>
          </div>
        </div>
        <div mix={[card.footer(), styles.footerStack]}>
          <button mix={[button(), styles.full, on('click', save)]}>Save Threshold</button>
          <Status message={message} />
        </div>
      </div>,
    )
})

type AccessField = 'email' | 'password'

const accessErrors: Record<AccessField, string> = {
  email: 'Enter an email address, such as name@example.com.',
  password: 'Enter a sample password. This demo keeps nothing.',
}

/**
 * An email and a password, which Update Security asks for before it says it
 * updated them, and a Forgot? button and a Danger Zone row that say where they
 * would lead.
 */
export const AccountAccess = clientEntry(import.meta.url, function AccountAccess(handle: Handle) {
  let fields: Fields = {}
  let invalid: Partial<Record<AccessField, boolean>> = {}
  let message = ''

  let update = async () => {
    let email = fields.email
    invalid = {
      email: !(email instanceof HTMLInputElement) || email.value.trim() === '' || !email.validity.valid,
      password: (fields.password?.value ?? '') === '',
    }
    let first = (['email', 'password'] as const).find((name) => invalid[name])
    message = first ? '' : `Security updated for ${email?.value.trim()}. Nothing left this page.`
    if (!first && fields.password) fields.password.value = ''
    await handle.update()
    if (first) fields[first]?.focus()
  }

  let forgot = () => {
    message = 'Forgot? opens the password reset in an app. Nothing was sent.'
    void handle.update()
  }

  let typed = (name: AccessField) =>
    on<HTMLInputElement>('input', () => {
      if (!invalid[name]) return
      invalid = { ...invalid, [name]: false }
      void handle.update()
    })

  let described = (name: AccessField) =>
    invalid[name] ? { 'aria-invalid': 'true' as const, 'aria-describedby': `showcase-${name}-error` } : {}

  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <h3 mix={card.title()}>Account Access</h3>
        <div mix={card.description()}>Update your credentials or re-authenticate.</div>
      </div>
      <div mix={card.content()}>
        <div mix={field.group()}>
          {(
            [
              ['email', 'Email Address', 'email', 'artist@studio.example'],
              ['password', 'Sample Password', 'password', '\u2022'.repeat(16)],
            ] as const
          ).map(([name, label, type, placeholder]) => (
            <div key={name} mix={field({ invalid: invalid[name] === true })}>
              {name === 'password' ? (
                <div mix={styles.spread}>
                  <label for={`showcase-${name}`} mix={field.label()}>
                    {label}
                  </label>
                  <button type="button" mix={[styles.forgot, on('click', forgot)]}>
                    Forgot?
                  </button>
                </div>
              ) : (
                <label for={`showcase-${name}`} mix={field.label()}>
                  {label}
                </label>
              )}
              <input
                {...({ type } as Props<'input'>)}
                id={`showcase-${name}`}
                autocomplete="off"
                placeholder={placeholder}
                {...described(name)}
                mix={[input(), collect(fields, name), typed(name)]}
              />
              {invalid[name] ? <FieldError id={`showcase-${name}-error`}>{accessErrors[name]}</FieldError> : null}
            </div>
          ))}
        </div>
      </div>
      <div mix={[card.footer(), styles.footerStackWide]}>
        <button mix={[button(), styles.full, on('click', update)]}>
          <LockIcon data-icon="inline-start" />
          Update Security
        </button>
        <button
          type="button"
          mix={[
            item({ variant: 'muted' }),
            styles.rowButton,
            on('click', () => {
              message = 'Danger Zone opens the archive settings in an app. Nothing was archived.'
              void handle.update()
            }),
          ]}
        >
          <RowMedia mix={styles.danger}>
            <AlertIcon />
          </RowMedia>
          <RowText title="Danger Zone" description="Archive account and remove catalog" clamp />
          <span mix={styles.onward}>
            <ChevronRightIcon />
          </span>
        </button>
        <Status message={message} />
      </div>
    </div>
  )
})

export function QrConnect() {
  return () => (
    <div mix={card()}>
      <div mix={[card.content(), styles.qrContent]}>
        <div mix={styles.qrFrame}>
          <svg
            viewBox="0 0 25 25"
            role="img"
            aria-label="QR code of remixcn.com"
            shape-rendering="crispEdges"
            mix={styles.qr}
          >
            <rect width="25" height="25" fill="white" />
            <path d={qrPath} fill="currentColor" />
          </svg>
        </div>
      </div>
      <div mix={[card.header(), styles.centered]}>
        <h3 mix={card.title()}>Scan to open RemixCN on your phone</h3>
        <div mix={[card.description(), styles.balanced]}>
          The code links to remixcn.com, so you can try the components on a small screen.
        </div>
      </div>
    </div>
  )
}

/** An empty catalog, whose Create Release says what it opens in an app. */
export const DistributeTrack = clientEntry(import.meta.url, function DistributeTrack(handle: Handle) {
  let message = ''
  let create = () => {
    message = 'Create Release opens the upload in an app. Nothing was uploaded.'
    void handle.update()
  }

  return () => (
    <div mix={card()}>
      <div mix={card.content()}>
        <div mix={[empty(), styles.emptyPadding]}>
          <div mix={empty.media({ variant: 'icon' })}>
            <PlusIcon />
          </div>
          <div mix={empty.header()}>
            <h3 mix={empty.title()}>Distribute Track</h3>
            <div mix={empty.description()}>
              Upload your first master to start reaching listeners on every major streaming service.
            </div>
          </div>
          <div mix={empty.content()}>
            <button mix={[button(), on('click', create)]}>Create Release</button>
            <Status message={message} />
          </div>
        </div>
      </div>
    </div>
  )
})

/** Six months of made-up visits, which the gallery and Create's Canvas 02 draw. */
export const monthlyVisits = [
  { month: 'January', visitors: 186 },
  { month: 'February', visitors: 305 },
  { month: 'March', visitors: 237 },
  { month: 'April', visitors: 73 },
  { month: 'May', visitors: 209 },
  { month: 'June', visitors: 214 },
]

/** The visits as a line across a box 100 wide and 86 tall, between 40 and 70 from its top, as the reference's runs. */
function trendLine() {
  let counts = monthlyVisits.map(({ visitors }) => visitors)
  let most = Math.max(...counts)
  let range = most - Math.min(...counts)
  let step = 100 / (counts.length - 1)
  return `M${counts.map((count, index) => `${index * step} ${(40 + ((most - count) / range) * 30).toFixed(1)}`).join('L')}`
}

/** The visitors with their change over a trend of six months, and View Analytics, which says what it opens in an app. */
export const Analytics = clientEntry(import.meta.url, function Analytics(handle: Handle) {
  let line = trendLine()
  let message = ''
  let view = () => {
    message = 'View Analytics opens the full report in an app. This demo stays here.'
    void handle.update()
  }

  return () => (
    <div mix={[card({ size: 'sm' }), styles.flushEnd]}>
      <div mix={card.header()}>
        <h3 mix={card.title()}>Analytics</h3>
        <div mix={card.description()}>
          418.2K Visitors <span mix={badge()}>+10%</span>
        </div>
        <div mix={card.action()}>
          <button mix={[button({ variant: 'outline', size: 'sm' }), on('click', view)]}>View Analytics</button>
        </div>
        <Status message={message} />
      </div>
      <svg
        viewBox="0 0 100 86"
        preserveAspectRatio="none"
        role="img"
        aria-label={`Visitors by month: ${monthlyVisits.map(({ month, visitors }) => `${month} ${visitors}`).join(', ')}`}
        mix={styles.trend}
      >
        <path d={`${line}V86H0Z`} fill="currentColor" opacity="0.28" />
        <path d={line} fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke" />
      </svg>
    </div>
  )
})

/** The alerts a reader can choose, and whether each starts chosen, which the gallery and Create's Canvas 01 share. */
export const notificationOptions = [
  { id: 'transactions', label: 'Transaction alerts', description: 'Deposits, withdrawals, and transfers.', on: true },
  { id: 'security', label: 'Security alerts', description: 'Login attempts and account changes.', on: true },
  { id: 'goals', label: 'Goal milestones', description: 'Updates at 25%, 50%, 75%, and 100%.', on: false },
  { id: 'market', label: 'Market updates', description: 'Daily portfolio summary and price alerts.', on: false },
]

/** Four alerts, each a native checkbox, and Save Preferences, which names the ones checked. */
export const Notifications = clientEntry(import.meta.url, function Notifications(handle: Handle) {
  let fields: Fields = {}
  let message = ''
  let save = () => {
    let chosen = notificationOptions
      .filter(({ id }) => (fields[id] as HTMLInputElement | undefined)?.checked)
      .map(({ label }) => label)
    let names = new Intl.ListFormat('en-US').format(chosen)
    message = `Saved: ${names || 'no alerts'}. Nothing left this page.`
    void handle.update()
  }

  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <h3 mix={card.title()}>Notifications</h3>
        <div mix={card.description()}>Choose which email and push alerts you want to receive.</div>
      </div>
      <div mix={card.content()}>
        <div mix={field.group()}>
          {notificationOptions.map((option) => (
            <div key={option.id} mix={field({ orientation: 'horizontal' })}>
              <input
                type="checkbox"
                id={`showcase-notify-${option.id}`}
                defaultChecked={option.on}
                aria-describedby={`showcase-notify-${option.id}-hint`}
                mix={[checkbox(), collect(fields, option.id)]}
              />
              <div mix={field.content()}>
                <label for={`showcase-notify-${option.id}`} mix={field.label()}>
                  {option.label}
                </label>
                <p id={`showcase-notify-${option.id}-hint`} mix={field.description()}>
                  {option.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div mix={[card.footer(), styles.footerStack]}>
        <button mix={[button(), styles.full, on('click', save)]}>Save Preferences</button>
        <Status message={message} />
      </div>
    </div>
  )
})

/** A day's power use in kilowatts, every two hours, which the gallery and Create's Canvas 01 draw. */
export const hourlyUsage = [
  { hour: '6a', usage: 1.2 },
  { hour: '8a', usage: 2.8 },
  { hour: '10a', usage: 3.1 },
  { hour: '12p', usage: 2.4 },
  { hour: '2p', usage: 3.4 },
  { hour: '4p', usage: 2.9 },
  { hour: '6p', usage: 3.8 },
  { hour: '8p', usage: 3.2 },
]

/** A day's power use in bars, and what the home uses and makes now. */
export function PowerUsage() {
  let most = Math.max(...hourlyUsage.map(({ usage }) => usage))

  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <h3 mix={card.title()}>Power Usage</h3>
        <div mix={card.description()}>Whole Home</div>
      </div>
      <div mix={[card.content(), styles.column]}>
        <div
          role="img"
          aria-label={`Power usage by hour, in kilowatts: ${hourlyUsage.map(({ hour, usage }) => `${hour}m ${usage}`).join(', ')}`}
          mix={styles.hourBars}
        >
          {hourlyUsage.map(({ hour, usage }) => (
            <div key={hour} mix={styles.hourBar}>
              <div mix={[styles.hourFill, css({ height: `${(usage / most) * 100}%` })]} />
              <span mix={styles.barLabel}>{hour}</span>
            </div>
          ))}
        </div>
        <div role="none" mix={separator()} />
        <div mix={styles.facts}>
          <div mix={styles.fact}>
            <span mix={styles.muted}>Currently Using</span>
            <span mix={styles.factFigure}>3.4 kW</span>
          </div>
          <div mix={styles.fact}>
            <span mix={styles.muted}>Solar Gen</span>
            <span mix={styles.factFigure}>+1.2 kW</span>
          </div>
        </div>
      </div>
    </div>
  )
}
