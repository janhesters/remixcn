// The home page's examples gallery, after the cards demo of shadcn/ui's home
// page (MIT, Copyright (c) 2023 shadcn; SOURCES.md names the files): columns
// of cards built from the registry's components, with made-up figures, in
// the reference's order, on a muted panel that fades into the page at its
// top and its bottom. Wider screens show more columns. The cards that run in
// the browser are client entries of their own, beside Message Scroller's
// demo, and showcase-cards.tsx holds the rest. The gallery is a client entry
// that renders itself inert until it runs, so before then, without scripting,
// or if its script never loads, nothing in it can take focus, and a note says
// it runs with JavaScript. It binds no keyboard shortcut, and a Ctrl or ⌘ press inside it
// reaches neither the page's search nor a sidebar's shortcut. The fade at the
// bottom lets pointers through, and a card that holds focus rises above it.
import { clientEntry, css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { EllipsisIcon, SearchIcon } from '../../../../registry/lib/icons.tsx'
import { pressGap } from '../../../../registry/lib/styles.ts'
import { alertDialog } from '../../../../registry/ui/alert-dialog.tsx'
import { badge } from '../../../../registry/ui/badge.tsx'
import { breadcrumb } from '../../../../registry/ui/breadcrumb.tsx'
import { button } from '../../../../registry/ui/button.tsx'
import { buttonGroup } from '../../../../registry/ui/button-group.tsx'
import { card } from '../../../../registry/ui/card.tsx'
import { checkbox } from '../../../../registry/ui/checkbox.tsx'
import { dialog, onDialogChange } from '../../../../registry/ui/dialog.tsx'
import { menu } from '../../../../registry/ui/dropdown-menu.tsx'
import { field } from '../../../../registry/ui/field.tsx'
import { inputGroup } from '../../../../registry/ui/input-group.tsx'
import { item } from '../../../../registry/ui/item.tsx'
import { radio, radioGroup } from '../../../../registry/ui/radio-group.tsx'
import { Sidebar, sidebar } from '../../../../registry/ui/sidebar.tsx'
import { switchControl } from '../../../../registry/ui/switch.tsx'
import { textarea } from '../../../../registry/ui/textarea.tsx'
import { MessageScrollerDemo } from '../../../../registry/examples/message-scroller-example.tsx'

import { keepShortcutFromPage } from './page-keys.ts'
import {
  AccountAccess,
  Analytics,
  ArrowRightIcon,
  ArrowUpIcon,
  BankIcon,
  BarsIcon,
  BellIcon,
  BookIcon,
  BrushIcon,
  CalendarIcon,
  CardIcon,
  ChartLineIcon,
  ChatIcon,
  ChevronRightIcon,
  ClaimableBalance,
  ContributionHistory,
  DistributeTrack,
  DividendIncome,
  FileIcon,
  GlobeIcon,
  NewMilestone,
  Notifications,
  PayoutThreshold,
  PieIcon,
  PowerUsage,
  PulseIcon,
  QrConnect,
  QuestionIcon,
  RepeatIcon,
  RowMedia,
  RowText,
  SavingsTargets,
  SettingsIcon,
  ShieldIcon,
  Status,
  TargetIcon,
  TransferIcon,
  TrendIcon,
  UserIcon,
  WalletIcon,
} from './showcase-cards.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const hidden = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
} as const

const styles = {
  stack: css({ display: 'flex', flexDirection: 'column', gap: space(6) }),
  row: css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) }),
  pushEnd: css({ marginInlineStart: 'auto' }),
  rowWide: css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(4) }),
  choices: css({
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: space(3),
    marginInlineStart: 'auto',
    ...pressGap('inline', space(3)),
  }),
  // The two radios sit side by side, 12px apart, as in the reference.
  fruit: css({ display: 'flex', gap: space(3), width: 'auto', ...pressGap('inline', space(3)) }),
  noResize: css({ resize: 'none' }),
  // Two cards side by side, as the reference shows them, wherever their labels
  // stay on one line. The longest label is Transactions, 89px in DejaVu Sans,
  // which CI draws and which is wider than Liberation Sans. Its row's icon,
  // gap and paddings and the card's border take another 58px, or 50px in a
  // group whose padding navGroup tightens, as at 1024px, where the gallery's
  // first column is 309px wide, or less beside a scrollbar. Larger text and a
  // 320px phone leave no room for two, so there each card takes a row. A track
  // takes at least half the width less the gap, so there are never more than
  // two, which would leave the fourth card alone on its row (#1519).
  sidebars: css({
    containerName: 'showcase-sidebars',
    containerType: 'inline-size',
    display: 'grid',
    gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, max(8.75rem, 50% - ${space(4)})), 1fr))`,
    gap: space(4),
    width: '100%',
    '@media (width >= 80rem)': { gap: space(6) },
  }),
  navGroup: css({ '@container showcase-sidebars (18.5rem <= width < 20rem)': { paddingInline: space(1) } }),
  sidebarCard: css({ overflow: 'hidden', paddingBlock: 0, borderRadius: 'var(--radius-xl)' }),
  sidebarWrapper: css({ minHeight: 0 }),
  sidebar: css({ width: '100%', backgroundColor: 'transparent' }),
  sidebarContent: css({ gap: 0, overflow: 'hidden' }),
  sidebarMenu: css({ gap: space(1) }),
  groupTop: css({ paddingBlockEnd: space(1) }),
  groupBottom: css({ paddingBlockStart: space(1) }),
  navSeparator: css({ width: 'auto' }),
  rowButton: css({ width: '100%', textAlign: 'start', font: 'inherit', cursor: 'pointer' }),
  onward: css({
    display: 'inline-flex',
    flexShrink: 0,
    color: 'var(--muted-foreground)',
    '& svg': { width: '1rem', height: '1rem' },
  }),
  // As wide as its longest item, since its button is a small icon.
  actionsMenu: css({ width: 'max-content' }),
  hiddenLabel: css(hidden),
  // Shows at once without scripting, and after two seconds while the guard
  // still hasn't run, such as when its script never loads.
  pendingNote: css({
    '@keyframes remixcn-docs-showcase-note': {
      to: { position: 'static', visibility: 'visible', height: 'auto', overflow: 'visible' },
    },
    position: 'absolute',
    insetInline: 0,
    zIndex: 3,
    visibility: 'hidden',
    height: 0,
    overflow: 'hidden',
    margin: 0,
    textAlign: 'center',
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    color: 'var(--muted-foreground)',
    ':where([data-pending]) > &': { animation: 'remixcn-docs-showcase-note 0s 2s forwards' },
    '@media (scripting: none)': { position: 'static', visibility: 'visible', height: 'auto', overflow: 'visible' },
  }),
}

/**
 * Buttons, fields, badges, choices, an alert dialog and a button group with
 * its menu, as the reference's first card shows them.
 */
export const UiElements = clientEntry(import.meta.url, function UiElements(handle: Handle) {
  let alertOpen = false
  let setAlertOpen = (next: boolean) => void ((alertOpen = next), handle.update())

  return () => (
    <div mix={card()}>
      <div mix={[card.content(), styles.stack]}>
        <div mix={styles.row}>
          <button mix={button()}>
            Button <ArrowRightIcon data-icon="inline-end" />
          </button>
          <button mix={button({ variant: 'secondary' })}>Secondary</button>
          <button mix={button({ variant: 'outline' })}>Outline</button>
        </div>
        <div mix={field.group()}>
          <div mix={field()}>
            <div mix={inputGroup()}>
              <input aria-label="Name" autocomplete="off" placeholder="Name" mix={inputGroup.control()} />
              <div mix={inputGroup.addon({ align: 'inline-end' })}>
                <span mix={inputGroup.text()}>
                  <SearchIcon />
                </span>
              </div>
            </div>
          </div>
          <div mix={field()}>
            <textarea aria-label="Message" placeholder="Message" mix={[textarea(), styles.noResize]} />
          </div>
        </div>
        <div mix={styles.row}>
          <span mix={badge()}>Badge</span>
          <span mix={badge({ variant: 'secondary' })}>Secondary</span>
          <div mix={styles.choices}>
            <div role="radiogroup" aria-label="Fruit preference" mix={[radioGroup(), styles.fruit]}>
              <input type="radio" name="showcase-fruit" value="apple" defaultChecked aria-label="Apple" mix={radio()} />
              <input type="radio" name="showcase-fruit" value="banana" aria-label="Banana" mix={radio()} />
            </div>
            <input type="checkbox" defaultChecked aria-label="Enable email alerts" mix={checkbox()} />
            <input
              type="checkbox"
              role="switch"
              defaultChecked
              aria-label="Enable compact notifications"
              mix={switchControl()}
            />
          </div>
        </div>
        <div mix={styles.rowWide}>
          <dialog.Context role="alertdialog" open={alertOpen}>
            <button mix={[button({ variant: 'outline' }), dialog.trigger()]}>Alert Dialog</button>
            <dialog
              mix={[
                alertDialog.content({ size: 'sm' }),
                onDialogChange((event) => {
                  if (event.target === event.currentTarget) setAlertOpen(event.open)
                }),
              ]}
            >
              <div mix={alertDialog.header()}>
                <h2 mix={dialog.title()}>Allow accessory to connect?</h2>
                <p mix={dialog.description()}>
                  Do you want to allow the USB accessory to connect to this device and your data?
                </p>
              </div>
              <div mix={alertDialog.footer()}>
                <button autofocus mix={[button({ variant: 'outline' }), dialog.close()]}>
                  Don't allow
                </button>
                <button mix={[button(), alertDialog.action(), on('click', () => setAlertOpen(false))]}>Allow</button>
              </div>
            </dialog>
          </dialog.Context>
          <div mix={[buttonGroup(), styles.pushEnd]}>
            <button mix={button({ variant: 'outline' })}>Button Group</button>
            <menu.Context>
              <button
                aria-label="Open quick actions"
                mix={[button({ variant: 'outline', size: 'icon' }), menu.trigger()]}
              >
                <ArrowUpIcon />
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
                  <button mix={menu.item({ variant: 'destructive' })}>Delete Conversation</button>
                </div>
              </div>
            </menu.Context>
          </div>
        </div>
      </div>
    </div>
  )
})

type NavIcon = (handle: Handle<{ label?: string }>) => () => RemixNode

/** A group of a sidebar: its label, its rows and the row it starts on, if any. */
export interface NavSection {
  label: string
  items: { title: string; icon: NavIcon }[]
  current?: string
}

const navSections: NavSection[] = [
  {
    label: 'Planning',
    items: [
      { title: 'Documents', icon: FileIcon },
      { title: 'Budget', icon: WalletIcon },
      { title: 'Reports', icon: BarsIcon },
      { title: 'Goals', icon: TargetIcon },
      { title: 'Calendar', icon: CalendarIcon },
    ],
  },
  {
    label: 'Support',
    items: [
      { title: 'Help Center', icon: QuestionIcon },
      { title: 'Docs', icon: BookIcon },
      { title: 'Contact Us', icon: ChatIcon },
      { title: 'Status', icon: PulseIcon },
      { title: 'Community', icon: GlobeIcon },
    ],
  },
  {
    label: 'Overview',
    current: 'Analytics',
    items: [
      { title: 'Analytics', icon: ChartLineIcon },
      { title: 'Transactions', icon: TransferIcon },
      { title: 'Investments', icon: TrendIcon },
      { title: 'Accounts', icon: BankIcon },
      { title: 'Spending', icon: PieIcon },
    ],
  },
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
]

/**
 * A sidebar in a card that doesn't collapse, with its groups between
 * separators. Each group marks the row last pressed as current, as an app's
 * navigation would. The gallery shows one group per card and Create's Canvas 01
 * two, each with its own ids.
 */
export function NavCard(handle: Handle<{ id: string; sections: NavSection[] }>) {
  let current: Record<string, string | undefined> = {}

  return () => {
    let { id, sections } = handle.props
    return (
      <div mix={[card(), styles.sidebarCard]}>
        <sidebar.Context keyboardShortcut={false}>
          <div mix={[sidebar.wrapper(), styles.sidebarWrapper]}>
            <Sidebar collapsible="none" mix={styles.sidebar}>
              <div mix={[sidebar.content(), styles.sidebarContent]}>
                {sections.map((section, index) => {
                  let labelId = sections.length === 1 ? id : `${id}-${index}`
                  let shown = current[section.label] ?? section.current
                  let spacing =
                    sections.length === 1 ? styles.navGroup : index === 0 ? styles.groupTop : styles.groupBottom
                  return [
                    index > 0 ? (
                      <hr key={`${section.label}-separator`} mix={[sidebar.separator(), styles.navSeparator]} />
                    ) : null,
                    <div key={section.label} mix={[sidebar.group(), spacing]}>
                      <div id={labelId} mix={sidebar.groupLabel()}>
                        {section.label}
                      </div>
                      <div mix={sidebar.groupContent()}>
                        <ul aria-labelledby={labelId} mix={[sidebar.menu(), styles.sidebarMenu]}>
                          {section.items.map((item) => {
                            let ItemIcon = item.icon
                            let pressed = shown === item.title
                            return (
                              <li key={item.title} mix={sidebar.menuItem()}>
                                <button
                                  aria-pressed={pressed ? 'true' : 'false'}
                                  mix={[
                                    sidebar.menuButton({ isActive: pressed }),
                                    on('click', () => {
                                      current = { ...current, [section.label]: item.title }
                                      void handle.update()
                                    }),
                                  ]}
                                >
                                  <ItemIcon />
                                  <span>{item.title}</span>
                                </button>
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                    </div>,
                  ]
                })}
              </div>
            </Sidebar>
          </div>
        </sidebar.Context>
      </div>
    )
  }
}

/** Four sidebars in cards, in the order the reference shows them on a wide screen, two side by side where they fit. */
export const SidebarNav = clientEntry(import.meta.url, function SidebarNav() {
  return () => (
    <div mix={styles.sidebars}>
      {navSections.map((section, index) => (
        <NavCard key={section.label} id={`showcase-nav-${index}`} sections={[section]} />
      ))}
    </div>
  )
})

/** A row of a payments page, which says where it would lead. */
export interface PaymentAction {
  title: string
  description: string
  icon: NavIcon
}

const paymentActions: PaymentAction[] = [
  {
    title: 'Change transfer limit',
    description: 'Adjust how much you can send from your balance.',
    icon: SettingsIcon,
  },
  { title: 'Scheduled transfers', description: 'Set up a transfer to send at a later date.', icon: CalendarIcon },
  { title: 'Recurring card payments', description: 'Manage your repeated card transactions.', icon: RepeatIcon },
]

/**
 * A breadcrumb with a menu in its middle, and the actions of a payments page,
 * each of which says where it would lead. The gallery and Create's Canvas 01
 * share it, each with its own actions, and Canvas 01 with its preset's icons.
 */
export function PaymentsCard(
  handle: Handle<{ home: string; actions: PaymentAction[]; menuIcon?: NavIcon; onwardIcon?: NavIcon }>,
) {
  let message = ''

  return () => {
    let MenuIcon = handle.props.menuIcon ?? EllipsisIcon
    let OnwardIcon = handle.props.onwardIcon ?? ChevronRightIcon
    return (
      <div mix={card()}>
        <div mix={card.header()}>
          <nav aria-label="Payments breadcrumb">
            <ol mix={breadcrumb()}>
              <li>
                <a href={handle.props.home} mix={breadcrumb.link()}>
                  Home
                </a>
              </li>
              <li mix={breadcrumb.separator()} />
              <li>
                <menu.Context>
                  <button
                    aria-label="Account options"
                    mix={[button({ variant: 'ghost', size: 'icon-sm' }), menu.trigger()]}
                  >
                    <MenuIcon />
                  </button>
                  <div mix={menu.content({ align: 'start' })}>
                    <div mix={menu.group()}>
                      <button mix={menu.item()}>Profile</button>
                      <button mix={menu.item()}>Statements</button>
                      <button mix={menu.item()}>Documents</button>
                    </div>
                  </div>
                </menu.Context>
              </li>
              <li mix={breadcrumb.separator()} />
              <li>
                <span aria-current="page" mix={breadcrumb.page()}>
                  Payments
                </span>
              </li>
            </ol>
          </nav>
        </div>
        <div mix={card.content()}>
          <div role="list" mix={item.group()}>
            {handle.props.actions.map((action) => {
              let ActionIcon = action.icon
              return (
                <div key={action.title} role="listitem">
                  <button
                    type="button"
                    mix={[
                      item({ variant: 'muted' }),
                      styles.rowButton,
                      on('click', () => {
                        message = `${action.title} opens its own page in an app. This demo stays here.`
                        void handle.update()
                      }),
                    ]}
                  >
                    <RowMedia>
                      <ActionIcon />
                    </RowMedia>
                    <RowText title={action.title} description={action.description} />
                    <span mix={styles.onward}>
                      <OnwardIcon />
                    </span>
                  </button>
                </div>
              )
            })}
          </div>
          <Status message={message} />
        </div>
      </div>
    )
  }
}

/** The gallery's payments card, whose Home leads to the site's home page. */
export const Payments = clientEntry(import.meta.url, function Payments(handle: Handle<{ home: string }>) {
  return () => <PaymentsCard home={handle.props.home} actions={paymentActions} />
})

/** One cell of a column, named for its card or demo, that rises above the fade while it holds focus. */
function Cell(handle: Handle<{ name: string; children?: RemixNode }>) {
  return () => <div data-docs-showcase-cell={handle.props.name}>{handle.props.children}</div>
}

/**
 * The gallery: the reference's columns in its order. The first shows at every
 * width, the fourth from 48rem, the second from 64rem, the third from 87.5rem
 * and the fifth from 1900px, so the visible ones keep the reference's
 * left-to-right order. The reference's rails of placeholder cards from 2200px
 * are left out, so the margins stay clear. It
 * renders its cards inert, as the server writes them, and lets go of them
 * once its first render is in the page with its listener, and a Ctrl or ⌘
 * press inside it stays the cards' and the browser's. The cards that handle
 * events are client entries of their own, which hydrate on their own inside
 * it; the others render in its tree, so their mixins run in the browser.
 */
export const Showcase = clientEntry(import.meta.url, function Showcase(handle: Handle<{ home: string }>) {
  let ready = false
  handle.queueTask(() => {
    ready = true
    void handle.update()
  })
  let keepShortcuts = on<HTMLElement, 'keydown'>('keydown', keepShortcutFromPage)

  return () => (
    <section
      aria-labelledby="showcase-title"
      data-docs-showcase=""
      data-portal-container=""
      data-pending={ready ? undefined : ''}
      mix={keepShortcuts}
    >
      <h2 id="showcase-title" mix={styles.hiddenLabel}>
        Examples
      </h2>
      <p data-docs-showcase-note="" mix={styles.pendingNote}>
        The examples run with JavaScript.
      </p>
      <div data-docs-showcase-fade="top" aria-hidden="true" />
      <div data-docs-showcase-canvas="" inert={!ready}>
        <div data-docs-showcase-column="1">
          <Cell name="ui-elements">
            <UiElements />
          </Cell>
          <Cell name="sidebar-nav">
            <SidebarNav />
          </Cell>
          <Cell name="savings-targets">
            <SavingsTargets />
          </Cell>
        </div>
        <div data-docs-showcase-column="2">
          <Cell name="contribution-history">
            <ContributionHistory />
          </Cell>
          <Cell name="claimable-balance">
            <ClaimableBalance />
          </Cell>
          <Cell name="dividend-income">
            <DividendIncome />
          </Cell>
        </div>
        <div data-docs-showcase-column="3">
          <Cell name="new-milestone">
            <NewMilestone />
          </Cell>
          <Cell name="payout-threshold">
            <PayoutThreshold />
          </Cell>
          <Cell name="account-access">
            <AccountAccess />
          </Cell>
        </div>
        <div data-docs-showcase-column="4">
          <Cell name="qr-connect">
            <QrConnect />
          </Cell>
          <Cell name="message-scroller">
            <MessageScrollerDemo />
          </Cell>
          <Cell name="payments">
            <Payments home={handle.props.home} />
          </Cell>
        </div>
        <div data-docs-showcase-column="5">
          <Cell name="distribute-track">
            <DistributeTrack />
          </Cell>
          <Cell name="analytics">
            <Analytics />
          </Cell>
          <Cell name="notifications">
            <Notifications />
          </Cell>
          <Cell name="power-usage">
            <PowerUsage />
          </Cell>
        </div>
      </div>
      <div data-docs-showcase-fade="bottom" aria-hidden="true" />
    </section>
  )
})
