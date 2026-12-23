// RemixCN Tabs examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { card } from '#remixcn/ui/card.tsx'
import { tabs } from '#remixcn/ui/tabs.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const panelBox = css({
  padding: space(6),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-lg)',
  color: 'var(--muted-foreground)',
})

export function WindowIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3.5 5.5h17v13h-17ZM3.5 9h17" />
    </Icon>
  )
}

export function CodeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M8.5 7 3.5 12l5 5M15.5 7l5 5-5 5" />
    </Icon>
  )
}

export function HomeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M4 10.5 12 4l8 6.5V20h-5.5v-5.5h-5V20H4Z" />
    </Icon>
  )
}

export function SearchIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15 15 5 5" />
    </Icon>
  )
}

export function SettingsIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="8" cy="17" r="2" />
    </Icon>
  )
}

interface Section {
  value: string
  label: string
  title: string
  description: string
  content: string
}

const sections: Section[] = [
  {
    value: 'overview',
    label: 'Overview',
    title: 'Overview',
    description: 'View your key metrics and recent project activity. Track progress across all your active projects.',
    content: 'You have 12 active projects and 3 pending tasks.',
  },
  {
    value: 'analytics',
    label: 'Analytics',
    title: 'Analytics',
    description: 'Track performance and user engagement metrics. Monitor trends and identify growth opportunities.',
    content: 'Page views are up 25% compared to last month.',
  },
  {
    value: 'reports',
    label: 'Reports',
    title: 'Reports',
    description: 'Generate and download your detailed reports. Export data in multiple formats for analysis.',
    content: 'You have 5 reports ready and available to export.',
  },
  {
    value: 'settings',
    label: 'Settings',
    title: 'Settings',
    description: 'Manage your account preferences and options. Customize your experience to fit your needs.',
    content: 'Configure notifications, security, and themes.',
  },
]

const arabicSections: Section[] = [
  {
    value: 'overview',
    label: 'نظرة عامة',
    title: 'نظرة عامة',
    description: 'عرض مقاييسك الرئيسية وأنشطة المشروع الأخيرة. تتبع التقدم عبر جميع مشاريعك النشطة.',
    content: 'لديك ١٢ مشروعًا نشطًا و٣ مهام معلقة.',
  },
  {
    value: 'analytics',
    label: 'التحليلات',
    title: 'التحليلات',
    description: 'تتبع مقاييس الأداء ومشاركة المستخدمين. راقب الاتجاهات وحدد فرص النمو.',
    content: 'زادت مشاهدات الصفحة بنسبة ٢٥٪ مقارنة بالشهر الماضي.',
  },
  {
    value: 'reports',
    label: 'التقارير',
    title: 'التقارير',
    description: 'إنشاء وتنزيل تقاريرك التفصيلية. تصدير البيانات بتنسيقات متعددة للتحليل.',
    content: 'لديك ٥ تقارير جاهزة ومتاحة للتصدير.',
  },
  {
    value: 'settings',
    label: 'الإعدادات',
    title: 'الإعدادات',
    description: 'إدارة تفضيلات حسابك وخياراته. تخصيص تجربتك لتناسب احتياجاتك.',
    content: 'تكوين الإشعارات والأمان والسمات.',
  },
]

const hebrewSections: Section[] = [
  {
    value: 'overview',
    label: 'סקירה כללית',
    title: 'סקירה כללית',
    description: 'הצג את המדדים העיקריים שלך ופעילות הפרויקט האחרונה. עקוב אחר התקדמות בכל הפרויקטים הפעילים שלך.',
    content: 'יש לך 12 פרויקטים פעילים ו-3 משימות ממתינות.',
  },
  {
    value: 'analytics',
    label: 'אנליטיקה',
    title: 'אנליטיקה',
    description: 'עקוב אחר ביצועים ומדדי מעורבות משתמשים. עקוב אחר מגמות וזהה הזדמנויות צמיחה.',
    content: 'צפיות בדף עלו ב-25% בהשוואה לחודש שעבר.',
  },
  {
    value: 'reports',
    label: 'דוחות',
    title: 'דוחות',
    description: 'צור והורד את הדוחות המפורטים שלך. ייצא נתונים בפורמטים מרובים לניתוח.',
    content: 'יש לך 5 דוחות מוכנים וזמינים לייצוא.',
  },
  {
    value: 'settings',
    label: 'הגדרות',
    title: 'הגדרות',
    description: 'נהל את העדפות החשבון והאפשרויות שלך. התאם אישית את החוויה שלך כך שתתאים לצרכים שלך.',
    content: 'הגדר התראות, אבטחה וערכות נושא.',
  },
]

const demoWidth = css({ width: '100%', maxWidth: '25rem' })
const rtlWidth = css({ width: '100%', maxWidth: '24rem' })
const cardText = css({
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})

function SectionTabs(handle: Handle<{ sections: Section[]; label: string; dir?: 'ltr' | 'rtl'; lang?: string }>) {
  return () => {
    let { sections, label, dir, lang } = handle.props
    return (
      <tabs.Context defaultValue="overview">
        <div dir={dir} lang={lang} mix={[tabs.root(), dir ? rtlWidth : demoWidth]}>
          <div aria-label={label} mix={tabs.list()}>
            {sections.map((section) => (
              <button key={section.value} mix={tabs.tab({ value: section.value })}>
                {section.label}
              </button>
            ))}
          </div>
          {sections.map((section) => (
            <div key={section.value} mix={tabs.panel({ value: section.value })}>
              <div mix={card()}>
                <div mix={card.header()}>
                  <div mix={card.title()}>{section.title}</div>
                  <div mix={card.description()}>{section.description}</div>
                </div>
                <div mix={[card.content(), cardText]}>{section.content}</div>
              </div>
            </div>
          ))}
        </div>
      </tabs.Context>
    )
  }
}

/** Four tabs, each with a card of its own below the list. */
export const TabsDemo = clientEntry(import.meta.url, function TabsDemo() {
  return () => <SectionTabs sections={sections} label="Project" />
})

/** The line variant underlines the selected tab. */
export const TabsLine = clientEntry(import.meta.url, function TabsLine() {
  return () => (
    <tabs.Context defaultValue="overview">
      <div mix={tabs.root()}>
        <div aria-label="Project" mix={tabs.list({ variant: 'line' })}>
          <button mix={tabs.tab({ value: 'overview' })}>Overview</button>
          <button mix={tabs.tab({ value: 'analytics' })}>Analytics</button>
          <button mix={tabs.tab({ value: 'reports' })}>Reports</button>
        </div>
      </div>
    </tabs.Context>
  )
})

/** Tabs in a column. Up and down move between them. */
export const TabsVertical = clientEntry(import.meta.url, function TabsVertical() {
  return () => (
    <tabs.Context defaultValue="account" orientation="vertical">
      <div mix={tabs.root()}>
        <div aria-label="Settings" mix={tabs.list()}>
          <button mix={tabs.tab({ value: 'account' })}>Account</button>
          <button mix={tabs.tab({ value: 'password' })}>Password</button>
          <button mix={tabs.tab({ value: 'notifications' })}>Notifications</button>
        </div>
      </div>
    </tabs.Context>
  )
})

/** A disabled tab can't be selected. The arrow keys still reach it, so its name can be read. */
export const TabsDisabled = clientEntry(import.meta.url, function TabsDisabled() {
  return () => (
    <tabs.Context defaultValue="home">
      <div mix={tabs.root()}>
        <div aria-label="Pages" mix={tabs.list()}>
          <button mix={tabs.tab({ value: 'home' })}>Home</button>
          <button disabled mix={tabs.tab({ value: 'settings' })}>
            Disabled
          </button>
        </div>
      </div>
    </tabs.Context>
  )
})

/** Icons before the labels. */
export const TabsWithIcons = clientEntry(import.meta.url, function TabsWithIcons() {
  return () => (
    <tabs.Context defaultValue="preview">
      <div mix={tabs.root()}>
        <div aria-label="View" mix={tabs.list()}>
          <button mix={tabs.tab({ value: 'preview' })}>
            <WindowIcon />
            Preview
          </button>
          <button mix={tabs.tab({ value: 'code' })}>
            <CodeIcon />
            Code
          </button>
        </div>
      </div>
    </tabs.Context>
  )
})

/** The demo in Arabic, right to left: the arrow keys follow the text's direction. */
export const TabsRtl = clientEntry(
  import.meta.url,
  function TabsRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: { label: 'المشروع', sections: arabicSections },
      he: { label: 'פרויקט', sections: hebrewSections },
      en: { label: 'Project', sections },
    }

    return () => {
      let { language = 'ar' } = handle.props

      return <SectionTabs {...translations[language]} dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} />
    }
  },
)

/** Icon-only tabs, each named with aria-label. */
export const TabsIconOnly = clientEntry(import.meta.url, function TabsIconOnly() {
  return () => (
    <tabs.Context defaultValue="home">
      <div mix={tabs.root()}>
        <div aria-label="Navigation" mix={tabs.list()}>
          <button aria-label="Home" mix={tabs.tab({ value: 'home' })}>
            <HomeIcon />
          </button>
          <button aria-label="Search" mix={tabs.tab({ value: 'search' })}>
            <SearchIcon />
          </button>
          <button aria-label="Settings" mix={tabs.tab({ value: 'settings' })}>
            <SettingsIcon />
          </button>
        </div>
      </div>
    </tabs.Context>
  )
})

/**
 * Selects a tab as soon as the arrow keys reach it. The default waits for
 * Enter or Space, which suits panels that take a while to show.
 */
export const TabsAutomatic = clientEntry(import.meta.url, function TabsAutomatic() {
  return () => (
    <tabs.Context defaultValue="open">
      <div mix={tabs.root()}>
        <div aria-label="Invoice status" mix={tabs.list({ activateOnFocus: true })}>
          <button mix={tabs.tab({ value: 'open' })}>Open</button>
          <button mix={tabs.tab({ value: 'paid' })}>Paid</button>
          <button mix={tabs.tab({ value: 'overdue' })}>Overdue</button>
        </div>
        <div mix={panelBox}>
          <p mix={tabs.panel({ value: 'open' })}>12 open invoices, 4,830.00 EUR in total.</p>
          <p mix={tabs.panel({ value: 'paid' })}>38 invoices paid this month.</p>
          <p mix={tabs.panel({ value: 'overdue' })}>3 invoices are overdue.</p>
        </div>
      </div>
    </tabs.Context>
  )
})
