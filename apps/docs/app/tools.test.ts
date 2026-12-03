import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { commandHelp } from '../../../packages/cli/src/cli.ts'
import { exitCodes } from '../../../packages/cli/src/errors.ts'
import { cliCommands, exitCodeTable, mcpClients, mcpTools, mcpWalkthrough, shadcnMcpClients } from './tools.ts'

describe('what the tool guides show', () => {
  it('lists every command and every exit code of the executable', () => {
    assert.deepEqual(
      cliCommands.map((command) => command.name),
      Object.keys(commandHelp),
    )
    assert.deepEqual(
      exitCodeTable.map(([code]) => code),
      [0, ...Object.values(exitCodes)],
    )
    for (let [code, name, meaning] of exitCodeTable.slice(1)) {
      assert.equal(exitCodes[name as keyof typeof exitCodes], code)
      assert.ok(meaning.length > 0, name)
    }
  })

  it('gives each client the config `remixcn help mcp` prints', () => {
    let help = commandHelp.mcp!
    for (let { client, file, language, config } of mcpClients) {
      let at = help.indexOf(`${client}, in ${file}:`)
      assert.notEqual(at, -1, client)
      let printed = help.slice(at).split('\n').slice(1)
      if (language === 'json') {
        assert.deepEqual(JSON.parse(printed[0]!.trim()), JSON.parse(config), client)
      } else {
        let lines = config.split('\n')
        assert.deepEqual(
          printed.slice(0, lines.length).map((line) => line.trim()),
          lines,
          client,
        )
      }
    }
  })

  it("gives Claude Code and Cursor shadcn's MCP server in the shape each client reads", () => {
    assert.deepEqual(
      shadcnMcpClients.map(({ client, file }) => [client, file]),
      [
        ['Claude Code', '.mcp.json'],
        ['Cursor', '.cursor/mcp.json'],
      ],
    )
    for (let { client, config } of shadcnMcpClients) {
      assert.deepEqual(
        JSON.parse(config),
        { mcpServers: { shadcn: { command: 'npx', args: ['shadcn@latest', 'mcp'] } } },
        client,
      )
    }
    for (let { client, language, config } of mcpClients) {
      let server = { command: 'npx', args: ['-y', 'remixcn', 'mcp'] }
      if (client === 'VS Code') assert.deepEqual(JSON.parse(config), { servers: { remixcn: server } })
      else if (language === 'json') assert.deepEqual(JSON.parse(config), { mcpServers: { remixcn: server } }, client)
      else assert.equal(config, '[mcp_servers.remixcn]\ncommand = "npx"\nargs = ["-y", "remixcn", "mcp"]')
    }
  })

  it("walks an assistant through Dialog with the tools' own names and arguments", () => {
    for (let call of [mcpWalkthrough.search, mcpWalkthrough.view, mcpWalkthrough.add]) {
      let tool = mcpTools.find((candidate) => candidate.name === call.name)
      assert.ok(tool, call.name)
      let names = tool.arguments.map((argument) => argument.name)
      for (let name of Object.keys(call.arguments)) assert.ok(names.includes(name), `${call.name} takes ${name}`)
      for (let argument of tool.arguments.filter((candidate) => candidate.required)) {
        assert.ok(argument.name in call.arguments, `${call.name} needs ${argument.name}`)
      }
    }
    assert.equal(mcpWalkthrough.commands.remixcn, 'npx remixcn add dialog')
    assert.equal(mcpWalkthrough.commands.shadcn, `npx shadcn@latest add ${mcpWalkthrough.item}`)
  })

  it('documents the seven read-only tools with their arguments', () => {
    assert.equal(mcpTools.length, 7)
    for (let tool of mcpTools) {
      assert.ok(tool.readOnly, tool.name)
      assert.ok(tool.description.length > 0, tool.name)
      for (let argument of tool.arguments) assert.ok(argument.description.length > 0, `${tool.name} ${argument.name}`)
    }
    let add = mcpTools.find((tool) => tool.name === 'get_add_command_for_items')
    assert.deepEqual(
      add?.arguments.map((argument) => [argument.name, argument.required]),
      [['items', true]],
    )
  })
})
