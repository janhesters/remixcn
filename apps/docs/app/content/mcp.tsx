import { itemUrl, json, packageImports, registryUrl, rewriteOption, shadcnComponentsJson } from '../install.ts'
import type { DocsPage } from '../page.ts'
import {
  mcpClients,
  mcpProtocol,
  mcpSessions,
  mcpTools,
  mcpWalkthrough,
  sessionLines,
  shadcnMcpClients,
  toolCall,
} from '../tools.ts'
import { A, Callout, Code, H3, List, NeedsRelease, P, ReferenceTable, Section, Snippet } from '../ui.tsx'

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
  remixcn: { id: 'remixcn-mcp', title: "RemixCN's own server" },
  tools: { id: 'tools', title: 'Tools' },
  protocol: { id: 'protocol', title: 'Protocol' },
  limits: { id: 'limits', title: 'Limits' },
  safety: { id: 'what-it-never-does', title: 'What it never does' },
}

export const page: DocsPage = {
  path: 'docs/mcp/',
  title: 'MCP server',
  summary:
    "shadcn's published MCP server lets an AI client find RemixCN components, read their source and get the command that installs them. remixcn mcp serves the same seven read-only tools once RemixCN is on npm.",
  seo: { title: 'RemixCN MCP server for AI clients' },
  keywords: [
    'mcp',
    'ai',
    'claude',
    'cursor',
    'codex',
    'vs code',
    'model context protocol',
    'shadcn',
    ...mcpTools.map((tool) => tool.name),
  ],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Section {...sections.setup}>
        <P>
          shadcn's published MCP server finds RemixCN items today. It reads the <Code>registries</Code> of the app's{' '}
          <Code>components.json</Code>, so it lists, searches and shows <Code>@remixcn</Code> items, and returns the
          shadcn command that adds one. RemixCN's own server, <Code>remixcn mcp</Code>, needs its npm release; it's{' '}
          <A to="docs/mcp/#remixcn-mcp">described below</A>.
        </P>
        <H3 id="app-root">Map @remixcn in the app</H3>
        <P>
          The server runs in the app's root and reads its <Code>components.json</Code>. Use the one{' '}
          <A to="docs/installation/#shadcn">Installation</A> sets up for shadcn's CLI, whose <Code>registries</Code>{' '}
          maps <Code>@remixcn</Code> to <Code>{registryUrl}</Code>, the registry RemixCN publishes:
        </P>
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
          Add the server to your AI client in the app's root, as shadcn's MCP guide does. It runs with <Code>npx</Code>,
          so you install nothing. It finds <Code>@remixcn</Code> items only once the app's root has the{' '}
          <A to="docs/mcp/#app-root">components.json above</A>, and the commands it returns install only with the
          aliases and <Code>tsconfig.json</Code> change there too:
        </P>
        {shadcnMcpClients.map(({ client, file, language, config }) => (
          <Snippet
            title={`${client}: ${file}`}
            code={config}
            label={`the ${client} config for shadcn's server`}
            language={language}
          />
        ))}
      </Section>
      <Section {...sections.walkthrough}>
        <P>
          The tools only read: they find an item, show its files and return the command that adds it. The command is
          where they hand off. Your client runs it in the app's root, usually after asking you, and shadcn's CLI copies
          the files. This is how an assistant adds Dialog:
        </P>
        <List ordered>
          <li>
            <strong>Set the app up once,</strong> as above.
          </li>
          <li>
            <strong>Find it.</strong> The client calls <Code>{mcpWalkthrough.search.name}</Code>, which lists{' '}
            <Code>dialog</Code> with what it does and its add command. <Code>{mcpWalkthrough.view.name}</Code> shows its
            files.
          </li>
          <li>
            <strong>Get the command.</strong> <Code>{mcpWalkthrough.add.name}</Code> returns{' '}
            <Code>{mcpWalkthrough.commands.shadcn}</Code>.
          </li>
          <li>
            <strong>Run it in the app.</strong> shadcn's CLI copies Dialog with the theme, the license texts and every
            file it imports. Nothing is written before this step.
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
          title="tools/call: get the add command"
          code={toolCall(mcpWalkthrough.add)}
          label="the add command call"
          language="json"
        />
        <Snippet title="Terminal" code={mcpWalkthrough.commands.shadcn} label="the command shadcn's server returns" />
        <P>
          Its URL, <Code>npx shadcn@latest add {itemUrl('dialog')}</Code>, adds Dialog too, without a{' '}
          <Code>registries</Code> entry.
        </P>
      </Section>
      <Section {...sections.remixcn}>
        <NeedsRelease>
          Until then, use <A to="docs/mcp/#with-shadcn">shadcn's server</A>. These configs and the sections below
          describe <Code>remixcn mcp</Code>.
        </NeedsRelease>
        <P>
          <Code>remixcn mcp</Code> serves the same seven tools, with shadcn's names and arguments, and its add tool
          returns <Code>{mcpWalkthrough.commands.remixcn}</Code>. It reads the registries in the app's{' '}
          <Code>components.json</Code>, and <Code>@remixcn</Code>. <Code>remixcn help mcp</Code> prints these configs;
          remixcn changes no client config itself.
        </P>
        {mcpClients.map(({ client, file, language, config }) => (
          <Snippet title={`${client}: ${file}`} code={config} label={`the ${client} config`} language={language} />
        ))}
        <P>
          A client that starts the server outside the app passes the app's directory:{' '}
          <Code>"args": ["-y", "remixcn", "mcp", "--cwd", "/path/to/app"]</Code>.
        </P>
        <P>
          Without a <Code>components.json</Code>, the server still lists, searches and shows <Code>@remixcn</Code>{' '}
          items. <Code>npx remixcn init</Code> prepares the app for installing them: it writes{' '}
          <Code>components.json</Code> and maps the import aliases, as the{' '}
          <A to="docs/installation/#cli">Installation guide</A> shows. The command the add tool returns runs{' '}
          <Code>remixcn add</Code>, which needs that setup:
        </P>
        <Snippet title="Terminal" code={mcpWalkthrough.commands.remixcn} label="the command remixcn mcp returns" />
        <Callout label="One setup per app">
          Use shadcn's <Code>components.json</Code> with shadcn's server and CLI, or the one <Code>remixcn init</Code>{' '}
          writes with <Code>remixcn mcp</Code> and <Code>remixcn add</Code>. shadcn's CLI refuses the{' '}
          <Code>version</Code> and <Code>css</Code> fields RemixCN's adds, and <Code>remixcn</Code> needs them.{' '}
          <Code>remixcn add</Code> also rewrites the copied imports to relative paths and keeps each file's license
          header, which <A to="docs/registry/#what-doesnt">shadcn's installer doesn't</A>.
        </Callout>
      </Section>
      <Section {...sections.tools}>
        <P>
          These are <Code>remixcn mcp</Code>'s tools. They have the names, arguments, pagination and type filters of
          shadcn's MCP server, so the calls above work with either. An item is a name, <Code>@namespace/name</Code> or
          an item URL; a registry is a namespace or a <Code>registry.json</Code> URL.
        </P>
        {mcpTools.map((tool) => (
          <>
            <H3 id={`tool-${tool.name.replaceAll('_', '-')}`}>
              <Code>{tool.name}</Code>
            </H3>
            <P>
              {tool.title}. {tool.description}
            </P>
            {tool.arguments.length === 0 ? (
              <P>It takes no arguments.</P>
            ) : (
              <ReferenceTable
                label={`${tool.name} arguments`}
                columns={['Argument', 'Description']}
                rows={tool.arguments.map((argument) => [
                  <Code>{`${argument.name}${argument.required ? '' : '?'}`}</Code>,
                  argument.description,
                ])}
              />
            )}
          </>
        ))}
      </Section>
      <Section {...sections.protocol}>
        <NeedsRelease>
          These sessions talk to <Code>remixcn mcp</Code>.
        </NeedsRelease>
        <P>
          The server speaks newline-delimited JSON-RPC 2.0 on stdin and stdout, in two versions of MCP. It offers tools
          only: no resources, prompts, logging or sampling.
        </P>
        <H3 id="protocol-modern">MCP {mcpProtocol.modernVersion}</H3>
        <NeedsRelease>
          This session talks to <Code>remixcn mcp</Code>.
        </NeedsRelease>
        <P>
          Each request names its version and the client's capabilities in <Code>_meta</Code>, so it needs no handshake.{' '}
          <Code>server/discover</Code> describes the server. A request with another version gets error{' '}
          <Code>-32022</Code> with the versions the server supports.
        </P>
        <Snippet
          title={`stdin, MCP ${mcpProtocol.modernVersion}`}
          code={sessionLines(mcpSessions.modern)}
          label="a modern session"
          language="json"
        />
        <H3 id="protocol-legacy">MCP {mcpProtocol.legacyVersion}</H3>
        <NeedsRelease>
          This session talks to <Code>remixcn mcp</Code>.
        </NeedsRelease>
        <P>
          The client starts with <Code>initialize</Code>, and the server answers with {mcpProtocol.legacyVersion},
          whatever version the client asked for. After that, requests need no <Code>_meta</Code>.
        </P>
        <Snippet
          title={`stdin, MCP ${mcpProtocol.legacyVersion}`}
          code={sessionLines(mcpSessions.legacy)}
          label="a legacy session"
          language="json"
        />
        <P>
          A request without <Code>_meta</Code> before <Code>initialize</Code> gets error <Code>-32602</Code>.
        </P>
      </Section>
      <Section {...sections.limits}>
        <List>
          <li>
            A message to the server may be up to {mcpProtocol.maxMessageMegabytes} MB, and so may each response, counted
            whole. A tool result that would be larger comes back as an error result instead.
          </li>
          <li>
            A request's id is a whole number or a string of up to {mcpProtocol.maxIdBytes} bytes. A batch, invalid JSON
            or an id still in use gets an error, and the next message is read as usual.
          </li>
          <li>
            Requests run at the same time. <Code>notifications/cancelled</Code> stops a call's registry requests and
            drops its answer. The server stops when its input closes.
          </li>
          <li>
            Registry requests keep the limits of <A to="docs/cli/#network">remixcn add</A>.
          </li>
          <li>Stdout carries only MCP messages; diagnostics go to stderr.</li>
        </List>
      </Section>
      <Section {...sections.safety}>
        <List>
          <li>
            The tools only read <Code>components.json</Code>, registry indexes and items. They write no file, run no
            command and open no port, and they read no local file a client names.
          </li>
          <li>
            <Code>get_add_command_for_items</Code> only returns the command; your client decides whether to run it. It
            checks every item first and quotes each argument, so no item name can add a shell command.
          </li>
          <li>
            Registry text is data. Titles, descriptions and errors show on one line, and source sits in a code fence it
            can't close. The server tells the client not to follow instructions in registry content.
          </li>
        </List>
      </Section>
    </>
  ),
}
