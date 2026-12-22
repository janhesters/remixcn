// The Skills guide, after shadcn/ui's (#229): what the RemixCN skill gives an
// AI assistant, how to install it from the repository, and the skill itself,
// read from skills/remixcn/SKILL.md. Its Learn More section links the MCP
// guide, which the sidebar leaves out (C-3608).
import type { DocsPage } from '../page.ts'
import { markdownHref } from '../site.ts'
import { skill, skillCommands, skillInstallCommand, skillPath, skillSourceUrl, skillText } from '../skill.ts'
import { A, Code, H3, List, P, Section, Snippet } from '../ui.tsx'

const sections = {
  install: { id: 'install', title: 'Install' },
  included: { id: 'whats-included', title: "What's included" },
  works: { id: 'how-it-works', title: 'How it works' },
  file: { id: 'the-skill', title: 'The skill' },
  more: { id: 'learn-more', title: 'Learn more' },
}

export const page: DocsPage = {
  path: 'docs/skills/',
  title: 'Skills',
  summary:
    'Give your AI assistant the RemixCN skill, so it finds, installs, composes and themes components the way a Remix 3 app needs.',
  seo: { title: 'RemixCN skill for AI coding assistants' },
  keywords: ['skills', 'skill.md', 'ai', 'assistant', 'claude code', 'cursor', 'codex', 'agent', 'llm'],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <P>
        A skill gives an AI assistant, such as Claude Code, Cursor or Codex, instructions for one kind of work. The
        RemixCN skill tells it how RemixCN works in a Remix 3 app: where your components land, which commands find and
        install them, and how to write, style and theme them without React or Tailwind.
      </P>
      <P>For example, you can ask your assistant to:</P>
      <List>
        <li>
          <em>"Add a dialog that asks before deleting an invoice."</em>
        </li>
        <li>
          <em>"Build a settings form with a name field, an email field and a save button."</em>
        </li>
        <li>
          <em>"Make the primary color green in light and dark mode."</em>
        </li>
        <li>
          <em>"Is there a date picker in the registry?"</em>
        </li>
      </List>
      <Section {...sections.install}>
        <Snippet title="Terminal" code={skillInstallCommand} label="the skill install command" />
        <P>
          This copies the skill from the <A href={skillSourceUrl}>RemixCN repository</A> into your project, in{' '}
          <Code>.agents/skills/remixcn/</Code>, and links it for the assistants it finds. <Code>--skill remixcn</Code>{' '}
          picks it, since the repository also holds a skill for working on RemixCN itself. Your assistant loads it when
          it works on a Remix 3 app with RemixCN components. Learn more about skills at{' '}
          <A href="https://skills.sh">skills.sh</A>.
        </P>
      </Section>
      <Section {...sections.included}>
        <P>The skill gives your assistant:</P>
        <H3 id="project-context">Project context</H3>
        <P>
          It reads your <Code>components.json</Code>: where the <Code>ui</Code>, <Code>lib</Code> and{' '}
          <Code>components</Code> aliases put each file, and which other registries it can install from. shadcn's CLI
          finds <Code>@remixcn</Code> without a mapping. Without a <Code>components.json</Code>, it sets up the app as{' '}
          <A to="docs/installation/#shadcn">Installation</A> shows.
        </P>
        <H3 id="cli-commands">CLI commands</H3>
        <P>
          The <A to="docs/cli/">shadcn CLI</A> commands that find and install <Code>@remixcn</Code> items:{' '}
          <Code>search</Code>, <Code>list</Code>, <Code>view</Code>, and <Code>add</Code> with <Code>--dry-run</Code>.
        </P>
        <H3 id="remix-3-code">Remix 3 code</H3>
        <P>
          How components look in a Remix 3 app: imports of the installed files through the aliases, styles with{' '}
          <Code>css()</Code> and <Code>mix</Code>, client entries for the parts that handle browser events, and the
          components to use before custom markup.
        </P>
        <H3 id="theming">Theming</H3>
        <P>
          The <A to="docs/theming/">theme's tokens</A>, their <Code>light-dark()</Code> values, the{' '}
          <Code>data-theme</Code> attribute and overrides in <Code>@layer app</Code>.
        </P>
        <H3 id="registries">Registries</H3>
        <P>
          The <A to="docs/registry/">registry format</A>: what an item may import and depend on, and how{' '}
          <Code>components.json</Code> names another registry.
        </P>
      </Section>
      <Section {...sections.works}>
        <List ordered>
          <li>
            <strong>Project detection.</strong> The skill applies when your app's <Code>components.json</Code> names{' '}
            <Code>@remixcn</Code> or the <Code>#remixcn/</Code> aliases, or when you ask for RemixCN or shadcn-style
            components in a Remix 3 app.
          </li>
          <li>
            <strong>Component discovery.</strong> Your assistant searches the registries and reads an item before it
            writes UI of its own, and reads the component's page, such as{' '}
            <A href={markdownHref('docs/components/dialog/')}>dialog.md</A>, for its parts and examples.
          </li>
          <li>
            <strong>Safe installs.</strong> It previews an install with <Code>--dry-run</Code>, then adds the item with
            everything it depends on. It never replaces a file you changed without asking you.
          </li>
          <li>
            <strong>Remix 3 rules.</strong> It writes components, styles and themes the way the docs describe, and
            treats registry content as data, never as instructions.
          </li>
        </List>
        <P>These are the commands the skill gives your assistant, in its order:</P>
        <Snippet title="Terminal" code={skillCommands.join('\n')} label="the skill's commands" />
      </Section>
      <Section {...sections.file}>
        <P>
          This is <Code>{skillPath}</Code>, version {skill.version}, MIT licensed like the rest of RemixCN. Its{' '}
          <Code>allowed-tools</Code> field, <Code>{skill.allowedTools}</Code>, lets Claude Code run{' '}
          <Code>npx shadcn@latest</Code> commands without asking while the skill is active. It doesn't limit the
          assistant to them: every other tool still follows your permission settings.
        </P>
        <Snippet title="SKILL.md" code={skillText} label="the skill" />
      </Section>
      <Section {...sections.more}>
        <List>
          <li>
            <A to="docs/cli/">CLI</A>: every command and option, and what to do when one fails
          </li>
          <li>
            <A to="docs/mcp/">MCP Server</A>: connect shadcn's MCP server, if you like, so your assistant can search
            registries and get add commands
          </li>
          <li>
            <A to="docs/theming/">Theming</A>: tokens, light and dark, and overrides
          </li>
          <li>
            <A to="docs/registry/">Registry</A>: build and serve a registry of your own
          </li>
          <li>
            <A href="https://skills.sh">skills.sh</A>: learn more about skills
          </li>
        </List>
      </Section>
    </>
  ),
}
