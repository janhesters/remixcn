// RemixCN Breadcrumb examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { ChevronDownIcon, EllipsisIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'

import { breadcrumb } from '#remixcn/ui/breadcrumb.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { menu } from '#remixcn/ui/dropdown-menu.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

export function DotIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </Icon>
  )
}

// shadcn's trigger: a bare button with its text and a 14px chevron, gap-1.
const menuTriggerStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: space(1),
  padding: 0,
  border: 0,
  background: 'none',
  color: 'inherit',
  font: 'inherit',
  cursor: 'default',
  '& svg': { width: space(3.5), height: space(3.5) },
})

/** The menu's three destinations, which a docs site would link to. */
function MenuItems(handle: Handle<{ labels?: [string, string, string] }>) {
  return () => {
    let [documentation, themes, github] = handle.props.labels ?? ['Documentation', 'Themes', 'GitHub']
    return (
      <div mix={menu.group()}>
        <button mix={menu.item()}>{documentation}</button>
        <button mix={menu.item()}>{themes}</button>
        <button mix={menu.item()}>{github}</button>
      </div>
    )
  }
}

/**
 * The trail with its middle levels in a menu behind an ellipsis button. The
 * menu runs in the browser, so this example is a client entry.
 */
export const BreadcrumbDemo = clientEntry(import.meta.url, function BreadcrumbDemo() {
  return () => (
    <nav aria-label="breadcrumb">
      <ol mix={breadcrumb()}>
        <li>
          <a href="#home" mix={breadcrumb.link()}>
            Home
          </a>
        </li>
        <li mix={breadcrumb.separator()} />
        <li>
          <menu.Context>
            <button aria-label="Toggle menu" mix={[button({ variant: 'ghost', size: 'icon-sm' }), menu.trigger()]}>
              <span mix={breadcrumb.ellipsis()}>
                <EllipsisIcon />
              </span>
            </button>
            <div mix={menu.content({ align: 'start' })}>
              <MenuItems />
            </div>
          </menu.Context>
        </li>
        <li mix={breadcrumb.separator()} />
        <li>
          <a href="#components" mix={breadcrumb.link()}>
            Components
          </a>
        </li>
        <li mix={breadcrumb.separator()} />
        <li>
          <span aria-current="page" mix={breadcrumb.page()}>
            Breadcrumb
          </span>
        </li>
      </ol>
    </nav>
  )
})

/** Native links, chevrons between them, and the current page last. */
export function BreadcrumbBasic() {
  return () => (
    <nav aria-label="breadcrumb">
      <ol mix={breadcrumb()}>
        <li>
          <a href="#home" mix={breadcrumb.link()}>
            Home
          </a>
        </li>
        <li mix={breadcrumb.separator()} />
        <li>
          <a href="#components" mix={breadcrumb.link()}>
            Components
          </a>
        </li>
        <li mix={breadcrumb.separator()} />
        <li>
          <span aria-current="page" mix={breadcrumb.page()}>
            Breadcrumb
          </span>
        </li>
      </ol>
    </nav>
  )
}

/** Your own separator as the separator's children, such as a dot. */
export function BreadcrumbCustomSeparator() {
  return () => (
    <nav aria-label="breadcrumb">
      <ol mix={breadcrumb()}>
        <li>
          <a href="#home" mix={breadcrumb.link()}>
            Home
          </a>
        </li>
        <li mix={breadcrumb.separator()}>
          <DotIcon />
        </li>
        <li>
          <a href="#components" mix={breadcrumb.link()}>
            Components
          </a>
        </li>
        <li mix={breadcrumb.separator()}>
          <DotIcon />
        </li>
        <li>
          <span aria-current="page" mix={breadcrumb.page()}>
            Breadcrumb
          </span>
        </li>
      </ol>
    </nav>
  )
}

/** A level that opens a menu of its siblings. The menu runs in the browser, so this example is a client entry. */
export const BreadcrumbDropdown = clientEntry(import.meta.url, function BreadcrumbDropdown() {
  return () => (
    <nav aria-label="breadcrumb">
      <ol mix={breadcrumb()}>
        <li>
          <a href="#home" mix={breadcrumb.link()}>
            Home
          </a>
        </li>
        <li mix={breadcrumb.separator()}>
          <DotIcon />
        </li>
        <li>
          <menu.Context>
            <button mix={[menuTriggerStyles, menu.trigger()]}>
              Components
              <ChevronDownIcon data-icon="inline-end" />
            </button>
            <div mix={menu.content({ align: 'start' })}>
              <MenuItems />
            </div>
          </menu.Context>
        </li>
        <li mix={breadcrumb.separator()}>
          <DotIcon />
        </li>
        <li>
          <span aria-current="page" mix={breadcrumb.page()}>
            Breadcrumb
          </span>
        </li>
      </ol>
    </nav>
  )
})

const levels = [
  { label: 'Home', href: '#home' },
  { label: 'Docs', href: '#docs' },
  { label: 'Components', href: '#components' },
]

// The 24px button takes the dots' 20px in the row, as shadcn's do. Its edges
// reach 2px into the 6px gaps around it, where nothing else takes a press, so
// it may be wider than its <li>.
const ellipsisButtonStyles = css({ margin: space(-0.5), maxWidth: 'none' })

/**
 * Collapses the middle levels behind a button that names what it does. It
 * shows them in place, and moves focus to the first one it revealed.
 */
export const BreadcrumbCollapsed = clientEntry(import.meta.url, function BreadcrumbCollapsed(handle: Handle) {
  let expanded = false
  let firstRevealed: HTMLAnchorElement | undefined

  return () => {
    let hidden = levels.slice(1, -1)

    return (
      <nav aria-label="breadcrumb">
        <ol mix={breadcrumb()}>
          <li>
            <a href={levels[0].href} mix={breadcrumb.link()}>
              {levels[0].label}
            </a>
          </li>
          <li mix={breadcrumb.separator()} />
          {expanded ? (
            hidden.map((level, index) => [
              <li key={level.href}>
                <a
                  href={level.href}
                  mix={[breadcrumb.link(), index === 0 ? ref((element) => (firstRevealed = element)) : undefined]}
                >
                  {level.label}
                </a>
              </li>,
              <li key={`${level.href}-separator`} mix={breadcrumb.separator()} />,
            ])
          ) : (
            <>
              <li>
                <button
                  type="button"
                  aria-label={hidden.length === 1 ? 'Show 1 hidden level' : `Show ${hidden.length} hidden levels`}
                  mix={[
                    button({ variant: 'ghost', size: 'icon-xs' }),
                    ellipsisButtonStyles,
                    on('click', async () => {
                      expanded = true
                      await handle.update()
                      firstRevealed?.focus()
                    }),
                  ]}
                >
                  <span mix={breadcrumb.ellipsis()}>
                    <EllipsisIcon />
                  </span>
                </button>
              </li>
              <li mix={breadcrumb.separator()} />
            </>
          )}
          <li>
            <a href={levels[levels.length - 1].href} mix={breadcrumb.link()}>
              {levels[levels.length - 1].label}
            </a>
          </li>
          <li mix={breadcrumb.separator()} />
          <li>
            <span aria-current="page" mix={breadcrumb.page()}>
              Breadcrumb
            </span>
          </li>
        </ol>
      </nav>
    )
  }
})

/**
 * breadcrumb.link() gives any element the link look, where shadcn passes a
 * router's Link to render. In Remix, a native link is the router's link, so
 * these are plain anchors.
 */
export function BreadcrumbWithLinkVariants() {
  return () => (
    <nav aria-label="breadcrumb">
      <ol mix={breadcrumb()}>
        <li>
          <a href="#link-component" mix={breadcrumb.link()}>
            Home
          </a>
        </li>
        <li mix={breadcrumb.separator()} />
        <li>
          <a href="#link-component" mix={breadcrumb.link()}>
            Components
          </a>
        </li>
        <li mix={breadcrumb.separator()} />
        <li>
          <span aria-current="page" mix={breadcrumb.page()}>
            Breadcrumb
          </span>
        </li>
      </ol>
    </nav>
  )
}

/** The dropdown trail in Arabic, right to left. The menu opens at the trigger's start edge. */
export const BreadcrumbRtl = clientEntry(
  import.meta.url,
  function BreadcrumbRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: {
        breadcrumb: 'مسار التنقل',
        documentation: 'التوثيق',
        themes: 'السمات',
        github: 'جيت هاب',
        home: 'الرئيسية',
        components: 'المكونات',
      },
      he: {
        breadcrumb: 'פירורי לחם',
        documentation: 'תיעוד',
        themes: 'ערכות נושא',
        github: 'גיטהאב',
        home: 'בית',
        components: 'רכיבים',
      },
      en: {
        breadcrumb: 'Breadcrumb',
        documentation: 'Documentation',
        themes: 'Themes',
        github: 'GitHub',
        home: 'Home',
        components: 'Components',
      },
    }

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]

      return (
        <nav dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} aria-label={text.breadcrumb}>
          <ol mix={breadcrumb()}>
            <li>
              <a href="#home" mix={breadcrumb.link()}>
                {text.home}
              </a>
            </li>
            <li mix={breadcrumb.separator()}>
              <DotIcon />
            </li>
            <li>
              <menu.Context>
                <button mix={[menuTriggerStyles, menu.trigger()]}>
                  {text.components}
                  <ChevronDownIcon data-icon="inline-end" />
                </button>
                <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={menu.content({ align: 'start' })}>
                  <MenuItems labels={[text.documentation, text.themes, text.github]} />
                </div>
              </menu.Context>
            </li>
            <li mix={breadcrumb.separator()}>
              <DotIcon />
            </li>
            <li>
              <span aria-current="page" mix={breadcrumb.page()}>
                {text.breadcrumb}
              </span>
            </li>
          </ol>
        </nav>
      )
    }
  },
)
