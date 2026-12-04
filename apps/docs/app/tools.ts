// What the CLI, MCP and registry guides show, read from the executable's own
// source, so a guide says what `remixcn` does: its help text, exit codes,
// network limits, MCP tools and protocol versions, and a registry item.
// test/cli.test.ts runs the commands the guides show against the packed
// executable, and mcp-stdio.test.ts serves the client configs' tools.
import { readFileSync } from 'node:fs'

import { commandHelp, usage } from '../../../packages/cli/src/cli.ts'
import { exitCodes } from '../../../packages/cli/src/errors.ts'
import type { ErrorCode } from '../../../packages/cli/src/errors.ts'
import { remixcnTools } from '../../../packages/cli/src/mcp-tools.ts'
import { defaultMcpLimits, legacyVersion, maxIdBytes, modernVersion } from '../../../packages/cli/src/mcp.ts'
import { defaultLimits } from '../../../packages/cli/src/network.ts'

/** `remixcn --help`, as it prints. */
export const cliUsage = usage

/** Each command's `remixcn help <command>`, in the order `--help` lists them. */
export const cliCommands = Object.entries(commandHelp).map(([name, help]) => ({ name, help }))

const exitMeanings: Record<ErrorCode, string> = {
  INTERNAL: 'A bug in remixcn. Please report it.',
  USAGE: 'An unknown command, option or argument.',
  PROJECT: 'Not a supported Remix 3 app, or components.json is missing or invalid.',
  NETWORK: 'A registry is unreachable, too slow, redirects too often, or answers with a server error.',
  REGISTRY:
    "An item or registry is missing, larger than the size limit, invalid or cyclic, or needs what remixcn doesn't install.",
  UNSAFE_PATH: 'A file would land outside the app, through a link, or twice.',
  CONFLICT: 'Files or settings differ from the registry, and nothing was written.',
  WRITE: 'A write failed, and remixcn undid the whole change.',
  UNAVAILABLE: 'Reserved for a command that arrives in a later release.',
}

/** Each exit code, its name in a `--json` error, and what it means. */
export const exitCodeTable: Array<[code: number, name: string, meaning: string]> = [
  [0, '', 'Success.'],
  ...Object.entries(exitCodes).map(
    ([name, code]) => [code, name, exitMeanings[name as ErrorCode]] as [number, string, string],
  ),
]

/** The limits every registry request keeps, in the CLI and the MCP server. */
export const networkLimits = {
  seconds: defaultLimits.timeoutMs / 1000,
  megabytes: defaultLimits.maxBytes / 1024 / 1024,
  redirects: defaultLimits.maxRedirects,
}

const server = { command: 'npx', args: ['-y', 'remixcn', 'mcp'] }

/** The command each client config runs to start `remixcn mcp`, as one shell line. */
export const mcpServerCommand = [server.command, ...server.args].join(' ')

/** Where each client keeps its MCP config, and the entry that starts remixcn, as `remixcn help mcp` prints it. */
export const mcpClients: Array<{ client: string; file: string; language: 'json' | 'toml'; config: string }> = [
  {
    client: 'Claude Code',
    file: '.mcp.json',
    language: 'json',
    config: JSON.stringify({ mcpServers: { remixcn: server } }, null, 2),
  },
  {
    client: 'Cursor',
    file: '.cursor/mcp.json',
    language: 'json',
    config: JSON.stringify({ mcpServers: { remixcn: server } }, null, 2),
  },
  {
    client: 'VS Code',
    file: '.vscode/mcp.json',
    language: 'json',
    config: JSON.stringify({ servers: { remixcn: server } }, null, 2),
  },
  {
    client: 'Codex',
    file: '~/.codex/config.toml',
    language: 'toml',
    config: `[mcp_servers.remixcn]\ncommand = "${server.command}"\nargs = [${server.args.map((arg) => `"${arg}"`).join(', ')}]`,
  },
]

const shadcnServer = { command: 'npx', args: ['shadcn@latest', 'mcp'] }

/**
 * shadcn's MCP server, as shadcn's registry MCP guide sets it up in Claude
 * Code and Cursor: it reads the `registries` of the app's components.json,
 * `@remixcn` among them.
 */
export const shadcnMcpClients: Array<{ client: string; file: string; language: 'json'; config: string }> = [
  {
    client: 'Claude Code',
    file: '.mcp.json',
    language: 'json',
    config: JSON.stringify({ mcpServers: { shadcn: shadcnServer } }, null, 2),
  },
  {
    client: 'Cursor',
    file: '.cursor/mcp.json',
    language: 'json',
    config: JSON.stringify({ mcpServers: { shadcn: shadcnServer } }, null, 2),
  },
]

/**
 * How an assistant adds Dialog through either MCP server: the tool calls the
 * MCP guide shows, and the command each server's add tool returns, which the
 * assistant runs in the app's root. test/pages-registry.test.ts makes these
 * calls against the published registry and runs both commands.
 */
export const mcpWalkthrough = {
  item: '@remixcn/dialog',
  search: { name: 'search_items_in_registries', arguments: { registries: ['@remixcn'], query: 'dialog' } },
  view: { name: 'view_items_in_registries', arguments: { items: ['@remixcn/dialog'] } },
  add: { name: 'get_add_command_for_items', arguments: { items: ['@remixcn/dialog'] } },
  commands: { remixcn: 'npx remixcn add dialog', shadcn: 'npx shadcn@latest add @remixcn/dialog' },
}

/** A tool call as an MCP client sends it in `tools/call`. */
export function toolCall(call: { name: string; arguments: object }): string {
  return JSON.stringify(call, null, 2)
}

/** The MCP versions the server speaks, and the limits of its messages. */
export const mcpProtocol = {
  modernVersion,
  legacyVersion,
  maxIdBytes,
  maxMessageMegabytes: defaultMcpLimits.maxLineBytes / 1024 / 1024,
  maxResultMegabytes: defaultMcpLimits.maxResultBytes / 1024 / 1024,
}

/** The seven tools, as `tools/list` describes them, with each argument and its description. */
export const mcpTools = remixcnTools({ cwd: '.' }).map((tool) => ({
  name: tool.name,
  title: tool.title,
  description: tool.description,
  readOnly: tool.annotations.readOnlyHint,
  arguments: Object.entries(tool.inputSchema.properties).map(([name, schema]) => ({
    name,
    required: tool.inputSchema.required?.includes(name) ?? false,
    description: schema.description ?? '',
  })),
}))

/** An item as registry.json lists it, and as the build serves it at r/<name>.json. */
export function exampleItem(name = 'kbd') {
  let registry = JSON.parse(readFileSync(new URL('../../../registry.json', import.meta.url), 'utf8')) as {
    items: Array<{ name: string }>
  }
  let item = registry.items.find((candidate) => candidate.name === name)
  if (!item) throw new Error(`registry.json has no item named ${name}`)
  return JSON.stringify(item, null, 2)
}

const modernMeta = {
  'io.modelcontextprotocol/protocolVersion': modernVersion,
  'io.modelcontextprotocol/clientCapabilities': {},
}

/**
 * The messages a client sends in each protocol mode, one JSON-RPC message per
 * line. In 2026-07-28, every request names its version in _meta; in
 * 2025-11-25, the client initializes first. mcp-stdio.test.ts sends both.
 */
export const mcpSessions = {
  modern: [
    { jsonrpc: '2.0', id: 1, method: 'server/discover', params: { _meta: modernMeta } },
    { jsonrpc: '2.0', id: 2, method: 'tools/list', params: { _meta: modernMeta } },
  ],
  legacy: [
    {
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: { protocolVersion: legacyVersion, capabilities: {}, clientInfo: { name: 'my-client', version: '1.0.0' } },
    },
    { jsonrpc: '2.0', method: 'notifications/initialized' },
    { jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} },
  ],
}

/** A session as the lines a client writes to the server's stdin. */
export function sessionLines(messages: readonly object[]): string {
  return messages.map((message) => JSON.stringify(message)).join('\n')
}
