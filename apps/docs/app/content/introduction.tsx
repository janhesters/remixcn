import { remixcnCommands } from '../install.ts'
import type { DocsPage } from '../page.ts'
import { CommandTabs } from '../public/install-tabs.tsx'
import { A, Callout, Code, List, P, Question, Section, TaskCards } from '../ui.tsx'

const sections = {
  what: { id: 'what-it-is', title: 'What it is' },
  how: { id: 'how-it-works', title: 'How it works' },
  needs: { id: 'what-your-app-needs', title: 'What your app needs' },
  docs: { id: 'these-docs', title: 'These docs' },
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
            Run <Code>npx remixcn add button --dry-run</Code> first. It lists each file that would be created, updated
            or overwritten, and writes nothing. Compare those files with your own, and merge the changes you want by
            hand, as with any code you own.
          </P>
          <P>
            A plain <Code>add</Code> never asks file by file. In a terminal, it lists every file that differs and asks
            once whether to overwrite them all. A yes, like <Code>--overwrite</Code>, replaces your changes in each of
            them. A no writes nothing. The <A to="docs/cli/#safe-overwrite">CLI guide</A> has the details.
          </P>
        </Question>
      </Section>
      <Section {...sections.how}>
        <List ordered>
          <li>
            <Code>remixcn init</Code> prepares your app: the import aliases, the theme stylesheet and the license texts.
          </li>
          <li>
            <Code>remixcn add button</Code> copies a component and everything it imports into your app.
          </li>
          <li>The files are yours. Change them like any other file of your app.</li>
        </List>
        <CommandTabs
          id="introduction-command-tabs"
          title="Setup commands"
          label="the setup commands"
          commands={remixcnCommands(['init', 'add button'])}
        />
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
    </>
  ),
}
