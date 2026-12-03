// The Blocks section: whole layouts to copy, such as a page with its sidebar.
// `blocks/` opens on the featured Dashboard collection, as shadcn's Blocks page
// opens on its dashboard, and each category has a
// page of its own, such as `blocks/sidebar/`. Each block shows running in a
// frame of its own preview page, with its add command and every file's source.
// The site's catalog of blocks in blocks.ts drives these pages and the
// preview pages alike.
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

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

const loginRoute = `import { Page as LoginPage } from './ui/public/components/blocks/login-01/page.tsx'

router.get('/login', (context) =>
  context.render(
    <Document title="Login">
      <LoginPage action="/login" forgotPasswordHref="/forgot-password" signUpHref="/signup" />
    </Document>,
  ),
)

router.post('/login', async ({ request }) => {
  let form = await request.formData()
  let email = String(form.get('email') ?? '')
  let password = String(form.get('password') ?? '')
  // Check them with your own sign-in, keep the session, then go on with GET.
  return new Response(null, { status: 303, headers: { Location: '/' } })
})
`

const signupRoute = `import { Page as SignupPage } from './ui/public/components/blocks/signup-01/page.tsx'

router.get('/signup', (context) =>
  context.render(
    <Document title="Sign up">
      <SignupPage action="/signup" signInHref="/login" />
    </Document>,
  ),
)

router.post('/signup', async ({ request }) => {
  let form = await request.formData()
  let name = String(form.get('name') ?? '')
  let email = String(form.get('email') ?? '')
  let password = String(form.get('password') ?? '')
  let confirmation = String(form.get('confirm-password') ?? '')
  // Check them again here: a form sent without the script skips the browser's match check.
  // Create the account with your own sign-up, keep the session, then go on with GET.
  return new Response(null, { status: 303, headers: { Location: '/' } })
})
`

/** A section a category adds before its blocks, such as how to connect them to an app. */
interface CategoryGuide {
  id: string
  title: string
  Content: () => () => RemixNode
}

const guides: Record<string, CategoryGuide> = {
  login: {
    id: 'your-routes',
    title: 'Your routes',
    Content: () => () => (
      <>
        <P>
          Each Login block's <Code>Page</Code> takes your routes as props. With <Code>action</Code>, its form posts{' '}
          <Code>email</Code> and <Code>password</Code> there, also before its script runs and without it. Login 05 asks
          only for <Code>email</Code>, such as to send a sign-in link. Without <Code>action</Code>, it's the demo shown
          here: it says what it would send and sends nothing.
        </P>
        <P>
          <Code>forgotPasswordHref</Code> and <Code>signUpHref</Code> take your recovery and sign-up pages, and Login
          03, 04 and 05 also take <Code>termsHref</Code> and <Code>privacyHref</Code>. The provider buttons do nothing:
          make each a link to your provider's sign-in route.
        </P>
        <Snippet title="app/router.tsx" code={loginRoute} label="the login route example" />
      </>
    ),
  },
  signup: {
    id: 'your-routes',
    title: 'Your routes',
    Content: () => () => (
      <>
        <P>
          Each Signup block's <Code>Page</Code> takes your routes as props. With <Code>action</Code>, its form posts
          there, also before its script runs and without it: Signup 01, 02 and 03 send <Code>name</Code>,{' '}
          <Code>email</Code>, <Code>password</Code> and <Code>confirm-password</Code>, Signup 04 the same without{' '}
          <Code>name</Code>, and Signup 05 only <Code>email</Code>. The browser asks for 8 characters and, once the
          script runs, a matching confirmation, so check both again on your server. Without <Code>action</Code>, it's
          the demo shown here: it says what it would send and sends nothing.
        </P>
        <P>
          <Code>signInHref</Code> takes your sign-in page, and Signup 03, 04 and 05 also take <Code>termsHref</Code> and{' '}
          <Code>privacyHref</Code>. The provider buttons do nothing: make each a link to your provider's sign-up route.
        </P>
        <Snippet title="app/router.tsx" code={signupRoute} label="the signup route example" />
      </>
    ),
  },
}

/**
 * A category's blocks. On `blocks/`, which repeats the featured category's,
 * the search leaves them to the category's own page.
 */
function Collection(handle: Handle<{ category: SiteCategory; unsearched?: boolean }>) {
  return () => {
    let { category, unsearched } = handle.props
    let guide = guides[category.name]

    return (
      <>
        <CategoryNav current={category.name} />
        <P>
          Each block installs with shadcn's CLI, set up as the <A to="docs/installation/">Installation guide</A> shows.
          Its files land in <Code>components/blocks/&lt;name&gt;/</Code>, so blocks never replace each other's files,
          and it brings the components it uses. Its links and forms are demos: give them your own routes.
        </P>
        {guide ? (
          <Section id={guide.id} title={guide.title} unsearched={unsearched}>
            <guide.Content />
          </Section>
        ) : null}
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
    seo: { title: `${category.title} blocks for Remix V3` },
    keywords: ['blocks', 'layout', 'template', category.name, ...category.blocks.map((block) => block.name)],
    sections: [
      ...(guides[category.name] ? [{ id: guides[category.name]!.id, title: guides[category.name]!.title }] : []),
      ...category.blocks.map((block) => ({ id: block.name, title: block.title })),
    ],
    wide: true,
    Content: () => () => <Collection category={category} />,
  }
}

/** The blocks that ship, counted by category, such as "16 sidebar blocks, 5 login blocks and 1 dashboard block". */
export function blockCount(categories: readonly Pick<SiteCategory, 'title' | 'blocks'>[]): string {
  let counts = categories.map(
    (category) =>
      `${category.blocks.length} ${category.title.toLowerCase()} block${category.blocks.length === 1 ? '' : 's'}`,
  )
  return counts.length < 2 ? (counts[0] ?? 'no blocks yet') : `${counts.slice(0, -1).join(', ')} and ${counts.at(-1)}`
}

/** The page of each category that ships, such as `blocks/sidebar/`. */
export const blockCategoryPages: DocsPage[] = blockCategories.map(categoryPage)

/** The category `blocks/` opens on: Dashboard, as shadcn's Blocks page opens on its dashboard, else the first. */
const featured = blockCategories.find((category) => category.name === 'dashboard') ?? blockCategories[0]!

/** `blocks/`: the section's own page, which opens on the featured category's collection. */
export const page: DocsPage = {
  ...categoryPage(featured),
  path: 'blocks/',
  title: 'Blocks',
  navTitle: 'Blocks',
  crumbTitle: 'Blocks',
  summary: 'Whole layouts to copy into your Remix app, built from RemixCN components.',
  seo: {
    title: 'Blocks for Remix V3: whole layouts to copy',
    description: `Whole page layouts for Remix 3 apps, built from RemixCN components: ${blockCount(blockCategories)}. Preview each block, read its source, and add it with one command.`,
  },
  keywords: ['blocks', 'layouts', 'templates', 'examples'],
  Content: () => () => <Collection category={featured} unsearched />,
}
