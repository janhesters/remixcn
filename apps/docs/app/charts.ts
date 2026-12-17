// The site's charts gallery, read at build time on the server from the
// catalog: each category in upstream's order, and each chart's title, file,
// export, source and upstream links. The gallery's pages and the import map
// both read it, so every chart in the catalog shows and hydrates.
import { readFileSync } from 'node:fs'

import { href } from './site.ts'

const root = new URL('../../../', import.meta.url)

interface CatalogChart {
  name: string
  title: string
  category: string
  source: string
  docs: string
  target: string
  fullWidth?: boolean
}

interface CatalogChartCategory {
  name: string
  title: string
  description: string
}

export interface CatalogCharts {
  categories: CatalogChartCategory[]
  items: CatalogChart[]
}

export interface SiteChart {
  /** The upstream example's ID, which is also its anchor, such as `chart-area-default`. */
  name: string
  title: string
  category: string
  /** Its file in registry/examples/charts/. */
  file: string
  /** The client entry the file exports, such as `ChartAreaDefault`, upstream's name. */
  exportName: string
  /** The whole file, which its code view shows and copies. */
  code: string
  /** Whether it takes the grid's whole width, as upstream's interactive charts do. */
  fullWidth: boolean
  upstream: { source: string; docs: string }
}

export interface SiteChartCategory {
  name: string
  title: string
  description: string
  /** The page path of its charts, such as `charts/area/`. */
  path: string
  charts: SiteChart[]
}

/** The export a chart's file names after it, as upstream's: `chart-area-default` exports `ChartAreaDefault`. */
export function chartExport(name: string): string {
  return name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
}

/** Builds the gallery's categories from the catalog, each chart with its file's source. */
export function siteCharts(catalog: CatalogCharts, readSource: (path: string) => string): SiteChartCategory[] {
  return catalog.categories.map((category) => ({
    name: category.name,
    title: category.title,
    description: category.description,
    path: `charts/${category.name}/`,
    charts: catalog.items
      .filter((chart) => chart.category === category.name)
      .map((chart) => ({
        name: chart.name,
        title: chart.title,
        category: chart.category,
        file: chart.target,
        exportName: chartExport(chart.name),
        // Read as a page renders, so a server that replaced the chart in place shows its new source.
        get code() {
          return readSource(chart.target)
        },
        fullWidth: chart.fullWidth === true,
        upstream: { source: chart.source, docs: chart.docs },
      })),
  }))
}

/** The gallery's categories, in upstream's order. */
export const chartCategories: SiteChartCategory[] = siteCharts(
  (JSON.parse(readFileSync(new URL('registry/catalog.json', root), 'utf8')) as { charts: CatalogCharts }).charts,
  (path) => readFileSync(new URL(path, root), 'utf8'),
)

/** Every chart, in the order of its category and the catalog. */
export const allCharts: SiteChart[] = chartCategories.flatMap((category) => category.charts)

/** Where the gallery starts: its first category, as upstream's `/charts` leads to its Area charts. */
export const chartsHome = href('charts/')
