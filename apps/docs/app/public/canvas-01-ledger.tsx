// The wide third column of the Create editor's default canvas: the savings,
// transactions, navigation, questions, payments, door and holdings cards of
// shadcn/ui's preview-02 block (MIT, Copyright (c) 2023 shadcn), at the commit
// SOURCES.md pins, built from RemixCN's components with invented names and
// figures. Menus, tabs, the accordion and the toggles run; links stay on the
// page through the canvas's guard.
import { Fragment, css } from 'remix/component'

import { accordion } from '../../../../registry/ui/accordion.tsx'
import { badge } from '../../../../registry/ui/badge.tsx'
import { button } from '../../../../registry/ui/button.tsx'
import { card } from '../../../../registry/ui/card.tsx'
import { menu } from '../../../../registry/ui/dropdown-menu.tsx'
import { field } from '../../../../registry/ui/field.tsx'
import { inputGroup } from '../../../../registry/ui/input-group.tsx'
import { item } from '../../../../registry/ui/item.tsx'
import { nativeSelect } from '../../../../registry/ui/native-select.tsx'
import { progress } from '../../../../registry/ui/progress.tsx'
import { table } from '../../../../registry/ui/table.tsx'
import { tabs } from '../../../../registry/ui/tabs.tsx'
import { toggleGroup } from '../../../../registry/ui/toggle-group.tsx'
import { NavCard, PaymentsCard } from './showcase.tsx'
import type { NavSection, PaymentAction } from './showcase.tsx'
import { canvasStyles as s, space, SummaryRow, text } from './canvas-01-kit.tsx'
import { presetIcon } from './preset-icon.tsx'

// The icons upstream's cards name, drawn by the preset's icon library.
const EllipsisIcon = presetIcon('more-vertical')
const SearchIcon = presetIcon('search')
const CarIcon = presetIcon('car')
const CoffeeIcon = presetIcon('coffee')
const DashboardIcon = presetIcon('layout-dashboard')
const FileChartIcon = presetIcon('file-bar-chart')
const GaugeIcon = presetIcon('gauge')
const MessageSquareIcon = presetIcon('message-square')
const RefreshIcon = presetIcon('refresh')
const ShoppingCartIcon = presetIcon('shopping-cart')
const TvIcon = presetIcon('tv')
const BankIcon = presetIcon('bank')
const BellIcon = presetIcon('bell')
const BookIcon = presetIcon('book-open')
const BrushIcon = presetIcon('paintbrush')
const CalendarIcon = presetIcon('calendar')
const CardIcon = presetIcon('credit-card')
const FileIcon = presetIcon('file-text')
const LockIcon = presetIcon('lock')
const PieIcon = presetIcon('pie-chart')
const PulseIcon = presetIcon('activity')
const QuestionIcon = presetIcon('circle-help')
const RepeatIcon = presetIcon('repeat')
const ShieldIcon = presetIcon('shield')
const TargetIcon = presetIcon('target')
const TransferIcon = presetIcon('arrow-left-right')
const TrendIcon = presetIcon('trending-up')
const UserIcon = presetIcon('user')
const WalletIcon = presetIcon('wallet')
const MenuIcon = presetIcon('more-horizontal')
const OnwardIcon = presetIcon('chevron-right')

const styles = {
  pairStretch: css({ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--gap)' }),
  figure: css({ ...text('3xl'), fontWeight: 600, fontVariantNumeric: 'tabular-nums' }),
  growContent: css({ display: 'flex', flex: '1 1 auto', flexDirection: 'column', gap: space(3) }),
  grow: css({ flex: '1 1 auto' }),
  tileCell: css({ width: space(10) }),
  menuCell: css({ width: space(8) }),
  tile: css({
    display: 'flex',
    width: space(10),
    height: space(10),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'var(--radius-lg)',
    backgroundColor: 'var(--muted)',
    '& svg': { width: '1rem', height: '1rem', flexShrink: 0 },
  }),
  merchant: css({ display: 'flex', flexDirection: 'column' }),
  merchantName: css({ fontWeight: 500 }),
  when: css({ ...text('sm'), color: 'var(--muted-foreground)' }),
  end: css({ textAlign: 'end' }),
  income: css({ color: 'light-dark(oklch(0.508 0.118 165.612), oklch(0.765 0.177 163.223))' }),
  // A rule of their own, not the shared width: 100% another card renders first, so they come after the tabs' own rules.
  fullTabs: css({ display: 'flex', width: '100%' }),
  tab: css({ flex: '1 1 0', minWidth: 0 }),
  navPair: css({
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    alignItems: 'start',
    gap: space(6),
  }),
  locked: css({
    display: 'flex',
    alignItems: 'center',
    gap: space(1.5),
    ...text('sm'),
    color: 'var(--muted-foreground)',
    '& svg': { width: '1rem', height: '1rem' },
  }),
  camera: css({
    position: 'relative',
    display: 'flex',
    aspectRatio: '16 / 9',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderRadius: 'var(--radius-lg)',
    backgroundColor: 'var(--muted)',
    backgroundImage:
      'repeating-linear-gradient(45deg, transparent, transparent 10px, var(--border) 10px, var(--border) 11px)',
  }),
  live: css({ position: 'absolute', insetBlockStart: space(2), insetInlineEnd: space(2) }),
  toolbar: css({ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: space(3) }),
  search: css({ maxWidth: '24rem' }),
  ticker: css({
    display: 'flex',
    width: space(12),
    height: space(12),
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    ...text('sm'),
    fontWeight: 600,
  }),
  holdingNote: css({ ...text('xs'), letterSpacing: '0.05em', textTransform: 'uppercase' }),
  holdingEnd: css({ display: 'flex', flexShrink: 0, alignItems: 'center', gap: space(6) }),
  value: css({ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: space(0.5) }),
  valueLabel: css({
    ...text('xs'),
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    color: 'var(--muted-foreground)',
  }),
  valueFigure: css({ fontWeight: 500, fontVariantNumeric: 'tabular-nums' }),
}

const targets = [
  { name: 'Retirement', goal: '$420,000', value: 65, saved: '$273,000' },
  { name: 'Real Estate', goal: '$85,000', value: 32, saved: '$27,200' },
]

/** Two cards side by side: the year's savings goals, and an order form for an investment. */
export function SavingsTargets() {
  return () => (
    <div data-canvas-pair="" mix={styles.pairStretch}>
      <div mix={card()}>
        <div mix={card.header()}>
          <h2 mix={card.title()}>Savings Targets</h2>
          <div mix={card.description()}>Active milestones for 2024</div>
          <div mix={card.action()}>
            <button mix={button({ variant: 'outline', size: 'sm' })}>New Goal</button>
          </div>
        </div>
        <div mix={card.content()}>
          <div role="list" mix={[item.group(), s.gap3]}>
            {targets.map((target) => (
              <div key={target.name} role="listitem" mix={[item({ variant: 'muted' }), s.stacked]}>
                <div mix={[item.content(), s.gap3]}>
                  <p mix={[item.description(), s.headingFont, s.overline]}>{target.name}</p>
                  <span mix={styles.figure}>{target.goal}</span>
                  <div aria-label={`${target.name} savings progress`} mix={progress({ value: target.value })}>
                    <div mix={progress.indicator()} />
                  </div>
                </div>
                <div mix={item.footer()}>
                  <span mix={s.muted}>{target.value}% achieved</span>
                  <span mix={s.amount}>{target.saved}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div mix={card.footer()}>
          <div mix={[card.description(), s.centered]}>You have not met your targets for this year.</div>
        </div>
      </div>
      <div mix={card()}>
        <div mix={card.header()}>
          <h2 mix={card.title()}>Buy Investment</h2>
        </div>
        <div mix={[card.content(), styles.growContent]}>
          <div mix={[field.group(), styles.grow]}>
            <div mix={field()}>
              <label for="c01-invest-amount" mix={field.label()}>
                Amount to Invest
              </label>
              <div mix={inputGroup()}>
                <div mix={inputGroup.addon()}>
                  <span mix={inputGroup.text()}>$</span>
                </div>
                <input id="c01-invest-amount" defaultValue="1,000.00" autocomplete="off" mix={inputGroup.control()} />
              </div>
            </div>
            <div mix={field()}>
              <label for="c01-invest-type" mix={field.label()}>
                Order Type
              </label>
              <select id="c01-invest-type" mix={nativeSelect()}>
                <option value="market" mix={nativeSelect.option({ selected: true })}>
                  Market Order
                </option>
                <option value="limit">Limit Order</option>
                <option value="stop">Stop Order</option>
              </select>
              <p mix={field.description()}>Market orders execute at the current price.</p>
            </div>
            <div mix={s.column2}>
              <SummaryRow label="Estimated Shares" value="1.95" strong />
              <SummaryRow label="Buying Power" value="$12,450.00" strong />
            </div>
          </div>
        </div>
        <div mix={[card.footer(), s.footerStack, s.gap3]}>
          <button mix={[button(), s.full]}>Review Order</button>
          <div mix={[card.description(), s.centered]}>
            Trades are typically executed within minutes during market hours.
          </div>
        </div>
      </div>
    </div>
  )
}

const transactions = [
  { name: 'Corner Coffee Co.', category: 'Food & Drink', when: 'Today, 10:24 AM', amount: '-$6.50', icon: CoffeeIcon },
  { name: 'Green Basket Market', category: 'Groceries', when: 'Yesterday', amount: '-$142.30', icon: ShoppingCartIcon },
  { name: 'Client Payout', category: 'Income', when: 'Oct 12', amount: '+$4,200.00', icon: WalletIcon, income: true },
  { name: 'Metro Rides', category: 'Transport', when: 'Oct 11', amount: '-$24.10', icon: CarIcon },
  { name: 'Streaming Subscription', category: 'Entertainment', when: 'Oct 10', amount: '-$19.99', icon: TvIcon },
]

/** Five transactions in a table, each with a menu of what to do with it. */
export function RecentTransactions() {
  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <h2 id="c01-transactions-title" mix={card.title()}>
          Recent Transactions
        </h2>
        <div mix={card.description()}>Your latest account activity.</div>
        <div mix={card.action()}>
          <button mix={button({ variant: 'outline', size: 'sm' })}>View All</button>
        </div>
      </div>
      <div mix={card.content()}>
        <div mix={table.container()}>
          <table aria-labelledby="c01-transactions-title" mix={table()}>
            <tbody mix={table.body()}>
              {transactions.map((row) => {
                let RowIcon = row.icon
                return (
                  <tr key={row.name} mix={table.row()}>
                    <td mix={[table.cell(), styles.tileCell]}>
                      <div mix={styles.tile}>
                        <RowIcon />
                      </div>
                    </td>
                    <td mix={table.cell()}>
                      <div mix={styles.merchant}>
                        <span mix={styles.merchantName}>{row.name}</span>
                        <span mix={s.muted}>{row.category}</span>
                      </div>
                    </td>
                    <td mix={[table.cell(), styles.when]}>{row.when}</td>
                    <td mix={[table.cell(), styles.end]}>
                      <span mix={[s.strong, row.income ? styles.income : undefined]}>{row.amount}</span>
                    </td>
                    <td mix={[table.cell(), styles.menuCell]}>
                      <menu.Context>
                        <button
                          aria-label={`Actions for ${row.name}`}
                          mix={[button({ variant: 'ghost', size: 'icon-sm' }), menu.trigger()]}
                        >
                          <EllipsisIcon />
                        </button>
                        <div mix={menu.content({ align: 'end' })}>
                          <button mix={menu.item()}>View details</button>
                          <button mix={menu.item()}>Add note</button>
                          <button mix={menu.item()}>Categorize</button>
                          <hr mix={menu.separator()} />
                          <button mix={menu.item()}>Dispute</button>
                        </div>
                      </menu.Context>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

const navCards: NavSection[][] = [
  [
    {
      label: 'Overview',
      current: 'Dashboard',
      items: [
        { title: 'Dashboard', icon: DashboardIcon },
        { title: 'Transactions', icon: TransferIcon },
        { title: 'Investments', icon: TrendIcon },
        { title: 'Accounts', icon: BankIcon },
        { title: 'Spending', icon: PieIcon },
      ],
    },
    {
      label: 'Planning',
      items: [
        { title: 'Goals', icon: TargetIcon },
        { title: 'Budget', icon: WalletIcon },
        { title: 'Reports', icon: FileChartIcon },
        { title: 'Documents', icon: FileIcon },
      ],
    },
  ],
  [
    {
      label: 'Account',
      current: 'Billing',
      items: [
        { title: 'Profile', icon: UserIcon },
        { title: 'Billing', icon: CardIcon },
        { title: 'Notifications', icon: BellIcon },
        { title: 'Security', icon: ShieldIcon },
        { title: 'Appearance', icon: BrushIcon },
      ],
    },
    {
      label: 'Support',
      items: [
        { title: 'Help Center', icon: QuestionIcon },
        { title: 'Contact Us', icon: MessageSquareIcon },
        { title: 'Documentation', icon: BookIcon },
        { title: 'Status', icon: PulseIcon },
      ],
    },
  ],
]

/** Two of the gallery's sidebar cards side by side, each with two groups between a separator. */
export function SidebarNav() {
  return () => (
    <div mix={styles.navPair}>
      {navCards.map((sections, index) => (
        <NavCard key={sections[0]!.label} id={`c01-nav-${index}`} sections={sections} />
      ))}
    </div>
  )
}

type Question = { q: string; a: string }

const questionTabs: { value: string; label: string; questions: Question[] }[] = [
  {
    value: 'general',
    label: 'General',
    questions: [
      {
        q: 'How secure is my financial data?',
        a: 'We use bank-level AES-256 encryption, SOC 2 Type II certified infrastructure, and never store your credentials. All connections use read-only access tokens.',
      },
      {
        q: 'How do I connect my bank or investment accounts?',
        a: 'Go to Settings > Linked Accounts and search for your institution. We support over 12,000 banks and brokerages through our data partners.',
      },
      {
        q: 'Can I export my data for tax purposes?',
        a: 'Yes. Navigate to Reports > Tax Export to download a CSV or PDF summary of your transactions, dividends, and capital gains for any tax year.',
      },
    ],
  },
  {
    value: 'billing',
    label: 'Billing',
    questions: [
      {
        q: 'What is the difference between Basic and Pro pricing tiers?',
        a: 'Basic includes budgeting, goal tracking, and up to 3 linked accounts. Pro adds unlimited accounts, dividend tracking, portfolio analysis, and priority support.',
      },
      {
        q: 'How do I cancel my subscription?',
        a: 'Go to Settings > Billing > Manage Plan and click Cancel. Your access continues until the end of your current billing period.',
      },
      {
        q: 'Do you offer a free trial?',
        a: 'Yes. All new accounts start with a 14-day Pro trial. No credit card required.',
      },
    ],
  },
  {
    value: 'goals',
    label: 'Goals',
    questions: [
      {
        q: 'How do I set up a custom financial goal?',
        a: "Click New Goal from the Savings Targets card. Choose a category, set a target amount and date, and we'll calculate the monthly contribution needed.",
      },
      {
        q: 'Can I track multiple goals at once?',
        a: 'Yes. Pro accounts can track unlimited goals. Basic accounts support up to 3 active goals.',
      },
      {
        q: 'How are monthly contributions calculated?',
        a: 'We divide the remaining amount by the number of months until your target date, adjusted for your current savings rate and any auto-transfer schedules.',
      },
    ],
  },
]

/** Three tabs of questions, each an accordion whose first answer starts open. */
export function Faq() {
  return () => (
    <div mix={card()}>
      <div mix={card.content()}>
        <tabs.Context defaultValue="general">
          <div mix={tabs.root()}>
            <div mix={[tabs.list(), styles.fullTabs]}>
              {questionTabs.map((tab) => (
                <button key={tab.value} mix={[tabs.tab({ value: tab.value }), styles.tab]}>
                  {tab.label}
                </button>
              ))}
            </div>
            {questionTabs.map((tab) => (
              <div key={tab.value} mix={tabs.panel({ value: tab.value })}>
                <accordion.Context defaultValue={['0']}>
                  <div mix={accordion.root()}>
                    {tab.questions.map((item, index) => (
                      <Fragment key={item.q}>
                        <h3>
                          <button mix={accordion.trigger({ value: String(index) })}>{item.q}</button>
                        </h3>
                        <div mix={accordion.panel({ value: String(index) })}>{item.a}</div>
                      </Fragment>
                    ))}
                  </div>
                </accordion.Context>
              </div>
            ))}
          </div>
        </tabs.Context>
      </div>
      <div mix={card.footer()}>
        <button mix={[button({ variant: 'outline' }), s.full]}>Contact Support</button>
        <button mix={[button({ variant: 'link' }), s.full]}>Learn More</button>
      </div>
    </div>
  )
}

const paymentActions: PaymentAction[] = [
  { title: 'Change transfer limit', description: 'Adjust how much you can send from your balance.', icon: GaugeIcon },
  { title: 'Scheduled transfers', description: 'Set up a transfer to send at a later date.', icon: CalendarIcon },
  { title: 'Direct Debits', description: 'Set up and manage regular payments.', icon: RepeatIcon },
  { title: 'Recurring card payments', description: 'Manage your repeated card transactions.', icon: RefreshIcon },
]

/** The gallery's payments card with upstream's four actions and icons, whose Home stays on the page. */
export function Payments() {
  return () => <PaymentsCard home="#" actions={paymentActions} menuIcon={MenuIcon} onwardIcon={OnwardIcon} />
}

/** A door lock's state and a striped camera placeholder marked Live. */
export function FrontDoor() {
  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <h2 mix={card.title()}>Front Door</h2>
        <div mix={card.description()}>Smart Lock Pro</div>
        <div mix={card.action()}>
          <div mix={styles.locked}>
            Locked
            <LockIcon />
          </div>
        </div>
      </div>
      <div mix={card.content()}>
        <div role="img" aria-label="Front door camera" mix={styles.camera}>
          <span mix={[badge({ variant: 'destructive' }), styles.live]}>Live</span>
        </div>
      </div>
    </div>
  )
}

const catalog = [
  {
    ticker: 'NWX',
    name: 'Northwind Total Market ETF',
    type: 'ETF',
    added: 'Jan 2021',
    shares: '112',
    value: '$48,230.40',
  },
  {
    ticker: 'NWD',
    name: 'Northwind Dividend Growth',
    type: 'ETF',
    added: 'Mar 2022',
    shares: '450',
    value: '$26,033.79',
  },
  { ticker: 'FBK', name: 'Fabrikam Inc.', type: 'Stock', added: 'Nov 2020', shares: '85', value: '$18,488.90' },
  { ticker: 'HRB', name: 'Harbor Realty Trust', type: 'REIT', added: 'Jun 2023', shares: '320', value: '$15,136.59' },
]

/** A search field and a filter over four holdings. Both stay as they are, as upstream's card does. */
export function ReleaseCatalog() {
  return () => (
    <div aria-label="Holdings" mix={card()}>
      <div mix={card.header()}>
        <div mix={styles.toolbar}>
          <div mix={[inputGroup(), styles.search]}>
            <div mix={inputGroup.addon()}>
              <SearchIcon />
            </div>
            <input
              aria-label="Search holdings"
              placeholder="Search holdings or tickers..."
              mix={inputGroup.control()}
            />
          </div>
          <toggleGroup.Context defaultValue={['etfs']} variant="outline" spacing={1}>
            <div aria-label="Holding type" mix={toggleGroup.root()}>
              <button mix={toggleGroup.item({ value: 'stocks' })}>Stocks</button>
              <button mix={toggleGroup.item({ value: 'etfs' })}>ETFs</button>
              <button mix={toggleGroup.item({ value: 'reits' })}>REITs</button>
            </div>
          </toggleGroup.Context>
        </div>
      </div>
      <div mix={card.content()}>
        <div role="list" mix={item.group()}>
          {catalog.map((holding) => (
            <div key={holding.ticker} role="listitem" mix={item({ variant: 'muted' })}>
              <div mix={item.media()}>
                <div mix={styles.ticker}>{holding.ticker}</div>
              </div>
              <div mix={item.content()}>
                <div mix={item.title()}>{holding.name}</div>
                <p mix={[item.description(), styles.holdingNote]}>
                  {holding.shares} Shares · {holding.added}
                </p>
              </div>
              <div mix={styles.holdingEnd}>
                <span mix={badge({ variant: 'outline' })}>{holding.type}</span>
                <div mix={styles.value}>
                  <span mix={styles.valueLabel}>Value</span>
                  <span mix={styles.valueFigure}>{holding.value}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
