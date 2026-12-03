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
import { A, Callout, Code, H3, List, P, ReferenceTable, Section, Snippet } from '../ui.tsx'

const sections = {
  setup: { id: 'set-up-a-client', title: 'Set up a client' },
  walkthrough: { id: 'add-a-component', title: 'Add a component with an assistant' },
  shadcn: { id: 'with-shadcn', title: "With shadcn's MCP server" },
  tools: { id: 'tools', title: 'Tools' },
  protocol: { id: 'protocol', title: 'Protocol' },
  limits: { id: 'limits', title: 'Limits' },
  safety: { id: 'what-it-never-does', title: 'What it never does' },
}

export const page: DocsPage = {
  path: 'docs/mcp/',
  title: 'MCP server',
  summary:
    "remixcn mcp lets an AI client find RemixCN components, read their source and get the command that installs them, with seven read-only tools. shadcn's MCP server finds them too.",
  seo: { title: 'RemixCN MCP server for AI clients' },
  keywords: [
    'mcp',
    'ai',
    'claude',
    'cursor',
    'codex',
    'vs code',
    'model context protocol',
    ...mcpTools.map((tool) => tool.name),
  ],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Section {...sections.setup}>
        <P>
          Add the server to your AI client in the app's root. It reads the registries in the app's{' '}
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
          The server needs the <Code>components.json</Code> and import aliases that <Code>npx remixcn init</Code>{' '}
          writes, as the <A to="docs/installation/#cli">Installation guide</A> shows. To use shadcn's MCP server and CLI
          instead, set the app up <A to="docs/mcp/#with-shadcn">as shadcn's</A>.
        </P>
      </Section>
      <Section {...sections.walkthrough}>
        <P>
          The tools only read: they find an item, show its files and return the command that adds it. The command is
          where they hand off. Your client runs it in the app's root, usually after asking you, and the installer copies
          the files. This is how an assistant adds Dialog:
        </P>
        <List ordered>
          <li>
            <strong>Set the app up once,</strong> with <Code>npx remixcn init</Code> for <Code>remixcn mcp</Code>, or
            with shadcn's settings below for shadcn's server.
          </li>
          <li>
            <strong>Find it.</strong> The client calls <Code>{mcpWalkthrough.search.name}</Code>, which lists{' '}
            <Code>dialog</Code> with what it does. <Code>{mcpWalkthrough.view.name}</Code> shows its files and source.
          </li>
          <li>
            <strong>Get the command.</strong> <Code>{mcpWalkthrough.add.name}</Code> returns{' '}
            <Code>{mcpWalkthrough.commands.remixcn}</Code> from <Code>remixcn mcp</Code>, or{' '}
            <Code>{mcpWalkthrough.commands.shadcn}</Code> from shadcn's server.
          </li>
          <li>
            <strong>Run it in the app.</strong> The installer checks every file first, then copies Dialog with the
            theme, the license texts and every file it imports. Nothing is written before this step.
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
        <Snippet title="Terminal" code={mcpWalkthrough.commands.remixcn} label="the command remixcn mcp returns" />
      </Section>
      <Section {...sections.shadcn}>
        <P>
          shadcn's MCP server reads the <Code>registries</Code> map of the app's <Code>components.json</Code>, so it
          lists, searches and shows <Code>@remixcn</Code> items too. Its add command runs shadcn's CLI, which installs
          RemixCN items into an app set up as the <A to="docs/installation/#shadcn">Installation guide</A> shows. Add
          the server as shadcn's registry guide does:
        </P>
        {shadcnMcpClients.map(({ client, file, language, config }) => (
          <Snippet
            title={`${client}: ${file}`}
            code={config}
            label={`the ${client} config for shadcn's server`}
            language={language}
          />
        ))}
        <P>
          Then give the app shadcn's settings. <Code>components.json</Code> maps <Code>@remixcn</Code> to{' '}
          <Code>{registryUrl}</Code>, the registry RemixCN publishes, and the aliases say where files land:
        </P>
        <Snippet
          title="components.json"
          code={json(shadcnComponentsJson)}
          label="components.json for shadcn's server"
        />
        <P>
          The installed files import each other through the <Code>#remixcn/</Code> aliases, which{' '}
          <Code>package.json</Code> maps into directories the asset server serves:
        </P>
        <Snippet
          title="package.json"
          code={json({ imports: packageImports })}
          label="the import aliases for shadcn's server"
        />
        <P>
          Delete <Code>{`"${rewriteOption}": true`}</Code> from <Code>tsconfig.json</Code>, or TypeScript reports error
          TS2877 for those imports. With that, <Code>{mcpWalkthrough.commands.shadcn}</Code> adds Dialog, and so does
          its URL, <Code>npx shadcn@latest add {itemUrl('dialog')}</Code>, which needs no <Code>registries</Code> entry.
        </P>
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
          The tools have the names, arguments, pagination and type filters of shadcn's MCP server. An item is a name,{' '}
          <Code>@namespace/name</Code> or an item URL; a registry is a namespace or a <Code>registry.json</Code> URL.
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
        <P>
          The server speaks newline-delimited JSON-RPC 2.0 on stdin and stdout, in two versions of MCP. It offers tools
          only: no resources, prompts, logging or sampling.
        </P>
        <H3 id="protocol-modern">MCP {mcpProtocol.modernVersion}</H3>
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
