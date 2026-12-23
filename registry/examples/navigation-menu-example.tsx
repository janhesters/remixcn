// RemixCN Navigation Menu examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { CircleAlertIcon, CircleCheckIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { navMenu } from '#remixcn/ui/navigation-menu.tsx'

// Each example is a client entry, so its panels run in the browser. Until
// then, and without JavaScript, a button opens its panel natively, a trigger
// on a link goes to its section's page, and every link works.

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
const sectionLinksStyles = css({ display: 'grid', gap: space(4) })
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
        <a href={href} mix={navMenu.link({ active })}>
          <div mix={entryStyles}>
            <strong>{title}</strong>
            <span>{children}</span>
          </div>
        </a>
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
  '--line-clamp': '2',
  WebkitLineClamp: 'var(--line-clamp)',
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
        <a href={href} mix={navMenu.link()}>
          <div mix={referenceEntryStyles}>
            <div mix={referenceTitleStyles}>{title}</div>
            <div mix={clampStyles}>{description}</div>
          </div>
        </a>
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

const hebrew: Labels = {
  label: 'בית',
  gettingStarted: 'התחלה',
  guides: [
    {
      title: 'הקדמה',
      href: '#introduction',
      description: 'רכיבים לשימוש חוזר שנבנו עם Tailwind CSS.',
    },
    { title: 'התקנה', href: '#installation', description: 'כיצד להתקין תלויות ולבנות את האפליקציה שלך.' },
    { title: 'טיפוגרפיה', href: '#typography', description: "סגנונות לכותרות, פסקאות, רשימות...וכו'" },
  ],
  components: 'רכיבים',
  componentLinks: [
    {
      title: 'דיאלוג התראה',
      href: '#alert-dialog',
      description: 'דיאלוג מודאלי שמפריע למשתמש עם תוכן חשוב ומצפה לתגובה.',
    },
    {
      title: 'כרטיס ריחוף',
      href: '#hover-card',
      description: 'למשתמשים רואים כדי להציג תצוגה מקדימה של תוכן זמין מאחורי קישור.',
    },
    {
      title: 'התקדמות',
      href: '#progress',
      description: 'מציג אינדיקטור המציג את התקדמות ההשלמה של משימה, בדרך כלל מוצג כסרגל התקדמות.',
    },
    { title: 'אזור גלילה', href: '#scroll-area', description: 'מפריד תוכן חזותית או סמנטית.' },
    {
      title: 'כרטיסיות',
      href: '#tabs',
      description: 'קבוצה של חלקי תוכן מרובדים—המכונים לוחות כרטיסיות—המוצגים אחד בכל פעם.',
    },
    {
      title: 'טולטיפ',
      href: '#tooltip',
      description: 'חלון קופץ המציג מידע הקשור לאלמנט כאשר האלמנט מקבל מיקוד מקלדת או כאשר העכבר מרחף מעליו.',
    },
  ],
  withIcon: 'עם אייקון',
  backlog: 'רשימת המתנה',
  toDo: 'לעשות',
  done: 'הושלם',
  docs: 'תיעוד',
  panels: {
    gettingStarted: 'תחילת עבודה בבית',
    components: 'רכיבים בבית',
    withIcon: 'עם אייקון בבית',
  },
}

/** The reference's menu, in the language its labels give. */
function ReferenceMenu(handle: Handle<{ labels: Labels }>) {
  return () => {
    let { labels: t } = handle.props
    return (
      <navMenu.Context>
        <nav aria-label={t.label} mix={navMenu.root()}>
          <ul mix={navMenu.list()}>
            <li>
              <button mix={navMenu.trigger({ value: 'getting-started' })}>{t.gettingStarted}</button>
              <navMenu.Portal>
                <div aria-label={t.panels?.gettingStarted} mix={navMenu.content({ value: 'getting-started' })}>
                  <ul mix={referenceListStyles}>
                    {t.guides.map((entry) => (
                      <ReferenceListItem key={entry.href} {...entry} />
                    ))}
                  </ul>
                </div>
              </navMenu.Portal>
            </li>
            <li mix={wideOnlyStyles}>
              <button mix={navMenu.trigger({ value: 'components' })}>{t.components}</button>
              <navMenu.Portal>
                <div aria-label={t.panels?.components} mix={navMenu.content({ value: 'components' })}>
                  <ul mix={componentGridStyles}>
                    {t.componentLinks.map((entry) => (
                      <ReferenceListItem key={entry.href} {...entry} />
                    ))}
                  </ul>
                </div>
              </navMenu.Portal>
            </li>
            <li>
              <button mix={navMenu.trigger({ value: 'with-icon' })}>{t.withIcon}</button>
              <navMenu.Portal>
                <div aria-label={t.panels?.withIcon} mix={navMenu.content({ value: 'with-icon' })}>
                  <ul mix={iconListStyles}>
                    <li>
                      <a href="#backlog" mix={[navMenu.link(), iconLinkStyles]}>
                        <CircleAlertIcon />
                        {t.backlog}
                      </a>
                      <a href="#to-do" mix={[navMenu.link(), iconLinkStyles]}>
                        <CircleDashedIcon />
                        {t.toDo}
                      </a>
                      <a href="#done" mix={[navMenu.link(), iconLinkStyles]}>
                        <CircleCheckIcon />
                        {t.done}
                      </a>
                    </li>
                  </ul>
                </div>
              </navMenu.Portal>
            </li>
            <li>
              <a href="#docs" mix={[navMenu.link(), navMenu.triggerStyle()]}>
                {t.docs}
              </a>
            </li>
          </ul>
          <div mix={navMenu.viewport()} />
        </nav>
      </navMenu.Context>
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
export const NavigationMenuRtl = clientEntry(
  import.meta.url,
  function NavigationMenuRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let labels = { ar: arabic, he: hebrew, en: english }

    return () => {
      let { language = 'ar' } = handle.props

      return (
        <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language}>
          <ReferenceMenu labels={labels[language]} />
        </div>
      )
    }
  },
)

/**
 * Buttons that show panels of links, and a link styled like them. The pointer
 * resting on a button opens its panel; once one is open, the next opens at once.
 */
export const NavigationMenuBasic = clientEntry(import.meta.url, function NavigationMenuBasic() {
  return () => (
    <navMenu.Context>
      <nav aria-label="Billing" mix={navMenu.root()}>
        <ul mix={navMenu.list()}>
          <li>
            <button mix={navMenu.trigger({ value: 'getting-started' })}>Getting started</button>
            <navMenu.Portal>
              <div mix={navMenu.content({ value: 'getting-started' })}>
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
              </div>
            </navMenu.Portal>
          </li>
          <li>
            <button mix={navMenu.trigger({ value: 'reports' })}>Reports</button>
            <navMenu.Portal>
              <div mix={navMenu.content({ value: 'reports' })}>
                <ul mix={gridStyles}>
                  {reports.map((report) => (
                    <ListItem key={report.title} title={report.title} href={report.href}>
                      {report.description}
                    </ListItem>
                  ))}
                </ul>
              </div>
            </navMenu.Portal>
          </li>
          <li>
            <button mix={navMenu.trigger({ value: 'with-icon' })}>With icon</button>
            <navMenu.Portal>
              <div mix={navMenu.content({ value: 'with-icon' })}>
                <ul mix={[listStyles, narrowListStyles]}>
                  {['Overdue', 'Due this week', 'Disputed'].map((status) => (
                    <li key={status}>
                      <a href={`#${status.toLowerCase().replaceAll(' ', '-')}`} mix={navMenu.link()}>
                        <CircleAlertIcon />
                        {status}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </navMenu.Portal>
          </li>
          <li>
            <a href="#documentation" mix={[navMenu.link(), navMenu.triggerStyle()]}>
              Documentation
            </a>
          </li>
        </ul>
        <div mix={navMenu.viewport()} />
      </nav>
    </navMenu.Context>
  )
})

/**
 * Triggers that are links to their sections: until the script runs, and
 * without JavaScript, a press goes there. Once it runs, a press shows the
 * section's panel, and a press that opens a new tab still goes there.
 */
export const NavigationMenuSectionLinks = clientEntry(import.meta.url, function NavigationMenuSectionLinks() {
  let sections = [
    {
      id: 'section-invoices',
      title: 'Invoices',
      links: [
        ['All invoices', '#section-invoices'],
        ['Drafts', '#drafts'],
      ],
    },
    {
      id: 'section-customers',
      title: 'Customers',
      links: [
        ['All customers', '#section-customers'],
        ['Late payers', '#late-payers'],
      ],
    },
  ]
  return () => (
    <div mix={sectionLinksStyles}>
      <navMenu.Context>
        <nav aria-label="Sections" mix={navMenu.root()}>
          <ul mix={navMenu.list()}>
            {sections.map(({ id, title, links }) => (
              <li key={id}>
                <a href={`#${id}`} mix={navMenu.trigger({ value: id })}>
                  {title}
                </a>
                <navMenu.Portal>
                  <div mix={navMenu.content({ value: id })}>
                    <ul mix={[listStyles, narrowListStyles]}>
                      {links.map(([text, href]) => (
                        <li key={href}>
                          <a href={href} mix={navMenu.link()}>
                            {text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </navMenu.Portal>
              </li>
            ))}
          </ul>
          <div mix={navMenu.viewport()} />
        </nav>
      </navMenu.Context>
      {sections.map(({ id, title }) => (
        <p key={id} id={id}>
          {title}: the section the button leads to.
        </p>
      ))}
    </div>
  )
})

/** An arrow under the open panel's button, and panels that line up with the end of their button. */
export const NavigationMenuWithIndicator = clientEntry(import.meta.url, function NavigationMenuWithIndicator() {
  return () => (
    <navMenu.Context align="end">
      <nav aria-label="Account" mix={navMenu.root()}>
        <ul mix={navMenu.list()}>
          <li>
            <button mix={navMenu.trigger({ value: 'account' })}>Account</button>
            <navMenu.Portal>
              <div mix={navMenu.content({ value: 'account' })}>
                <ul mix={[listStyles, narrowListStyles]}>
                  <li>
                    <a href="#profile" mix={navMenu.link()}>
                      Profile
                    </a>
                  </li>
                  <li>
                    <a href="#plan" mix={navMenu.link()}>
                      Plan and usage
                    </a>
                  </li>
                </ul>
              </div>
            </navMenu.Portal>
          </li>
          <li>
            <button mix={navMenu.trigger({ value: 'help' })}>Help</button>
            <navMenu.Portal>
              <div mix={navMenu.content({ value: 'help' })}>
                <ul mix={[listStyles, narrowListStyles]}>
                  <li>
                    <a href="#guides" mix={navMenu.link()}>
                      Guides
                    </a>
                  </li>
                  <li>
                    <a href="#contact" mix={navMenu.link()}>
                      Contact us
                    </a>
                  </li>
                </ul>
              </div>
            </navMenu.Portal>
          </li>
        </ul>
        <div mix={navMenu.indicator()} />
        <div mix={navMenu.viewport()} />
      </nav>
    </navMenu.Context>
  )
})

/** A vertical list opens its panels beside it. */
export const NavigationMenuVertical = clientEntry(import.meta.url, function NavigationMenuVertical() {
  return () => (
    <navMenu.Context orientation="vertical">
      <nav aria-label="Settings" mix={navMenu.root()}>
        <ul mix={navMenu.list()}>
          <li>
            <a href="#general" mix={navMenu.link({ active: true })}>
              General
            </a>
          </li>
          <li>
            <button mix={navMenu.trigger({ value: 'payments' })}>Payments</button>
            <navMenu.Portal>
              <div mix={navMenu.content({ value: 'payments' })}>
                <ul mix={[listStyles, narrowListStyles]}>
                  <li>
                    <a href="#bank-accounts" mix={navMenu.link()}>
                      Bank accounts
                    </a>
                  </li>
                  <li>
                    <a href="#reminders" mix={navMenu.link()}>
                      Reminders
                    </a>
                  </li>
                </ul>
              </div>
            </navMenu.Portal>
          </li>
        </ul>
        <div mix={navMenu.viewport()} />
      </nav>
    </navMenu.Context>
  )
})
