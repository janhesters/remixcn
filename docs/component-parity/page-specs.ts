// The parts of a docs page around its demos that the comparison (#1476) reads
// on every component's page: the title, the first example's frame and code
// box, the tabs, the header with its search, the sidebar, and what a phone's
// menu shows.
import { specs } from './specs.ts'
import type { ExampleSpec } from './specs.ts'
import type { Side, StyleSpec } from './style-specs.ts'

export interface PagePart {
  /** The first shown match on each site. */
  shadcn: string
  remixcn: string
  /** Measured as a control too: its target, cursor, focus ring, hover and press. */
  control?: true
  /** Only what it does and where it takes a press, since another part has its look. */
  action?: true
  /** The two pages say something else here, so the height its text gets isn't compared. */
  text?: true
  /** A frame without words of its own, so the text styles it only hands down aren't compared. */
  box?: true
  /** What the control before it did changes this one, so it's tried on the page as it loads. */
  fresh?: true
  /** Also measures the untouched pixels between its target and the next link's. */
  list?: true
  /** The page's own shortcuts for it, tried while nothing has focus. */
  shortcuts?: string[]
}

export interface PageState {
  /** What shows it, or nothing for the page as it loads. */
  open?: Record<Side, string>
  viewports?: ('desktop' | 'mobile')[]
  parts: Record<string, PagePart>
}

const frame = '[data-slot="component-preview"]'
const titleRow = 'main div:has(> h1)'
const code = '[data-docs-lead] [data-docs-code]'

export const pageStates: Record<string, PageState> = {
  page: {
    parts: {
      title: { shadcn: 'main h1', remixcn: 'main h1' },
      summary: {
        shadcn: 'main h1 ~ p, main div:has(> div > h1) > p, main div:has(> h1) + p',
        remixcn: '[data-docs-title-row] + p',
        text: true,
      },
      breadcrumb: { shadcn: 'main nav[aria-label="breadcrumb"]', remixcn: '[data-docs-breadcrumb]', text: true },
      'copy page button': {
        shadcn: `${titleRow} button[data-slot="button"]`,
        remixcn: '[data-docs-copy-page-button]',
        control: true,
      },
      'page menu button': {
        shadcn: `${titleRow} :is([data-slot="dropdown-menu-trigger"], [data-slot="popover-trigger"])`,
        remixcn: '[data-docs-copy-page-trigger]',
        control: true,
      },
      'next page link': {
        shadcn: `${titleRow} a[href]:last-of-type`,
        remixcn: 'main a[rel="next"]',
        control: true,
      },
      'example title': {
        shadcn: `h2[id]:has(~ ${frame}):not(#installation, #usage)`,
        remixcn: '[data-docs-example]:not([data-docs-lead]) > :is(h2, h3)',
      },
      'example description': {
        shadcn: `${frame} ~ h2 ~ p:has(+ ${frame})`,
        remixcn: '[data-docs-example]:not([data-docs-lead]) > p',
        text: true,
      },
      'example frame': { shadcn: frame, remixcn: '[data-docs-lead] [data-docs-frame]', box: true },
      'preview box': {
        shadcn: `${frame} [data-slot="preview"]`,
        remixcn: '[data-docs-lead] [data-docs-preview]',
        box: true,
      },
      'preview padding box': {
        shadcn: `${frame} .preview`,
        remixcn: '[data-docs-lead] [data-docs-preview]',
        box: true,
      },
      'code box': { shadcn: `${frame} [data-slot="code"] figure`, remixcn: code, box: true },
      'code text': { shadcn: `${frame} [data-slot="code"] pre`, remixcn: `${code} pre`, text: true },
      'view code label': {
        shadcn: `${frame} [data-slot="code"] button`,
        remixcn: `${code} > summary [data-docs-code-label]`,
      },
      'view code': {
        shadcn: `${frame} [data-slot="code"] button`,
        remixcn: `${code} > summary`,
        control: true,
        action: true,
      },
      // RemixCN has neither yet. #1517 adds them, marked like this.
      'language picker': {
        shadcn: `${frame} [data-name="language-selector"]`,
        remixcn: '[data-docs-example] [data-docs-language]',
        control: true,
      },
      'translation note button': {
        shadcn: `${frame} [data-name="language-selector"] ~ button`,
        remixcn: '[data-docs-example] [data-docs-translation-note]',
        control: true,
      },
      'tab list': {
        shadcn: '[data-slot="tabs-list"]:has([role="tab"])',
        remixcn: '[data-docs-install-tabs] [data-slot="tabs-list"]',
      },
      'active tab': {
        shadcn: 'main [role="tab"][aria-selected="true"]',
        remixcn: '[data-docs-install-tabs] [role="tab"][aria-selected="true"]',
        control: true,
      },
      'inactive tab': {
        shadcn: 'main [role="tab"][aria-selected="false"]',
        remixcn: '[data-docs-install-tabs] [role="tab"][aria-selected="false"]',
        control: true,
        fresh: true,
      },
      header: { shadcn: 'header', remixcn: '[data-docs-header]' },
      'theme button': {
        shadcn: 'header button:has(.sr-only):not([data-slot="popover-trigger"])',
        remixcn: '[data-docs-theme-toggle]',
        control: true,
      },
    },
  },
  'wide page': {
    viewports: ['desktop'],
    parts: {
      'header link': {
        shadcn: 'header nav a[href="/docs/components"]',
        remixcn: '[data-docs-main-nav] a[href$="/docs/components/"]',
        control: true,
      },
      search: {
        shadcn: 'header button[data-slot="dialog-trigger"]',
        remixcn: '[data-docs-search-trigger]',
        control: true,
        shortcuts: ['Control+k', '/'],
      },
      sidebar: { shadcn: '[data-slot="sidebar"]', remixcn: '[data-docs-sidebar]' },
      'sidebar group label': {
        shadcn: '[data-slot="sidebar-group-label"]',
        remixcn: '[data-docs-sidebar] [data-slot="sidebar-group-label"]',
      },
      'sidebar list': {
        shadcn: '[data-slot="sidebar-menu"]:has(a[href$="/base/kbd"], a[href$="/components/kbd"])',
        remixcn: '[data-docs-sidebar] [data-slot="sidebar-menu"]:has(a[href$="/components/kbd/"])',
        text: true,
      },
      'sidebar current link': {
        shadcn: '[data-slot="sidebar-menu-button"][data-active="true"]:not([href$="/docs/components"])',
        remixcn: '[data-docs-sidebar] a[aria-current="page"]',
        control: true,
      },
      'sidebar link': {
        shadcn:
          '[data-slot="sidebar-menu-button"][data-active="false"]:is([href$="/base/kbd"], [href$="/components/kbd"], [href$="/base/label"])',
        remixcn:
          '[data-docs-sidebar] a:not([aria-current]):is([href$="/components/kbd/"], [href$="/components/label/"])',
        control: true,
        list: true,
      },
      'outline link': {
        shadcn: 'p ~ a[href="#installation"]',
        remixcn: '[data-docs-toc] a[href$="#installation"]',
        control: true,
      },
    },
  },
  'phone page': {
    viewports: ['mobile'],
    parts: {
      'menu button': {
        shadcn: 'header button[data-slot="popover-trigger"]',
        remixcn: '[data-docs-menu-trigger]',
        control: true,
      },
    },
  },
  'code open': {
    open: { shadcn: `${frame} [data-slot="code"] button`, remixcn: `${code} > summary` },
    parts: {
      'code box': {
        shadcn: `${frame} [data-slot="code"] figure`,
        remixcn: `${code} [data-docs-source]`,
        text: true,
        box: true,
      },
      'code text': { shadcn: `${frame} [data-slot="code"] pre`, remixcn: `${code} [data-docs-source] pre`, text: true },
      'copy button': {
        shadcn: `${frame} [data-slot="copy-button"]`,
        remixcn: `${code} [data-slot="code-block-copy-button"]`,
        control: true,
      },
    },
  },
  'search open': {
    viewports: ['desktop'],
    open: { shadcn: 'header button[data-slot="dialog-trigger"]', remixcn: '[data-docs-search-trigger]' },
    parts: {
      dialog: { shadcn: '[role="dialog"]', remixcn: 'dialog[open], [role="dialog"]:popover-open' },
      field: { shadcn: '[role="dialog"] input', remixcn: 'dialog[open] input' },
      result: { shadcn: '[role="dialog"] [role="option"]', remixcn: 'dialog[open] [role="option"]' },
    },
  },
  'menu open': {
    viewports: ['mobile'],
    open: { shadcn: 'header button[data-slot="popover-trigger"]', remixcn: '[data-docs-menu-trigger]' },
    parts: {
      menu: { shadcn: '[data-slot="popover-content"]', remixcn: '[data-docs-menu]' },
      'menu label': {
        shadcn: '[data-slot="popover-content"] .text-muted-foreground',
        remixcn: '[data-docs-menu-label]',
      },
      'menu link': {
        shadcn: '[data-slot="popover-content"] a',
        remixcn: '[data-docs-menu] a',
        control: true,
        list: true,
      },
    },
  },
}

/** One page to open for a component: the examples it holds, and whether it's the docs page around them. */
export interface PageVisit {
  paths: Record<Side, string>
  examples: ExampleSpec[]
  /** What tells that the page runs. */
  preview: StyleSpec['preview']
  style?: StyleSpec['style']
  docs: boolean
}

const main = { shadcn: { selector: 'main' }, remixcn: { selector: 'main' } }

/** Where shadcn's docs page is when its demo is measured on another one. */
const docsPaths: Record<string, string> = {
  sidebar: '/docs/components/base/sidebar',
  // Its component route redirects here.
  typography: '/docs/typeset',
}

/** The pages that hold a component's examples, and its docs page. */
export function visitsOf(spec: StyleSpec): PageVisit[] {
  let { name, preview, style } = spec
  let paths = { shadcn: spec.shadcnPath, remixcn: spec.remixcnPath }
  if (!(name in docsPaths)) {
    let { examples } = specs.find((candidate) => candidate.name === name)!
    return [{ paths, examples, preview, style, docs: true }]
  }
  let docs = { paths: { ...paths, shadcn: docsPaths[name] }, examples: [], preview: main, docs: true }
  if (name === 'sidebar')
    return [{ paths, examples: [{ id: 'lead', title: 'Lead preview', ...preview }], preview, style, docs: false }, docs]
  let views = specs.filter((candidate) => candidate.name.startsWith(`${name}-`))
  return [
    ...views.map(({ name: view, shadcnPath, examples: [{ shadcn, remixcn }] }) => ({
      paths: { ...paths, shadcn: shadcnPath },
      examples: [{ id: view, title: view.slice(name.length + 1), shadcn, remixcn }],
      preview: { shadcn: shadcn!, remixcn: remixcn! },
      style,
      docs: false,
    })),
    docs,
  ]
}
