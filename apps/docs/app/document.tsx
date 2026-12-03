// The document every page renders: the head with its title, description,
// canonical and social tags, the stylesheets and the browser entry, then the
// skip links, the chrome, the page with its title's actions, Copy Page and the
// links to the previous and next pages, its table of contents and the
// credits.
// A landing page, such as the home page, lays out its own content across the
// whole width instead, without the docs sidebar.
import { css, unsafeHTML } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import type { ImportMapData } from 'remix/component/server'

import { visuallyHidden } from '../../../registry/lib/styles.ts'
import { themeScript } from '../../../registry/lib/theme-keeper.ts'

import { blockToday } from './blocks.ts'
import { createPath, createSummary, createTitle } from './create.tsx'
import type { CreateCanvasPage } from './create.tsx'
import type { DocsPage } from './page.ts'
import { crumbsFor, navigation, neighborsFor, searchEntries } from './pages.ts'
import type { Neighbors } from './pages.ts'
import { DocsChrome } from './public/chrome.tsx'
import { CopyPage } from './public/copy-page.tsx'
import { CreateCanvas } from './public/create-canvas.tsx'
import { CreateEditor } from './public/create-editor.tsx'
import type { CreateItem } from './public/create-state.ts'
import { CreateSample } from './public/create-sample.tsx'
import type { CopyPageProps } from './public/copy-page.tsx'
import { OutlineSpy } from './public/outline-spy.tsx'
import { canonicalUrl, href, markdownHref, pageTitle, repository, searchIndexUrl, seoPhrase, siteName } from './site.ts'
import { A, FooterPager, PageHeader, TitlePager } from './ui.tsx'
import type { SectionInfo } from './ui.tsx'

export interface ScriptEntry {
  href: string
  importMap: ImportMapData
  preloads: readonly string[]
}

/** A block's Page export. A block with a calendar takes today. */
export type BlockPage = (handle: Handle<{ today?: string }>) => () => RemixNode

export interface SiteAssets {
  /** theme.css first, so its @layer statement orders the layers, then the site's own. */
  stylesheets: string[]
  /** The sheet only Create's preview documents load: the preset icons' switch and the preset fonts' faces. */
  createStylesheet: string
  /** The license and notice texts of the preset fonts and icons that sheet and the canvases use. */
  createNotices: string
  script: ScriptEntry
}

/** The description meta tag: the page's summary, and the approved phrase on every page. */
export function describePage(page: Pick<DocsPage, 'summary'>): string {
  return page.summary.includes(seoPhrase) ? page.summary : `${page.summary} ${siteName}: ${seoPhrase}.`
}

interface DocumentProps {
  title: string
  description: string
  /** The page's path for its canonical URL, or undefined for a page no one should index. */
  path?: string
  assets: SiteAssets
  children?: RemixNode
}

function Document(handle: Handle<DocumentProps>) {
  return () => {
    let { title, description, path, assets, children } = handle.props
    let canonical = path === undefined ? undefined : canonicalUrl(path)

    return (
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="color-scheme" content="light dark" />
          <title>{title}</title>
          <meta name="description" content={description} />
          {canonical ? <link rel="canonical" href={canonical} /> : <meta name="robots" content="noindex" />}
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content={siteName} />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description} />
          {canonical ? <meta property="og:url" content={canonical} /> : null}
          <meta name="twitter:card" content="summary" />
          <meta name="twitter:title" content={title} />
          <meta name="twitter:description" content={description} />
          <script innerHTML={unsafeHTML(themeScript)} />
          {assets.stylesheets.map((stylesheet) => (
            <link key={stylesheet} rel="stylesheet" href={stylesheet} />
          ))}
          <ImportMap value={assets.script.importMap} />
          {assets.script.preloads.map((preload) => (
            <link key={preload} rel="modulepreload" href={preload} />
          ))}
          <script type="module" src={assets.script.href}></script>
        </head>
        <body>{children}</body>
      </html>
    )
  }
}

function OutlineList(handle: Handle<{ sections: SectionInfo[] }>) {
  return () => (
    <ul>
      {handle.props.sections.map((section) => (
        <li key={section.id}>
          <a href={`#${section.id}`}>{section.title}</a>
          {section.subsections && section.subsections.length > 0 ? (
            <OutlineList sections={section.subsections} />
          ) : null}
        </li>
      ))}
    </ul>
  )
}

/** The page's outline: its sections, and the headings inside them, such as its examples. The spy marks the one in view. */
function TableOfContents(handle: Handle<{ sections: SectionInfo[] }>) {
  return () =>
    handle.props.sections.length === 0 ? null : (
      <nav aria-labelledby="docs-toc-title" data-docs-toc="">
        <p id="docs-toc-title">On this page</p>
        <OutlineList sections={handle.props.sections} />
        <OutlineSpy />
      </nav>
    )
}

function Credits() {
  return () => (
    <footer data-docs-footer="">
      <p>
        {siteName} is MIT licensed. It adapts <A href="https://github.com/shadcn-ui/ui">shadcn/ui</A> (MIT, Copyright
        (c) 2023 shadcn) and the accessible behavior of <A href="https://github.com/mui/base-ui">Base UI</A> (MIT,
        Copyright (c) 2019 Material-UI SAS), and builds on <A href="https://github.com/remix-run/remix">Remix</A> (MIT,
        Copyright (c) 2025 Shopify Inc.). <A to="docs/licenses/">Licenses</A>
      </p>
    </footer>
  )
}

/** The header's links on every page: home, the docs and the component reference (C-979), the blocks and the Create editor. GitHub follows them. */
const headerLinks = [
  { title: 'Home', href: href() },
  { title: 'Docs', href: href('docs/') },
  { title: 'Components', href: href('docs/components/') },
  { title: 'Blocks', href: href('blocks/') },
  { title: 'Create', href: href(createPath) },
]

interface LayoutProps {
  /** The URL the navigation marks as the current page, if any. */
  current?: string
  title: string
  summary: string
  crumbs: ReturnType<typeof crumbsFor>
  sections: SectionInfo[]
  /** The pages before and after this one in the sidebar, linked beside the title and below the article. */
  neighbors?: Neighbors
  /** The article's Markdown file and public URL, for the Copy Page control beside the title. */
  copy?: CopyPageProps
  /** Leaves the heading, the summary and the table of contents to the page's content. */
  landing?: boolean
  /** Gives the content the whole width, without the table of contents. */
  wide?: boolean
  /** An app, such as the Create editor, that lays out the whole page below the header itself. */
  app?: boolean
  children?: RemixNode
}

function Layout(handle: Handle<LayoutProps>) {
  return () => {
    let {
      current = '',
      title,
      summary,
      crumbs,
      sections,
      neighbors = {},
      copy,
      landing = false,
      wide = false,
      app = false,
      children,
    } = handle.props
    let paged = neighbors.previous !== undefined || neighbors.next !== undefined
    let actions =
      copy || paged ? (
        <>
          {copy ? <CopyPage {...copy} /> : null}
          {paged ? <TitlePager {...neighbors} /> : null}
        </>
      ) : undefined

    return (
      <>
        <div data-docs-skip-links="">
          <a href="#main-content">Skip to content</a>
          {landing ? null : <a href="#docs-navigation">Skip to navigation</a>}
        </div>
        <div
          data-docs-layout=""
          data-docs-layout-landing={landing ? '' : undefined}
          data-docs-app={app ? '' : undefined}
        >
          <DocsChrome
            current={current}
            navigation={navigation}
            links={headerLinks}
            search={searchEntries}
            searchIndex={searchIndexUrl}
            repository={repository}
            sidebar={!landing}
          />
          <div data-docs-body="">
            <main id="main-content" tabIndex={-1} data-docs-main="">
              {app ? (
                children
              ) : landing ? (
                <div data-docs-landing="">{children}</div>
              ) : (
                <div data-docs-page="" data-docs-wide={wide ? '' : undefined}>
                  <PageHeader crumbs={crumbs} title={title} summary={summary} actions={actions} />
                  {wide ? null : <TableOfContents sections={sections} />}
                  <div data-docs-content="">{children}</div>
                  {paged ? <FooterPager {...neighbors} /> : null}
                </div>
              )}
            </main>
            <Credits />
          </div>
        </div>
      </>
    )
  }
}

/** A page of the site, from its content module. */
export function DocsDocument(handle: Handle<{ page: DocsPage; assets: SiteAssets }>) {
  return () => {
    let { page, assets } = handle.props
    let { Content } = page

    return (
      <Document
        title={pageTitle(page.path === '' ? undefined : page.title)}
        description={describePage(page)}
        path={page.path}
        assets={assets}
      >
        <Layout
          current={href(page.path)}
          title={page.title}
          summary={page.summary}
          crumbs={crumbsFor(page.path)}
          sections={page.sections}
          neighbors={page.landing ? undefined : neighborsFor(href(page.path))}
          copy={page.landing ? undefined : { markdown: markdownHref(page.path), url: canonicalUrl(page.path) }}
          landing={page.landing}
          wide={page.wide}
        >
          <Content />
        </Layout>
      </Document>
    )
  }
}

/** A block's preview page: the block alone, as an app would render it, in the reader's theme. Search engines skip it. */
export function BlockViewDocument(handle: Handle<{ title: string; Page: BlockPage; assets: SiteAssets }>) {
  return () => {
    let { title, Page, assets } = handle.props

    return (
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="color-scheme" content="light dark" />
          <title>{pageTitle(`${title} preview`)}</title>
          <meta name="robots" content="noindex" />
          <script innerHTML={unsafeHTML(themeScript)} />
          <link rel="stylesheet" href={assets.stylesheets[0]} />
          <ImportMap value={assets.script.importMap} />
          {assets.script.preloads.map((preload) => (
            <link key={preload} rel="modulepreload" href={preload} />
          ))}
          <script type="module" src={assets.script.href}></script>
        </head>
        <body>
          <Page today={blockToday} />
        </body>
      </html>
    )
  }
}

const createStyles = {
  heading: css(visuallyHidden),
  examples: css({
    boxSizing: 'border-box',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: 'calc(var(--spacing) * 10)',
    maxWidth: '56rem',
    marginInline: 'auto',
    padding: 'calc(var(--spacing) * 6)',
    '@media (width < 40rem)': { padding: 'calc(var(--spacing) * 4)' },
  }),
}

/** The Create editor (#263): the site's header, then the customizer and its preview, which fill the window. */
export function CreateDocument(handle: Handle<{ items: CreateItem[]; assets: SiteAssets }>) {
  return () => (
    <Document
      title={pageTitle(createTitle)}
      description={describePage({ summary: createSummary })}
      path={createPath}
      assets={handle.props.assets}
    >
      <Layout current={href(createPath)} title={createTitle} summary={createSummary} crumbs={[]} sections={[]} app>
        <h1 mix={createStyles.heading}>{createTitle}</h1>
        <CreateEditor items={handle.props.items} />
      </Layout>
    </Document>
  )
}

/**
 * A canvas of the Create editor alone, in its frame: the style sample, the
 * default canvas of cards, a component's or pattern's live examples, or a
 * block, with the preview entry that takes the editor's presets. Search engines skip it.
 */
export function CreatePreviewDocument(handle: Handle<{ canvas: CreateCanvasPage; assets: SiteAssets }>) {
  return () => {
    let { canvas, assets } = handle.props

    return (
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="color-scheme" content="light dark" />
          <title>{pageTitle(`${canvas.title} preview`)}</title>
          <meta name="robots" content="noindex" />
          <script innerHTML={unsafeHTML(themeScript)} />
          {assets.stylesheets.map((stylesheet) => (
            <link key={stylesheet} rel="stylesheet" href={stylesheet} />
          ))}
          <link rel="stylesheet" href={assets.createStylesheet} />
          <link rel="license" href={assets.createNotices} />
          <ImportMap value={assets.script.importMap} />
          {assets.script.preloads.map((preload) => (
            <link key={preload} rel="modulepreload" href={preload} />
          ))}
          <script type="module" src={assets.script.href}></script>
        </head>
        <body data-create-preview-page={canvas.name}>
          {canvas.group === 'Sample' ? (
            <CreateSample />
          ) : canvas.group === 'Blocks' || canvas.group === 'Canvases' ? (
            canvas.render()
          ) : (
            <main mix={createStyles.examples}>
              <h1 mix={createStyles.heading}>{canvas.title}</h1>
              {canvas.render()}
            </main>
          )}
          <CreateCanvas />
        </body>
      </html>
    )
  }
}

/** The page a static host shows for a URL the site doesn't have. */
export function NotFoundDocument(handle: Handle<{ assets: SiteAssets }>) {
  return () => {
    let summary = 'There is no page at this address. Search the docs, or start from the components.'

    return (
      <Document
        title={pageTitle('Page not found')}
        description={describePage({ summary })}
        assets={handle.props.assets}
      >
        <Layout title="Page not found" summary={summary} crumbs={[]} sections={[]}>
          <p>
            <A to="docs/components/">Browse the components</A> or <A to="">go to the home page</A>.
          </p>
        </Layout>
      </Document>
    )
  }
}
