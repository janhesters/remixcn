import { shadcnCommands } from '../install.ts'
import type { DocsPage } from '../page.ts'
import { A, Callout, Code, List, NeedsRelease, P, Question, Section, Snippet, TaskCards } from '../ui.tsx'

const sections = {
  what: { id: 'what-it-is', title: 'What it is' },
  how: { id: 'how-it-works', title: 'How it works' },
  needs: { id: 'what-your-app-needs', title: 'What your app needs' },
  docs: { id: 'these-docs', title: 'These docs' },
  faq: { id: 'faq', title: 'FAQ' },
}

/** The questions the docs landing answers, which a test reads in its HTML and its Markdown. */
export const faq = {
  what: 'What is RemixCN?',
  frameworks: 'Does RemixCN work with React Router or Remix 2?',
  shadcn: 'How does RemixCN relate to shadcn/ui?',
  license: 'What license is RemixCN under?',
}

export const page: DocsPage = {
  path: 'docs/',
  title: 'Introduction',
  crumbTitle: 'Docs',
  summary:
    'RemixCN brings shadcn components to Remix V3: a Remix V3 component library whose source you copy into your app and own.',
  seo: {
    title: 'RemixCN docs: shadcn/ui for Remix',
    description:
      'Get started with RemixCN, shadcn components for Remix V3: Remix 3 UI components you copy into your app, a Remix 3 shadcn registry, a CLI and an MCP server.',
  },
  keywords: ['getting started', 'overview', 'source', 'copy', 'own', 'updates', 'principles'],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <P>
        <strong>This is not a component package. It is the source of your Remix 3 components.</strong>
      </P>
      <P>
        shadcn/ui is a set of components you copy into a React app instead of installing a package. RemixCN does the
        same for Remix 3, and keeps shadcn's component names, parts and theme tokens. It is built around these
        principles:
      </P>
      <List>
        <li>
          <strong>Open code:</strong> each component is a file in your app, and you change it like your own code.
        </li>
        <li>
          <strong>Remix all the way down:</strong> components are built on Remix's own components, events, mixins and{' '}
          <Code>css()</Code> styles, with no React, Tailwind or headless UI kit.
        </li>
        <li>
          <strong>Distribution:</strong> a Remix 3 shadcn registry in shadcn's format, and a command line that copies an
          item with every file it imports.
        </li>
        <li>
          <strong>Accessible defaults:</strong> shadcn's Neutral theme in light and dark, with text and focus contrast
          checked against WCAG 2.2 AA.
        </li>
        <li>
          <strong>Ready for AI tools:</strong> an MCP server, <Code>llms.txt</Code>, and a Markdown file of every page.
        </li>
      </List>
      <Section {...sections.what}>
        <P>
          RemixCN gives you the component code itself. Each component runs on the server and in the browser through
          Remix 3: the server renders its HTML, and the parts that react to the reader run in a client entry.
        </P>
        <Callout label="One framework">
          RemixCN is for Remix 3 apps only. There's no React, Next.js or Remix 2 version, and nothing to pick a
          framework from.
        </Callout>
        <Question question="How do I get upstream changes once I've changed a component?">
          <P>
            Run <Code>{`${shadcnCommands.namespaced} --dry-run`}</Code> first. It lists each file that would be created
            or overwritten, and writes nothing. Compare those files with your own, and merge the changes you want by
            hand, as with any code you own.
          </P>
          <P>
            After its npm release, a plain <Code>remixcn add</Code> never asks file by file. In a terminal, it lists
            every file that differs and asks once whether to overwrite them all. A yes, like <Code>--overwrite</Code>,
            replaces your changes in each of them. A no writes nothing. The{' '}
            <A to="docs/cli/#safe-overwrite">CLI guide</A> has the details.
          </P>
        </Question>
      </Section>
      <Section {...sections.how}>
        <List ordered>
          <li>
            Set up your app's root once, as the <A to="docs/installation/#shadcn">installation guide</A> shows: shadcn's{' '}
            <Code>components.json</Code> with the <Code>@remixcn</Code> registry, the import aliases and{' '}
            <Code>tsconfig.json</Code>.
          </li>
          <li>shadcn's CLI copies a component and everything it imports, the theme and license texts too:</li>
        </List>
        <Snippet title="Terminal" code={shadcnCommands.namespaced} label="the shadcn add command" />
        <P>The files are yours. Change them like any other file of your app.</P>
        <NeedsRelease>
          Then <Code>remixcn init</Code> and <Code>remixcn add</Code> do the same with relative imports, as the{' '}
          <A to="docs/installation/#cli">RemixCN CLI setup</A> shows.
        </NeedsRelease>
      </Section>
      <Section {...sections.needs}>
        <List>
          <li>
            A Remix 3 app, such as one from <Code>npx remix new</Code>. RemixCN is tested with <Code>remix@3.3.0</Code>.
          </li>
          <li>Node 24.3 or later to run the command line.</li>
          <li>Nothing else: the components add no npm package.</li>
        </List>
      </Section>
      <Section {...sections.docs}>
        <P>
          The docs put the components first (C-979). Each <A to="docs/components/">component page</A> shows its examples
          running, their source to copy, its API, keys and forms, and how to add it. The{' '}
          <A to="docs/ai-elements/">AI Elements</A> patterns have pages of the same kind. Start with one of these:
        </P>
        <TaskCards
          label="Guides"
          cards={[
            {
              title: 'Installation',
              description: 'Add components with the shadcn CLI, the RemixCN CLI or by hand.',
              to: 'docs/installation/',
            },
            { title: 'Theming', description: 'Tokens, light and dark, and style overrides.', to: 'docs/theming/' },
            {
              title: 'Typeset',
              description: 'The type scale and the Typography recipe for long-form text.',
              to: 'docs/typeset/',
            },
            { title: 'Skills', description: 'The RemixCN skill for your AI assistant.', to: 'docs/skills/' },
            {
              title: 'Remix components',
              description: 'Props, mixins, events, refs and client entries.',
              to: 'docs/remix-components/',
            },
            {
              title: 'Browser support',
              description: 'The versions and browsers RemixCN is tested with.',
              to: 'docs/browser-support/',
            },
            { title: 'CLI', description: 'Every remixcn command, option and error.', to: 'docs/cli/' },
            {
              title: 'Registry',
              description: "The registry in shadcn's format, and how to build your own.",
              to: 'docs/registry/',
            },
          ]}
        />
        <P>
          The <A to="docs/mcp/">MCP server</A> has a page of its own.
        </P>
      </Section>
      <Section {...sections.faq}>
        <Question question={faq.what}>
          <P>
            RemixCN is a Remix V3 component library: shadcn/ui's components, ported to Remix 3 as source you copy into
            your app and own. It comes with a registry in shadcn's format, a CLI that copies a component with every file
            it imports, and an MCP server that lets AI clients find and add components.
          </P>
        </Question>
        <Question question={faq.frameworks}>
          <P>
            No. Remix 3 is a new framework built on web standards, and it doesn't use React. The features of Remix 2
            moved into React Router 7, the framework React apps that used Remix move to. RemixCN's components are Remix
            3 components, built on <Code>remix/component</Code>, so they run in Remix 3 apps only. For a React Router
            app, use shadcn/ui itself.
          </P>
        </Question>
        <Question question={faq.shadcn}>
          <P>
            shadcn/ui is the React original: components you copy into a React app, with Base UI behavior and Tailwind
            styles. RemixCN ports that catalog to Remix 3. It keeps shadcn's component names, parts, examples and theme
            tokens, and rebuilds Base UI's behavior on Remix's components, events and <Code>css()</Code> styles, so it
            adds no React, Base UI or Tailwind to your app. shadcn doesn't make RemixCN. Its registry uses shadcn's
            format, so shadcn's CLI and MCP server install RemixCN items too.
          </P>
        </Question>
        <Question question={faq.license}>
          <P>
            The MIT license, as are shadcn/ui, Base UI and Remix, whose code RemixCN adapts. The license texts install
            beside the files with every installer. A file you copy by hand, or install with <Code>remixcn add</Code>,
            keeps its license header; shadcn's CLI leaves the header out. The <A to="docs/licenses/">Licenses</A> page
            has the full texts.
          </P>
        </Question>
      </Section>
    </>
  ),
}
