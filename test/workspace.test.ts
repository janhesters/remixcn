import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { projectDescription } from '../apps/docs/app/content/home.tsx'
import { homepage as siteHomepage } from '../apps/docs/app/site.ts'
import { mcpWalkthrough } from '../apps/docs/app/tools.ts'
import { checkCatalog, checkInventory, checkPackageMetadata, seoPhrase } from '../scripts/contracts.ts'
import type { Catalog } from '../scripts/contracts.ts'
import { readRegistryItems } from '../scripts/registry-manifest.ts'
import { readSources } from '../scripts/sources.ts'
import { listPackageFiles, listWorkspaceFiles } from '../scripts/workspace.ts'

const root = fileURLToPath(new URL('..', import.meta.url))

function read(file: string) {
  return readFileSync(`${root}/${file}`, 'utf8')
}

function readJson(file: string) {
  return JSON.parse(read(file))
}

// bun.lock is JSON with trailing commas.
function readLockfile() {
  return JSON.parse(read('bun.lock').replace(/,(\s*[}\]])/g, '$1'))
}

const packageFiles = listPackageFiles(root)

describe('workspace', () => {
  it('finds the root, docs and CLI packages', () => {
    assert.deepEqual(packageFiles, ['package.json', 'apps/docs/package.json', 'packages/cli/package.json'])
  })

  it('locks every workspace with the dependencies its package.json lists', () => {
    let lock = readLockfile()
    let workspaces = Object.fromEntries(packageFiles.map((file) => [file.replace(/\/?package\.json$/, ''), file]))

    assert.deepEqual(Object.keys(lock.workspaces).sort(), Object.keys(workspaces).sort())
    for (let [path, file] of Object.entries(workspaces)) {
      let pkg = readJson(file)
      let locked = lock.workspaces[path]
      assert.equal(locked.name, pkg.name, path)
      assert.deepEqual(locked.dependencies ?? {}, pkg.dependencies ?? {}, `${path} dependencies`)
      assert.deepEqual(locked.devDependencies ?? {}, pkg.devDependencies ?? {}, `${path} devDependencies`)
    }
  })

  it('pins remix to 3.5.0 and supports Node 24.3.0 and later everywhere', () => {
    let lock = readLockfile()

    assert.equal(lock.packages.remix[0], 'remix@3.5.0')
    assert.equal(readJson('package.json').devDependencies.remix, '3.5.0')
    assert.equal(readJson('apps/docs/package.json').dependencies.remix, '3.5.0')
    for (let file of packageFiles) assert.equal(readJson(file).engines.node, '>=24.3.0', file)
  })

  it('pins a Bun that the pinned remix supports', () => {
    let pinned = /^bun@(\d+)\.(\d+)\.(\d+)$/.exec(readJson('package.json').packageManager)
    let { engines } = JSON.parse(readFileSync(fileURLToPath(import.meta.resolve('remix/package.json')), 'utf8'))
    let minimum = /^>=(\d+)\.(\d+)\.(\d+)$/.exec(engines.bun)

    assert.ok(pinned, 'packageManager names an exact Bun')
    assert.ok(minimum, `remix's engines.bun is a minimum: ${engines.bun}`)
    let [pin, floor] = [pinned, minimum].map((match) => match.slice(1).map(Number))
    let order = pin!.map((part, index) => part - floor![index]!).find((difference) => difference !== 0) ?? 0
    assert.ok(order >= 0, `bun@${pin!.join('.')} is older than remix's ${engines.bun}`)
  })

  it('pins every development tool to an exact version', () => {
    for (let [name, version] of Object.entries<string>(readJson('package.json').devDependencies)) {
      assert.match(version, /^\d+\.\d+\.\d+$/, name)
    }
  })

  it('typechecks strictly with Remix JSX', () => {
    let { compilerOptions } = readJson('tsconfig.json')

    assert.equal(compilerOptions.strict, true)
    assert.equal(compilerOptions.module, 'NodeNext')
    assert.equal(compilerOptions.jsx, 'react-jsx')
    assert.equal(compilerOptions.jsxImportSource, 'remix/component')
  })

  it('lists the files remix test discovers, without dependencies, builds or fixtures', () => {
    let files = listWorkspaceFiles(root)

    assert.ok(files.includes('scripts/lanes.ts'))
    assert.ok(files.includes('packages/cli/src/cli.test.ts'))
    assert.ok(!files.some((file) => /(^|\/)(node_modules|dist|\.git)\/|^test\/fixtures\//.test(file)))
    // The check lanes count test files the same way, so the two lists must agree.
    assert.deepEqual(readJson('remix.json').test.exclude, ['**/node_modules/**', '**/dist/**', 'test/fixtures/**'])
  })

  it('maps the registry aliases to the registry folders', () => {
    assert.deepEqual(readJson('package.json').imports, {
      '#remixcn/ui/*': './registry/ui/*',
      '#remixcn/lib/*': './registry/lib/*',
      '#remixcn/components/blocks/*': './registry/blocks/*',
      '#remixcn/components/*': './registry/examples/*',
    })
  })
})

describe('metadata', () => {
  it('carries the approved names, phrase, homepage and keywords in every package', () => {
    for (let file of packageFiles) assert.deepEqual(checkPackageMetadata(readJson(file)), [], file)
    assert.equal(readJson('package.json').name, '@remixcn/workspace')
    assert.equal(readJson('apps/docs/package.json').name, '@remixcn/docs')
  })

  it("keeps the phrase and the site's homepage in the README", () => {
    let readme = read('README.md')

    assert.match(readme, /^# RemixCN$/m)
    assert.ok(readme.includes(seoPhrase))
    assert.ok(readme.includes(siteHomepage))
  })

  it('describes the project in the README with the words of the home page and its link preview', () => {
    let readme = read('README.md')

    assert.ok(readme.includes(`**shadcn/ui components for Remix V3.**\n${projectDescription}\n`))
    assert.ok(readme.includes(`over the line “${projectDescription}”`), 'the preview image names the line it shows')
    assert.equal(
      projectDescription,
      'shadcn/ui for Remix: a Remix V3 component library of accessible Remix 3 UI components you copy and own, with a Remix 3 shadcn registry and MCP server.',
    )
  })

  it("gives the README the MCP guide's command that prints a component's source", () => {
    let readme = read('README.md')

    assert.ok(readme.includes(`\n\`\`\`sh\n${mcpWalkthrough.source}\n\`\`\`\n`))
    assert.ok(readme.includes("`view_items_in_registries` tool returns an item's details"))
  })

  it('keeps the CLI unpublished until Jan releases it', () => {
    assert.equal(readJson('packages/cli/package.json').private, true)
  })
})

describe('catalog', () => {
  let catalog = readJson('registry/catalog.json') as Catalog

  it('passes its own checks', () => {
    assert.deepEqual(checkCatalog(catalog), [])
  })

  it('lists all 64 base UI files, the three recipes, and Form as a companion to the Forms guide', () => {
    let components = catalog.entries.filter((entry) => entry.kind === 'component')
    let recipes = catalog.entries.filter((entry) => entry.kind === 'recipe').map((entry) => entry.name)

    assert.equal(components.length, 64)
    assert.deepEqual(recipes, ['data-table', 'date-picker', 'form', 'typography'])
    assert.deepEqual(catalog.reconciliation.companionRecipes, ['form'])
    assert.equal(catalog.namespace, '@remixcn')
  })

  it('keeps charts, complex selection and the newer message, code and trace components', () => {
    let names = new Set(catalog.entries.map((entry) => entry.name))

    for (let name of ['chart', 'combobox', 'command', 'select', 'message', 'message-scroller', 'code-block', 'trace']) {
      assert.ok(names.has(name), name)
    }
  })

  it('maps Sonner to Toast', () => {
    let sonner = catalog.entries.find((entry) => entry.name === 'sonner')

    assert.equal(sonner?.compatibleWith, 'toast')
    assert.ok(sonner?.dependsOn.includes('toast'))
  })

  it('leaves Blocks out of the release', () => {
    assert.deepEqual(
      catalog.outOfScope.map((item) => item.name),
      ['Blocks'],
    )
    assert.ok(!catalog.entries.some((entry) => /\/(blocks|ai-elements)\//.test(entry.source)))
  })

  it('lists the 21 AI Elements patterns apart from the 67 base entries, each with its ticket', () => {
    let tickets = new Map(catalog.batches.map((batch) => [batch.id, batch.ticket]))
    let patterns = Object.fromEntries((catalog.patterns ?? []).map((entry) => [entry.name, tickets.get(entry.batch)]))

    // Form accompanies the Forms guide and counts toward neither total.
    let companions = catalog.reconciliation.companionRecipes ?? []
    assert.equal(catalog.entries.filter((entry) => !companions.includes(entry.name)).length, 67)
    assert.deepEqual(patterns, {
      'chain-of-thought': '#118',
      reasoning: '#118',
      plan: '#118',
      task: '#119',
      queue: '#119',
      subagent: '#119',
      tool: '#120',
      confirmation: '#120',
      'stack-trace': '#120',
      terminal: '#121',
      'test-results': '#121',
      sources: '#122',
      'inline-citation': '#122',
      'file-tree': '#122',
      context: '#123',
      'model-selector': '#123',
      'prompt-input': '#123',
      'ai-message': '#124',
      checkpoint: '#124',
      suggestion: '#124',
      chat: '#125',
    })
  })

  it('installs the Message pattern as ai-message, so the base message item keeps its name', () => {
    let message = catalog.patterns?.find((entry) => entry.name === 'ai-message')

    assert.equal(message?.docs, 'https://ui.shadcn.com/docs/ai-elements/base/message')
    assert.equal(catalog.entries.find((entry) => entry.name === 'message')?.target, 'registry/ui/message.tsx')
  })

  it('names an owner for each base entry absent at handover, and ships every other one', () => {
    let registry = { items: readRegistryItems(root) }

    assert.deepEqual(
      catalog.handover?.absent.map(({ name, owner }) => [name, owner]),
      [
        ['chart', '#22'],
        ['combobox', '#18'],
        ['context-menu', '#16'],
        ['data-table', '#21'],
        ['menubar', '#16'],
        ['navigation-menu', '#16'],
        ['table', '#21'],
      ],
    )
    assert.deepEqual(
      checkInventory(
        catalog,
        registry.items.map((item) => item.name),
      ),
      [],
    )
  })
})

describe('contributor docs and credits', () => {
  it('records the contracts and each accepted card decision', () => {
    let agents = read('AGENTS.md')

    for (let fact of [
      'C-976',
      'C-977',
      'C-978',
      'C-979',
      'C-980',
      'C-981',
      'R-1154',
      '#remixcn/ui/',
      '#remixcn/lib/',
    ]) {
      assert.ok(agents.includes(fact), fact)
    }
    assert.ok(agents.includes('node_modules/remix/INDEX.md'))
  })

  it('keeps the requested remix skill as remix 3.5.0 ships it', () => {
    let fromRemix = createRequire(fileURLToPath(import.meta.resolve('remix/package.json')))
    let template = dirname(fromRemix.resolve('@remix-run/cli/package.json'))

    assert.equal(
      read('.agents/skills/remix/SKILL.md'),
      readFileSync(`${template}/template/.agents/skills/remix/SKILL.md`, 'utf8'),
    )
  })

  it("keeps Jan's license and adds the upstream notices", () => {
    let notices = read('THIRD_PARTY_NOTICES.md')

    assert.match(read('LICENSE'), /^Copyright \(c\) 2026 Jan Hesters$/m)
    for (let copyright of [
      'Copyright (c) 2023 shadcn',
      'Copyright (c) 2019 Material-UI SAS',
      'Copyright (c) 2025 Shopify Inc.',
      'Copyright (c) 2024 Guilherme Rodz',
    ]) {
      assert.ok(notices.includes(copyright), copyright)
    }
  })

  it('credits the pinned sources and every block, in the SOURCES.md that build:sources assembles', () => {
    let { text: sources, problems } = readSources()
    let { upstream, blocks } = readJson('registry/catalog.json') as Catalog

    assert.deepEqual(problems, [])
    for (let { commit } of Object.values(upstream)) assert.ok(sources.includes(commit), commit)
    assert.ok(sources.includes('remix@3.5.0'))
    for (let { name } of blocks?.items ?? []) {
      assert.match(sources, new RegExp(`^\\| \`registry/blocks/${name}/\` \\| At the shadcn/ui commit: `, 'm'), name)
    }
  })
})

describe('consumer fixture', () => {
  it('is a Remix 3.5.0 app that installs no RemixCN runtime package', () => {
    let pkg = readJson('test/fixtures/consumer-app/package.json')
    let { compilerOptions } = readJson('test/fixtures/consumer-app/tsconfig.json')

    assert.deepEqual(pkg.dependencies, { remix: '3.5.0' })
    assert.equal(compilerOptions.jsxImportSource, 'remix/component')
  })
})
