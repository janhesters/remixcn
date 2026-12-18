// The Blocks gallery, after shadcn/ui's Blocks pages (MIT, Copyright (c)
// 2023 shadcn; SOURCES.md names the files): a hero, the categories' links and
// each block's viewer across the whole width, without the docs sidebar.
// `blocks/` features the blocks shadcn's Blocks page features, in its order,
// and each category has a page of its own, such as `blocks/sidebar/`. The
// Dashboard category keeps its page, which the navigation leaves out, as the
// reference hides it. Each block shows running in a frame of its own preview
// page, with its add command and every file's source. The site's catalog of
// blocks in blocks.ts drives these pages and the preview pages alike.
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { button } from '../../../../registry/ui/button.tsx'
import { blockCategories, featuredBlocks, fileTree, hiddenCategories } from '../blocks.ts'
import type { SiteBlock, SiteCategory } from '../blocks.ts'
import { Hero } from '../hero.tsx'
import { loginRoutes } from '../login-routes.ts'
import type { DocsPage } from '../page.ts'
import { BlockFiles, BlockViewer, blockViewIds, filePaneId } from '../public/block-viewer.tsx'
import { languageOf } from '../public/highlight.ts'
import { href } from '../site.ts'
import { A, Code, CodePane, List, P, Section, Snippet } from '../ui.tsx'

/** The heading every Blocks gallery page opens with, as shadcn's do. */
export const heroTitle = 'Building Blocks for the Web'
const heroSummary =
  'Clean, modern building blocks. Copy and paste them into your Remix 3 apps. Built from RemixCN components. Open Source. Free forever.'

/** Where Browse all blocks and Browse more blocks lead, as the reference's lead to its Sidebar collection. */
const browseAll = href('blocks/sidebar/')

/**
 * The Code view's panes. Once BlockFiles runs, the pane of the file it marks
 * fills the box, and the others hide; without scripting, every pane shows,
 * one after the other. Remix layers each css() rule apart, and docs.css's
 * app layer would beat them all, so one rule holds all of it.
 */
function panesRule(count: number) {
  return css({
    '& [data-docs-block-file]': { display: 'flex', flexDirection: 'column', minHeight: 0 },
    '@media (scripting: enabled)': {
      '&:has([data-docs-block-tree][data-docs-ready]) [data-docs-block-file]': { display: 'none' },
      ...Object.fromEntries(
        Array.from({ length: count }, (_, index) => [
          `&:has([data-docs-block-file-button="${index}"][aria-current="true"]) [data-docs-block-file="${index}"]`,
          { display: 'flex', flex: '1 1 auto' },
        ]),
      ),
    },
  })
}

/** The links to the gallery's pages: Featured first, then each category the navigation lists, the current one marked. */
function CategoryNav(handle: Handle<{ current?: string }>) {
  return () => {
    let links = [
      { name: '', title: 'Featured', href: href('blocks/') },
      ...blockCategories
        .filter((category) => !hiddenCategories.has(category.name))
        .map((category) => ({ name: category.name, title: category.title, href: href(category.path) })),
    ]
    return (
      <div id="blocks" data-docs-gallery-nav="">
        <div data-docs-gallery-container="">
          <nav aria-label="Block categories" data-docs-gallery-categories="">
            <ul>
              {links.map((link) => (
                <li key={link.name}>
                  <a href={link.href} aria-current={link.name === handle.props.current ? 'page' : undefined}>
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href={browseAll} data-docs-gallery-all="" mix={button({ variant: 'secondary', size: 'sm' })}>
            Browse all blocks
          </a>
        </div>
      </div>
    )
  }
}

/** One block: its toolbar and preview, then its files for the Code view. */
function BlockSection(handle: Handle<{ block: SiteBlock; unsearched?: boolean }>) {
  return () => {
    let { block, unsearched } = handle.props
    let paths = block.files.map((file) => file.installsTo)
    let views = blockViewIds(block.name)

    return (
      <section
        aria-labelledby={block.name}
        data-docs-block={block.name}
        data-docs-unsearched={unsearched ? '' : undefined}
        style={{ '--docs-block-height': block.height }}
      >
        <h2 id={block.name} data-docs-block-title="">
          {block.title}
        </h2>
        <p data-docs-block-heading="">
          <span data-docs-block-summary="">{block.description}</span> <code data-docs-block-name="">{block.name}</code>
        </p>
        <BlockViewer
          name={block.name}
          title={block.title}
          description={block.description}
          src={block.preview}
          frame={block.frame?.url}
          command={block.command}
        />
        <pre data-docs-block-command="" data-language="bash">
          <code>{block.command}</code>
        </pre>
        <div
          id={views.panel('code')}
          role="tabpanel"
          aria-labelledby={views.tab('code')}
          data-docs-block-code=""
          mix={panesRule(block.files.length)}
        >
          <BlockFiles name={block.name} title={block.title} files={paths} tree={fileTree(paths)} />
          <div data-docs-block-panes="">
            {block.files.map((file, index) => (
              <div key={file.path} id={filePaneId(block.name, index)} data-docs-block-file={index}>
                <CodePane
                  title={file.installsTo}
                  code={file.code}
                  label={`the ${file.installsTo} source`}
                  language={languageOf(file.installsTo)}
                  colorOnOpen
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }
}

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
          Each Login block's <Code>Page</Code> takes your routes as props. With <Code>action</Code>, its form posts
          there with <Code>method="post"</Code>, also before its script runs and without it. Without <Code>action</Code>
          , it's the demo shown here: it says what it would send and sends nothing. The provider buttons do nothing:
          make each a link to your provider's sign-in route.
        </P>
        <List>
          <li>
            Login 01 and 02 post <Code>email</Code> and <Code>password</Code>, and take <Code>forgotPasswordHref</Code>{' '}
            and <Code>signUpHref</Code>.
          </li>
          <li>
            Login 03 and 04 post the same fields and also take <Code>termsHref</Code> and <Code>privacyHref</Code>.
          </li>
          <li>
            Login 05 posts only <Code>email</Code>, such as to send a sign-in link. It has no password, so it takes no{' '}
            <Code>forgotPasswordHref</Code>: only <Code>signUpHref</Code>, <Code>termsHref</Code> and{' '}
            <Code>privacyHref</Code>.
          </li>
        </List>
        <P>
          The files below give Login 01 the <Code>/login</Code> route in an app that <Code>npx remix new</Code> set up,
          with the block added as above. Add the route to the route map:
        </P>
        <Snippet title={loginRoutes.routes.file} code={loginRoutes.routes.code} label="the login route" />
        <P>
          Put your own sign-in in one place. This one knows a made-up account, so the example runs; check your own
          accounts there instead:
        </P>
        <Snippet title={loginRoutes.signIn.file} code={loginRoutes.signIn.code} label="the sign-in check" />
        <P>
          The session keeps the user signed in between requests. Remix's session middleware keeps it in a signed,
          HTTP-only cookie, so set <Code>SESSION_SECRET</Code> on your server to a long random value:
        </P>
        <Snippet title={loginRoutes.session.file} code={loginRoutes.session.code} label="the session cookie" />
        <P>
          The controller renders the block in the starter's <Code>Document</Code>, from{' '}
          <Code>app/actions/document.tsx</Code>. Its action reads the fields, checks them again, since a post can skip
          the browser's checks, and signs in. A refused post comes back with the form and a message, status 400 or 401.
          A sign-in starts a new session with the user's ID and only then redirects, with status 303, so a reload
          doesn't post again:
        </P>
        <Snippet title={loginRoutes.controller.file} code={loginRoutes.controller.code} label="the login controller" />
        <P>
          Then add the session middleware and map the controller beside the starter's. Every later action reads the user
          with <Code>context.session.get('userId')</Code>. <Code>cop()</Code> refuses a post another site's page sends,
          by the <Code>Sec-Fetch-Site</Code> and <Code>Origin</Code> headers browsers add, so no other site can sign
          your visitors in to an account it chose:
        </P>
        <Snippet title={loginRoutes.router.file} code={loginRoutes.router.code} label="the router" />
        <P>
          For Login 05, the controller reads only <Code>email</Code>, sends the link, and comes back to the page with a
          note:
        </P>
        <Snippet title={loginRoutes.emailOnly.file} code={loginRoutes.emailOnly.code} label="the Login 05 controller" />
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
          Three helpers do this on the form you own, and the add command installs them with the block:{' '}
          <Code>demoForm({'{ action, onDemo }'})</Code> from <Code>demo-form.ts</Code> keeps a submit only while the
          form has no route, <Code>disabledUntilRunning()</Code> from <Code>aria.ts</Code> keeps a routeless form's
          submit button disabled until the script runs, and in Signup 01 to 04, <Code>matchFields()</Code> from{' '}
          <Code>match-fields.tsx</Code> gives the confirmation the browser's own message while it differs from the
          password.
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

/** How a block reaches an app, and a category's own guide, after its blocks. */
function Notes(handle: Handle<{ guide?: CategoryGuide; example: SiteBlock; unsearched?: boolean }>) {
  return () => {
    let { guide, example, unsearched } = handle.props
    return (
      <div data-docs-gallery-notes="">
        <Section id="add-a-block" title="Add a block" unsearched={unsearched}>
          <P>
            Each block installs with shadcn's CLI, set up as the <A to="docs/installation/">Installation guide</A>{' '}
            shows. Its files land in <Code>components/blocks/&lt;name&gt;/</Code>, so blocks never replace each other's
            files, and it brings the components it uses. Its links and forms are demos: give them your own routes. The
            command can also name the block's payload by its URL:
          </P>
          <Snippet
            title="Terminal"
            code={`npx shadcn@latest add ${example.payload}`}
            label={`the ${example.name} add command by URL`}
            language="bash"
          />
        </Section>
        {guide ? (
          <Section id={guide.id} title={guide.title} unsearched={unsearched}>
            <guide.Content />
          </Section>
        ) : null}
      </div>
    )
  }
}

/** A gallery page: the hero, the categories' links, the blocks, and the notes on adding them. */
function Gallery(
  handle: Handle<{
    current?: string
    blocks: SiteBlock[]
    guide?: CategoryGuide
    more?: boolean
    unsearched?: boolean
  }>,
) {
  return () => {
    let { current, blocks, guide, more = false, unsearched } = handle.props
    return (
      <>
        <Hero
          id="blocks-title"
          title={heroTitle}
          summary={heroSummary}
          primary={{ title: 'Browse Blocks', href: '#blocks' }}
          secondary={{ title: 'View Components', href: href('docs/components/') }}
        />
        <CategoryNav current={current} />
        <div data-docs-gallery-body="">
          <div data-docs-gallery-container="">
            <div data-docs-gallery-blocks="">
              {blocks.map((block) => (
                <BlockSection key={block.name} block={block} unsearched={unsearched} />
              ))}
              {more ? (
                <div data-docs-gallery-more="">
                  <a href={browseAll} mix={button({ variant: 'outline' })}>
                    Browse more blocks
                  </a>
                </div>
              ) : null}
            </div>
            <Notes guide={guide} example={blocks[0]!} unsearched={unsearched} />
          </div>
        </div>
      </>
    )
  }
}

const noteSections = (guide?: CategoryGuide) => [
  { id: 'add-a-block', title: 'Add a block' },
  ...(guide ? [{ id: guide.id, title: guide.title }] : []),
]

/** The blocks that ship, counted by category, such as "16 sidebar blocks, 5 login blocks and 1 dashboard block". */
export function blockCount(categories: readonly Pick<SiteCategory, 'title' | 'blocks'>[]): string {
  let counts = categories.map(
    (category) =>
      `${category.blocks.length} ${category.title.toLowerCase()} block${category.blocks.length === 1 ? '' : 's'}`,
  )
  return counts.length < 2 ? (counts[0] ?? 'no blocks yet') : `${counts.slice(0, -1).join(', ')} and ${counts.at(-1)}`
}

/** The page of each category that ships, such as `blocks/sidebar/`. */
export const blockCategoryPages: DocsPage[] = blockCategories.map((category) => ({
  path: category.path,
  title: `${category.title} blocks`,
  navTitle: category.title,
  crumbTitle: category.title,
  summary: `${category.description} Preview each one, read its source, and add it with one command.`,
  seo: { title: `${category.title} blocks for Remix V3` },
  keywords: ['blocks', 'layout', 'template', category.name, ...category.blocks.map((block) => block.name)],
  sections: [
    ...category.blocks.map((block) => ({ id: block.name, title: block.title })),
    ...noteSections(guides[category.name]),
  ],
  gallery: true,
  Content: () => () => <Gallery current={category.name} blocks={category.blocks} guide={guides[category.name]} />,
}))

/** `blocks/`: the section's own page, which features the reference's blocks, then leads to the rest. */
export const page: DocsPage = {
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
  sections: [...featuredBlocks.map((block) => ({ id: block.name, title: block.title })), ...noteSections()],
  gallery: true,
  Content: () => () => <Gallery current="" blocks={featuredBlocks} more unsearched />,
}
