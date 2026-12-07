import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mcpClients, mcpInitCommand, mcpServerCommand, mcpTools, mcpWalkthrough, shadcnServer } from './tools.ts'

describe('what the MCP guide shows', () => {
  it("gives each client shadcn's MCP server in the shape that client reads", () => {
    assert.equal(mcpServerCommand, 'npx shadcn@latest mcp')
    assert.deepEqual(
      mcpClients.map(({ client, file }) => [client, file]),
      [
        ['Claude Code', '.mcp.json'],
        ['Cursor', '.cursor/mcp.json'],
        ['VS Code', '.vscode/mcp.json'],
        ['Codex', '~/.codex/config.toml'],
      ],
    )
    for (let { client, language, config } of mcpClients) {
      if (client === 'VS Code') assert.deepEqual(JSON.parse(config), { servers: { shadcn: shadcnServer } })
      else if (language === 'json')
        assert.deepEqual(JSON.parse(config), { mcpServers: { shadcn: shadcnServer } }, client)
      else assert.equal(config, '[mcp_servers.shadcn]\ncommand = "npx"\nargs = ["shadcn@latest", "mcp"]')
    }
    assert.equal(mcpInitCommand('claude'), 'npx shadcn@latest mcp init --client claude')
  })

  it("walks an assistant through Dialog with the server's own tools, ending in the command its add tool returns", () => {
    let names = mcpTools.map((tool) => tool.name)
    for (let call of [mcpWalkthrough.list, mcpWalkthrough.search, mcpWalkthrough.view, mcpWalkthrough.add]) {
      assert.ok(names.includes(call.name), call.name)
    }
    assert.deepEqual(mcpWalkthrough.add.arguments.items, [mcpWalkthrough.item])
    assert.equal(mcpWalkthrough.command, `npx shadcn@latest add ${mcpWalkthrough.item}`)
    assert.equal(mcpWalkthrough.source, `npx shadcn@latest view ${mcpWalkthrough.item}`)
  })
})
