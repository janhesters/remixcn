// RemixCN Navigation Menu examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { CircleAlertIcon, CircleCheckIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '#remixcn/ui/navigation-menu.tsx'

// Each example is a client entry, so its panels run in the browser. Until
// then, and without JavaScript, a button opens its panel natively, and every
// link works.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const listStyles = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: space(1),
  width: '24rem',
  maxWidth: '100%',
  margin: 0,
  padding: 0,
  listStyle: 'none',
})
const gridStyles = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 14rem), 1fr))',
  gap: space(2),
  width: '36rem',
  maxWidth: '100%',
  margin: 0,
  padding: 0,
  listStyle: 'none',
})
const narrowListStyles = css({ width: '12rem' })
const entryStyles = css({
  display: 'grid',
  gap: space(1),
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '& strong': { fontWeight: 500, lineHeight: 1 },
  '& span': { color: 'var(--muted-foreground)' },
})

const reports = [
  { title: 'Revenue', href: '#revenue', description: 'Money received each month, by customer and by product.' },
  { title: 'Outstanding', href: '#outstanding', description: 'Invoices that are due or overdue, oldest first.' },
  { title: 'Tax', href: '#tax', description: 'The VAT you charged and paid, for each quarter.' },
  { title: 'Customers', href: '#customers', description: 'Who buys most, and who pays late.' },
]

/** A link with a title and a sentence under it. */
function ListItem(handle: Handle<{ title: string; href: string; active?: boolean; children?: RemixNode }>) {
  return () => {
    let { title, href, active, children } = handle.props
    return (
      <li>
        <NavigationMenuLink href={href} active={active}>
          <div mix={entryStyles}>
            <strong>{title}</strong>
            <span>{children}</span>
          </div>
        </NavigationMenuLink>
      </li>
    )
  }
}

// The reference's panels: a 24rem list, a grid of components 400px wide, 500px
// in two columns from 48rem and 600px from 64rem, and a 200px list of links
// with icons. Each shrinks with the window.
const referenceListStyles = css({
  display: 'grid',
  width: '24rem',
  maxWidth: '100%',
  margin: 0,
  padding: 0,
  listStyle: 'none',
})
const componentGridStyles = css({
  display: 'grid',
  gap: space(2),
  width: '400px',
  maxWidth: '100%',
  margin: 0,
  padding: 0,
  listStyle: 'none',
  '@media (min-width: 48rem)': { width: '500px', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
  '@media (min-width: 64rem)': { width: '600px' },
})
const iconListStyles = css({
  display: 'grid',
  width: '200px',
  maxWidth: '100%',
  margin: 0,
  padding: 0,
  listStyle: 'none',
})
const iconLinkStyles = css({ flexDirection: 'row', alignItems: 'center', gap: space(2) })
const wideOnlyStyles = css({ display: 'none', '@media (min-width: 48rem)': { display: 'flex' } })
const referenceEntryStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(1),
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})
const referenceTitleStyles = css({ fontWeight: 500, lineHeight: 1 })
const clampStyles = css({
  display: '-webkit-box',
  overflow: 'hidden',
  color: 'var(--muted-foreground)',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: 2,
})

export function CircleDashedIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M10.1 2.7a9.5 9.5 0 0 1 3.8 0M17.6 4.4a9.5 9.5 0 0 1 2 2M21.3 10.1a9.5 9.5 0 0 1 0 3.8M19.6 17.6a9.5 9.5 0 0 1-2 2M13.9 21.3a9.5 9.5 0 0 1-3.8 0M6.4 19.6a9.5 9.5 0 0 1-2-2M2.7 13.9a9.5 9.5 0 0 1 0-3.8M4.4 6.4a9.5 9.5 0 0 1 2-2" />
    </Icon>
  )
}

interface Entry {
  title: string
  href: string
  description: string
}

/** A link with a title and up to two lines of description, as the reference's ListItem. */
function ReferenceListItem(handle: Handle<Entry>) {
  return () => {
    let { title, href, description } = handle.props
    return (
      <li>
        <NavigationMenuLink href={href}>
          <div mix={referenceEntryStyles}>
            <div mix={referenceTitleStyles}>{title}</div>
            <div mix={clampStyles}>{description}</div>
          </div>
        </NavigationMenuLink>
      </li>
    )
  }
}

interface Labels {
  label: string
  gettingStarted: string
  guides: Entry[]
  components: string
  componentLinks: Entry[]
  withIcon: string
  backlog: string
  toDo: string
  done: string
  docs: string
  /** Each open panel's landmark name, for a language the panel's default name, such as Getting started in Main, doesn't fit. */
  panels?: { gettingStarted: string; components: string; withIcon: string }
}

const english: Labels = {
  label: 'Main',
  gettingStarted: 'Getting started',
  guides: [
    { title: 'Introduction', href: '#introduction', description: 'Re-usable components built with Tailwind CSS.' },
    {
      title: 'Installation',
      href: '#installation',
      description: 'How to install dependencies and structure your app.',
    },
    { title: 'Typography', href: '#typography', description: 'Styles for headings, paragraphs, lists...etc' },
  ],
  components: 'Components',
  componentLinks: [
    {
      title: 'Alert Dialog',
      href: '#alert-dialog',
      description: 'A modal dialog that interrupts the user with important content and expects a response.',
    },
    {
      title: 'Hover Card',
      href: '#hover-card',
      description: 'For sighted users to preview content available behind a link.',
    },
    {
      title: 'Progress',
      href: '#progress',
      description:
        'Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.',
    },
    { title: 'Scroll-area', href: '#scroll-area', description: 'Visually or semantically separates content.' },
    {
      title: 'Tabs',
      href: '#tabs',
      description: 'A set of layered sections of content—known as tab panels—that are displayed one at a time.',
    },
    {
      title: 'Tooltip',
      href: '#tooltip',
      description:
        'A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.',
    },
  ],
  withIcon: 'With Icon',
  backlog: 'Backlog',
  toDo: 'To Do',
  done: 'Done',
  docs: 'Docs',
}

const arabic: Labels = {
  label: 'الرئيسية',
  gettingStarted: 'البدء',
  guides: [
    {
      title: 'مقدمة',
      href: '#introduction',
      description: 'مكونات قابلة لإعادة الاستخدام مبنية باستخدام Tailwind CSS.',
    },
    { title: 'التثبيت', href: '#installation', description: 'كيفية تثبيت التبعيات وتنظيم تطبيقك.' },
    { title: 'الطباعة', href: '#typography', description: 'أنماط للعناوين والفقرات والقوائم...إلخ' },
  ],
  components: 'المكونات',
  componentLinks: [
    {
      title: 'حوار التنبيه',
      href: '#alert-dialog',
      description: 'حوار نافذة يقطع المستخدم بمحتوى مهم ويتوقع استجابة.',
    },
    {
      title: 'بطاقة التحويم',
      href: '#hover-card',
      description: 'للمستخدمين المبصرين لمعاينة المحتوى المتاح خلف الرابط.',
    },
    {
      title: 'التقدم',
      href: '#progress',
      description: 'يعرض مؤشرًا يوضح تقدم إتمام المهمة، عادةً يتم عرضه كشريط تقدم.',
    },
    { title: 'منطقة التمرير', href: '#scroll-area', description: 'يفصل المحتوى بصريًا أو دلاليًا.' },
    {
      title: 'التبويبات',
      href: '#tabs',
      description: 'مجموعة من أقسام المحتوى المتعددة الطبقات—المعروفة بألواح التبويب—التي يتم عرضها واحدة في كل مرة.',
    },
    {
      title: 'تلميح',
      href: '#tooltip',
      description:
        'نافذة منبثقة تعرض معلومات متعلقة بعنصر عندما يتلقى العنصر التركيز على لوحة المفاتيح أو عند تحويم الماوس فوقه.',
    },
  ],
  withIcon: 'مع أيقونة',
  backlog: 'قائمة الانتظار',
  toDo: 'المهام',
  done: 'منجز',
  docs: 'الوثائق',
  panels: {
    gettingStarted: 'البدء في الرئيسية',
    components: 'المكونات في الرئيسية',
    withIcon: 'مع أيقونة في الرئيسية',
  },
}

/** The reference's menu, in the language its labels give. */
function ReferenceMenu(handle: Handle<{ labels: Labels }>) {
  return () => {
    let { labels: t } = handle.props
    return (
      <NavigationMenu aria-label={t.label}>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>{t.gettingStarted}</NavigationMenuTrigger>
            <NavigationMenuContent aria-label={t.panels?.gettingStarted}>
              <ul mix={referenceListStyles}>
                {t.guides.map((entry) => (
                  <ReferenceListItem key={entry.href} {...entry} />
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem mix={wideOnlyStyles}>
            <NavigationMenuTrigger>{t.components}</NavigationMenuTrigger>
            <NavigationMenuContent aria-label={t.panels?.components}>
              <ul mix={componentGridStyles}>
                {t.componentLinks.map((entry) => (
                  <ReferenceListItem key={entry.href} {...entry} />
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>{t.withIcon}</NavigationMenuTrigger>
            <NavigationMenuContent aria-label={t.panels?.withIcon}>
              <ul mix={iconListStyles}>
                <li>
                  <NavigationMenuLink href="#backlog" mix={iconLinkStyles}>
                    <CircleAlertIcon />
                    {t.backlog}
                  </NavigationMenuLink>
                  <NavigationMenuLink href="#to-do" mix={iconLinkStyles}>
                    <CircleDashedIcon />
                    {t.toDo}
                  </NavigationMenuLink>
                  <NavigationMenuLink href="#done" mix={iconLinkStyles}>
                    <CircleCheckIcon />
                    {t.done}
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#docs" mix={navigationMenuTriggerStyle()}>
              {t.docs}
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    )
  }
}

/**
 * The reference's demo: buttons that show panels of links, and a link styled
 * like them. Components shows from 48rem. The pointer resting on a button
 * opens its panel; once one is open, the next opens at once.
 */
export const NavigationMenuDemo = clientEntry(import.meta.url, function NavigationMenuDemo() {
  return () => <ReferenceMenu labels={english} />
})

/**
 * Right-to-left text: the buttons run from the right, and panels line up with
 * their button's right edge, its start. Each panel takes an Arabic name.
 */
export const NavigationMenuRtl = clientEntry(import.meta.url, function NavigationMenuRtl() {
  return () => (
    <div dir="rtl" lang="ar">
      <ReferenceMenu labels={arabic} />
    </div>
  )
})

/**
 * Buttons that show panels of links, and a link styled like them. The pointer
 * resting on a button opens its panel; once one is open, the next opens at once.
 */
export const NavigationMenuBasic = clientEntry(import.meta.url, function NavigationMenuBasic() {
  return () => (
    <NavigationMenu aria-label="Billing">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul mix={listStyles}>
              <ListItem href="#introduction" title="Introduction" active>
                How billing works, from the first quote to the paid invoice.
              </ListItem>
              <ListItem href="#setup" title="Setup">
                Add your company, your bank account and your tax numbers.
              </ListItem>
              <ListItem href="#first-invoice" title="Your first invoice">
                Write an invoice and send it in under a minute.
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Reports</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul mix={gridStyles}>
              {reports.map((report) => (
                <ListItem key={report.title} title={report.title} href={report.href}>
                  {report.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>With icon</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul mix={[listStyles, narrowListStyles]}>
              {['Overdue', 'Due this week', 'Disputed'].map((status) => (
                <li key={status}>
                  <NavigationMenuLink href={`#${status.toLowerCase().replaceAll(' ', '-')}`}>
                    <CircleAlertIcon />
                    {status}
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#documentation" mix={navigationMenuTriggerStyle()}>
            Documentation
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
})

/** An arrow under the open panel's button, and panels that line up with the end of their button. */
export const NavigationMenuWithIndicator = clientEntry(import.meta.url, function NavigationMenuWithIndicator() {
  return () => (
    <NavigationMenu aria-label="Account" align="end">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Account</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul mix={[listStyles, narrowListStyles]}>
              <li>
                <NavigationMenuLink href="#profile">Profile</NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#plan">Plan and usage</NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Help</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul mix={[listStyles, narrowListStyles]}>
              <li>
                <NavigationMenuLink href="#guides">Guides</NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#contact">Contact us</NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuIndicator />
      </NavigationMenuList>
    </NavigationMenu>
  )
})

/** A vertical list opens its panels beside it. */
export const NavigationMenuVertical = clientEntry(import.meta.url, function NavigationMenuVertical() {
  return () => (
    <NavigationMenu aria-label="Settings" orientation="vertical">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="#general" active>
            General
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Payments</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul mix={[listStyles, narrowListStyles]}>
              <li>
                <NavigationMenuLink href="#bank-accounts">Bank accounts</NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#reminders">Reminders</NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
})
