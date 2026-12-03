import type { DocsPage } from '../page.ts'
import { mcpClients, mcpProtocol, mcpSessions, mcpTools, sessionLines } from '../tools.ts'
import { A, Code, H3, List, P, ReferenceTable, Section, Snippet } from '../ui.tsx'

const sections = {
  setup: { id: 'set-up-a-client', title: 'Set up a client' },
  tools: { id: 'tools', title: 'Tools' },
  protocol: { id: 'protocol', title: 'Protocol' },
  limits: { id: 'limits', title: 'Limits' },
  safety: { id: 'what-it-never-does', title: 'What it never does' },
  shadcn: { id: 'with-shadcn', title: "With shadcn's MCP server" },
}

export const page: DocsPage = {
  path: 'docs/mcp/',
  title: 'MCP server',
  summary:
    'remixcn mcp lets an AI client find RemixCN components, read their source and get the command that installs them, with seven read-only tools.',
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
      <Section {...sections.shadcn}>
        <P>
          shadcn's MCP server reads the same <Code>registries</Code> map, so <Code>npx shadcn@latest mcp</Code> lists,
          searches and shows <Code>@remixcn</Code> items too. Its add command runs shadcn's installer, which{' '}
          <A to="docs/registry/#what-doesnt">doesn't fit a Remix app</A>, so prefer <Code>remixcn mcp</Code>.
        </P>
      </Section>
    </>
  ),
}
