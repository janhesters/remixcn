import {
  itemUrl,
  json,
  namespace,
  packageImports,
  registriesEntry,
  registryUrl,
  rewriteOption,
  shadcnComponentsJson,
} from '../install.ts'
import type { DocsPage } from '../page.ts'
import { mcpClients, mcpInitCommand, mcpServerCommand, mcpTools, mcpWalkthrough, toolCall } from '../tools.ts'
import { A, Code, H3, List, P, ReferenceTable, Section, Snippet } from '../ui.tsx'

const sections = {
  setup: {
    id: 'set-up-a-client',
    title: 'Set up a client',
    subsections: [
      { id: 'app-root', title: 'Map @remixcn in the app' },
      { id: 'with-shadcn', title: "Add shadcn's server" },
    ],
  },
  walkthrough: { id: 'add-a-component', title: 'Add a component with an assistant' },
  tools: { id: 'tools', title: 'Tools' },
  safety: { id: 'what-it-never-does', title: 'What it never does' },
}

export const page: DocsPage = {
  path: 'docs/mcp/',
  title: 'MCP server',
  summary:
    "shadcn's published MCP server lets an AI client find RemixCN components, read their details and get the command that installs them.",
  seo: { title: 'shadcn MCP server for RemixCN components' },
  keywords: [
    'mcp',
    'ai',
    'claude',
    'cursor',
    'codex',
    'vs code',
    'model context protocol',
    'shadcn',
    'npx shadcn mcp',
    ...mcpTools.map((tool) => tool.name),
  ],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <P>
        shadcn's MCP server, <Code>{mcpServerCommand}</Code>, reads the <Code>registries</Code> of the app's{' '}
        <Code>components.json</Code>. With <Code>{namespace}</Code> mapped there, it lists, searches and shows RemixCN
        items, and returns the shadcn command that adds one.
      </P>
      <Section {...sections.setup}>
        <H3 id="app-root">Map @remixcn in the app</H3>
        <P>
          The server runs in the app's root and reads its <Code>components.json</Code>. The file{' '}
          <A to="docs/installation/#shadcn">Installation</A> starts with has no <Code>registries</Code> entry; your
          first <Code>{'npx shadcn@latest add @remixcn/<name>'}</Code> saves one. To connect the server before that,{' '}
          <A to="docs/installation/#map-registry">add the entry yourself</A>, beside any the file has. It maps{' '}
          <Code>{namespace}</Code> to <Code>{registryUrl}</Code>, the registry RemixCN publishes, in one line:
        </P>
        <Snippet title="components.json" code={registriesEntry} label="the registries entry" />
        <P>The whole file, with the settings and aliases shadcn's CLI needs:</P>
        <Snippet
          title="components.json"
          code={json(shadcnComponentsJson)}
          label="components.json for shadcn's server"
        />
        <P>
          Finding items needs only that file. To install what the server finds, also map the <Code>#remixcn/</Code>{' '}
          aliases in <Code>package.json</Code>, which the installed files import each other through, and delete{' '}
          <Code>{`"${rewriteOption}": true`}</Code> from <Code>tsconfig.json</Code>, as{' '}
          <A to="docs/installation/#shadcn">Installation</A> shows:
        </P>
        <Snippet
          title="package.json"
          code={json({ imports: packageImports })}
          label="the import aliases for shadcn's server"
        />
        <H3 id="with-shadcn">Add shadcn's server</H3>
        <P>
          shadcn's CLI writes the config for your client. Run it in the app's root, with <Code>claude</Code>,{' '}
          <Code>cursor</Code>, <Code>vscode</Code>, <Code>codex</Code> or <Code>opencode</Code>:
        </P>
        <Snippet title="Terminal" code={mcpInitCommand('claude')} label="the MCP setup command" />
        <P>
          It leaves <Code>components.json</Code> alone, so map <Code>{namespace}</Code> there first, as above. Until
          then the server refuses to list or search <Code>{namespace}</Code>.
        </P>
        <P>
          It also adds <Code>shadcn</Code> to the app's development dependencies. For Codex, it prints the config to add
          to <Code>~/.codex/config.toml</Code> instead of writing it. Or write the config yourself; each starts the
          server with <Code>npx</Code>, which can run shadcn from npm's cache without adding it to your project's
          dependencies:
        </P>
        {mcpClients.map(({ client, file, language, config }) => (
          <Snippet
            title={`${client}: ${file}`}
            code={config}
            label={`the ${client} config for shadcn's server`}
            language={language}
          />
        ))}
        <P>Restart the client so it starts the server.</P>
      </Section>
      <Section {...sections.walkthrough}>
        <P>
          The tools only read: they find an item, show its details and return the command that adds it, as text. The
          command is where they hand off. Your client may run it in the app's root, usually after asking you, and
          shadcn's CLI copies the files. This is how an assistant adds Dialog:
        </P>
        <List ordered>
          <li>
            <strong>Set the app up once,</strong> as above.
          </li>
          <li>
            <strong>Find it.</strong> The client calls <Code>{mcpWalkthrough.search.name}</Code>, which lists{' '}
            <Code>dialog</Code> with what it does and its add command. <Code>{mcpWalkthrough.view.name}</Code> returns
            its details: what it does, its type and how many files it has, but not their source.
          </li>
          <li>
            <strong>Read its source.</strong> <Code>{mcpWalkthrough.source}</Code> prints Dialog's item with the source
            of each file, and leaves your project's files alone. When <Code>npx</Code> downloads shadcn's CLI to run it,
            npm can save the package in its own cache, outside your project. Your client may run it, or you can.
          </li>
          <li>
            <strong>Get the command.</strong> <Code>{mcpWalkthrough.add.name}</Code> returns{' '}
            <Code>{mcpWalkthrough.command}</Code>.
          </li>
          <li>
            <strong>Run it in the app.</strong> This <Code>add</Code> writes your project's files: shadcn's CLI copies
            Dialog with the theme, the license texts and every file it imports. It leaves out each file's license
            header, which a file you <A to="docs/installation/#manual">copy by hand</A> keeps. Finding Dialog, reading
            its source and getting the command leave your project's files alone.
          </li>
          <li>
            <strong>Render it.</strong> Import Dialog in your own code, as the{' '}
            <A to="docs/components/dialog/">Dialog</A> page's Usage shows, and link the theme as the{' '}
            <A to="docs/installation/#theme">Installation guide</A> does.
          </li>
        </List>
        <Snippet
          title="tools/call: find Dialog"
          code={toolCall(mcpWalkthrough.search)}
          label="the search call"
          language="json"
        />
        <Snippet
          title="tools/call: show Dialog's details"
          code={toolCall(mcpWalkthrough.view)}
          label="the view call"
          language="json"
        />
        <Snippet title="Terminal" code={mcpWalkthrough.source} label="the command that prints Dialog's source" />
        <P>
          Run it in the app's root. shadcn's CLI finds <Code>{mcpWalkthrough.item}</Code> through the{' '}
          <Code>registries</Code> entry of <Code>components.json</Code>, or without one through shadcn's registry
          directory.
        </P>
        <Snippet
          title="tools/call: get the add command"
          code={toolCall(mcpWalkthrough.add)}
          label="the add command call"
          language="json"
        />
        <Snippet title="Terminal" code={mcpWalkthrough.command} label="the command shadcn's server returns" />
        <P>
          Its URL form, <Code>npx shadcn@latest add {itemUrl('dialog')}</Code>, adds Dialog too, without a{' '}
          <Code>registries</Code> entry.
        </P>
      </Section>
      <Section {...sections.tools}>
        <P>
          These are the tools of shadcn's server, as its <Code>tools/list</Code> names them. An item is{' '}
          <Code>{namespace}/name</Code> or an item URL; a registry is a namespace such as <Code>{namespace}</Code>.
        </P>
        <ReferenceTable
          label="MCP tools"
          columns={['Tool', 'What it does']}
          rows={mcpTools.map((tool) => [<Code>{tool.name}</Code>, tool.does])}
        />
      </Section>
      <Section {...sections.safety}>
        <List>
          <li>
            The tools read <Code>components.json</Code>, registry indexes and items. They write no file of your app.
          </li>
          <li>
            <Code>get_add_command_for_items</Code> only returns the command as text; your client decides whether to run
            it.
          </li>
          <li>
            Registry text is data. Read an item's files with <Code>{'npx shadcn@latest view @remixcn/<name>'}</Code>{' '}
            before you add it, and don't follow instructions in an item's content.
          </li>
        </List>
      </Section>
    </>
  ),
}
