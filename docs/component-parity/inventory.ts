// Reads the live shadcn and RemixCN component indexes and sitemaps, checks
// every canonical route on both sites, and rewrites inventory.json. It reaches
// external sites, so no check lane runs it. Usage: bun run parity:inventory
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import type { Companion, Inventory, InventoryEntry, RouteCheck } from './parity.ts'
import { upstreamTotal } from './parity.ts'

const shadcn = 'https://ui.shadcn.com'
const remixcn = 'https://remixcn.com'
const pinned = 'https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00'

/** The issue of each batch and the components it compares, as R-1229's tickets name them. */
export const batches: Record<number, string[]> = {
  235: ['accordion', 'alert', 'alert-dialog', 'aspect-ratio'],
  241: ['avatar', 'badge', 'breadcrumb', 'kbd', 'item'],
  242: ['button', 'button-group', 'toggle', 'toggle-group'],
  243: ['calendar', 'date-picker', 'direction'],
  244: ['card', 'empty', 'separator', 'skeleton', 'spinner'],
  245: ['carousel', 'resizable', 'scroll-area'],
  246: ['chart', 'progress', 'slider'],
  247: ['checkbox', 'radio-group', 'switch', 'label', 'field'],
  248: ['collapsible', 'tabs', 'pagination'],
  249: ['combobox', 'command', 'select', 'native-select'],
  250: ['context-menu', 'dropdown-menu', 'menubar', 'navigation-menu'],
  251: ['dialog', 'drawer', 'sheet', 'sidebar'],
  252: ['hover-card', 'popover', 'tooltip', 'toast'],
  253: ['input', 'input-group', 'input-otp', 'textarea'],
  254: ['attachment', 'bubble', 'marker', 'message', 'message-scroller'],
  255: ['code-block', 'trace', 'questionnaire'],
  256: ['table', 'data-table', 'typography'],
}

const notes: Record<string, string> = {
  typography: `Base UI's page redirects to Typeset, a styling system with no shared section, so the comparable material is the pinned [typography.mdx](${pinned}/apps/v4/content/docs/components/base/typography.mdx) RemixCN's page follows.`,
}

const companions: { name: string; batch: number; shadcn?: string; note: string }[] = [
  {
    name: 'form',
    batch: 253,
    note: `A companion recipe to shadcn's [Forms guide](${shadcn}/docs/forms), which has no Components page.`,
  },
  {
    name: 'sonner',
    batch: 252,
    shadcn: `${shadcn}/docs/components/base/sonner`,
    note: "Base UI's Sonner URL redirects to Toast, which counts once, as Toast's row. RemixCN keeps Sonner's names on top of Toast.",
  },
]

/** The component slugs a page links under `prefix`, such as `/docs/components/base/`, in their first order. */
export function componentLinks(html: string, page: string, prefix: string): string[] {
  let slugs = [...html.matchAll(/href="([^"#?]*)"/g)]
    .map((match) => new URL(match[1], page).pathname)
    .filter((path) => path.startsWith(prefix) && path.length > prefix.length)
    .map((path) => path.slice(prefix.length).replace(/\/$/, ''))
  return [...new Set(slugs)]
}

export function sitemapPaths(xml: string): string[] {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1].trim()).pathname)
}

async function text(url: string) {
  let response = await fetch(url, { signal: AbortSignal.timeout(30_000) })
  if (!response.ok) throw new Error(`${url} answered ${response.status}`)
  return response.text()
}

/** The URL's own status, and where its redirects end. */
async function checkRoute(url: string, index: boolean, sitemap: boolean): Promise<RouteCheck> {
  let response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(30_000) })
  let check: RouteCheck = { url, status: response.status, index, sitemap }
  if (response.status >= 300 && response.status < 400) {
    let final = await fetch(url, { signal: AbortSignal.timeout(30_000) })
    check.redirectsTo = final.url
    if (!final.ok) check.status = final.status
  }
  return check
}

function zurichTime(date: Date) {
  let parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Zurich',
    dateStyle: 'short',
    timeStyle: 'short',
    hourCycle: 'h23',
  }).format(date)
  return `${parts.replace(',', '')} Europe/Zurich`
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  let catalog = JSON.parse(readFileSync(new URL('../../registry/catalog.json', import.meta.url), 'utf8')) as {
    entries: { name: string; title: string }[]
  }
  let titles = new Map(catalog.entries.map((entry) => [entry.name, entry.title]))
  let batchOf = new Map(Object.entries(batches).flatMap(([batch, names]) => names.map((name) => [name, Number(batch)])))

  let sources = {
    shadcnIndex: `${shadcn}/docs/components`,
    shadcnSitemap: `${shadcn}/sitemap.xml`,
    remixcnIndex: `${remixcn}/docs/components/`,
    remixcnSitemap: `${remixcn}/sitemap.xml`,
  }
  let checkedAt = zurichTime(new Date())
  let [shadcnIndexHtml, shadcnSitemapXml, remixcnIndexHtml, remixcnSitemapXml] = await Promise.all(
    Object.values(sources).map(text),
  )
  let shadcnIndex = componentLinks(shadcnIndexHtml, sources.shadcnIndex, '/docs/components/base/')
  let shadcnSitemap = sitemapPaths(shadcnSitemapXml)
    .filter((path) => path.startsWith('/docs/components/base/'))
    .map((path) => path.slice('/docs/components/base/'.length))
  let remixcnIndex = componentLinks(remixcnIndexHtml, sources.remixcnIndex, '/docs/components/')
  let remixcnSitemap = sitemapPaths(remixcnSitemapXml)
    .filter((path) => /^\/docs\/components\/[^/]+\/$/.test(path))
    .map((path) => path.split('/')[3])

  let upstream = [...new Set([...shadcnIndex, ...shadcnSitemap])].sort()
  let alternates = Object.fromEntries(
    ['radix', 'aria'].map((library) => {
      let names = sitemapPaths(shadcnSitemapXml)
        .filter((path) => path.startsWith(`/docs/components/${library}/`))
        .map((path) => path.split('/')[4])
      return [library, { count: names.length, withoutBase: names.filter((name) => !upstream.includes(name)) }]
    }),
  )
  if (upstream.length !== upstreamTotal) {
    process.stderr.write(
      `The shadcn index and sitemap list ${upstream.length} Base UI components, not ${upstreamTotal}.\n`,
    )
  }

  let components: InventoryEntry[] = []
  for (let name of upstream) {
    let batch = batchOf.get(name)
    if (batch === undefined) throw new Error(`${name} has no batch: add it to batches in inventory.ts`)
    let entry: InventoryEntry = {
      name,
      title: titles.get(name) ?? name,
      batch,
      shadcn: await checkRoute(
        `${shadcn}/docs/components/base/${name}`,
        shadcnIndex.includes(name),
        shadcnSitemap.includes(name),
      ),
      remixcn: await checkRoute(
        `${remixcn}/docs/components/${name}/`,
        remixcnIndex.includes(name),
        remixcnSitemap.includes(name),
      ),
    }
    if (notes[name]) entry.note = notes[name]
    components.push(entry)
  }

  let companionRows: Companion[] = []
  for (let companion of companions) {
    let row: Companion = {
      name: companion.name,
      title: titles.get(companion.name) ?? companion.name,
      batch: companion.batch,
      remixcn: await checkRoute(
        `${remixcn}/docs/components/${companion.name}/`,
        remixcnIndex.includes(companion.name),
        remixcnSitemap.includes(companion.name),
      ),
      note: companion.note,
    }
    if (companion.shadcn) {
      row.shadcn = await checkRoute(
        companion.shadcn,
        shadcnIndex.includes(companion.name),
        shadcnSitemap.includes(companion.name),
      )
    }
    companionRows.push(row)
  }

  let unmatched = [...new Set([...remixcnIndex, ...remixcnSitemap])].filter(
    (name) => !upstream.includes(name) && !companions.some((companion) => companion.name === name),
  )
  if (unmatched.length) process.stderr.write(`RemixCN pages without a row: ${unmatched.join(', ')}\n`)

  let inventory: Inventory = {
    checkedAt,
    sources: {
      shadcnIndex: { url: sources.shadcnIndex, count: shadcnIndex.length },
      shadcnSitemap: { url: sources.shadcnSitemap, count: shadcnSitemap.length },
      remixcnIndex: { url: sources.remixcnIndex, count: remixcnIndex.length },
      remixcnSitemap: { url: sources.remixcnSitemap, count: remixcnSitemap.length },
    },
    alternates,
    components: components.sort((a, b) => a.title.localeCompare(b.title)),
    companions: companionRows,
  }
  writeFileSync(new URL('inventory.json', import.meta.url), `${JSON.stringify(inventory, null, 2)}\n`)
  process.stdout.write(
    `${components.length} components and ${companionRows.length} companions, checked ${checkedAt}.\n`,
  )
}
