// The Blocks section: whole layouts to copy, such as a page with its sidebar.
// `blocks/` opens on the first category's collection, and each category has a
// page of its own, such as `blocks/sidebar/`. Each block shows running in a
// frame of its own preview page, with its add command and every file's source.
// The site's catalog of blocks in blocks.ts drives these pages and the
// preview pages alike.
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { blockCategories } from '../blocks.ts'
import type { SiteBlock, SiteCategory } from '../blocks.ts'
import type { DocsPage } from '../page.ts'
import { BlockPreview } from '../public/block-preview.tsx'
import { languageOf } from '../public/highlight.ts'
import { href } from '../site.ts'
import { A, Code, CodePane, P, Section, Snippet } from '../ui.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: string) => ({ fontSize: `var(--text-${size})`, lineHeight: `var(--text-${size}--line-height)` })

const styles = {
  categories: css({ display: 'flex', flexWrap: 'wrap', gap: space(2), margin: 0, padding: 0, listStyle: 'none' }),
  category: css({
    display: 'inline-flex',
    alignItems: 'center',
    minHeight: space(8),
    paddingInline: space(3),
    borderRadius: 'var(--radius-full, 9999px)',
    ...text('sm'),
    fontWeight: 500,
    color: 'var(--muted-foreground)',
    textDecoration: 'none',
    '&:hover': { color: 'var(--foreground)' },
    '&[aria-current="page"]': { backgroundColor: 'var(--muted)', color: 'var(--foreground)' },
  }),
  description: css({ margin: 0, ...text('sm'), color: 'var(--muted-foreground)' }),
  links: css({ display: 'flex', flexWrap: 'wrap', gap: space(4), margin: 0, ...text('sm') }),
  files: css({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: space(3),
    '& > summary': { cursor: 'pointer', ...text('sm'), fontWeight: 500, inlineSize: 'fit-content' },
  }),
  fileList: css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4) }),
}

/** The links to every category that ships, the current one marked. */
function CategoryNav(handle: Handle<{ current: string }>) {
  return () => (
    <nav aria-label="Block categories">
      <ul mix={styles.categories}>
        {blockCategories.map((category) => (
          <li key={category.name}>
            <a
              href={href(category.path)}
              aria-current={category.name === handle.props.current ? 'page' : undefined}
              mix={styles.category}
            >
              {category.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** One block: its preview, its add command, and its files' source. */
function BlockViewer(handle: Handle<{ block: SiteBlock; unsearched?: boolean }>) {
  return () => {
    let { block, unsearched } = handle.props

    return (
      <div data-docs-block={block.name}>
        <Section id={block.name} title={block.title} unsearched={unsearched}>
          <p mix={styles.description}>{block.description}</p>
          <BlockPreview title={block.title} src={block.preview} />
          <p mix={styles.links}>
            <A href={block.preview}>Open {block.title} on its own page</A>
            <A href={block.upstream.docs}>shadcn/ui's {block.title}</A>
          </p>
          <Snippet title="Install" code={block.command} label={`the ${block.name} add command`} language="bash" />
          <details data-docs-block-files="" mix={styles.files}>
            <summary>
              Source: {block.files.length} {block.files.length === 1 ? 'file' : 'files'}
            </summary>
            <div mix={styles.fileList}>
              {block.files.map((file) => (
                <CodePane
                  key={file.path}
                  title={file.installsTo}
                  code={file.code}
                  label={`the ${file.installsTo} source`}
                  language={languageOf(file.installsTo)}
                  colorOnOpen
                />
              ))}
            </div>
          </details>
        </Section>
      </div>
    )
  }
}

/**
 * A category's blocks. On `blocks/`, which repeats the first category's,
 * the search leaves them to the category's own page.
 */
function Collection(handle: Handle<{ category: SiteCategory; unsearched?: boolean }>) {
  return () => {
    let { category, unsearched } = handle.props

    return (
      <>
        <CategoryNav current={category.name} />
        <P>
          Each block installs with shadcn's CLI, set up as the <A to="docs/installation/">Installation guide</A> shows.
          Its files land in <Code>components/blocks/&lt;name&gt;/</Code>, so blocks never replace each other's files,
          and it brings the components it uses. Its links and forms are demos: give them your own routes.
        </P>
        {category.blocks.map((block) => (
          <BlockViewer key={block.name} block={block} unsearched={unsearched} />
        ))}
      </>
    )
  }
}

function categoryPage(category: SiteCategory): DocsPage {
  return {
    path: category.path,
    title: `${category.title} blocks`,
    navTitle: category.title,
    crumbTitle: category.title,
    summary: `${category.description} Preview each one, read its source, and add it with one command.`,
    keywords: ['blocks', 'layout', 'template', category.name, ...category.blocks.map((block) => block.name)],
    sections: category.blocks.map((block) => ({ id: block.name, title: block.title })),
    wide: true,
    Content: () => () => <Collection category={category} />,
  }
}

/** The page of each category that ships, such as `blocks/sidebar/`. */
export const blockCategoryPages: DocsPage[] = blockCategories.map(categoryPage)

const first = blockCategories[0]!

/** `blocks/`: the section's own page, which opens on the first category's collection. */
export const page: DocsPage = {
  ...categoryPage(first),
  path: 'blocks/',
  title: 'Blocks',
  navTitle: 'Blocks',
  crumbTitle: 'Blocks',
  summary: 'Whole layouts to copy into your Remix app, built from RemixCN components.',
  keywords: ['blocks', 'layouts', 'templates', 'examples'],
  Content: () => () => <Collection category={first} unsearched />,
}
