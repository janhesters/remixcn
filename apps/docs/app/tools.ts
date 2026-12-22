// What the MCP and registry guides show: shadcn's MCP server as each client
// starts it, the tool calls an assistant makes to add a RemixCN item, and a
// registry item. test/shadcn.test.e2e.ts serves a registry build to shadcn's
// MCP server and makes these calls, and test/pages-registry.test.ts makes them
// against what the Pages workflow uploads.
import { fileURLToPath } from 'node:url'

import type { RegistryItem } from '../../../packages/cli/src/registry.ts'
import { readRegistryItems } from '../../../scripts/registry-manifest.ts'
import { itemAddress, namespace, shadcnAddCommand, shadcnRun } from './install.ts'

/** How a client starts shadcn's MCP server: `npx shadcn@latest mcp`. */
export const shadcnServer = { command: 'npx', args: ['shadcn@latest', 'mcp'] }

/** The command that starts shadcn's MCP server, as one shell line. */
export const mcpServerCommand = [shadcnServer.command, ...shadcnServer.args].join(' ')

/** The clients `npx shadcn@latest mcp init --client <id>` sets up. */
export const mcpInitCommand = (client: string) => `${shadcnRun} mcp init --client ${client}`

/**
 * Where each client keeps its MCP config, and the entry that starts shadcn's
 * server, as shadcn 4.24.1's `mcp init` writes it, or for Codex, prints it.
 */
export const mcpClients: Array<{
  client: string
  id: string
  file: string
  language: 'json' | 'toml'
  config: string
}> = [
  {
    client: 'Claude Code',
    id: 'claude',
    file: '.mcp.json',
    language: 'json',
    config: JSON.stringify({ mcpServers: { shadcn: shadcnServer } }, null, 2),
  },
  {
    client: 'Cursor',
    id: 'cursor',
    file: '.cursor/mcp.json',
    language: 'json',
    config: JSON.stringify({ mcpServers: { shadcn: shadcnServer } }, null, 2),
  },
  {
    client: 'VS Code',
    id: 'vscode',
    file: '.vscode/mcp.json',
    language: 'json',
    config: JSON.stringify({ servers: { shadcn: shadcnServer } }, null, 2),
  },
  {
    client: 'Codex',
    id: 'codex',
    file: '~/.codex/config.toml',
    language: 'toml',
    config: `[mcp_servers.shadcn]\ncommand = "${shadcnServer.command}"\nargs = [${shadcnServer.args.map((arg) => `"${arg}"`).join(', ')}]`,
  },
]

/** The tools shadcn's MCP server offers, as its `tools/list` names them, and what each does for a RemixCN app. */
export const mcpTools: Array<{ name: string; does: string }> = [
  { name: 'get_project_registries', does: `Lists the namespaces components.json maps, ${namespace} among them.` },
  {
    name: 'list_items_in_registries',
    does: 'Lists the items of registries, a page at a time, with their add commands.',
  },
  {
    name: 'search_items_in_registries',
    does: 'Finds items by their names and descriptions, with their add commands.',
  },
  {
    name: 'view_items_in_registries',
    does: "Shows each item's details: what it does, its type and how many files it has, but not the files' source.",
  },
  {
    name: 'get_item_examples_from_registries',
    does: "Finds items whose names or descriptions match and returns their files with the full source. RemixCN has no demo items: its examples are on each component's page.",
  },
  { name: 'get_add_command_for_items', does: 'Returns the shadcn command that adds items, as text.' },
  { name: 'get_audit_checklist', does: 'Returns a checklist to review the files once they are added.' },
]

/**
 * How an assistant adds Dialog through shadcn's MCP server: the tool calls the
 * MCP guide shows, the command its add tool returns, which the assistant runs
 * in the app's root, and the shadcn command that prints Dialog's source first.
 */
export const mcpWalkthrough = {
  item: itemAddress('dialog'),
  list: { name: 'list_items_in_registries', arguments: { registries: [namespace], limit: 5 } },
  search: { name: 'search_items_in_registries', arguments: { registries: [namespace], query: 'dialog' } },
  view: { name: 'view_items_in_registries', arguments: { items: [itemAddress('dialog')] } },
  add: { name: 'get_add_command_for_items', arguments: { items: [itemAddress('dialog')] } },
  command: shadcnAddCommand(['dialog']),
  source: `${shadcnRun} view ${itemAddress('dialog')}`,
}

/** A tool call as an MCP client sends it in `tools/call`. */
export function toolCall(call: { name: string; arguments: object }): string {
  return JSON.stringify(call, null, 2)
}

let registryItems: RegistryItem[] | undefined

/** An item as a registry.json lists it, and as the build serves it at r/<name>.json. */
export function exampleItem(name = 'kbd') {
  registryItems ??= readRegistryItems(fileURLToPath(new URL('../../../', import.meta.url)))
  let item = registryItems.find((candidate) => candidate.name === name)
  if (!item) throw new Error(`the registry has no item named ${name}`)
  return JSON.stringify(item, null, 2)
}
