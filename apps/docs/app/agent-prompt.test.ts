import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { agentPrompt, agentPromptCommands, agentPromptLinks } from './agent-prompt.ts'
import { remixcnCommands, shadcnCommands } from './install.ts'
import { pages } from './pages.ts'
import { homepage } from './site.ts'
import { mcpClients } from './tools.ts'

describe('the prompt for your agent', () => {
  it('links only pages and sections the site has, and the registry index the Pages build publishes', () => {
    for (let { url } of agentPromptLinks) {
      assert.ok(url.startsWith(homepage), url)
      let { pathname, hash } = new URL(url)
      if (pathname === '/r/registry.json') continue
      let page = pages.find((candidate) => `/${candidate.path}` === pathname)
      assert.ok(page, `${url} names a page`)
      if (hash)
        assert.ok(
          page.sections.some((section) => `#${section.id}` === hash),
          `${url} names a section`,
        )
      assert.ok(agentPrompt.includes(url), url)
    }
    assert.ok(agentPromptLinks.some(({ url }) => url === `${homepage}r/registry.json`))
  })

  it('gives the commands the installation and MCP guides show', () => {
    let [init, add] = remixcnCommands(['init', 'add button'])
      .find((command) => command.id === 'npm')!
      .code.split('\n')
    assert.equal(agentPromptCommands.init, init)
    assert.equal(agentPromptCommands.add, add)
    for (let form of ['namespaced', 'url'] as const) {
      assert.equal(agentPromptCommands.shadcn[form].replace('<name>', 'button'), shadcnCommands[form], form)
    }

    for (let { client, config } of mcpClients.filter(({ language }) => language === 'json')) {
      let entry = Object.values(JSON.parse(config))[0] as Record<string, { command: string; args: string[] }>
      let { command, args } = entry.remixcn!
      assert.equal(agentPromptCommands.mcp, [command, ...args].join(' '), client)
    }
    let { shadcn, ...rest } = agentPromptCommands
    for (let command of [...Object.values(rest), ...Object.values(shadcn)]) {
      assert.ok(agentPrompt.includes(command), command)
    }
  })
})
