// Every page of the site, and the navigation, breadcrumbs, search and
// previous and next links the layout builds from them.
import { catalogFiles } from './catalog.ts'
import type { LeadingLink, LeadingPage, PageGroup } from './catalog.ts'
import { page as accessibility } from './content/accessibility.tsx'
import { aiElementPages, page as aiElements } from './content/ai-elements.tsx'
import { blockCategoryPages, page as blocks } from './content/blocks.tsx'
import { page as browserSupport } from './content/browser-support.tsx'
import { page as changelog } from './content/changelog.tsx'
import { chartCategoryPages, page as charts } from './content/charts.tsx'
import { page as cli } from './content/cli.tsx'
import { componentPages, page as components } from './content/components.tsx'
import { page as contributing } from './content/contributing.tsx'
import { page as forms } from './content/forms.tsx'
import { page as home } from './content/home.tsx'
import { page as installation } from './content/installation.tsx'
import { page as introduction } from './content/introduction.tsx'
import { page as licenses } from './content/licenses.tsx'
import { page as mcp } from './content/mcp.tsx'
import { page as mixins } from './content/mixins.tsx'
import { page as registryExamples } from './content/registry-examples.tsx'
import { page as registryFaq } from './content/registry-faq.tsx'
import { page as registry } from './content/registry.tsx'
import { page as remixComponents } from './content/remix-components.tsx'
import { page as rtl } from './content/rtl.tsx'
import { page as scrollFade } from './content/scroll-fade.tsx'
import { page as shimmer } from './content/shimmer.tsx'
import { page as skills } from './content/skills.tsx'
import { page as theming } from './content/theming.tsx'
import { page as typeset } from './content/typeset.tsx'
import { shadcnAddCommand } from './install.ts'
import type { DocsPage } from './page.ts'
import type { NavGroup, NavItem } from './public/chrome.tsx'
import type { SearchEntry } from './public/search-match.ts'
import { basePath, href } from './site.ts'
import type { Crumb, NeighborProps } from './ui.tsx'

export const pages: DocsPage[] = [
  home,
  introduction,
  installation,
  theming,
  typeset,
  skills,
  rtl,
  remixComponents,
  forms,
  browserSupport,
  components,
  ...componentPages,
  aiElements,
  ...aiElementPages,
  blocks,
  ...blockCategoryPages,
  charts,
  ...chartCategoryPages,
  mixins,
  scrollFade,
  shimmer,
  registry,
  registryExamples,
  registryFaq,
  changelog,
  cli,
  mcp,
  contributing,
  accessibility,
  licenses,
]

/**
 * The sidebar's and the Menu's groups, in shadcn/ui's order where RemixCN
 * has the pages (C-3558, #229): the top sections, the components, the AI
 * Elements patterns after their Introduction, the block categories, the
 * chart categories, the getting-started guides: the setup guides shadcn/ui
 * lists there too, the
 * right-to-left guide, which shadcn/ui keeps out of its sections, and the ones
 * only RemixCN has, then the shared style helpers shadcn/ui documents under
 * Utilities (#451), the Registry group with its examples and FAQ, and the
 * project's pages. Blocks and Charts are in the header, not in Sections, and the MCP guide
 * is linked from the Skills guide (C-3608). Every page but home is placed once,
 * listed or unlisted; a group's `leading` links repeat a page placed
 * elsewhere, or link a file, such as llms.txt under Get Started (#237).
 */
export const navigationGroups: PageGroup[] = [
  {
    title: 'Sections',
    pages: [introduction, components, aiElements, installation, theming, cli, typeset, skills, registry, changelog],
    unlisted: [mcp],
  },
  { title: 'Components', pages: componentPages },
  {
    title: 'AI Elements',
    leading: [{ page: aiElements, title: 'Introduction', readsHere: true }],
    pages: aiElementPages,
  },
  { title: 'Blocks', pages: blockCategoryPages, unlisted: [blocks] },
  { title: 'Charts', pages: chartCategoryPages, unlisted: [charts] },
  {
    title: 'Get Started',
    leading: [
      ...[installation, theming, typeset, cli, skills].map((page) => ({ page })),
      { title: 'llms.txt', file: catalogFiles.llms },
    ],
    pages: [rtl, remixComponents, forms, browserSupport, accessibility],
  },
  { title: 'Utilities', pages: [mixins, scrollFade, shimmer] },
  { title: 'Registry', pages: [registryExamples, registryFaq] },
  { title: 'Project', pages: [contributing, licenses] },
]

/**
 * The links of Sections stay current on every page under them, such as
 * Components on Accordion's page, as shadcn/ui's do (#230). Introduction, the
 * docs' root, is current only on its own page, since every article is under it.
 */
const sectionLinks = new Set<DocsPage>(
  navigationGroups.find((group) => group.title === 'Sections')!.pages.filter((page) => page !== introduction),
)

const navItem = (page: DocsPage, title = page.navTitle ?? page.title): NavItem => ({ title, href: href(page.path) })

const leadingItem = (link: LeadingLink): NavItem =>
  'file' in link
    ? { title: link.title, href: `${basePath}${link.file}`, document: true }
    : navItem(link.page, link.title)

const listedItem = (page: DocsPage): NavItem => ({
  ...navItem(page),
  ...(sectionLinks.has(page) ? { section: true } : {}),
})

export const navigation: NavGroup[] = navigationGroups.map((group) => ({
  title: group.title,
  items: [...(group.leading ?? []).map(leadingItem), ...group.pages.map(listedItem)],
}))

const readsHere = (group: PageGroup): LeadingPage[] =>
  (group.leading ?? []).filter((link): link is LeadingPage => 'page' in link && link.readsHere === true)

const readElsewhere = new Set(navigationGroups.flatMap((group) => readsHere(group).map((link) => link.page)))

/**
 * The sidebar's groups as the articles read in sequence: each group's listed
 * pages, after the leading links that read in their place, such as the AI
 * Elements Introduction, which reads before Chain of Thought, not after
 * Components (#237). The other leading links only repeat a page or link a file.
 */
export const readingOrder: NavGroup[] = navigationGroups.map((group) => ({
  title: group.title,
  items: [
    ...readsHere(group).map(leadingItem),
    ...group.pages.filter((page) => !readElsewhere.has(page)).map((page) => navItem(page)),
  ],
}))

/**
 * Every page in the navigation, listed or unlisted, under its group, with the
 * words it's found by, and a component page's install command, which the
 * search shows.
 */
export const searchEntries: SearchEntry[] = navigationGroups.flatMap((group) =>
  [...group.pages, ...(group.unlisted ?? [])].map((page) => ({
    title: page.title,
    href: href(page.path),
    group: group.title,
    keywords: page.keywords ?? [],
    ...(page.reference ? { install: shadcnAddCommand(page.reference.installs) } : {}),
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

/**
 * The pages before and after a page in the reading order, under their
 * sidebar names, across the groups and without wrapping. An entry that
 * repeats an earlier URL, or that has no published page, takes no place in
 * the sequence, and a page outside it, such as home, has no neighbors.
 */
export function neighborsFor(url: string, groups: NavGroup[] = readingOrder, published = articleUrls): NeighborProps {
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
