import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { agentPrompt, agentPromptCommands, agentPromptLinks, mapRegistryUrl } from './agent-prompt.ts'
import { registryMappingLine, shadcnAddCommand, shadcnCommands } from './install.ts'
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
          page.sections
            .flatMap((section) => [section, ...(section.subsections ?? [])])
            .some((section) => `#${section.id}` === hash),
          `${url} names a section`,
        )
      assert.ok(agentPrompt.includes(url), url)
    }
    assert.ok(agentPromptLinks.some(({ url }) => url === `${homepage}r/registry.json`))
  })

  it('gives the shadcn commands the installation and MCP guides show, the named one first', () => {
    assert.equal(agentPromptCommands.add, shadcnCommands.namespaced)
    assert.equal(agentPromptCommands.namespaced.replace('<name>', 'button'), shadcnCommands.namespaced)
    assert.equal(agentPromptCommands.url.replace('<name>', 'button'), shadcnCommands.url)
    assert.equal(agentPromptCommands.several, shadcnAddCommand(['card', 'dialog']))
    assert.equal(agentPromptCommands.several, 'npx shadcn@latest add @remixcn/card @remixcn/dialog')
    assert.ok(agentPrompt.indexOf(agentPromptCommands.namespaced) < agentPrompt.indexOf(agentPromptCommands.url))

    for (let { client, config } of mcpClients.filter(({ language }) => language === 'json')) {
      let entry = Object.values(JSON.parse(config))[0] as Record<string, { command: string; args: string[] }>
      let { command, args } = entry.shadcn!
      assert.equal(agentPromptCommands.mcp, [command, ...args].join(' '), client)
    }
    for (let command of Object.values(agentPromptCommands)) {
      assert.ok(agentPrompt.includes(command), command)
    }
  })

  it('says where shadcn saves the @remixcn mapping, and links the hand mapping for an unknown registry', () => {
    assert.ok(agentPrompt.includes(`saves ${registryMappingLine} under "registries" in components.json`))
    assert.ok(agentPrompt.includes(`as ${mapRegistryUrl} shows`))
    assert.equal(new URL(mapRegistryUrl).hash, '#map-registry')
    assert.doesNotMatch(agentPrompt, /"registries": \{/, 'the prompt asks for no hand-written registries object')
  })

  it('names no command of the unpublished remixcn package', () => {
    assert.doesNotMatch(agentPrompt, /(npx|bunx|dlx) remixcn|remixcn (init|add|mcp)/)
  })
})
