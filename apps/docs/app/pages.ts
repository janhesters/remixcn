// Every page of the site, and the navigation, breadcrumbs, search and
// previous and next links the layout builds from them.
import { page as accessibility } from './content/accessibility.tsx'
import { aiElementPages, page as aiElements } from './content/ai-elements.tsx'
import { blockCategoryPages, page as blocks } from './content/blocks.tsx'
import { page as browserSupport } from './content/browser-support.tsx'
import { page as cli } from './content/cli.tsx'
import { componentPages, page as components } from './content/components.tsx'
import { page as contributing } from './content/contributing.tsx'
import { page as home } from './content/home.tsx'
import { page as installation } from './content/installation.tsx'
import { page as introduction } from './content/introduction.tsx'
import { page as licenses } from './content/licenses.tsx'
import { page as mcp } from './content/mcp.tsx'
import { page as registryExamples } from './content/registry-examples.tsx'
import { page as registryFaq } from './content/registry-faq.tsx'
import { page as registry } from './content/registry.tsx'
import { page as remixComponents } from './content/remix-components.tsx'
import { page as rtl } from './content/rtl.tsx'
import { page as theming } from './content/theming.tsx'
import { installCommand } from './install.ts'
import type { DocsPage } from './page.ts'
import type { NavGroup, NavItem } from './public/chrome.tsx'
import type { SearchEntry } from './public/search-match.ts'
import { href } from './site.ts'
import type { Crumb } from './ui.tsx'

export const pages: DocsPage[] = [
  home,
  introduction,
  installation,
  theming,
  rtl,
  remixComponents,
  browserSupport,
  components,
  ...componentPages,
  aiElements,
  ...aiElementPages,
  blocks,
  ...blockCategoryPages,
  registry,
  registryExamples,
  registryFaq,
  cli,
  mcp,
  contributing,
  accessibility,
  licenses,
]

/**
 * The sidebar's and the Menu's groups, in shadcn/ui's order where RemixCN
 * has the pages (C-3558): the top sections, then the components, then the
 * getting-started guides: the right-to-left guide, which shadcn/ui keeps out of
 * its sections, and the ones only RemixCN has, then the project's pages. AI
 * Elements' index sits in Sections beside Components, and its patterns follow
 * the components. Blocks follow the patterns, one entry per category that
 * ships. The registry's examples and FAQ follow its guide, as shadcn/ui's
 * Registry section orders them. Every page but home appears once.
 */
export const navigationGroups: Array<{ title: string; pages: DocsPage[] }> = [
  {
    title: 'Sections',
    pages: [
      introduction,
      components,
      aiElements,
      blocks,
      installation,
      theming,
      cli,
      mcp,
      registry,
      registryExamples,
      registryFaq,
    ],
  },
  { title: 'Components', pages: componentPages },
  { title: 'AI Elements', pages: aiElementPages },
  { title: 'Blocks', pages: blockCategoryPages },
  { title: 'Get Started', pages: [rtl, remixComponents, browserSupport, accessibility] },
  { title: 'Project', pages: [contributing, licenses] },
]

export const navigation: NavGroup[] = navigationGroups.map((group) => ({
  title: group.title,
  items: group.pages.map((page) => ({ title: page.navTitle ?? page.title, href: href(page.path) })),
}))

/**
 * Every page in the navigation, under its group, with the words it's found
 * by, and a component page's install command, which the search shows.
 */
export const searchEntries: SearchEntry[] = navigationGroups.flatMap((group) =>
  group.pages.map((page) => ({
    title: page.title,
    href: href(page.path),
    group: group.title,
    keywords: page.keywords ?? [],
    ...(page.reference ? { install: installCommand(page.reference.installs) } : {}),
  })),
)

/** The pages above a page, nearest last, such as Docs and Components above Button. */
export function crumbsFor(path: string): Crumb[] {
  let segments = path.split('/').filter(Boolean)
  return segments
    .slice(0, -1)
    .map((_, index) => `${segments.slice(0, index + 1).join('/')}/`)
    .flatMap((ancestor) => {
      let found = pages.find((page) => page.path === ancestor)
      return found ? [{ title: found.crumbTitle ?? found.title, path: found.path }] : []
    })
}

/** The docs articles: every page but a landing page, such as home. Each reads in sequence and has a Markdown file. */
export const articles: DocsPage[] = pages.filter((page) => !page.landing)

/** The URLs of the pages that read in sequence. */
const articleUrls = new Set(articles.map((page) => href(page.path)))

export interface Neighbors {
  previous?: NavItem
  next?: NavItem
}

/**
 * The pages before and after a page in the sidebar's order, under their
 * sidebar names, across the groups and without wrapping. An entry that
 * repeats an earlier URL, or that has no published page, takes no place in
 * the sequence, and a page outside it, such as home, has no neighbors.
 */
export function neighborsFor(url: string, groups: NavGroup[] = navigation, published = articleUrls): Neighbors {
  let sequence = groups
    .flatMap((group) => group.items)
    .filter(
      (item, index, items) =>
        published.has(item.href) && items.findIndex((other) => other.href === item.href) === index,
    )
  let index = sequence.findIndex((item) => item.href === url)
  if (index === -1) return {}
  let previous = sequence[index - 1]
  let next = sequence[index + 1]
  return { ...(previous && { previous }), ...(next && { next }) }
}
