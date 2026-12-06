// The charts gallery, after shadcn/ui's charts pages (MIT, Copyright (c)
// 2023 shadcn; SOURCES.md names the files): a hero, the categories' links and
// a grid of chart cards across the whole width, without the docs sidebar.
// Each category has a page of its own, such as `charts/bar/`, and `charts/`
// shows the Area charts, as the reference's `/charts` leads to them. Each
// chart is a client entry of its own file in registry/examples/charts/, which
// its View Code shows whole, to copy.
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { visuallyHidden } from '../../../../registry/lib/styles.ts'
import { allCharts, chartCategories } from '../charts.ts'
import type { SiteChart, SiteChartCategory } from '../charts.ts'
import { Hero } from '../hero.tsx'
import { defaultDirectories } from '../../../../packages/cli/src/init.ts'
import { shadcnAddCommand } from '../install.ts'
import { aliasImports, copiedSource, entryOfImport, installedFiles } from '../reference.ts'
import type { DocsPage } from '../page.ts'
import { href } from '../site.ts'
import { A, Code, P, Section, Snippet, SourceDisclosure } from '../ui.tsx'

/** The heading every charts page opens with, as shadcn's do. */
export const heroTitle = 'Beautiful Charts & Graphs'
const heroSummary =
  'A collection of ready-to-use chart components built with RemixCN Chart. From basic charts to rich data displays, copy and paste into your Remix 3 apps.'

const root = new URL('../../../../', import.meta.url)

type ChartComponent = (handle: Handle) => () => RemixNode

/** Each chart's client entry, by its name, read from its file's export, so a chart without one fails the build. */
const components = new Map<string, ChartComponent>(
  await Promise.all(
    allCharts.map(async (chart): Promise<[string, ChartComponent]> => {
      let module = (await import(new URL(chart.file, root).href)) as Record<string, unknown>
      let component = module[chart.exportName]
      if (typeof component !== 'function') throw new Error(`${chart.file} must export ${chart.exportName}`)
      return [chart.name, component as ChartComponent]
    }),
  ),
)

/**
 * What the category's shadcn command adds for the given chart files: every component and
 * helper they import, such as `chart`, `card` and `icons`, without one another
 * of them installs already.
 */
export function chartInstalls(codes: string[]): string[] {
  let imported = [...new Set(codes.flatMap(aliasImports).map(entryOfImport))].sort()
  return imported.filter(
    (name) => !imported.some((other) => other !== name && installedFiles([other]).some((file) => file.item === name)),
  )
}

/** The command a category's page shows, which adds what its charts import. */
export function categoryCommand(category: SiteChartCategory): string {
  return shadcnAddCommand(chartInstalls(category.charts.map((chart) => chart.code)))
}

/** Where a chart's file goes under the app's components directory, such as `charts/chart-area-default.tsx`. */
export const chartPath = (chart: SiteChart) => `charts/${chart.name}.tsx`

/**
 * Each chart's file as its View Code shows it and the reader copies it, by
 * its name: at its path under the default aliases once its category's command
 * ran, with its imports relative to the files the command installs.
 */
export const copiedCharts = new Map(
  chartCategories.flatMap((category) => {
    let names = chartInstalls(category.charts.map((chart) => chart.code))
    return category.charts.map((chart): [string, string] => [
      chart.name,
      copiedSource(chartPath(chart), chart.code, names),
    ])
  }),
)

const headingStyles = css(visuallyHidden)

/**
 * The links to the gallery's categories, as the reference's charts
 * navigation: the current page's marked as the page, or on `charts/` the
 * category it shows marked as current.
 */
function CategoryNav(handle: Handle<{ current: string; shown?: boolean }>) {
  return () => (
    <div id="charts" data-docs-gallery-nav="">
      <div data-docs-gallery-container="">
        <nav aria-label="Chart categories" data-docs-gallery-categories="">
          <ul>
            {chartCategories.map((category) => (
              <li key={category.name}>
                <a
                  href={`${href(category.path)}#charts`}
                  aria-current={
                    category.name !== handle.props.current ? undefined : handle.props.shown ? 'true' : 'page'
                  }
                >
                  {category.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}

/** One chart: its card running in the page, then its file behind View Code. */
function ChartItem(handle: Handle<{ chart: SiteChart }>) {
  return () => {
    let { chart } = handle.props
    let Chart = components.get(chart.name)!
    let file = `${chart.name}.tsx`
    return (
      <div id={chart.name} data-docs-chart={chart.name} data-full-width={chart.fullWidth ? '' : undefined}>
        <div data-docs-chart-preview="">
          <Chart />
        </div>
        <SourceDisclosure
          title={file}
          code={copiedCharts.get(chart.name)!}
          label={`the ${file} source`}
          language="tsx"
        />
      </div>
    )
  }
}

/** How a chart reaches an app. */
function Notes(handle: Handle<{ category: SiteChartCategory; unsearched?: boolean }>) {
  return () => {
    let { category, unsearched } = handle.props
    return (
      <div data-docs-gallery-notes="">
        <Section id="add-a-chart" title="Add a chart" unsearched={unsearched}>
          <P>
            Each chart is one file to copy into your app, built from <A to="docs/components/chart/">Chart</A> and the
            components it imports. Add them with the CLI, set up as the{' '}
            <A to="docs/installation/">Installation guide</A> shows, then copy the chart's file to <Code>charts/</Code>{' '}
            under your components directory, <Code>{defaultDirectories.components}</Code> by default. Its imports are
            relative paths to the files the CLI installs in the default directories,{' '}
            <Code>{defaultDirectories.ui}</Code> and <Code>{defaultDirectories.lib}</Code>. If your{' '}
            <Code>components.json</Code> names other directories, change those paths to match.
          </P>
          <Snippet
            title="Terminal"
            code={categoryCommand(category)}
            label={`the ${category.title.toLowerCase()} add command`}
            language="bash"
          />
          <P>
            Each chart is a client entry, so it measures its box and the pointer and arrow keys inspect its values.
            Without JavaScript, it shows as the server drew it, with a summary and a table for assistive technology.
          </P>
        </Section>
      </div>
    )
  }
}

/** A charts page: the hero, the categories' links, a category's charts, and how to add them. */
function Gallery(handle: Handle<{ category: SiteChartCategory; unsearched?: boolean }>) {
  return () => {
    let { category, unsearched = false } = handle.props
    return (
      <>
        <Hero
          id="charts-title"
          title={heroTitle}
          summary={heroSummary}
          primary={{ title: 'Browse Charts', href: '#charts' }}
          secondary={{ title: 'Documentation', href: href('docs/components/chart/') }}
        />
        <CategoryNav current={category.name} shown={unsearched} />
        <div data-docs-gallery-body="">
          <div data-docs-gallery-container="">
            <section aria-labelledby={`${category.name}-charts`} data-docs-unsearched={unsearched ? '' : undefined}>
              <h2 id={`${category.name}-charts`} mix={headingStyles}>
                {category.title}
              </h2>
              <div data-docs-chart-grid="">
                {category.charts.map((chart) => (
                  <ChartItem key={chart.name} chart={chart} />
                ))}
              </div>
            </section>
            <Notes category={category} unsearched={unsearched} />
          </div>
        </div>
      </>
    )
  }
}

const sections = (category: SiteChartCategory) => [
  { id: `${category.name}-charts`, title: category.title },
  { id: 'add-a-chart', title: 'Add a chart' },
]

/** The page of each category, such as `charts/area/`. */
export const chartCategoryPages: DocsPage[] = chartCategories.map((category) => ({
  path: category.path,
  title: category.title,
  navTitle: category.title,
  crumbTitle: category.title,
  summary: `${category.description} Each one is a RemixCN Chart in a card, with its source to copy.`,
  seo: { title: `${category.title} for Remix V3: examples to copy` },
  keywords: ['charts', 'graphs', 'chart', category.name, ...category.charts.map((chart) => chart.title)],
  sections: sections(category),
  gallery: true,
  Content: () => () => <Gallery category={category} />,
}))

const [firstCategory] = chartCategories

/** `charts/`: the section's own page, which shows the first category's charts, as the reference's leads to its Area charts. */
export const page: DocsPage = {
  path: 'charts/',
  title: 'Charts',
  navTitle: 'Charts',
  crumbTitle: 'Charts',
  summary: 'Ready-to-use charts to copy into your Remix app, built with RemixCN Chart.',
  seo: {
    title: 'Charts for Remix V3: examples to copy',
    description: `${allCharts.length} ready-to-use chart examples for Remix 3 apps, built with RemixCN Chart: ${chartCategories.map((category) => category.title.toLowerCase()).join(', ')}. Copy each one's source into your app.`,
  },
  keywords: ['charts', 'graphs', 'examples', 'gallery'],
  sections: sections(firstCategory!),
  gallery: true,
  Content: () => () => <Gallery category={firstCategory!} unsearched />,
}
