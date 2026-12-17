// The document every page renders: the head with its title, description,
// canonical, Markdown alternate, llms.txt link, social and share image tags,
// icons, theme colors and structured data from metadata.ts, the stylesheets
// and the browser entry, then the
// skip links, the chrome, the page with its title's actions, Copy Page and the
// links to the previous and next pages, its table of contents and the
// credits.
// A landing page, such as the home page, and a page of the Blocks gallery lay
// out their own content across the whole width instead, without the docs
// sidebar.
import { css, unsafeHTML } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import type { ImportMapData } from 'remix/component/server'

import { visuallyHidden } from '../../../registry/lib/styles.ts'
import { themeScript } from '../../../registry/lib/theme-keeper.ts'

import { blockToday } from './blocks.ts'
import { catalogFiles } from './catalog.ts'
import type { BlockPage, BlockPageProps } from './blocks.ts'
import { iconLinks } from './brand.ts'
import { createMetadata, createPath, createSummary, createTitle, getCodeSetup } from './create.tsx'
import type { CreateCanvasPage } from './create.tsx'
import { canvasPreviewMetadata, docsPageMetadata, notFoundMetadata, structuredDataScript } from './metadata.ts'
import type { PageMetadata } from './metadata.ts'
import type { DocsPage } from './page.ts'
import { crumbsFor, navigation, neighborsFor, searchEntries } from './pages.ts'
import { DocsChrome } from './public/chrome.tsx'
import type { DocsChromeProps } from './public/chrome.tsx'
import { CopyPage } from './public/copy-page.tsx'
import { CreateCanvas } from './public/create-canvas.tsx'
import { CreateEditor, getCodeAction } from './public/create-editor.tsx'
import type { CreateItem } from './public/create-state.ts'
import { CreateSample } from './public/create-sample.tsx'
import type { CopyPageProps } from './public/copy-page.tsx'
import { OutlineSpy } from './public/outline-spy.tsx'
import { themeColors, themeColorScript } from './public/theme-color.ts'
import { shareImageSize } from './share-image.ts'
import {
  basePath,
  canonicalUrl,
  docsLandingPath,
  homepage,
  href,
  markdownHref,
  repository,
  searchIndexUrl,
  siteName,
} from './site.ts'
import { A, FooterPager, PageHeader, TitlePager } from './ui.tsx'
import type { NeighborProps, SectionInfo } from './ui.tsx'

export interface ScriptEntry {
  href: string
  importMap: ImportMapData
  preloads: readonly string[]
}

export interface SiteAssets {
  /** theme.css first, so its @layer statement orders the layers, then the site's own. */
  stylesheets: string[]
  /** The sheet only Create's preview documents load: the preset icons' switch and the preset fonts' faces. */
  createStylesheet: string
  /** The license and notice texts of the preset fonts and icons that sheet and the canvases use. */
  createNotices: string
  /** Optional cache-busted search index URL used only in supervised Bun HMR development. */
  searchIndex?: string
  script: ScriptEntry
}

/** The head's tags every page shares: what search engines and link previews read, the icons and the browser's theme colors, then the theme keeper's bootstrap. */
function PageHead(handle: Handle<{ metadata: PageMetadata }>) {
  return () => {
    let { metadata } = handle.props
    let canonical = metadata.path === undefined ? undefined : canonicalUrl(metadata.path)
    let image = new URL(metadata.image.file, homepage).href

    return (
      <>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
        {canonical ? <link rel="canonical" href={canonical} /> : <meta name="robots" content="noindex" />}
        <link rel="alternate" type="text/markdown" href={metadata.markdown} />
        {canonical ? <link rel="describedby" href={`${basePath}${catalogFiles.llms}`} /> : null}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={siteName} />
        <meta property="og:title" content={metadata.title} />
        <meta property="og:description" content={metadata.description} />
        {canonical ? <meta property="og:url" content={canonical} /> : null}
        <meta property="og:image" content={image} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content={String(shareImageSize.width)} />
        <meta property="og:image:height" content={String(shareImageSize.height)} />
        <meta property="og:image:alt" content={metadata.image.alt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metadata.title} />
        <meta name="twitter:description" content={metadata.description} />
        <meta name="twitter:image" content={image} />
        <meta name="twitter:image:alt" content={metadata.image.alt} />
        {iconLinks.map((link) => (
          <link key={`${link.rel} ${link.href}`} {...link} />
        ))}
        {(['light', 'dark'] as const).map((scheme) => (
          <meta
            key={scheme}
            name="theme-color"
            media={`(prefers-color-scheme: ${scheme})`}
            content={themeColors[scheme]}
            data-scheme={scheme}
          />
        ))}
        {metadata.structuredData.map((data, index) => (
          <script key={index} type="application/ld+json" innerHTML={unsafeHTML(structuredDataScript(data))} />
        ))}
        <script innerHTML={unsafeHTML(themeScript)} />
        <script innerHTML={unsafeHTML(themeColorScript)} />
      </>
    )
  }
}

interface DocumentProps {
  metadata: PageMetadata
  assets: SiteAssets
  children?: RemixNode
}

function Document(handle: Handle<DocumentProps>) {
  return () => {
    let { metadata, assets, children } = handle.props

    return (
      <html lang="en" data-rmx-preserve-attrs="data-theme data-ready">
        <head>
          <PageHead metadata={metadata} />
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

/** The header's links on every page: home, the docs and the component reference (C-979), the blocks, the charts and the Create editor. GitHub follows them. */
const headerLinks = [
  { title: 'Home', href: href() },
  { title: 'Docs', href: href('docs/') },
  { title: 'Components', href: href('docs/components/') },
  { title: 'Blocks', href: href('blocks/') },
  { title: 'Charts', href: href('charts/') },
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
  neighbors?: NeighborProps
  /** The article's Markdown file and public URL, for the Copy Page control beside the title. */
  copy?: CopyPageProps
  /** Leaves the heading, the summary and the table of contents to the page's content. */
  landing?: boolean
  /** A page of the Blocks gallery: an article that lays itself out across the whole width, without the sidebar or the title's actions. */
  gallery?: boolean
  /** An app, such as the Create editor, that lays out the whole page below the header itself. */
  app?: boolean
  /** The app's one project action in the header, such as Get Code. */
  action?: DocsChromeProps['action']
  /** Search index URL override for dev HMR cache busting. */
  searchIndex?: string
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
      gallery = false,
      app = false,
      action,
      searchIndex,
      children,
    } = handle.props
    let full = landing || gallery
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
          {full ? null : <a href="#docs-navigation">Skip to navigation</a>}
        </div>
        <div data-docs-layout="" data-docs-layout-landing={full ? '' : undefined} data-docs-app={app ? '' : undefined}>
          <DocsChrome
            current={current}
            navigation={navigation}
            links={headerLinks}
            brand={{ name: siteName, href: href() }}
            search={searchEntries}
            searchIndex={searchIndex ?? searchIndexUrl}
            repository={repository}
            sidebar={!full}
            action={action}
          />
          <div data-docs-body="">
            <main id="main-content" tabIndex={-1} data-docs-main="">
              {app ? (
                children
              ) : landing ? (
                <div data-docs-landing="">{children}</div>
              ) : gallery ? (
                <div data-docs-page="" data-docs-gallery="">
                  {children}
                </div>
              ) : (
                <div data-docs-page="">
                  <PageHeader crumbs={crumbs} title={title} summary={summary} actions={actions} />
                  <TableOfContents sections={sections} />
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
      <Document metadata={docsPageMetadata(page)} assets={assets}>
        <Layout
          current={href(page.path)}
          title={page.title}
          summary={page.summary}
          crumbs={crumbsFor(page.path)}
          sections={page.sections}
          neighbors={page.landing ? undefined : neighborsFor(href(page.path))}
          copy={page.landing ? undefined : { markdown: markdownHref(page.path), url: canonicalUrl(page.path) }}
          landing={page.landing}
          gallery={page.gallery}
          searchIndex={assets.searchIndex}
        >
          <Content />
        </Layout>
      </Document>
    )
  }
}

/**
 * A block's preview page: the block alone, as an app would render it, in the
 * reader's theme, or the page the gallery frames, with the props the gallery
 * gives it. Search engines skip it.
 */
export function BlockViewDocument(
  handle: Handle<{
    metadata: PageMetadata
    Page: BlockPage
    props?: BlockPageProps
    assets: SiteAssets
  }>,
) {
  return () => {
    let { metadata, Page, props, assets } = handle.props

    return (
      <html lang="en" data-rmx-preserve-attrs="data-theme data-ready">
        <head>
          <PageHead metadata={metadata} />
          <link rel="stylesheet" href={assets.stylesheets[0]} />
          <ImportMap value={assets.script.importMap} />
          {assets.script.preloads.map((preload) => (
            <link key={preload} rel="modulepreload" href={preload} />
          ))}
          <script type="module" src={assets.script.href}></script>
        </head>
        <body>
          <Page {...props} today={blockToday} />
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
    <Document metadata={createMetadata} assets={handle.props.assets}>
      <Layout
        current={href(createPath)}
        title={createTitle}
        summary={createSummary}
        crumbs={[]}
        sections={[]}
        app
        action={getCodeAction}
        searchIndex={handle.props.assets.searchIndex}
      >
        <h1 mix={createStyles.heading}>{createTitle}</h1>
        <CreateEditor items={handle.props.items} setup={getCodeSetup} />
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
      <html lang="en" data-rmx-preserve-attrs="data-theme data-ready">
        <head>
          <PageHead metadata={canvasPreviewMetadata(canvas)} />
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
            <CreateSample docs={href(docsLandingPath)} />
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

/** What the not-found page says under its title. */
export const notFoundSummary = 'There is no page at this address. Search the docs, or start from the components.'

/** The page a static host shows for a URL the site doesn't have. */
export function NotFoundDocument(handle: Handle<{ assets: SiteAssets }>) {
  return () => {
    let summary = notFoundSummary

    return (
      <Document metadata={notFoundMetadata(summary)} assets={handle.props.assets}>
        <Layout
          title="Page not found"
          summary={summary}
          crumbs={[]}
          sections={[]}
          searchIndex={handle.props.assets.searchIndex}
        >
          <p>
            <A to="docs/components/">Browse the components</A> or <A to="">go to the home page</A>.
          </p>
        </Layout>
      </Document>
    )
  }
}
