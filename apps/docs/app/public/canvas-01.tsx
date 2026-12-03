// The Create editor's default canvas, Canvas 01: the 33 cards shadcn/ui's
// create page mounts from its preview-02 block (MIT, Copyright (c) 2023
// shadcn), at the commit SOURCES.md pins, in upstream's six columns on a
// fixed-width grid that scrolls sideways in the frame. The third column
// spans two tracks and nests two columns of its own. The canvas follows the
// preset the frame applies: its tokens reach every card through the
// stylesheet, and its style picks the grid's width and gap and the cards'
// own differences, such as square bars under Lyra and Sera. A link or a
// form stays on the page.
import { clientEntry, css, ref } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { defaultPreset, styleOptions } from '../../../../packages/cli/src/preset.ts'
import type { PresetConfig, PresetStyle } from '../../../../packages/cli/src/preset.ts'
import type { CivilDate } from '../../../../registry/lib/civil-date.ts'
import { canvasLayout } from './canvas-01-kit.tsx'
import { presetAppliedType } from './create-canvas.tsx'
import {
  ClaimableBalance,
  ContributionHistory,
  DividendIncome,
  EmptyDistributeTrack,
  IndexInvesting,
  KitchenIsland,
  PayoutThreshold,
  Preferences,
  QrConnect,
  SavingsProgress,
  SyncingState,
} from './canvas-01-finance.tsx'
import {
  AccountAccess,
  CardOverview,
  CoverArt,
  EmptyConnectBank,
  EmptyExploreCatalog,
  LoadingCard,
  NewMilestone,
  NotificationSettings,
  PowerUsage,
  ReceivingMethod,
  RollerShades,
  SocialLinks,
  StockPerformance,
  TransferFunds,
  UpcomingPayments,
} from './canvas-01-home.tsx'
import {
  Faq,
  FrontDoor,
  Payments,
  RecentTransactions,
  ReleaseCatalog,
  SavingsTargets,
  SidebarNav,
} from './canvas-01-ledger.tsx'

/** The canvas's item in the editor, as upstream's create page names it. */
export const canvasName = 'preview-02'

/** Each column's cards, top to bottom, by upstream's file names. Column 3's third slot nests two columns. */
export const canvasColumns: readonly (readonly (string | readonly [readonly string[], readonly string[]])[])[] = [
  [
    'contribution-history',
    'empty-distribute-track',
    'qr-connect',
    'dividend-income',
    'index-investing',
    'syncing-state',
  ],
  ['payout-threshold', 'claimable-balance', 'preferences', 'savings-progress', 'kitchen-island'],
  [
    'savings-targets',
    'recent-transactions',
    [
      ['sidebar-nav', 'faq'],
      ['payments', 'front-door'],
    ],
    'release-catalog',
  ],
  ['account-access', 'card-overview', 'transfer-funds', 'cover-art', 'loading-card'],
  ['receiving-method', 'power-usage', 'empty-connect-bank', 'upcoming-payments', 'roller-shades'],
  ['stock-performance', 'empty-explore-catalog', 'new-milestone', 'social-links', 'notification-settings'],
]

const styles = {
  ...canvasLayout,
  wide: css({ gridColumn: 'span 2 / span 2', containIntrinsicSize: '760px 1200px' }),
  nested: css({
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    alignItems: 'start',
    gap: 'var(--gap)',
  }),
  nestedColumn: css({ display: 'flex', flexDirection: 'column', gap: 'var(--gap)', minWidth: 0 }),
  cell: css({ display: 'flex', flexDirection: 'column', minWidth: 0 }),
}

const styleValues = new Set<string>(styleOptions.map((option) => option.value))

/** The style the frame shows now: the one it applied last, or the default preset's before it applies one. */
function shownStyle(): PresetStyle {
  let style = document.documentElement.dataset.presetStyle
  return style && styleValues.has(style) ? (style as PresetStyle) : defaultPreset.style
}

/** One card's slot, named by its upstream file. */
function Cell(handle: Handle<{ name: string; children?: RemixNode }>) {
  return () => (
    <div data-canvas-card={handle.props.name} mix={styles.cell}>
      {handle.props.children}
    </div>
  )
}

/**
 * Keeps the demo on the page: a link the cards leave to the browser and any
 * form submit stay here, so the frame never navigates or sends anything.
 */
function stayOnPage(root: HTMLElement, signal: AbortSignal) {
  root.addEventListener(
    'click',
    (event) => {
      if (event.defaultPrevented) return
      let link = event.target instanceof Element ? event.target.closest('a[href]') : null
      if (link) event.preventDefault()
    },
    { signal },
  )
  root.addEventListener('submit', (event) => event.preventDefault(), { signal })
}

export const DefaultCanvas = clientEntry(import.meta.url, function DefaultCanvas(handle: Handle<{ today: CivilDate }>) {
  let style: PresetStyle = defaultPreset.style

  let follow = ref((node, signal) => {
    stayOnPage(node as HTMLElement, signal)
    style = shownStyle()
    void handle.update()
    window.addEventListener(
      presetAppliedType,
      (event) => {
        style = (event as CustomEvent<PresetConfig>).detail.style
        void handle.update()
      },
      { signal },
    )
  })

  return () => {
    let { today } = handle.props
    return (
      <div data-create-canvas-01="" data-style={style} mix={[styles.shell, follow]}>
        <h1 mix={styles.heading}>Canvas 01</h1>
        <div mix={styles.row}>
          <div data-slot="capture-target" mix={styles.grid}>
            <div data-canvas-column="1" mix={styles.column}>
              <Cell name="contribution-history">
                <ContributionHistory style={style} />
              </Cell>
              <Cell name="empty-distribute-track">
                <EmptyDistributeTrack />
              </Cell>
              <Cell name="qr-connect">
                <QrConnect />
              </Cell>
              <Cell name="dividend-income">
                <DividendIncome style={style} />
              </Cell>
              <Cell name="index-investing">
                <IndexInvesting />
              </Cell>
              <Cell name="syncing-state">
                <SyncingState />
              </Cell>
            </div>
            <div data-canvas-column="2" mix={styles.column}>
              <Cell name="payout-threshold">
                <PayoutThreshold />
              </Cell>
              <Cell name="claimable-balance">
                <ClaimableBalance />
              </Cell>
              <Cell name="preferences">
                <Preferences style={style} />
              </Cell>
              <Cell name="savings-progress">
                <SavingsProgress />
              </Cell>
              <Cell name="kitchen-island">
                <KitchenIsland />
              </Cell>
            </div>
            <div data-canvas-column="3" mix={[styles.column, styles.wide]}>
              <Cell name="savings-targets">
                <SavingsTargets />
              </Cell>
              <Cell name="recent-transactions">
                <RecentTransactions />
              </Cell>
              <div mix={styles.nested}>
                <div mix={styles.nestedColumn}>
                  <Cell name="sidebar-nav">
                    <SidebarNav />
                  </Cell>
                  <Cell name="faq">
                    <Faq />
                  </Cell>
                </div>
                <div mix={styles.nestedColumn}>
                  <Cell name="payments">
                    <Payments />
                  </Cell>
                  <Cell name="front-door">
                    <FrontDoor />
                  </Cell>
                </div>
              </div>
              <Cell name="release-catalog">
                <ReleaseCatalog />
              </Cell>
            </div>
            <div data-canvas-column="4" mix={styles.column}>
              <Cell name="account-access">
                <AccountAccess />
              </Cell>
              <Cell name="card-overview">
                <CardOverview />
              </Cell>
              <Cell name="transfer-funds">
                <TransferFunds />
              </Cell>
              <Cell name="cover-art">
                <CoverArt />
              </Cell>
              <Cell name="loading-card">
                <LoadingCard />
              </Cell>
            </div>
            <div data-canvas-column="5" mix={styles.column}>
              <Cell name="receiving-method">
                <ReceivingMethod />
              </Cell>
              <Cell name="power-usage">
                <PowerUsage style={style} />
              </Cell>
              <Cell name="empty-connect-bank">
                <EmptyConnectBank />
              </Cell>
              <Cell name="upcoming-payments">
                <UpcomingPayments today={today} />
              </Cell>
              <Cell name="roller-shades">
                <RollerShades />
              </Cell>
            </div>
            <div data-canvas-column="6" mix={styles.column}>
              <Cell name="stock-performance">
                <StockPerformance style={style} />
              </Cell>
              <Cell name="empty-explore-catalog">
                <EmptyExploreCatalog />
              </Cell>
              <Cell name="new-milestone">
                <NewMilestone />
              </Cell>
              <Cell name="social-links">
                <SocialLinks />
              </Cell>
              <Cell name="notification-settings">
                <NotificationSettings />
              </Cell>
            </div>
          </div>
        </div>
      </div>
    )
  }
})
