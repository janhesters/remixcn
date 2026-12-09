// The home page's examples gallery, after the cards demo of shadcn/ui's home
// page (MIT, Copyright (c) 2023 shadcn; SOURCES.md names the files): columns
// of cards built from the registry's components, with made-up figures, in
// the reference's order, on a muted panel that fades into the page at its
// top and its bottom. Wider screens show more columns. The cards that run in
// the browser are client entries of their own, beside Message Scroller's
// demo, and showcase-cards.tsx holds the rest. The server renders the gallery
// inert, so before its guard runs, without scripting, or if its script never
// loads, nothing in it can take focus, and a note says it runs with
// JavaScript. It binds no keyboard shortcut, and a Ctrl or ⌘ press inside it
// reaches neither the page's search nor a sidebar's shortcut. The fade at the
// bottom lets pointers through, and a card that holds focus rises above it.
import { clientEntry, css, on, ref } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { EllipsisIcon, SearchIcon } from '../../../../registry/lib/icons.tsx'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../../../../registry/ui/alert-dialog.tsx'
import { Badge } from '../../../../registry/ui/badge.tsx'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../../../../registry/ui/breadcrumb.tsx'
import { Button, buttonVariants } from '../../../../registry/ui/button.tsx'
import { ButtonGroup } from '../../../../registry/ui/button-group.tsx'
import { Card, CardContent, CardHeader } from '../../../../registry/ui/card.tsx'
import { Checkbox } from '../../../../registry/ui/checkbox.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../../../../registry/ui/dropdown-menu.tsx'
import { Field, FieldGroup } from '../../../../registry/ui/field.tsx'
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '../../../../registry/ui/input-group.tsx'
import {
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
  itemVariants,
} from '../../../../registry/ui/item.tsx'
import { RadioGroup, RadioGroupItem } from '../../../../registry/ui/radio-group.tsx'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
} from '../../../../registry/ui/sidebar.tsx'
import { Switch } from '../../../../registry/ui/switch.tsx'
import { Textarea } from '../../../../registry/ui/textarea.tsx'
import { MessageScrollerDemo } from '../../../../registry/examples/message-scroller-example.tsx'

import { keepShortcutFromPage } from './page-keys.ts'
import {
  AccountAccess,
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
  DividendIncome,
  FileIcon,
  GlobeIcon,
  NewMilestone,
  PayoutThreshold,
  PieIcon,
  PulseIcon,
  QrConnect,
  QuestionIcon,
  RepeatIcon,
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
  choices: css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(3), marginInlineStart: 'auto' }),
  noResize: css({ resize: 'none' }),
  // From 48rem, a track is as narrow as the longest label lets it be: the
  // 58px of a row's icon, gap, paddings and the card's border, and the text
  // of Transactions, 89px in DejaVu Sans, which CI draws and which is wider
  // than Liberation Sans. So the gallery's first column, 330px wide at 1440px and
  // 320px from 1400px, holds two cards side by side whose labels stay on one
  // line, and one card where two would wrap them (#571).
  sidebars: css({
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 10rem), 1fr))',
    gap: space(4),
    width: '100%',
    '@media (width >= 48rem)': { gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 9.25rem), 1fr))' },
    '@media (width >= 80rem)': { gap: space(6) },
  }),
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
    <Card>
      <CardContent mix={styles.stack}>
        <div mix={styles.row}>
          <Button>
            Button <ArrowRightIcon data-icon="inline-end" />
          </Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
        </div>
        <FieldGroup>
          <Field>
            <InputGroup>
              <InputGroupInput aria-label="Name" autocomplete="off" placeholder="Name" />
              <InputGroupAddon align="inline-end">
                <InputGroupText>
                  <SearchIcon />
                </InputGroupText>
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field>
            <Textarea aria-label="Message" placeholder="Message" mix={styles.noResize} />
          </Field>
        </FieldGroup>
        <div mix={styles.row}>
          <Badge>Badge</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <div mix={styles.choices}>
            <RadioGroup defaultValue="apple" aria-label="Fruit preference">
              <RadioGroupItem value="apple" aria-label="Apple" />
              <RadioGroupItem value="banana" aria-label="Banana" />
            </RadioGroup>
            <Checkbox defaultChecked aria-label="Enable email alerts" />
            <Switch defaultChecked aria-label="Enable compact notifications" />
          </div>
        </div>
        <div mix={styles.rowWide}>
          <AlertDialog open={alertOpen} onOpenChange={setAlertOpen}>
            <AlertDialogTrigger mix={buttonVariants({ variant: 'outline' })}>Alert Dialog</AlertDialogTrigger>
            <AlertDialogContent size="sm">
              <AlertDialogHeader>
                <AlertDialogTitle>Allow accessory to connect?</AlertDialogTitle>
                <AlertDialogDescription>
                  Do you want to allow the USB accessory to connect to this device and your data?
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Don't allow</AlertDialogCancel>
                <AlertDialogAction mix={on('click', () => setAlertOpen(false))}>Allow</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <ButtonGroup mix={styles.pushEnd}>
            <Button variant="outline">Button Group</Button>
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Open quick actions"
                mix={buttonVariants({ variant: 'outline', size: 'icon' })}
              >
                <ArrowUpIcon />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" side="top">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Quick Actions</DropdownMenuLabel>
                  <DropdownMenuItem>Mute Conversation</DropdownMenuItem>
                  <DropdownMenuItem>Mark as Read</DropdownMenuItem>
                  <DropdownMenuItem>Block User</DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem variant="destructive">Delete Conversation</DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </ButtonGroup>
        </div>
      </CardContent>
    </Card>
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
      <Card mix={styles.sidebarCard}>
        <SidebarProvider keyboardShortcut={false} mix={styles.sidebarWrapper}>
          <Sidebar collapsible="none" mix={styles.sidebar}>
            <SidebarContent mix={styles.sidebarContent}>
              {sections.map((section, index) => {
                let labelId = sections.length === 1 ? id : `${id}-${index}`
                let shown = current[section.label] ?? section.current
                let spacing = sections.length === 1 ? undefined : index === 0 ? styles.groupTop : styles.groupBottom
                return [
                  index > 0 ? <SidebarSeparator key={`${section.label}-separator`} mix={styles.navSeparator} /> : null,
                  <SidebarGroup key={section.label} mix={spacing}>
                    <SidebarGroupLabel id={labelId}>{section.label}</SidebarGroupLabel>
                    <SidebarGroupContent>
                      <SidebarMenu aria-labelledby={labelId} mix={styles.sidebarMenu}>
                        {section.items.map((item) => {
                          let ItemIcon = item.icon
                          let pressed = shown === item.title
                          return (
                            <SidebarMenuItem key={item.title}>
                              <SidebarMenuButton
                                isActive={pressed}
                                aria-pressed={pressed ? 'true' : 'false'}
                                mix={on('click', () => {
                                  current = { ...current, [section.label]: item.title }
                                  void handle.update()
                                })}
                              >
                                <ItemIcon />
                                <span>{item.title}</span>
                              </SidebarMenuButton>
                            </SidebarMenuItem>
                          )
                        })}
                      </SidebarMenu>
                    </SidebarGroupContent>
                  </SidebarGroup>,
                ]
              })}
            </SidebarContent>
          </Sidebar>
        </SidebarProvider>
      </Card>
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
      <Card>
        <CardHeader>
          <Breadcrumb aria-label="Payments breadcrumb">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href={handle.props.home}>Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    aria-label="Account options"
                    mix={buttonVariants({ variant: 'ghost', size: 'icon-sm' })}
                  >
                    <MenuIcon />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start">
                    <DropdownMenuGroup>
                      <DropdownMenuItem>Profile</DropdownMenuItem>
                      <DropdownMenuItem>Statements</DropdownMenuItem>
                      <DropdownMenuItem>Documents</DropdownMenuItem>
                    </DropdownMenuGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Payments</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </CardHeader>
        <CardContent>
          <ItemGroup>
            {handle.props.actions.map((action) => {
              let ActionIcon = action.icon
              return (
                <div key={action.title} role="listitem">
                  <button
                    type="button"
                    mix={[
                      itemVariants({ variant: 'muted' }),
                      styles.rowButton,
                      on('click', () => {
                        message = `${action.title} opens its own page in an app. This demo stays here.`
                        void handle.update()
                      }),
                    ]}
                  >
                    <ItemMedia variant="icon">
                      <ActionIcon />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>{action.title}</ItemTitle>
                      <ItemDescription>{action.description}</ItemDescription>
                    </ItemContent>
                    <span mix={styles.onward}>
                      <OnwardIcon />
                    </span>
                  </button>
                </div>
              )
            })}
          </ItemGroup>
          <Status message={message} />
        </CardContent>
      </Card>
    )
  }
}

/** The gallery's payments card, whose Home leads to the site's home page. */
export const Payments = clientEntry(import.meta.url, function Payments(handle: Handle<{ home: string }>) {
  return () => <PaymentsCard home={handle.props.home} actions={paymentActions} />
})

/**
 * Lets go of the gallery once it listens, and again when an in-place
 * navigation brings the server's inert gallery back while it keeps running.
 * A Ctrl or ⌘ press inside the gallery stays the cards' and the browser's.
 */
export const ShowcaseGuard = clientEntry(import.meta.url, function ShowcaseGuard() {
  let guard = ref((node, signal) => {
    let root = node.closest<HTMLElement>('[data-docs-showcase]')
    if (!root) return
    root.addEventListener('keydown', keepShortcutFromPage, { signal })
    let release = () => {
      root.removeAttribute('data-pending')
      root.querySelector(':scope > [data-docs-showcase-canvas]')?.removeAttribute('inert')
    }
    release()
    let observer = new MutationObserver(release)
    observer.observe(root, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['inert', 'data-pending'],
    })
    signal.addEventListener('abort', () => observer.disconnect(), { once: true })
  })

  return () => <span hidden data-docs-showcase-guard="" mix={guard} />
})

/** One cell of a column, named for its card or demo, that rises above the fade while it holds focus. */
function Cell(handle: Handle<{ name: string; children?: RemixNode }>) {
  return () => <div data-docs-showcase-cell={handle.props.name}>{handle.props.children}</div>
}

/**
 * The gallery: the reference's columns in its order. The first shows at every
 * width, the fourth from 48rem, the second from 64rem and the third from
 * 87.5rem, so the visible ones keep the reference's left-to-right order.
 */
export function Showcase(handle: Handle<{ home: string }>) {
  return () => (
    <section aria-labelledby="showcase-title" data-docs-showcase="" data-portal-container="" data-pending="">
      <h2 id="showcase-title" mix={styles.hiddenLabel}>
        Examples
      </h2>
      <p data-docs-showcase-note="" mix={styles.pendingNote}>
        The examples run with JavaScript.
      </p>
      <div data-docs-showcase-fade="top" aria-hidden="true" />
      <div data-docs-showcase-canvas="" inert>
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
      </div>
      <div data-docs-showcase-fade="bottom" aria-hidden="true" />
      <ShowcaseGuard />
    </section>
  )
}
