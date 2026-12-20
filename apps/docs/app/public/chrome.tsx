// The parts of every page that run in the browser, after shadcn/ui's site
// (MIT, Copyright (c) 2023 shadcn; SOURCES.md names the files): the header,
// which stays at the top while the page scrolls, with the links to the
// docs and the components, the search, GitHub and the theme button, and the
// navigation, as a sidebar beside the page on a wide screen and a Menu that
// covers the screen on a narrow one. Both list the same groups in the same
// order. The page's content is the server's, beside this entry, so its
// examples hydrate on their own. docs.css places the parts on the page.
import { clientEntry, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '../../../../registry/lib/icons.tsx'
import { pending } from '../../../../registry/lib/navigation.ts'
import { pageTheme } from '../../../../registry/lib/theme-keeper.ts'
import type { ThemeKeeper } from '../../../../registry/lib/theme-keeper.ts'
import { button } from '../../../../registry/ui/button.tsx'
import { onPopoverOpenChange, popover } from '../../../../registry/ui/popover.tsx'
import { separator } from '../../../../registry/ui/separator.tsx'
import { Sidebar, sidebar } from '../../../../registry/ui/sidebar.tsx'

import { requestAppAction } from './app-action.ts'
import { brandMark } from './brand-mark.ts'
import { isEligibleDocsHref } from './docs-nav.ts'
import { currentStates } from './nav-current.ts'
import { DocsSearch } from './search.tsx'
import type { SearchEntry } from './search.tsx'
import { nextScheme } from './theme-toggle.ts'

export interface NavItem {
  title: string
  href: string
  /** A file that isn't a page, such as llms.txt, which the browser opens itself, not Remix's runtime in place. */
  document?: boolean
  /** Marks a section's link, such as Components, which stays current on every page under it. */
  section?: boolean
}

/** Each group's links with the state they mark the page on screen with, as currentStates() gives them across the groups. */
function withStates(navigation: NavGroup[], current: string, after: NavItem[] = []) {
  let states = currentStates([...navigation.flatMap((group) => group.items), ...after], current)
  let next = 0
  let take = (items: NavItem[]) => items.map((item) => ({ ...item, state: states[next++] }))
  let groups = navigation.map((group) => ({ title: group.title, items: take(group.items) }))
  return { groups, after: take(after) }
}

export interface NavGroup {
  title: string
  items: NavItem[]
}

export interface DocsChromeProps {
  /** The URL of the page on screen, which the navigation marks as the current page. */
  current: string
  /** The groups of the sidebar and the Menu, in order. */
  navigation: NavGroup[]
  /** The header's links, such as Home, Docs and Components. A narrow screen lists them first in the Menu instead. */
  links: NavItem[]
  /** The site's name and the home page it links, which the header shows first, beside the mark. */
  brand: { name: string; href: string }
  search: SearchEntry[]
  /** The URL of the search's article index. */
  searchIndex: string
  repository: string
  /** Whether the sidebar shows beside the page on a wide screen (defaults to `true`). A landing page leaves it out. */
  sidebar?: boolean
  /**
   * An app's one project action at the header's end, such as the Create
   * editor's Get Code. A press sends the app a `docs:app-action` event, and
   * docs.css shows it once this header runs and the app marks itself ready
   * with `data-docs-app-ready`.
   */
  action?: { name: string; label: string }
}

/** Where the sidebar shows beside the page, and the Menu button hides. */
const wideQuery = '(width >= 64rem)'

function isEligibleChromeLink(item: NavItem, base: string) {
  if (item.document) return false
  let origin = typeof location !== 'undefined' ? location.href : 'https://remixcn.com/'
  return isEligibleDocsHref(item.href, origin, base)
}

/** Whether a click on a link opens it in this tab, as Remix's runtime then does in place. */
function opensHere(event: MouseEvent) {
  let link = event.target instanceof Element ? event.target.closest('a[href]') : null
  return (
    link instanceof HTMLAnchorElement &&
    !event.defaultPrevented &&
    event.button === 0 &&
    !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) &&
    (link.target === '' || link.target === '_self')
  )
}

/** The approved mark in one colour, the link's own, so it follows the theme; the link's text names it. */
function BrandMark() {
  let { size, viewBox, letter, letterTransform, cuts, cutWidth } = brandMark
  return () => (
    <svg viewBox={viewBox} aria-hidden="true" focusable="false" data-docs-brand-mark="">
      <defs>
        <mask id="docs-brand-mark-cut">
          <rect width={size} height={size} fill="#fff" />
          <path d={cuts} stroke="#000" stroke-width={cutWidth} stroke-linecap="round" />
        </mask>
      </defs>
      <g mask="url(#docs-brand-mark-cut)">
        <path transform={letterTransform} fill="currentColor" fill-rule="evenodd" d={letter} />
      </g>
    </svg>
  )
}

function ThemeIcon() {
  return () => (
    <Icon>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
    </Icon>
  )
}

/**
 * One button that flips the page between light and dark, named by what it
 * does. It shows once it runs, since only a script can apply a theme.
 */
function ThemeToggle(handle: Handle) {
  let keeper: ThemeKeeper | undefined
  let deviceDark = false
  let starting = false

  return () => {
    if (!starting && typeof document !== 'undefined') {
      starting = true
      handle.queueTask(() => {
        let device = window.matchMedia('(prefers-color-scheme: dark)')
        deviceDark = device.matches
        device.addEventListener(
          'change',
          (event) => {
            deviceDark = event.matches
            void handle.update()
          },
          { signal: handle.signal },
        )
        keeper = pageTheme()
        keeper.addEventListener('change', () => void handle.update(), { signal: handle.signal })
        void handle.update()
      })
    }

    let next = keeper ? nextScheme(keeper.choice, deviceDark) : undefined

    return (
      <button
        disabled={next === undefined}
        aria-label={next ? `Switch to ${next} theme` : 'Switch theme'}
        data-docs-theme-toggle=""
        mix={[
          button({ variant: 'ghost', size: 'icon-sm' }),
          on('click', () => {
            if (next) keeper?.set(next)
          }),
        ]}
      >
        <ThemeIcon />
      </button>
    )
  }
}

/**
 * The app's project action, such as Get Code, which asks the app to run it.
 * The server renders it disabled, and it turns on once this entry listens, so
 * a press always reaches the app; docs.css shows it only once the app runs too.
 */
function AppAction(handle: Handle<{ name: string; label: string }>) {
  let ready = false
  let starting = false

  return () => {
    let { name, label } = handle.props
    if (!starting && typeof document !== 'undefined') {
      starting = true
      handle.queueTask(() => {
        ready = true
        void handle.update()
      })
    }

    return (
      <button
        aria-haspopup="dialog"
        disabled={!ready}
        data-docs-app-action={name}
        data-docs-app-action-ready={ready ? '' : undefined}
        mix={[
          button({ size: 'sm' }),
          on('click', (event) => {
            if (event.defaultPrevented) return
            if (requestAppAction(event.currentTarget, name)) event.preventDefault()
          }),
        ]}
      >
        {label}
      </button>
    )
  }
}

/** Two lines that turn into a cross while the Menu is open. */
function MenuIcon() {
  return () => (
    <span data-docs-menu-icon="" aria-hidden="true">
      <span />
      <span />
    </span>
  )
}

/**
 * The narrow screen's navigation: a Menu button that opens a popover under
 * the header, as wide and tall as the rest of the screen. It lists the
 * header's links, then the navigation's groups. Escape, the button and a
 * link close it, and focus returns to the button. Without scripting, the
 * browser opens it natively and its links open pages.
 */
function DocsMenu(
  handle: Handle<
    Pick<DocsChromeProps, 'current' | 'navigation' | 'links'> & {
      base: string
      header: () => HTMLElement | null
      /** Receives the Menu's button, where the search gives focus back once it closes the Menu. */
      onTrigger: (node: HTMLElement) => void
      open: boolean
      onOpenChange: (open: boolean) => void
    }
  >,
) {
  let content: HTMLElement | null = null
  let starting = false

  let setOpen = (next: boolean) => {
    if (handle.props.open !== next) handle.props.onOpenChange(next)
  }

  return () => {
    if (!starting && typeof document !== 'undefined') {
      starting = true
      handle.queueTask(() => {
        let wide = window.matchMedia(wideQuery)
        // A Menu the browser opened before the script ran stays open on a narrow
        // screen. A wide one shows the sidebar instead, so it closes there and
        // keeps the page free of its panel, focus scope and scroll lock.
        if (content?.matches(':popover-open')) {
          if (wide.matches) content.hidePopover()
          else setOpen(true)
        }
        wide.addEventListener(
          'change',
          (event) => {
            if (event.matches) setOpen(false)
          },
          { signal: handle.signal },
        )
      })
    }

    let { current, navigation, links, base, header, open } = handle.props
    // The groups come first, so Components in Sections is the index's current page, as in the sidebar.
    let marked = withStates(navigation, current, links)

    return (
      <popover.Context id="docs-menu" open={open} modal>
        <button
          data-docs-menu-trigger=""
          mix={[button({ variant: 'ghost' }), popover.trigger(), ref((node) => handle.props.onTrigger(node))]}
        >
          <MenuIcon />
          Menu
        </button>
        <popover.Portal>
          <div
            data-docs-menu=""
            mix={[
              popover.content({
                anchor: () => header() ?? { x: 0, y: 0 },
                side: 'bottom',
                align: 'start',
                sideOffset: 0,
                collisionPadding: 0,
                collisionAvoidance: { side: 'none', align: 'none' },
              }),
              ref((node) => (content = node)),
              onPopoverOpenChange((event) => {
                if (event.target !== event.currentTarget) return
                // A wide screen shows the sidebar instead, so a Menu the browser opened before the script ran stays closed there.
                if (event.open && window.matchMedia(wideQuery).matches) event.preventDefault()
                else setOpen(event.open)
              }),
              on('click', (event) => {
                if (opensHere(event)) setOpen(false)
              }),
            ]}
          >
            <nav aria-label="Docs" data-docs-menu-nav="">
              <section aria-labelledby="docs-menu-title">
                <h2 data-docs-menu-label="" mix={popover.title()}>
                  Menu
                </h2>
                <ul>
                  {marked.after.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        aria-current={link.state}
                        data-rmx-prefetch={isEligibleChromeLink(link, base) ? 'intent' : undefined}
                      >
                        {link.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
              {marked.groups.map((group, index) => (
                <section key={group.title} aria-labelledby={`docs-menu-group-${index}`}>
                  <h2 id={`docs-menu-group-${index}`} data-docs-menu-label="">
                    {group.title}
                  </h2>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          aria-current={item.state}
                          data-rmx-document={item.document ? '' : undefined}
                          data-rmx-prefetch={isEligibleChromeLink(item, base) ? 'intent' : undefined}
                        >
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </nav>
          </div>
        </popover.Portal>
      </popover.Context>
    )
  }
}

/**
 * Scrolls the sidebar, not the page, so the current page's link shows in its
 * middle, unless it shows already. Returns false while the sidebar is hidden.
 */
function revealCurrent(container: HTMLElement, active: Element | undefined) {
  if (!active || container.clientHeight === 0) return false
  let box = container.getBoundingClientRect()
  let item = active.getBoundingClientRect()
  if (item.top < box.top || item.bottom > box.bottom) {
    container.scrollTop += item.top - box.top - (container.clientHeight - item.height) / 2
  }
  return true
}

/** The wide screen's navigation, beside the page. It opens scrolled to the current page. */
function DocsSidebar(handle: Handle<Pick<DocsChromeProps, 'current' | 'navigation'> & { base: string }>) {
  let container: HTMLElement | null = null
  /** Each link the sidebar renders, by its group and address, as its ref registers it. */
  let links = new Map<string, Element>()
  /** The key of the link the sidebar marks as the current page, in `links`. */
  let currentKey: string | undefined
  let revealed: string | undefined
  let watching = false

  let reveal = () => {
    let active = currentKey === undefined ? undefined : links.get(currentKey)
    if (container && revealed !== handle.props.current && revealCurrent(container, active))
      revealed = handle.props.current
  }

  return () => {
    let { current, navigation, base } = handle.props
    if (typeof document !== 'undefined' && revealed !== current) {
      handle.queueTask(() => {
        reveal()
        if (watching) return
        watching = true
        // A sidebar that was hidden shows once the window is wide enough.
        window.matchMedia(wideQuery).addEventListener('change', reveal, { signal: handle.signal })
      })
    }

    let { groups } = withStates(navigation, current)
    currentKey = undefined
    groups.forEach((group, index) => {
      for (let item of group.items) if (item.state === 'page') currentKey = `${index} ${item.href}`
    })

    return (
      <Sidebar collapsible="none" data-docs-sidebar="">
        <div data-docs-sidebar-content="" mix={[sidebar.content(), ref((node) => (container = node))]}>
          <nav id="docs-navigation" aria-label="Docs" tabIndex={-1}>
            {groups.map((group, index) => (
              <div key={group.title} mix={sidebar.group()}>
                <div id={`docs-nav-${index}`} mix={sidebar.groupLabel()}>
                  {group.title}
                </div>
                <div mix={sidebar.groupContent()}>
                  <ul aria-labelledby={`docs-nav-${index}`} mix={sidebar.menu()}>
                    {group.items.map((item) => {
                      let eligible = isEligibleChromeLink(item, base)
                      let buttonLook = sidebar.menuButton({ isActive: item.state !== undefined })
                      let key = `${index} ${item.href}`
                      let register = ref((node, signal) => {
                        links.set(key, node)
                        signal.addEventListener('abort', () => {
                          if (links.get(key) === node) links.delete(key)
                        })
                      })
                      return (
                        <li key={item.href} mix={sidebar.menuItem()}>
                          <a
                            href={item.href}
                            aria-current={item.state}
                            data-rmx-document={item.document ? '' : undefined}
                            data-rmx-prefetch={eligible ? 'intent' : undefined}
                            mix={eligible ? [buttonLook, pending(), register] : [buttonLook, register]}
                          >
                            {item.title}
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </div>
            ))}
          </nav>
        </div>
      </Sidebar>
    )
  }
}

export const DocsChrome = clientEntry(import.meta.url, function DocsChrome(handle: Handle<DocsChromeProps>) {
  let header: HTMLElement | null = null
  let menuTrigger: HTMLElement | null = null
  let menuOpen = false

  let setMenuOpen = (next: boolean) => {
    menuOpen = next
    void handle.update()
  }

  // The link that had focus in the Menu hides with it, so the search returns
  // focus to the Menu's button.
  let closeMenuForSearch = () => {
    if (!menuOpen) return null
    setMenuOpen(false)
    return menuTrigger
  }

  return () => {
    let {
      current,
      navigation,
      links,
      brand,
      repository,
      search,
      searchIndex,
      sidebar: hasSidebar = true,
      action,
    } = handle.props

    return (
      <sidebar.Context keyboardShortcut={false}>
        <div data-docs-chrome="" mix={sidebar.wrapper()}>
          <header data-docs-header="" mix={ref((node) => (header = node))}>
            <DocsMenu
              current={current}
              navigation={navigation}
              links={links}
              base={brand.href}
              header={() => header}
              onTrigger={(node) => (menuTrigger = node)}
              open={menuOpen}
              onOpenChange={setMenuOpen}
            />
            <a
              href={brand.href}
              data-docs-brand=""
              data-rmx-prefetch={
                isEligibleChromeLink({ title: brand.name, href: brand.href }, brand.href) ? 'intent' : undefined
              }
              mix={button({ variant: 'ghost', size: 'sm' })}
            >
              <BrandMark />
              <span data-docs-brand-name="">{brand.name}</span>
            </a>
            <nav aria-label="Main" data-docs-main-nav="">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={link.href === current ? 'page' : undefined}
                  data-rmx-prefetch={isEligibleChromeLink(link, brand.href) ? 'intent' : undefined}
                  mix={button({ variant: 'ghost', size: 'sm' })}
                >
                  {link.title}
                </a>
              ))}
            </nav>
            <div data-docs-header-end="">
              {/* The open Menu keeps the rest of the page inert, the search too, so it closes first. */}
              <DocsSearch entries={search} index={searchIndex} onOpen={closeMenuForSearch} />
              <div role="none" data-docs-search-separator="" mix={separator({ orientation: 'vertical' })} />
              <a href={repository} mix={button({ variant: 'ghost', size: 'sm' })}>
                GitHub
              </a>
              <div role="none" data-docs-theme-separator="" mix={separator({ orientation: 'vertical' })} />
              <ThemeToggle />
              {action ? (
                <>
                  <div role="none" data-docs-action-separator="" mix={separator({ orientation: 'vertical' })} />
                  <AppAction name={action.name} label={action.label} />
                </>
              ) : null}
            </div>
          </header>
          {hasSidebar ? <DocsSidebar current={current} navigation={navigation} base={brand.href} /> : null}
        </div>
      </sidebar.Context>
    )
  }
})
