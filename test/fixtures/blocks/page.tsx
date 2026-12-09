// The blocks as synthetic pages: each block fills a page of its own, as it
// would in an app, and `/` links them all. A query string picks the theme
// (`theme=dark`), right-to-left text (`dir=rtl`), today (`today=2026-10-08`,
// the default, so a calendar's page stays the same) and the route a login or
// signup form posts to (`action=/echo`, which lists what it got; any other
// value leaves the form a demo), and
// `/<block>/pair` shows a block twice in one document, light and dark. It is a
// test fixture for browser tests and UI reviews, not the public site.
import { readFileSync } from 'node:fs'

import type { Handle, RemixNode } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import type { ImportMapData } from 'remix/component/server'

export interface ScriptEntry {
  href: string
  importMap: ImportMapData
  preloads: readonly string[]
}

export interface FixtureBlock {
  name: string
  title: string
  category: string
  files: string[]
}

const catalogUrl = new URL('../../../registry/catalog.json', import.meta.url)

/** Every block of the catalog, in its order. */
export const blocks: FixtureBlock[] = JSON.parse(readFileSync(catalogUrl, 'utf8')).blocks.items

/** A block's Page. A block with a calendar takes today, and a login or signup block the route its form posts to. */
export type BlockComponent = (handle: Handle<{ today?: string; action?: string }>) => () => RemixNode

/** The one route `?action=` may give a form: the fixture's own `/echo`. */
export const echoAction = '/echo'

/** The day the fixture calls today, unless `?today=` names another. */
export const fixtureToday = '2026-10-08'

/** Loads a block's page module, its first file, and returns the Page it exports. */
export async function loadPage(block: FixtureBlock): Promise<BlockComponent> {
  let module = await import(new URL(`../../../${block.files[0]}`, import.meta.url).href)
  return module.Page
}

function Document(
  handle: Handle<{
    title: string
    stylesheets: string[]
    script?: ScriptEntry
    theme?: string
    dir?: 'ltr' | 'rtl'
    children?: RemixNode
  }>,
) {
  return () => {
    let { title, stylesheets, script, theme, dir, children } = handle.props

    return (
      <html lang="en" dir={dir} data-theme={theme}>
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="color-scheme" content="light dark" />
          {stylesheets.map((href) => (
            <link key={href} rel="stylesheet" href={href} />
          ))}
          <title>{title}</title>
          {script ? (
            <>
              <ImportMap value={script.importMap} />
              {script.preloads.map((href) => (
                <link key={href} rel="modulepreload" href={href} />
              ))}
              <script type="module" src={script.href}></script>
            </>
          ) : null}
        </head>
        <body>{children}</body>
      </html>
    )
  }
}

/** One block on a page of its own. */
export function BlockPage(
  handle: Handle<{
    block: FixtureBlock
    Page: BlockComponent
    search: URLSearchParams
    stylesheets: string[]
    script: ScriptEntry
  }>,
) {
  return () => {
    let { block, Page, search, stylesheets, script } = handle.props
    let theme = search.get('theme') ?? undefined
    let dir = search.get('dir') === 'rtl' ? ('rtl' as const) : undefined
    let action = search.get('action') === echoAction ? echoAction : undefined

    return (
      <Document title={`RemixCN ${block.title}`} stylesheets={stylesheets} script={script} theme={theme} dir={dir}>
        <Page today={search.get('today') ?? fixtureToday} action={action} />
      </Document>
    )
  }
}

/**
 * Two of a block in one document, the first in a light section and the second in a dark one, as an app that shows
 * a block twice would render them: `/<block>/pair`.
 */
export function PairPage(
  handle: Handle<{
    block: FixtureBlock
    Page: BlockComponent
    stylesheets: string[]
    script: ScriptEntry
  }>,
) {
  return () => {
    let { block, Page, stylesheets, script } = handle.props

    return (
      <Document title={`RemixCN ${block.title}: two in one document`} stylesheets={stylesheets} script={script}>
        {(['light', 'dark'] as const).map((theme) => (
          <section key={theme} data-theme={theme} data-pair={theme}>
            <Page today={fixtureToday} />
          </section>
        ))}
      </Document>
    )
  }
}

/** What a form posted to `/echo`, one line per field, as a page Remix's runtime can open in place. */
export function Echo(handle: Handle<{ stylesheets: string[]; lines: string[] }>) {
  return () => (
    <Document title="RemixCN blocks: posted" stylesheets={handle.props.stylesheets}>
      <main>
        <h1>Posted</h1>
        <ul>
          {handle.props.lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </main>
    </Document>
  )
}

/** Links every block. */
export function Index(handle: Handle<{ stylesheets: string[] }>) {
  return () => (
    <Document title="RemixCN blocks" stylesheets={handle.props.stylesheets}>
      <main>
        <h1>Blocks</h1>
        <ul>
          {blocks.map((block) => (
            <li key={block.name}>
              <a href={`/${block.name}`}>{block.title}</a>
            </li>
          ))}
        </ul>
      </main>
    </Document>
  )
}
