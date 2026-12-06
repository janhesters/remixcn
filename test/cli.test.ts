// Checks the remixcn package as npm would ship it: packs packages/cli, runs
// the packed executable against a fixture registry on a local host, and
// proves that the Remix 3.4.0 app it sets up compiles and renders the component.
import { spawn, spawnSync } from 'node:child_process'
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import { createRequire } from 'node:module'
import { createServer } from 'node:net'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { Client } from '@modelcontextprotocol/client'
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio'
import * as assert from 'remix/assert'
import { createAssetServer } from 'remix/assets'
import { after, before, describe, it } from 'remix/test'

import { agentPromptCommands } from '../apps/docs/app/agent-prompt.ts'
import { chartCategories } from '../apps/docs/app/charts.ts'
import { categoryCommand, chartPath, copiedCharts } from '../apps/docs/app/content/charts.tsx'
import { discoveryCommands, overwriteCommands, quickStart } from '../apps/docs/app/content/cli.tsx'
import { usage as formUsage } from '../apps/docs/app/content/components/form.tsx'
import { snippets as formsGuide } from '../apps/docs/app/content/forms.tsx'
import { snippets as rtlGuide } from '../apps/docs/app/content/rtl.tsx'
import { snippets as scrollFadeGuide } from '../apps/docs/app/content/scroll-fade.tsx'
import { snippets as shimmerGuide } from '../apps/docs/app/content/shimmer.tsx'
import { snippets as typesetGuide } from '../apps/docs/app/content/typeset.tsx'
import { repository } from '../apps/docs/app/site.ts'
import { skill, skillCommands } from '../apps/docs/app/skill.ts'
import { componentsJson, packageImports, relativeImportExample, themePath } from '../apps/docs/app/install.ts'
import { installedSources } from '../apps/docs/app/reference.ts'
import {
  appImports,
  buildCommand,
  builtFiles,
  builtItems,
  cliSetup,
  installCommands,
  installedFiles,
  remixcnCommand,
  remixcnConfig,
  renderCommand,
  renderedButton,
  renderFile,
  renderScript,
  serveCommand,
  servedUrl,
  serveScript,
  shadcnConfig,
  sourceExecutable,
  sourceFiles,
  typecheckCommand,
} from '../apps/docs/app/registry-example.ts'
import { cliCommands, cliUsage, exitCodeTable, mcpSessions, mcpTools, sessionLines } from '../apps/docs/app/tools.ts'
import { defaultDirectories } from '../packages/cli/src/init.ts'
import {
  defaultPreset,
  encodePreset,
  iconLibraryOptions,
  parsePresetCode,
  styleOptions,
} from '../packages/cli/src/preset.ts'
import type { PresetConfig } from '../packages/cli/src/preset.ts'
import { presetFaces } from '../packages/cli/src/preset-files.ts'
import { presetComponentIcons, presetIconDrawing } from '../packages/cli/src/preset-icons.ts'
import { presetStyleSheet, resolvePreset } from '../packages/cli/src/preset-theme.ts'
import { rewriteOption, shadcnComponentsJson } from '../apps/docs/app/install.ts'
import { tsc } from '../scripts/typescript.ts'
import { startMcp } from './mcp-client.ts'
import { createConsumerApp, inPool, packCli, runNode, typecheckApp } from './packed-cli.ts'
import type { PackedCli } from './packed-cli.ts'
import { serveRegistry } from './static-server.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const fixture = join(root, 'test/fixtures/registries/installable')
const shadcn = join(root, 'node_modules/shadcn/dist/index.js')

/** Sends a session's lines to an MCP server process and collects one answer per request, then closes its input. */
function mcpSession(args: string[], cwd: string, messages: ReadonlyArray<{ id?: number }>) {
  let expected = messages.filter((message) => message.id !== undefined).length
  return new Promise<Array<{ id: number; result?: any; error?: any }>>((resolve, reject) => {
    let child = spawn(process.execPath, args, { cwd, stdio: ['pipe', 'pipe', 'pipe'] })
    let answers: Array<{ id: number; result?: any; error?: any }> = []
    let buffer = ''
    let timer = setTimeout(() => {
      child.kill()
      reject(new Error(`The MCP server answered ${answers.length} of ${expected} requests`))
    }, 20_000)
    child.stdout.setEncoding('utf8').on('data', (chunk: string) => {
      buffer += chunk
      let lines = buffer.split('\n')
      buffer = lines.pop()!
      answers.push(...lines.filter(Boolean).map((line) => JSON.parse(line)))
      if (answers.length >= expected) child.stdin.end()
    })
    child.on('close', () => {
      clearTimeout(timer)
      resolve(answers)
    })
    child.stdin.write(`${sessionLines(messages)}\n`)
  })
}

/** A port nothing listens on right now, for a server the test starts in another process. */
function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    let server = createServer()
    server.on('error', reject)
    server.listen(0, '127.0.0.1', () => {
      let { port } = server.address() as AddressInfo
      server.close(() => resolve(port))
    })
  })
}

/** The arguments a documented command passes after its program, such as `add @acme/button` after `npx remixcn`. */
function argumentsOf(command: string, program: string) {
  assert.ok(command.startsWith(`${program} `), command)
  return command.slice(program.length + 1).split(' ')
}

describe('the packed remixcn executable', () => {
  let scratch = ''
  let bin = ''
  let packed: PackedCli['packed']
  let registry: Awaited<ReturnType<typeof serveRegistry>>

  async function remixcn(args: string[], cwd = scratch) {
    let result = await runNode([bin, ...args], cwd)
    assert.equal(result.status, 0, `remixcn ${args.join(' ')}\n${result.stdout}${result.stderr}`)
    return result
  }

  /** Copies the Remix 3.4.0 consumer fixture next to the workspace's installed packages. */
  function createApp(name: string, config: Record<string, unknown>, registryUrl = registry.url) {
    return createConsumerApp(join(scratch, name), registryUrl, config)
  }

  function typecheck(app: string) {
    let result = typecheckApp(app)
    assert.equal(result.status, 0, result.stdout + result.stderr)
  }

  before(async () => {
    scratch = mkdtempSync(join(tmpdir(), 'remixcn-packed-'))

    let cli = packCli(scratch)
    bin = cli.bin
    packed = cli.packed

    let out = join(scratch, 'site/r')
    let registryBuild = await runNode([bin, 'build', join(fixture, 'registry.json'), '--output', out], scratch)
    assert.equal(registryBuild.status, 0, registryBuild.stderr)
    registry = await serveRegistry(out, '/remixcn/r/')
  })

  after(async () => {
    await registry?.close()
    rmSync(scratch, { recursive: true, force: true })
  })

  it('ships runnable JavaScript, its metadata, the license and help, and no runtime dependency', async () => {
    let files = packed.files.map((file) => file.path).sort()
    assert.ok(files.includes('dist/bin.js'), files.join('\n'))
    assert.deepEqual(
      files.filter((file) => !file.startsWith('dist/')),
      ['LICENSE', 'README.md', 'THIRD_PARTY_NOTICES.md', 'components.schema.json', 'package.json'],
    )
    assert.deepEqual(
      files.filter((file) => file.startsWith('dist/') && !file.endsWith('.js')),
      [],
    )
    assert.ok(!files.some((file) => file.includes('.test.')), files.join('\n'))

    let manifest = JSON.parse(readFileSync(join(bin, '../../package.json'), 'utf8'))
    assert.equal(manifest.name, 'remixcn')
    assert.equal(manifest.license, 'MIT')
    assert.equal(manifest.type, 'module')
    assert.deepEqual(manifest.bin, { remixcn: './dist/bin.js' })
    assert.equal(manifest.engines.node, '>=24.3.0')
    assert.ok(manifest.keywords.includes('shadcn components for Remix V3'))
    for (let field of ['dependencies', 'peerDependencies', 'optionalDependencies'])
      assert.deepEqual(manifest[field] ?? {}, {}, field)
    for (let notice of ['LICENSE', 'THIRD_PARTY_NOTICES.md'])
      assert.equal(readFileSync(join(bin, '../..', notice), 'utf8'), readFileSync(join(root, notice), 'utf8'), notice)

    let imports = readdirSync(join(bin, '..'))
      .filter((file) => file.endsWith('.js'))
      .flatMap((file) =>
        [...readFileSync(join(bin, '..', file), 'utf8').matchAll(/from '([^']+)'/g)].map((match) => match[1]),
      )
    assert.deepEqual(
      [...new Set(imports.filter((specifier) => !specifier.startsWith('./') && !specifier.startsWith('node:')))],
      [],
    )

    let help = await remixcn(['--help'])
    assert.match(help.stdout, /^Usage: remixcn <command>/)
    assert.match(help.stdout, /Exit codes:/)
    assert.equal((await remixcn(['--version'])).stdout, `${manifest.version}\n`)
  })

  it('sets up a Remix app whose installed component compiles and renders', { timeout: 120_000 }, async () => {
    let app = createApp('package-imports', {})
    let config = () => JSON.parse(readFileSync(join(app, 'components.json'), 'utf8'))

    await remixcn(['init', '--cwd', app])
    writeFileSync(
      join(app, 'components.json'),
      JSON.stringify({ ...config(), registries: { ...config().registries, '@acme': `${registry.url}{name}.json` } }),
    )
    let first = await remixcn(['add', 'button', '--cwd', app])
    assert.match(first.stdout, /✓ Created 2 files:/)

    for (let address of [
      '@remixcn/button',
      '@acme/button',
      `${registry.url}button.json`,
      join(scratch, 'site/r/button.json'),
    ]) {
      let again = await remixcn(['add', address, '--cwd', app])
      assert.match(again.stdout, /Nothing to change: 5 files already up to date/, address)
    }

    let button = readFileSync(join(app, 'app/ui/public/components/ui/button.tsx'), 'utf8')
    assert.match(button, /^\/\/ RemixCN Button: https:\/\/remixcn\.com\/\n/)
    assert.match(button, /import \{ cx \} from '\.\.\/\.\.\/lib\/cx\.ts'/)
    for (let [path, source] of [
      ['app/ui/public/lib/theme.css', 'registry/lib/theme.css'],
      ['app/ui/public/lib/remixcn/LICENSE', 'LICENSE'],
      ['app/ui/public/lib/remixcn/THIRD_PARTY_NOTICES.md', 'THIRD_PARTY_NOTICES.md'],
    ]) {
      assert.equal(readFileSync(join(app, path), 'utf8'), readFileSync(join(fixture, source), 'utf8'), path)
    }

    mkdirSync(join(app, 'app/actions'), { recursive: true })
    writeFileSync(
      join(app, 'app/actions/render.tsx'),
      'import { renderToString } from \'remix/component/server\'\n\nimport { Button } from \'../ui/public/components/ui/button.tsx\'\n\nprocess.stdout.write(await renderToString(<Button label="Save" variant="outline" />))\n',
    )
    typecheck(app)

    let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render.tsx'], app)
    assert.equal(rendered.status, 0, rendered.stderr)
    assert.match(rendered.stdout, /<button type="button" class="[^"]*button button-outline[^"]*">Save<\/button>/)

    let assets = createAssetServer({
      basePath: '/assets',
      rootDir: app,
      allowFiles: ['app/**/public/**'],
      allowPackages: ['remix'],
      watch: false,
    })
    try {
      for (let path of [
        'app/ui/public/components/ui/button.tsx',
        'app/ui/public/lib/cx.ts',
        'app/ui/public/lib/theme.css',
      ]) {
        let response = await assets.fetch(new Request(`http://localhost/assets/${path}`))
        assert.equal(response?.status, 200, path)
      }
    } finally {
      await assets.close()
    }
  })

  it(
    'installs a Create preset of every style from the built registry into clean apps that type-check, render its icons and serve its fonts',
    { timeout: 240_000 },
    async () => {
      let out = join(scratch, 'preset-workspace/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stdout + build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      let libraries = iconLibraryOptions.map((option) => option.value)
      let pairs: Array<[PresetConfig['font'], PresetConfig['fontHeading']]> = [
        ['inter', 'inherit'],
        ['figtree', 'lora'],
        ['geist', 'playfair-display'],
        ['outfit', 'inherit'],
        ['dm-sans', 'instrument-serif'],
        ['noto-sans', 'merriweather'],
        ['manrope', 'inherit'],
        ['jetbrains-mono', 'eb-garamond'],
      ]
      let presets = styleOptions.map(({ value: style }, index) => ({
        ...defaultPreset,
        style,
        iconLibrary: libraries[index % libraries.length]!,
        font: pairs[index]![0],
        fontHeading: pairs[index]![1],
      }))
      let icons = Object.keys(presetComponentIcons) as Array<keyof typeof presetComponentIcons>
      let installed = 'app/ui/public'
      /** The app's asset server serves each face preset.css loads through fonts.css as RemixCN publishes it, beside its license. */
      async function assertServedFonts(app: string, preset: PresetConfig) {
        for (let face of presetFaces(preset)) {
          assert.equal(
            readFileSync(join(app, installed, 'lib/remixcn', face.notice.slice('registry/'.length)), 'utf8'),
            readFileSync(join(root, face.notice), 'utf8'),
            face.notice,
          )
        }
        let assets = createAssetServer({
          basePath: '/assets',
          rootDir: app,
          allowFiles: ['app/**/public/**'],
          allowPackages: ['remix'],
          files: { extensions: ['.woff2'] },
          watch: false,
        })
        try {
          let fetchText = async (path: string) => {
            let response = await assets.fetch(new Request(`http://localhost${path}`))
            assert.equal(response?.status, 200, path)
            return response!.text()
          }
          let sheet = await fetchText(`/assets/${installed}/lib/preset.css`)
          let fontsHref = /@import\s+(?:url\()?["']([^"']+)["']/.exec(sheet)?.[1]
          assert.ok(fontsHref, sheet.slice(0, 300))
          let fonts = await fetchText(
            new URL(fontsHref!, `http://localhost/assets/${installed}/lib/preset.css`).pathname,
          )
          let faces = [...fonts.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map((match) => match[1]!)
          let expected = presetFaces(preset).map((face) => face.file)
          assert.equal(faces.length, expected.length, fonts)
          for (let [index, face] of faces.entries()) {
            let response = await assets.fetch(
              new Request(new URL(face, `http://localhost${new URL(fontsHref!, 'http://localhost/').pathname}`)),
            )
            assert.equal(response?.status, 200, face)
            assert.deepEqual(
              new Uint8Array(await response!.arrayBuffer()),
              new Uint8Array(readFileSync(join(root, expected[index]!))),
              `${preset.style}: ${face}`,
            )
          }
        } finally {
          await assets.close()
        }
      }
      try {
        let apps = await inPool(presets, 4, async (preset) => {
          let app = createApp(`preset-${preset.style}`, {}, workspace.url)
          let code = encodePreset(preset)
          let setUp = await remixcn(['init', '--preset', code, '--cwd', app])
          assert.ok(setUp.stdout.includes("files: { extensions: ['.woff2'] }"), setUp.stdout)
          await remixcn(['add', 'button', 'select', 'checkbox', 'dialog', '--cwd', app])
          let again = await remixcn(['add', 'button', 'select', 'checkbox', 'dialog', '--cwd', app])
          assert.match(again.stdout, /Nothing to change/, preset.style)
          return { app, code, preset }
        })

        let components = (app: string) =>
          readdirSync(join(app, installed, 'components'), { recursive: true, encoding: 'utf8' })
            .filter((file) => file.endsWith('.tsx'))
            .sort()
            .map((file) => [file, readFileSync(join(app, installed, 'components', file), 'utf8')])
        for (let { app, code, preset } of apps) {
          let config = JSON.parse(readFileSync(join(app, 'components.json'), 'utf8'))
          assert.equal(config.preset.code, code, preset.style)
          let parsed = parsePresetCode(config.preset.code)
          assert.equal(parsed.ok && parsed.config.style, preset.style)
          // preset.css holds exactly the stylesheet Create's preview frame applies for the preset.
          assert.ok(parsed.ok)
          assert.ok(
            readFileSync(join(app, installed, 'lib/preset.css'), 'utf8').endsWith(
              presetStyleSheet(resolvePreset(parsed.config)),
            ),
            preset.style,
          )
          // Every style installs the same components, and the icons of its library with their license texts.
          assert.deepEqual(components(app), components(apps[0]!.app), preset.style)
          assert.equal(
            readFileSync(join(app, installed, 'lib/icons.tsx'), 'utf8'),
            readFileSync(join(root, `registry/lib/icons-${preset.iconLibrary}.tsx`), 'utf8'),
            preset.style,
          )
          let notices = readdirSync(join(root, 'registry/presets/icons', preset.iconLibrary)).sort()
          assert.deepEqual(
            readdirSync(join(app, installed, 'lib/remixcn/presets/icons', preset.iconLibrary)).sort(),
            notices,
          )
          for (let notice of notices) {
            assert.equal(
              readFileSync(join(app, installed, 'lib/remixcn/presets/icons', preset.iconLibrary, notice), 'utf8'),
              readFileSync(join(root, 'registry/presets/icons', preset.iconLibrary, notice), 'utf8'),
              `${preset.iconLibrary}: ${notice}`,
            )
          }

          mkdirSync(join(app, 'app/actions'), { recursive: true })
          writeFileSync(
            join(app, 'app/actions/render.tsx'),
            `import { renderToString } from 'remix/component/server'\n\nimport * as icons from '../ui/public/lib/icons.tsx'\n\nlet names = ${JSON.stringify(icons)} as const\nlet rendered: Record<string, string> = {}\nfor (let name of names) {\n  let Icon = icons[name]\n  rendered[name] = await renderToString(<Icon />)\n}\nprocess.stdout.write(JSON.stringify(rendered))\n`,
          )
        }

        let typeErrors = await inPool(apps, 4, async ({ app }) => {
          let result = await runNode([tsc, '--noEmit', '--pretty', 'false', '-p', app], app)
          return result.status === 0 ? '' : `${app}\n${result.stdout}${result.stderr}`
        })
        assert.deepEqual(typeErrors.filter(Boolean), [])

        for (let { app, preset } of apps) {
          // Each icon renders the drawing Create's preview gives its role in the preset's library.
          let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render.tsx'], app)
          assert.equal(rendered.status, 0, rendered.stderr)
          let svgs: Record<string, string> = JSON.parse(rendered.stdout)
          for (let name of icons) {
            let drawing = presetIconDrawing(presetComponentIcons[name], preset.iconLibrary)
            for (let [tag, attributes] of drawing.nodes) {
              let element = Object.entries(attributes)
                .map(([attribute, value]) => `${attribute}="${value}"`)
                .join(' ')
              assert.ok(
                svgs[name]!.includes(`<${tag} ${element}`),
                `${preset.iconLibrary} ${name}: <${tag} ${element}>`,
              )
            }
          }

          await assertServedFonts(app, preset)
        }

        // An existing app takes another whole preset, then only another preset's fonts, and serves each one's faces.
        let [first, second, , , fifth] = apps
        await remixcn(['apply', '--preset', second!.code, '--cwd', first!.app, '--overwrite'])
        assert.equal(
          readFileSync(join(first!.app, installed, 'lib/icons.tsx'), 'utf8'),
          readFileSync(join(root, `registry/lib/icons-${second!.preset.iconLibrary}.tsx`), 'utf8'),
        )
        await assertServedFonts(first!.app, second!.preset)
        await remixcn(['apply', '--preset', fifth!.code, '--only', 'font', '--cwd', first!.app, '--overwrite'])
        await assertServedFonts(first!.app, {
          ...second!.preset,
          font: fifth!.preset.font,
          fontHeading: fifth!.preset.fontHeading,
        })
        assert.equal(
          readFileSync(join(first!.app, installed, 'lib/icons.tsx'), 'utf8'),
          readFileSync(join(root, `registry/lib/icons-${second!.preset.iconLibrary}.tsx`), 'utf8'),
        )
      } finally {
        await workspace.close()
      }
    },
  )

  it('installs through aliases that resolve with tsconfig paths', { timeout: 120_000 }, async () => {
    let app = createApp('tsconfig-paths', {
      aliases: { ui: '~/ui/public/components/ui', lib: '~/ui/public/lib', components: '~/ui/public/components' },
    })
    let tsconfig = JSON.parse(readFileSync(join(app, 'tsconfig.json'), 'utf8'))
    tsconfig.compilerOptions.paths = { '~/*': ['./app/*'] }
    writeFileSync(join(app, 'tsconfig.json'), JSON.stringify(tsconfig, null, 2))
    let packageJson = readFileSync(join(app, 'package.json'), 'utf8')

    await remixcn(['init', '--cwd', app])
    await remixcn(['add', 'button', '--cwd', app])

    assert.equal(readFileSync(join(app, 'package.json'), 'utf8'), packageJson)
    assert.match(
      readFileSync(join(app, 'app/ui/public/components/ui/button.tsx'), 'utf8'),
      /from '\.\.\/\.\.\/lib\/cx\.ts'/,
    )
    typecheck(app)
  })

  it(
    'installs a pattern that composes another pattern, as Chat composes AI Message',
    { timeout: 120_000 },
    async () => {
      // A copy of the fixture registry with two AI Elements patterns: Suggestion renders the
      // fixture's Button, and Chat imports Suggestion from the components directory.
      let copy = join(scratch, 'patterns-registry')
      cpSync(fixture, copy, { recursive: true })
      let header = (title: string) =>
        `// RemixCN ${title}: https://remixcn.com/\n// Copyright (c) 2026 Jan Hesters. MIT License.\n// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).\n// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md\n`
      mkdirSync(join(copy, 'registry/examples'))
      writeFileSync(
        join(copy, 'registry/examples/suggestion.tsx'),
        `${header('Suggestion')}import type { Handle } from 'remix/component'\n\nimport { Button } from '#remixcn/ui/button.tsx'\n\nexport function Suggestion(handle: Handle<{ text: string }>) {\n  return () => <Button label={handle.props.text} variant="outline" />\n}\n`,
      )
      writeFileSync(
        join(copy, 'registry/examples/chat.tsx'),
        `${header('Chat')}import { Suggestion } from '#remixcn/components/suggestion.tsx'\n\nexport function Chat() {\n  return () => (\n    <section aria-label="Chat">\n      <Suggestion text="Summarize the invoice" />\n    </section>\n  )\n}\n`,
      )

      let page =
        'https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base'
      let catalogPath = join(copy, 'registry/catalog.json')
      let catalog = JSON.parse(readFileSync(catalogPath, 'utf8'))
      catalog.patterns = [
        {
          name: 'suggestion',
          title: 'Suggestion',
          kind: 'pattern',
          source: `${page}/suggestion.mdx`,
          target: 'registry/examples/suggestion.tsx',
        },
        {
          name: 'chat',
          title: 'Chat',
          kind: 'pattern',
          source: `${page}/chat.mdx`,
          target: 'registry/examples/chat.tsx',
        },
      ]
      writeFileSync(catalogPath, JSON.stringify(catalog))

      let registryPath = join(copy, 'registry.json')
      let manifest = JSON.parse(readFileSync(registryPath, 'utf8'))
      let pattern = (name: string, title: string, dependency: string) => ({
        name,
        type: 'registry:component',
        title,
        description: `The ${title} pattern.`,
        registryDependencies: [dependency],
        files: [
          { path: `registry/examples/${name}.tsx`, type: 'registry:component', target: `@components/${name}.tsx` },
        ],
      })
      manifest.items.push(
        pattern('suggestion', 'Suggestion', '@remixcn/button'),
        pattern('chat', 'Chat', '@remixcn/suggestion'),
      )
      writeFileSync(registryPath, JSON.stringify(manifest))

      let out = join(scratch, 'patterns-site/r')
      let build = await runNode([bin, 'build', registryPath, '--output', out], scratch)
      assert.equal(build.status, 0, build.stdout + build.stderr)
      let patterns = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('patterns', {}, patterns.url)
        await remixcn(['init', '--cwd', app])
        await remixcn(['add', 'chat', '--cwd', app])

        let chat = readFileSync(join(app, 'app/ui/public/components/chat.tsx'), 'utf8')
        assert.match(chat, /import \{ Suggestion \} from '\.\/suggestion\.tsx'/)
        assert.match(
          readFileSync(join(app, 'app/ui/public/components/suggestion.tsx'), 'utf8'),
          /import \{ Button \} from '\.\/ui\/button\.tsx'/,
        )

        mkdirSync(join(app, 'app/actions'), { recursive: true })
        writeFileSync(
          join(app, 'app/actions/render.tsx'),
          "import { renderToString } from 'remix/component/server'\n\nimport { Chat } from '../ui/public/components/chat.tsx'\n\nprocess.stdout.write(await renderToString(<Chat />))\n",
        )
        typecheck(app)

        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        assert.match(
          rendered.stdout,
          /<section aria-label="Chat"><button type="button" class="[^"]*button-outline[^"]*">Summarize the invoice<\/button><\/section>/,
        )
      } finally {
        await patterns.close()
      }
    },
  )

  it(
    "installs the workspace registry's AI Message, Checkpoint and Suggestion into a clean app that renders and compiles their examples",
    { timeout: 120_000 },
    async () => {
      let out = join(scratch, 'turn-workspace/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('turn-patterns', {}, workspace.url)
        await remixcn(['init', '--cwd', app])
        await remixcn(['add', 'ai-message', 'checkpoint', 'suggestion', '--cwd', app])

        let installed = join(app, 'app/ui/public')
        let files = readdirSync(installed, { recursive: true, encoding: 'utf8' }).filter((file) => /\.tsx?$/.test(file))
        for (let pattern of ['ai-message', 'checkpoint', 'suggestion']) {
          assert.ok(files.includes(`components/${pattern}.tsx`), files.join('\n'))
        }
        // The base Message keeps its own name and install path.
        assert.ok(files.includes('components/ui/message.tsx'), files.join('\n'))
        // Each installed file imports only Remix's component package and other installed files.
        for (let file of files) {
          let source = readFileSync(join(installed, file), 'utf8')
          for (let [, specifier] of source.matchAll(/^import [^'"]*['"]([^'"]+)['"]/gm)) {
            assert.ok(specifier === 'remix/component' || specifier.startsWith('.'), `${file} imports ${specifier}`)
          }
        }

        mkdirSync(join(app, 'app/actions'), { recursive: true })
        writeFileSync(
          join(app, 'app/actions/render.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { AiMessageCustomContent, AiMessageDemo } from '../ui/public/components/ai-message.tsx'",
            "import { CheckpointDemo } from '../ui/public/components/checkpoint.tsx'",
            "import { SuggestionDemo } from '../ui/public/components/suggestion.tsx'",
            '',
            'let examples = [AiMessageDemo, AiMessageCustomContent, CheckpointDemo, SuggestionDemo]',
            "for (let Example of examples) process.stdout.write((await renderToString(<Example />)) + '\\n')",
            '',
          ].join('\n'),
        )
        typecheck(app)

        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        for (let text of [
          'How do I add a settings dialog?',
          'remixcn add dialog',
          'Release <strong>2.4</strong> adds three things:',
          'Restore to Button renamed',
          'Fix the failing build',
        ]) {
          assert.ok(rendered.stdout.includes(text), text)
        }

        let assets = createAssetServer({
          basePath: '/assets',
          rootDir: app,
          allowFiles: ['app/**/public/**'],
          allowPackages: ['remix'],
          watch: false,
        })
        try {
          for (let file of files) {
            let response = await assets.fetch(new Request(`http://localhost/assets/app/ui/public/${file}`))
            assert.equal(response?.status, 200, file)
          }
        } finally {
          await assets.close()
        }
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    "installs the workspace registry's Tool, Confirmation and Stack Trace into a clean app that renders and compiles their examples",
    { timeout: 120_000 },
    async () => {
      let out = join(scratch, 'patterns-workspace/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('tool-patterns', {}, workspace.url)
        await remixcn(['init', '--cwd', app])
        await remixcn(['add', 'tool', 'confirmation', 'stack-trace', '--cwd', app])

        let installed = join(app, 'app/ui/public')
        let files = readdirSync(installed, { recursive: true, encoding: 'utf8' }).filter((file) => /\.tsx?$/.test(file))
        for (let pattern of ['tool', 'confirmation', 'stack-trace']) {
          assert.ok(files.includes(`components/${pattern}.tsx`), files.join('\n'))
        }
        // Each installed file imports only Remix's component package and other installed files.
        for (let file of files) {
          let source = readFileSync(join(installed, file), 'utf8')
          for (let [, specifier] of source.matchAll(/^import [^'"]*['"]([^'"]+)['"]/gm)) {
            assert.ok(specifier === 'remix/component' || specifier.startsWith('.'), `${file} imports ${specifier}`)
          }
        }
        assert.match(
          readFileSync(join(installed, 'components/confirmation.tsx'), 'utf8'),
          /import \{ Tool, ToolIcon \} from '\.\/tool\.tsx'/,
        )

        mkdirSync(join(app, 'app/actions'), { recursive: true })
        writeFileSync(
          join(app, 'app/actions/render.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { ConfirmationDemo, ConfirmationStates } from '../ui/public/components/confirmation.tsx'",
            "import { StackTraceDemo, StackTraceFrames } from '../ui/public/components/stack-trace.tsx'",
            "import { ToolDemo, ToolInputOutput, ToolStates } from '../ui/public/components/tool.tsx'",
            '',
            'let examples = [ToolStates, ToolInputOutput, ToolDemo, ConfirmationStates, ConfirmationDemo, StackTraceFrames, StackTraceDemo]',
            "for (let Example of examples) process.stdout.write((await renderToString(<Example />)) + '\\n')",
            '',
          ].join('\n'),
        )
        typecheck(app)

        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        for (let text of [
          'Ran git status --short',
          'Called lookupInvoice',
          'Run bun run deploy:preview?',
          'formatInvoice in app/lib/billing.ts:42',
          'Send message',
        ]) {
          assert.ok(rendered.stdout.includes(text), text)
        }

        let assets = createAssetServer({
          basePath: '/assets',
          rootDir: app,
          allowFiles: ['app/**/public/**'],
          allowPackages: ['remix'],
          watch: false,
        })
        try {
          for (let file of files) {
            let response = await assets.fetch(new Request(`http://localhost/assets/app/ui/public/${file}`))
            assert.equal(response?.status, 200, file)
          }
        } finally {
          await assets.close()
        }
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    "installs the workspace registry's Dropdown Menu, Context Menu, Menubar and Navigation Menu into an app that checks indexed access",
    { timeout: 120_000 },
    async () => {
      let out = join(scratch, 'workspace-site/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('dropdown-menu', {}, workspace.url)
        let { compilerOptions } = JSON.parse(readFileSync(join(app, 'tsconfig.json'), 'utf8'))
        assert.equal(compilerOptions.noUncheckedIndexedAccess, true)

        await remixcn(['init', '--cwd', app])
        let added = await remixcn(['add', 'dropdown-menu', 'context-menu', 'menubar', 'navigation-menu', '--cwd', app])
        for (let file of [
          'components/ui/dropdown-menu.tsx',
          'components/ui/context-menu.tsx',
          'components/ui/menubar.tsx',
          'components/ui/navigation-menu.tsx',
          'lib/anchor-position.ts',
          'lib/composite.ts',
          'lib/hover-intent.ts',
          'lib/layer.ts',
        ]) {
          assert.ok(added.stdout.includes(`app/ui/public/${file}`), added.stdout)
        }
        typecheck(app)
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    "installs the workspace registry's Task, Queue and Subagent patterns into an app that renders their examples",
    { timeout: 120_000 },
    async () => {
      let out = join(scratch, 'agent-work-site/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('agent-work', {}, workspace.url)
        await remixcn(['init', '--cwd', app])
        let added = await remixcn(['add', 'task', 'queue', 'subagent', '--cwd', app])
        for (let file of [
          'components/task.tsx',
          'components/queue.tsx',
          'components/subagent.tsx',
          'components/ui/trace.tsx',
        ]) {
          assert.ok(added.stdout.includes(`app/ui/public/${file}`), added.stdout)
        }

        // Each installed file imports only remix and the files the installer put beside it.
        let installed = readdirSync(join(app, 'app/ui/public'), { recursive: true, encoding: 'utf8' })
        for (let file of installed.filter((name) => /\.tsx?$/.test(name))) {
          let source = readFileSync(join(app, 'app/ui/public', file), 'utf8')
          for (let [, specifier] of source.matchAll(/from '([^']+)'/g)) {
            assert.ok(/^remix\/|^\.\.?\//.test(specifier), `${file} imports ${specifier}`)
          }
        }

        mkdirSync(join(app, 'app/actions'), { recursive: true })
        writeFileSync(
          join(app, 'app/actions/render-agent-work.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { QueueDemo, QueueExample } from '../ui/public/components/queue.tsx'",
            "import { SubagentDemo, SubagentExample } from '../ui/public/components/subagent.tsx'",
            "import { TaskDemo, TaskExample } from '../ui/public/components/task.tsx'",
            '',
            'for (let Example of [TaskExample, TaskDemo, QueueExample, QueueDemo, SubagentExample, SubagentDemo]) {',
            '  process.stdout.write(`${await renderToString(<Example />)}\\n`)',
            '}',
            '',
          ].join('\n'),
        )
        typecheck(app)

        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-agent-work.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        for (let text of [
          'Running the metadata tests',
          'Updated the page metadata',
          'Fix the focus ring on the select trigger',
          '4 completed',
          'Failed to run the benchmark agent',
          'Ran the research agent',
        ]) {
          assert.ok(rendered.stdout.includes(text), text)
        }
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    "installs the workspace registry's Sources, Inline Citation and File Tree patterns into an app that renders and serves them",
    { timeout: 120_000 },
    async () => {
      let out = join(scratch, 'references-site/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('references', {}, workspace.url)
        await remixcn(['init', '--cwd', app])
        let added = await remixcn(['add', 'sources', 'inline-citation', 'file-tree', '--cwd', app])
        for (let file of [
          'components/sources.tsx',
          'components/inline-citation.tsx',
          'components/file-tree.tsx',
          'components/ui/trace.tsx',
          'components/ui/hover-card.tsx',
          'components/ui/collapsible.tsx',
          'lib/composite.ts',
        ]) {
          assert.ok(added.stdout.includes(`app/ui/public/${file}`), added.stdout)
        }

        // Each installed file imports only remix and the files the installer put beside it.
        let installed = readdirSync(join(app, 'app/ui/public'), { recursive: true, encoding: 'utf8' })
        let scripts = installed.filter((name) => /\.tsx?$/.test(name))
        for (let file of scripts) {
          let source = readFileSync(join(app, 'app/ui/public', file), 'utf8')
          for (let [, specifier] of source.matchAll(/from '([^']+)'/g)) {
            assert.ok(/^remix\/|^\.\.?\//.test(specifier), `${file} imports ${specifier}`)
          }
        }

        mkdirSync(join(app, 'app/actions'), { recursive: true })
        writeFileSync(
          join(app, 'app/actions/render-references.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { FileTreeExample } from '../ui/public/components/file-tree.tsx'",
            "import { InlineCitationExample } from '../ui/public/components/inline-citation.tsx'",
            "import { SourcesDemo, SourcesExample } from '../ui/public/components/sources.tsx'",
            '',
            'for (let Example of [SourcesExample, SourcesDemo, InlineCitationExample, FileTreeExample]) {',
            '  process.stdout.write(`${await renderToString(<Example />)}\\n`)',
            '}',
            '',
          ].join('\n'),
        )
        typecheck(app)

        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-references.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        for (let text of [
          'Used 3 sources',
          'Run pnpm create starter',
          'example.org +1',
          'components/ui/button.tsx',
          'login-form.tsx',
        ]) {
          assert.ok(rendered.stdout.includes(text), text)
        }

        // The browser loads every installed module through Remix's asset server.
        let assets = createAssetServer({
          basePath: '/assets',
          rootDir: app,
          allowFiles: ['app/**/public/**'],
          allowPackages: ['remix'],
          watch: false,
        })
        try {
          for (let file of scripts) {
            let response = await assets.fetch(new Request(`http://localhost/assets/app/ui/public/${file}`))
            assert.equal(response?.status, 200, file)
          }
        } finally {
          await assets.close()
        }
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    "installs the workspace registry's Chain of Thought, Reasoning and Plan into a clean app, where they compile, render and serve",
    { timeout: 120_000 },
    async () => {
      let out = join(scratch, 'thinking-site/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('thinking', {}, workspace.url)
        await remixcn(['init', '--cwd', app])
        let added = await remixcn(['add', 'chain-of-thought', 'reasoning', 'plan', '--cwd', app])
        let files = [
          'components/chain-of-thought.tsx',
          'components/plan.tsx',
          'components/reasoning.tsx',
          'components/ui/badge.tsx',
          'components/ui/code-block.tsx',
          'components/ui/collapsible.tsx',
          'components/ui/spinner.tsx',
          'components/ui/trace.tsx',
        ]
        for (let file of files) assert.ok(added.stdout.includes(`app/ui/public/${file}`), added.stdout)
        assert.match(readFileSync(join(app, 'app/ui/public/components/plan.tsx'), 'utf8'), /from '\.\/ui\/trace\.tsx'/)

        mkdirSync(join(app, 'app/actions'), { recursive: true })
        writeFileSync(
          join(app, 'app/actions/render-thinking.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { ChainOfThoughtFinished } from '../ui/public/components/chain-of-thought.tsx'",
            "import { PlanInProgress } from '../ui/public/components/plan.tsx'",
            "import { ReasoningEmpty } from '../ui/public/components/reasoning.tsx'",
            '',
            'for (let Example of [ChainOfThoughtFinished, ReasoningEmpty, PlanInProgress]) {',
            "  process.stdout.write((await renderToString(<Example />)) + '<!-- next -->')",
            '}',
            '',
          ].join('\n'),
        )
        typecheck(app)

        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-thinking.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        let [chain, reasoning, plan] = rendered.stdout.split('<!-- next -->')
        assert.match(chain, /<button [^>]*aria-expanded="true"[^>]*>.*Researched in 5 steps/)
        assert.match(chain, /Read the build log for dpl_8Kx2/)
        assert.doesNotMatch(reasoning, /<button/)
        assert.match(reasoning, /Thinking.*\(in progress\)/)
        assert.match(plan, /Plan: migrate to Base UI.*2 of 4 done/)
        assert.match(plan, /Rename asChild to render.*\(in progress\)/)

        let assets = createAssetServer({
          basePath: '/assets',
          rootDir: app,
          allowFiles: ['app/**/public/**'],
          allowPackages: ['remix'],
          watch: false,
        })
        try {
          for (let file of [...files, 'lib/icons.tsx', 'lib/styles.ts', 'lib/theme.css']) {
            let response = await assets.fetch(new Request(`http://localhost/assets/app/ui/public/${file}`))
            assert.equal(response?.status, 200, file)
          }
        } finally {
          await assets.close()
        }
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    "installs the workspace registry's Context, Model Selector and Prompt Input, whose examples compile and render",
    { timeout: 120_000 },
    async () => {
      let out = join(scratch, 'composer-site/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('composer', {}, workspace.url)
        await remixcn(['init', '--cwd', app])
        let added = await remixcn(['add', 'context', 'model-selector', 'prompt-input', '--cwd', app])
        for (let file of [
          'components/context.tsx',
          'components/model-selector.tsx',
          'components/prompt-input.tsx',
          'components/ui/attachment.tsx',
          'components/ui/dropdown-menu.tsx',
          'components/ui/hover-card.tsx',
          'components/ui/input-group.tsx',
          'components/ui/progress.tsx',
        ]) {
          assert.ok(added.stdout.includes(`app/ui/public/${file}`), added.stdout)
        }
        let prompt = readFileSync(join(app, 'app/ui/public/components/prompt-input.tsx'), 'utf8')
        assert.match(prompt, /from '\.\/model-selector\.tsx'/)
        assert.match(prompt, /from '\.\/ui\/attachment\.tsx'/)

        mkdirSync(join(app, 'app/actions'), { recursive: true })
        writeFileSync(
          join(app, 'app/actions/render.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { ContextExample } from '../ui/public/components/context.tsx'",
            "import { ModelSelectorExample } from '../ui/public/components/model-selector.tsx'",
            "import { PromptInputExample } from '../ui/public/components/prompt-input.tsx'",
            '',
            'process.stdout.write(',
            '  await renderToString(',
            '    <main>',
            '      <ContextExample />',
            '      <ModelSelectorExample />',
            '      <PromptInputExample />',
            '    </main>,',
            '  ),',
            ')',
            '',
          ].join('\n'),
        )
        typecheck(app)

        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        assert.match(rendered.stdout, />8% context</)
        assert.match(rendered.stdout, /<input type="hidden" name="model" value="gpt-5"/)
        assert.match(rendered.stdout, /<input id="[^"]+" type="file" name="files" multiple/)

        let assets = createAssetServer({
          basePath: '/assets',
          rootDir: app,
          allowFiles: ['app/**/public/**'],
          allowPackages: ['remix'],
          watch: false,
        })
        try {
          for (let name of ['context', 'model-selector', 'prompt-input']) {
            let path = `app/ui/public/components/${name}.tsx`
            let response = await assets.fetch(new Request(`http://localhost/assets/${path}`))
            assert.equal(response?.status, 200, path)
          }
        } finally {
          await assets.close()
        }
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    "installs the workspace registry's Terminal and Test Results into a clean app that renders and serves their examples",
    { timeout: 120_000 },
    async () => {
      let out = join(scratch, 'patterns-workspace-site/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('terminal', {}, workspace.url)
        await remixcn(['init', '--cwd', app])
        await remixcn(['add', 'terminal', 'test-results', '--cwd', app])

        let components = join(app, 'app/ui/public/components')
        for (let file of ['terminal.tsx', 'test-results.tsx']) {
          let source = readFileSync(join(components, file), 'utf8')
          assert.match(source, /import \{[^}]*Trace[^}]*\} from '\.\/ui\/trace\.tsx'/, file)
          assert.match(source, /import \{ CodeBlock, CodeBlockContent \} from '\.\/ui\/code-block\.tsx'/, file)
          assert.doesNotMatch(source, /#remixcn\//, file)
        }

        mkdirSync(join(app, 'app/actions'), { recursive: true })
        writeFileSync(
          join(app, 'app/actions/render.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { TerminalError } from '../ui/public/components/terminal.tsx'",
            "import { TestResultsSuites } from '../ui/public/components/test-results.tsx'",
            '',
            'process.stdout.write(await renderToString(<><TerminalError /><TestResultsSuites /></>))',
            '',
          ].join('\n'),
        )
        typecheck(app)

        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        assert.match(rendered.stdout, /pnpm lint exited with code 1/)
        assert.match(rendered.stdout, /Command failed with exit code 1\./)
        assert.match(rendered.stdout, /Ran 8 tests, 2 failed, 1 skipped/)
        assert.match(rendered.stdout, /Expected status 200, received 500/)

        let assets = createAssetServer({
          basePath: '/assets',
          rootDir: app,
          allowFiles: ['app/**/public/**'],
          allowPackages: ['remix'],
          watch: false,
        })
        try {
          for (let path of [
            'app/ui/public/components/terminal.tsx',
            'app/ui/public/components/test-results.tsx',
            'app/ui/public/components/ui/trace.tsx',
            'app/ui/public/components/ui/code-block.tsx',
            'app/ui/public/components/ui/collapsible.tsx',
          ]) {
            let response = await assets.fetch(new Request(`http://localhost/assets/${path}`))
            assert.equal(response?.status, 200, path)
          }
        } finally {
          await assets.close()
        }
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    "installs the workspace registry's Chat with every pattern and part it composes, and its demo compiles and renders",
    { timeout: 120_000 },
    async () => {
      let out = join(scratch, 'chat-site/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('chat', {}, workspace.url)
        await remixcn(['init', '--cwd', app])
        await remixcn(['add', 'chat', '--cwd', app])

        let installed = join(app, 'app/ui/public')
        let files = readdirSync(installed, { recursive: true, encoding: 'utf8' }).filter((file) => /\.tsx?$/.test(file))
        for (let file of [
          'components/chat.tsx',
          'components/ai-message.tsx',
          'components/prompt-input.tsx',
          'components/model-selector.tsx',
          'components/suggestion.tsx',
          'components/ui/message-scroller.tsx',
          'components/ui/attachment.tsx',
          'components/ui/empty.tsx',
          'components/ui/input-group.tsx',
          'components/ui/spinner.tsx',
        ]) {
          assert.ok(files.includes(file), files.join('\n'))
        }
        for (let file of files) {
          let source = readFileSync(join(installed, file), 'utf8')
          for (let [, specifier] of source.matchAll(/^import [^'"]*['"]([^'"]+)['"]/gm)) {
            assert.ok(specifier === 'remix/component' || specifier.startsWith('.'), `${file} imports ${specifier}`)
          }
        }
        let chat = readFileSync(join(installed, 'components/chat.tsx'), 'utf8')
        assert.match(chat, /from '\.\/ai-message\.tsx'/)
        assert.match(chat, /from '\.\/ui\/message-scroller\.tsx'/)

        mkdirSync(join(app, 'app/actions'), { recursive: true })
        writeFileSync(
          join(app, 'app/actions/render.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { ChatDemo } from '../ui/public/components/chat.tsx'",
            '',
            'process.stdout.write(',
            '  await renderToString(',
            '    <main>',
            '      <ChatDemo />',
            "      <ChatDemo messages={[{ id: 'q', role: 'user', text: 'Ship <it>' }]} title=\"Saved\" />",
            '    </main>,',
            '  ),',
            ')',
            '',
          ].join('\n'),
        )
        typecheck(app)

        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        for (let text of ['What should we build?', 'Add a dark mode toggle to the settings page.', 'Ship &lt;it&gt;']) {
          assert.ok(rendered.stdout.includes(text), text)
        }
        assert.match(rendered.stdout, /data-message-id="q"/)

        let assets = createAssetServer({
          basePath: '/assets',
          rootDir: app,
          allowFiles: ['app/**/public/**'],
          allowPackages: ['remix'],
          watch: false,
        })
        try {
          for (let file of files) {
            let response = await assets.fetch(new Request(`http://localhost/assets/app/ui/public/${file}`))
            assert.equal(response?.status, 200, file)
          }
        } finally {
          await assets.close()
        }
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    "installs the workspace registry's Form recipe into a clean app, where it compiles, renders and serves",
    { timeout: 120_000 },
    async () => {
      let out = join(scratch, 'form-site/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('form', {}, workspace.url)
        await remixcn(['init', '--cwd', app])
        let added = await remixcn(['add', '@remixcn/form', '--cwd', app])
        let files = [
          'components/form.tsx',
          'components/ui/alert.tsx',
          'components/ui/field.tsx',
          'components/ui/native-select.tsx',
          'components/ui/textarea.tsx',
          'lib/icons.tsx',
        ]
        for (let file of files) assert.ok(added.stdout.includes(`app/ui/public/${file}`), added.stdout)
        assert.match(added.stdout, /✓ Created 12 files:/, 'init installed the theme')
        assert.match(readFileSync(join(app, 'app/ui/public/components/form.tsx'), 'utf8'), /from '\.\/ui\/field\.tsx'/)

        mkdirSync(join(app, 'app/actions'), { recursive: true })
        writeFileSync(
          join(app, 'app/actions/render-form.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { InvoiceForm } from '../ui/public/components/form.tsx'",
            '',
            'process.stdout.write(',
            '  await renderToString(',
            "    <InvoiceForm action=\"/invoices\" values={{ amount: '25000' }} errors={{ amount: [{ message: 'Too much.' }] }} />,",
            '  ),',
            ')',
            '',
          ].join('\n'),
        )
        typecheck(app)

        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-form.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        assert.match(rendered.stdout, /<form [^>]*action="\/invoices"[^>]*method="post"/)
        assert.match(rendered.stdout, /id="invoice-form-amount"[^>]*aria-invalid="true"/)
        assert.match(
          rendered.stdout,
          /<div role="alert" data-slot="field-error" id="invoice-form-amount-error"[^>]*>.*Too much\./,
        )

        let assets = createAssetServer({
          basePath: '/assets',
          rootDir: app,
          allowFiles: ['app/**/public/**'],
          allowPackages: ['remix'],
          watch: false,
        })
        try {
          for (let file of [...files, 'lib/theme.css']) {
            let response = await assets.fetch(new Request(`http://localhost/assets/app/ui/public/${file}`))
            assert.equal(response?.status, 200, file)
          }
        } finally {
          await assets.close()
        }
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    "serves the registries remixcn init configures through its MCP server, as shadcn's MCP server finds them",
    { timeout: 60_000 },
    async () => {
      let app = createApp('mcp', {})
      await remixcn(['init', '--cwd', app])
      let before = readdirSync(app, { recursive: true, encoding: 'utf8' }).sort()

      let client = new Client(
        { name: 'remixcn-smoke-test', version: '1.0.0' },
        { versionNegotiation: { mode: 'auto' } },
      )
      await client.connect(
        new StdioClientTransport({ command: process.execPath, args: [bin, 'mcp'], cwd: app, stderr: 'pipe' }),
      )
      try {
        assert.equal(client.getNegotiatedProtocolVersion(), '2026-07-28')
        assert.equal((await client.listTools()).tools.length, 7)

        let call = async (name: string, args: Record<string, unknown>) => {
          let result = await client.callTool({ name, arguments: args })
          assert.equal(result.isError, false, JSON.stringify(result))
          return (result.content as Array<{ text: string }>)[0].text
        }
        assert.match(await call('get_project_registries', {}), /- @remixcn\n/)
        assert.match(
          await call('list_items_in_registries', {}),
          /- button \(registry:ui\) - A button in the default and outline variants\. \[@remixcn\]\n {2}Add command: `npx remixcn add button`/,
        )
        assert.match(await call('view_items_in_registries', { items: ['button'] }), /export function Button\(/)
        assert.equal(
          await call('get_add_command_for_items', { items: ['button', '@remixcn/cx'] }),
          'npx remixcn add button cx',
        )
      } finally {
        await client.close()
      }
      assert.deepEqual(readdirSync(app, { recursive: true, encoding: 'utf8' }).sort(), before)

      let mcp = startMcp(shadcn, app)
      try {
        await mcp.initialize()
        let list = await mcp.callTool('list_items_in_registries', { registries: ['@remixcn'] })
        assert.ok(
          list.includes('- button (registry:ui) - A button in the default and outline variants. [@remixcn]'),
          list,
        )

        let search = await mcp.callTool('search_items_in_registries', {
          registries: ['@remixcn'],
          query: 'class names',
        })
        assert.match(search, /cx/)
      } finally {
        mcp.close()
      }
    },
  )
  it(
    'prints the help the CLI guide shows, and runs its commands, errors and MCP sessions with the workspace registry',
    { timeout: 180_000 },
    async () => {
      assert.equal((await remixcn(['--help'])).stdout, cliUsage)
      for (let { name, help } of cliCommands) assert.equal((await remixcn(['help', name])).stdout, help, name)

      let out = join(scratch, 'cli-guide-site/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('cli-guide', {}, workspace.url)
        let run = (command: string) =>
          runNode([bin, ...command.replace(/^npx remixcn /, '').split(' '), '--cwd', app], app)

        for (let command of [...quickStart, ...discoveryCommands]) {
          let result = await run(command)
          assert.equal(result.status, 0, `${command}\n${result.stdout}${result.stderr}`)
        }
        assert.deepEqual(JSON.parse(readFileSync(join(app, 'package.json'), 'utf8')).dependencies, { remix: '3.4.0' })
        assert.match((await run('npx remixcn search --query dialog')).stdout, /alert-dialog/)

        let [dryRun, overwrite, json] = overwriteCommands
        let button = join(app, defaultDirectories.ui, 'button.tsx')
        let original = readFileSync(button, 'utf8')
        writeFileSync(button, `${original}// Mine\n`)

        let conflict = await run(json!)
        let codes = Object.fromEntries(exitCodeTable.map(([code, name]) => [name, code]))
        assert.equal(conflict.status, codes.CONFLICT)
        let error = JSON.parse(conflict.stdout).error
        assert.deepEqual(Object.keys(error), ['code', 'exitCode', 'message', 'details'])
        assert.equal(error.code, 'CONFLICT')
        assert.deepEqual(error.details, [`${defaultDirectories.ui}/button.tsx`])

        let preview = await run(dryRun!)
        assert.equal(preview.status, 0, preview.stderr)
        assert.match(preview.stdout, /Dry run: nothing was written\./)
        assert.ok(readFileSync(button, 'utf8').endsWith('// Mine\n'))
        assert.equal((await run(overwrite!)).status, 0)
        assert.equal(readFileSync(button, 'utf8'), original)

        let missing = await runNode([bin, 'add', 'button', '--cwd', join(scratch, 'no-app')], scratch)
        assert.equal(missing.status, codes.PROJECT, missing.stderr)

        // The registry guide's rules: a template may keep a query string, the index lists files without their contents.
        let query = createApp('cli-guide-query', {
          registries: {
            '@remixcn': `${workspace.url}{name}.json`,
            '@acme': `${workspace.url}{name}.json?version=1`,
          },
        })
        let viewed = await runNode([bin, 'view', '@acme/kbd', '--cwd', query], query)
        assert.equal(viewed.status, 0, viewed.stderr)
        assert.equal(JSON.parse(viewed.stdout)[0].name, 'kbd')
        let index = JSON.parse(readFileSync(join(out, 'registry.json'), 'utf8'))
        let kbd = index.items.find((item: { name: string }) => item.name === 'kbd')
        assert.deepEqual(Object.keys(kbd.files[0]).sort(), ['path', 'target', 'type'])

        // The CLI guide's troubleshooting: a missing item and an oversized file exit with REGISTRY, not NETWORK.
        let absent = await run('npx remixcn view no-such-item')
        assert.equal(absent.status, codes.REGISTRY, absent.stderr)
        assert.match(absent.stderr, /Nothing at .*no-such-item\.json \(404\)/)
        writeFileSync(join(out, 'huge.json'), `{"name":"huge","padding":"${'x'.repeat(6 * 1024 * 1024)}"}`)
        let huge = await run('npx remixcn view huge')
        assert.equal(huge.status, codes.REGISTRY, huge.stderr)
        assert.match(huge.stderr, /is larger than 5242880 bytes/)

        for (let mode of ['modern', 'legacy'] as const) {
          let answers = await mcpSession([bin, 'mcp'], app, mcpSessions[mode])
          assert.ok(
            answers.every((answer) => answer.error === undefined),
            JSON.stringify(answers),
          )
          let tools = answers.find((answer) => answer.id === 2)!.result.tools as Array<{ name: string }>
          assert.deepEqual(
            tools.map((tool) => tool.name),
            mcpTools.map((tool) => tool.name),
            mode,
          )
        }
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    "runs the home page's prompt for your agent in clean Remix 3 apps, with npx and from a clone: sets each up once, adds Button and serves the MCP tools",
    { timeout: 240_000 },
    async () => {
      let out = join(scratch, 'agent-prompt-site/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      // The prompt runs remixcn with npx, or from a clone with the same arguments and --cwd, since it isn't on npm yet.
      let fromClone = agentPromptCommands.fromSource.split(' ').slice(0, 2).join(' ')
      assert.equal(fromClone, `node /path/to/remixcn/${sourceExecutable}`)
      assert.equal(agentPromptCommands.clone, `git clone ${repository}.git`)
      assert.deepEqual(argumentsOf(agentPromptCommands.fromSource, fromClone), [
        ...argumentsOf(agentPromptCommands.init, 'npx remixcn'),
        '--cwd',
        '/path/to/app',
      ])
      try {
        for (let [name, executable] of [
          ['npx', bin],
          ['clone', join(root, sourceExecutable)],
        ] as const) {
          let app = createApp(`agent-prompt-${name}`, {}, workspace.url)
          let run = (command: string) =>
            runNode([executable, ...argumentsOf(command, 'npx remixcn'), '--cwd', app], app)

          // The fixture's components.json only points @remixcn at the local registry, as a mirror would: init sets the rest up.
          let config = () => JSON.parse(readFileSync(join(app, 'components.json'), 'utf8'))
          assert.equal(config().version, undefined)
          for (let command of [
            agentPromptCommands.init,
            `${agentPromptCommands.add} --dry-run`,
            agentPromptCommands.add,
          ]) {
            let result = await run(command)
            assert.equal(result.status, 0, `${name}: ${command}\n${result.stdout}${result.stderr}`)
          }
          assert.equal(config().version, 1)
          assert.equal(config().css, themePath)
          assert.deepEqual(JSON.parse(readFileSync(join(app, 'package.json'), 'utf8')).dependencies, {
            remix: '3.4.0',
          })
          assert.ok(existsSync(join(app, themePath)), themePath)

          mkdirSync(join(app, 'app/actions'), { recursive: true })
          writeFileSync(
            join(app, 'app/actions/render.tsx'),
            "import { renderToString } from 'remix/component/server'\n\nimport { Button } from '../ui/public/components/ui/button.tsx'\n\nprocess.stdout.write(await renderToString(<Button>Save</Button>))\n",
          )
          typecheck(app)
          let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render.tsx'], app)
          assert.equal(rendered.status, 0, rendered.stderr)
          assert.match(rendered.stdout, /<button[^>]*>Save<\/button>/)

          let answers = await mcpSession(
            [executable, ...argumentsOf(agentPromptCommands.mcp, 'npx -y remixcn')],
            app,
            mcpSessions.legacy,
          )
          let tools = answers.find((answer) => answer.id === 2)!.result.tools as Array<{ name: string }>
          assert.deepEqual(
            tools.map((tool) => tool.name),
            mcpTools.map((tool) => tool.name),
            name,
          )
        }
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    'finds the theme where the prompt for your agent links it, through a RemixCN components.json with its own directories',
    { timeout: 120_000 },
    async () => {
      // A valid RemixCN components.json whose aliases and css name other directories than init's defaults.
      let css = 'app/styles/public/lib/theme.css'
      let app = createApp('agent-prompt-custom', {
        $schema: componentsJson.$schema,
        version: componentsJson.version,
        rsc: false,
        tsx: true,
        css,
        aliases: {
          ui: '~/styles/public/components/ui',
          lib: '~/styles/public/lib',
          components: '~/styles/public/components',
        },
      })
      let tsconfig = JSON.parse(readFileSync(join(app, 'tsconfig.json'), 'utf8'))
      tsconfig.compilerOptions.paths = { '~/*': ['./app/*'] }
      writeFileSync(join(app, 'tsconfig.json'), JSON.stringify(tsconfig, null, 2))

      for (let command of [agentPromptCommands.init, agentPromptCommands.add]) {
        let result = await runNode([bin, ...argumentsOf(command, 'npx remixcn'), '--cwd', app], app)
        assert.equal(result.status, 0, `${command}\n${result.stdout}${result.stderr}`)
      }

      // The prompt links the path the css field names, which is where the theme landed, not the default.
      let config = JSON.parse(readFileSync(join(app, 'components.json'), 'utf8'))
      assert.equal(config.css, css)
      assert.notEqual(config.css, themePath)
      assert.ok(existsSync(join(app, css)), css)
      assert.equal(existsSync(join(app, themePath)), false, 'nothing landed at the default path')
      typecheck(app)
    },
  )

  it(
    'follows the RemixCN skill in a clean Remix 3 app: sets it up, finds, previews and installs Dialog, and builds a registry',
    { timeout: 180_000 },
    async () => {
      assert.equal(skill.name, 'remixcn')
      assert.match(skill.version, /^\d+\.\d+\.\d+$/)
      let commands = cliCommands.map(({ name }) => name)
      for (let command of skillCommands) {
        assert.match(command, /^npx remixcn [a-z]+( |$)/, 'the skill may run only remixcn, as allowed-tools says')
        assert.ok(commands.includes(command.split(' ')[2]!), `${command} names a remixcn command`)
      }

      let out = join(scratch, 'skill-site/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('skill', {}, workspace.url)
        let author = join(scratch, 'skill-registry')
        cpSync(fixture, author, { recursive: true })
        let outputs: string[] = []
        for (let command of skillCommands) {
          let args = command.replace(/^npx remixcn /, '').split(' ')
          // A registry author builds in their registry's folder; every other command runs in the app.
          let result =
            args[0] === 'build'
              ? await runNode([bin, ...args], author)
              : await runNode([bin, ...args, '--cwd', app], app)
          assert.equal(result.status, 0, `${command}\n${result.stdout}${result.stderr}`)
          outputs.push(result.stdout)
        }

        let ran = (command: string) => outputs[skillCommands.indexOf(command)]!
        assert.match(ran('npx remixcn search --query dialog'), /\bdialog\b/)
        assert.equal(JSON.parse(ran('npx remixcn view dialog'))[0].name, 'dialog')
        assert.match(ran('npx remixcn add dialog --dry-run'), /Dry run: nothing was written\./)
        assert.ok(existsSync(join(app, defaultDirectories.ui, 'dialog.tsx')))
        assert.ok(existsSync(join(author, 'dist/r/button.json')))

        mkdirSync(join(app, 'app/actions'), { recursive: true })
        writeFileSync(
          join(app, 'app/actions/render.tsx'),
          "import { renderToString } from 'remix/component/server'\n\nimport { Dialog, DialogContent, DialogTitle, DialogTrigger } from '../ui/public/components/ui/dialog.tsx'\n\nprocess.stdout.write(\n  await renderToString(\n    <Dialog>\n      <DialogTrigger>Delete invoice</DialogTrigger>\n      <DialogContent>\n        <DialogTitle>Delete INV-2026-0001?</DialogTitle>\n      </DialogContent>\n    </Dialog>,\n  ),\n)\n",
        )
        typecheck(app)
        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        assert.match(rendered.stdout, /<dialog\b[^>]*>[\s\S]*Delete INV-2026-0001\?/)
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    'follows the installation guide with the workspace registry: only remix at runtime, a missing theme, a server-only render, a changed file and another Remix',
    { timeout: 120_000 },
    async () => {
      let out = join(scratch, 'guide-site/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('getting-started', {}, workspace.url)
        let dependencies = () => JSON.parse(readFileSync(join(app, 'package.json'), 'utf8')).dependencies
        assert.deepEqual(dependencies(), { remix: '3.4.0' })

        let init = await remixcn(['init', '--cwd', app])
        assert.match(init.stdout, /Link the theme in <head>, before any other stylesheet/)
        assert.match(init.stdout, /run\(\) in app\/actions\/public\/entry\.ts/)
        await remixcn(['add', 'switch', 'native-select', 'toggle-group', '--cwd', app])
        assert.deepEqual(dependencies(), { remix: '3.4.0' }, 'the components add no dependency')
        assert.deepEqual(
          JSON.parse(readFileSync(join(app, 'package.json'), 'utf8')).imports,
          packageImports,
          'init maps the aliases the manual steps show',
        )

        // A deleted theme comes back with the next add, since every component depends on it.
        rmSync(join(app, themePath))
        let restored = await remixcn(['add', 'switch', '--cwd', app])
        assert.match(restored.stdout, new RegExp(`✓ Created 1 file:\\n {4}${themePath}`))
        assert.equal(
          readFileSync(join(app, themePath), 'utf8'),
          readFileSync(join(root, 'registry/lib/theme.css'), 'utf8'),
        )

        // Without a client entry, the server's HTML is native controls that submit a form.
        mkdirSync(join(app, 'app/actions'), { recursive: true })
        writeFileSync(
          join(app, 'app/actions/render-form.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { NativeSelect, NativeSelectOption } from '../ui/public/components/ui/native-select.tsx'",
            "import { Switch } from '../ui/public/components/ui/switch.tsx'",
            "import { ToggleGroup, ToggleGroupItem } from '../ui/public/components/ui/toggle-group.tsx'",
            '',
            'process.stdout.write(',
            '  await renderToString(',
            '    <form action="/settings" method="post">',
            '      <Switch name="autopay" aria-label="Pay automatically" />',
            '      <NativeSelect name="plan" aria-label="Plan" defaultValue="team">',
            '        <NativeSelectOption value="solo">Solo</NativeSelectOption>',
            '        <NativeSelectOption value="team">Team</NativeSelectOption>',
            '      </NativeSelect>',
            '      <ToggleGroup aria-label="Alignment" defaultValue={[\'start\']}>',
            '        <ToggleGroupItem value="start">Start</ToggleGroupItem>',
            '        <ToggleGroupItem value="end">End</ToggleGroupItem>',
            '      </ToggleGroup>',
            '    </form>,',
            '  ),',
            ')',
            '',
          ].join('\n'),
        )
        typecheck(app)
        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-form.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        assert.match(
          rendered.stdout,
          /<input [^>]*type="checkbox" role="switch"[^>]*name="autopay"|<input [^>]*name="autopay"[^>]*type="checkbox" role="switch"/,
        )
        assert.match(rendered.stdout, /<select [^>]*name="plan"/)
        assert.match(rendered.stdout, /<option [^>]*value="team" selected/)
        // Before its script runs, each toggle is a button of its own that shows whether it's pressed.
        assert.match(rendered.stdout, /<button [^>]*value="start"[^>]*aria-pressed="true"/)

        // A changed file stays until --overwrite.
        let switchFile = join(app, 'app/ui/public/components/ui/switch.tsx')
        let installed = readFileSync(switchFile, 'utf8')
        writeFileSync(switchFile, `${installed}// My change\n`)
        let refused = await runNode([bin, 'add', 'switch', '--cwd', app], scratch)
        assert.equal(refused.status, 7, refused.stdout + refused.stderr)
        assert.match(refused.stderr, /- app\/ui\/public\/components\/ui\/switch\.tsx/)
        assert.equal(readFileSync(switchFile, 'utf8'), `${installed}// My change\n`)
        await remixcn(['add', 'switch', '--overwrite', '--cwd', app])
        assert.equal(readFileSync(switchFile, 'utf8'), installed)

        // Another Remix major is refused, and nothing is written. The CLI reads the installed remix
        // first, so this app has none installed, only the Remix 2 its package.json names.
        let old = join(scratch, 'remix-2')
        cpSync(join(root, 'test/fixtures/consumer-app'), old, { recursive: true })
        let manifest = JSON.parse(readFileSync(join(old, 'package.json'), 'utf8'))
        writeFileSync(join(old, 'package.json'), JSON.stringify({ ...manifest, dependencies: { remix: '2.17.0' } }))
        let before = readdirSync(old, { recursive: true, encoding: 'utf8' }).sort()
        for (let command of [['init'], ['add', 'switch']]) {
          let result = await runNode([bin, ...command, '--cwd', old], scratch)
          assert.equal(result.status, 3, command.join(' '))
          assert.match(result.stderr, /RemixCN supports Remix 3 apps, but package\.json resolves remix to 2\.17\.0\./)
        }
        assert.deepEqual(readdirSync(old, { recursive: true, encoding: 'utf8' }).sort(), before)
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    'follows the right-to-left guide in a fresh app: its commands, and its files compile and render',
    { timeout: 120_000 },
    async () => {
      let out = join(scratch, 'rtl-site/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('right-to-left', {}, workspace.url)
        for (let command of [rtlGuide.install, rtlGuide.helpers].flatMap((snippet) => snippet.code.split('\n'))) {
          let [npx, name, ...args] = command.split(' ')
          assert.deepEqual([npx, name], ['npx', 'remixcn'], command)
          await remixcn([...args, '--cwd', app])
        }

        // The guide's modules, in the files it names, with the reader's own toolbar beside them.
        for (let snippet of [rtlGuide.scope, rtlGuide.logical, rtlGuide.mirror, rtlGuide.read]) {
          mkdirSync(join(app, dirname(snippet.file)), { recursive: true })
          writeFileSync(join(app, snippet.file), `${snippet.code}\n`)
        }
        writeFileSync(
          join(app, 'app/actions/invoice-toolbar.tsx'),
          'export function InvoiceToolbar() {\n  return () => <p>شريط الفواتير</p>\n}\n',
        )
        writeFileSync(
          join(app, 'app/actions/render-rtl.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { DirectionProvider } from '../ui/public/components/ui/direction.tsx'",
            "import { ArabicSection } from './arabic-section.tsx'",
            "import { InvoiceTotal } from './invoice-total.tsx'",
            "import { note } from './note.ts'",
            "import { OnwardIcon } from './onward-icon.tsx'",
            '',
            'process.stdout.write(',
            '  await renderToString(',
            '    <main>',
            '      <ArabicSection />',
            '      <DirectionProvider direction="rtl" lang="ar">',
            '        <InvoiceTotal />',
            '        <OnwardIcon />',
            '      </DirectionProvider>',
            '      <InvoiceTotal />',
            '      <p mix={note}>Two invoices are due.</p>',
            '    </main>,',
            '  ),',
            ')',
            '',
          ].join('\n'),
        )
        typecheck(app)
        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-rtl.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        assert.match(rendered.stdout, /<div [^>]*dir="rtl"[^>]*>\s*<p>شريط الفواتير<\/p>/)
        assert.match(rendered.stdout, /lang="ar"/)
        assert.match(rendered.stdout, /<p>المجموع<\/p>.*<svg[^>]*>.*<p>Total<\/p>/s)
        assert.match(rendered.stdout, /<p class="[^"]+">Two invoices are due\.<\/p>/)
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    "follows the forms guide in a fresh app with the Form page's Manual files: its action refuses a post with the values and accessible errors, saves a valid one, and the CLI writes the same files",
    { timeout: 120_000 },
    async () => {
      let out = join(scratch, 'forms-site/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('forms', {}, workspace.url)

        // The guide's first path: copy each file the Form page's Manual shows, to the path above it.
        let manual = installedSources(['form'])
        for (let file of manual) {
          let target = join(app, file.installsTo)
          mkdirSync(dirname(target), { recursive: true })
          writeFileSync(target, file.code)
        }
        assert.ok(manual.some((file) => file.installsTo === 'app/ui/public/components/form.tsx'))
        assert.ok(manual.some((file) => file.installsTo === themePath))

        // The guide's files, beside the home controller and the document `remix new` writes in app/actions/.
        let { checks, routes, page, controller, router } = formsGuide
        for (let snippet of [checks, page, controller, router]) {
          mkdirSync(join(app, dirname(snippet.file)), { recursive: true })
          writeFileSync(join(app, snippet.file), `${snippet.code}\n`)
        }
        let starterRoutes = "  assets: get('/assets/*path'),\n  home: '/',"
        writeFileSync(join(app, routes.file), `${routes.code.replace(/^ {2}\/\/ .*$/m, starterRoutes)}\n`)
        assert.match(readFileSync(join(app, routes.file), 'utf8'), /home: '\/',\n {2}invoices: form\('\/invoices'\),/)
        writeFileSync(join(app, 'app/actions/document.tsx'), "export { Document } from '../document.tsx'\n")
        writeFileSync(
          join(app, 'app/actions/controller.tsx'),
          [
            "import { createController } from 'remix/router'",
            '',
            "import { assets } from '../assets.ts'",
            "import { routes } from '../routes.ts'",
            '',
            'export default createController(routes, {',
            '  actions: {',
            '    async assets(context) {',
            "      return (await assets.fetch(context.request)) ?? new Response('Not Found', { status: 404 })",
            '    },',
            '    home() {',
            "      return new Response('Home')",
            '    },',
            '  },',
            '})',
            '',
          ].join('\n'),
        )
        writeFileSync(
          join(app, 'app/actions/try-forms.ts'),
          [
            "import { router } from '../router.ts'",
            '',
            "let invoices = 'http://localhost/invoices'",
            'let valid = {',
            "  customer: 'Fixture Co.',",
            "  email: 'billing@example.com',",
            "  amount: '250',",
            "  currency: 'CHF',",
            "  due: '2026-12-31',",
            "  note: '',",
            '}',
            'let post = (fields: Record<string, string>) =>',
            "  router.fetch(new Request(invoices, { method: 'POST', body: new URLSearchParams(fields), redirect: 'manual' }))",
            'let read = async (response: Response) => ({',
            '  status: response.status,',
            "  location: response.headers.get('Location'),",
            '  html: await response.text(),',
            '})',
            '',
            'let empty = await read(await router.fetch(new Request(invoices)))',
            "let overLimit = await read(await post({ ...valid, amount: '20000' }))",
            "let closed = await read(await post({ ...valid, customer: 'Closed Account Ltd' }))",
            'let saved = await read(await post(valid))',
            "let notice = await read(await router.fetch(new Request(new URL(saved.location ?? '', invoices))))",
            'process.stdout.write(JSON.stringify({ empty, overLimit, closed, saved, notice }), () => process.exit(0))',
            '',
          ].join('\n'),
        )
        typecheck(app)
        let result = await runNode(['--import', 'remix/node-tsx', 'app/actions/try-forms.ts'], app)
        assert.equal(result.status, 0, result.stderr)
        let { empty, overLimit, closed, saved, notice } = JSON.parse(result.stdout)
        let input = (html: string, name: string) => html.match(new RegExp(`<input[^>]*name="${name}"[^>]*>`))?.[0] ?? ''
        let invalidFields = (html: string) =>
          [...html.matchAll(/<(?:input|select|textarea)\b[^>]*>/g)]
            .filter(([tag]) => tag.includes('aria-invalid="true"'))
            .map(([tag]) => tag.match(/name="([^"]+)"/)?.[1])

        // The empty form carries the constraints the browser checks before it sends anything.
        assert.equal(empty.status, 200)
        assert.match(empty.html, /<form[^>]*action="\/invoices"/)
        assert.match(empty.html, /<form[^>]*method="post"/)
        assert.match(input(empty.html, 'customer'), /\brequired\b/)
        assert.match(input(empty.html, 'email'), /type="email"/)
        assert.match(input(empty.html, 'amount'), /min="1"/)
        assert.deepEqual(invalidFields(empty.html), [])

        // A refused field comes back invalid, described by its error and focused, with every value kept.
        assert.equal(overLimit.status, 400)
        let amount = input(overLimit.html, 'amount')
        assert.match(amount, /value="20000"/)
        assert.match(amount, /aria-invalid="true"/)
        assert.match(amount, /aria-describedby="invoice-form-amount-hint invoice-form-amount-error"/)
        assert.match(amount, /\bautofocus\b/)
        assert.match(
          overLimit.html,
          /<div role="alert"[^>]*id="invoice-form-amount-error"[^>]*><svg[^>]*aria-hidden="true">.*?<\/svg><span>Invoices over 10,000 need a second approver\.<\/span><\/div>/s,
        )
        assert.match(input(overLimit.html, 'customer'), /value="Fixture Co\."/)
        assert.match(input(overLimit.html, 'email'), /value="billing@example\.com"/)
        assert.deepEqual(invalidFields(overLimit.html), ['amount'])

        // A refusal of the whole invoice marks no field and keeps the values.
        assert.equal(closed.status, 409)
        assert.match(closed.html, /Closed Account Ltd has a closed account, so nothing was saved\./)
        assert.match(input(closed.html, 'customer'), /value="Closed Account Ltd"/)
        assert.deepEqual(invalidFields(closed.html), [])

        // A valid invoice is saved and redirected with GET to the page that says what was created.
        assert.equal(saved.status, 303)
        assert.equal(saved.location, '/invoices?created=INV-1001')
        assert.equal(notice.status, 200)
        assert.match(
          notice.html,
          /Invoice INV-1001 for Fixture Co\. over CHF 250\.00, due 2026-12-31, is ready to send\./,
        )

        // Its CLI commands write the same files, so they change none of them.
        for (let command of formsGuide.install.code.split('\n')) {
          let [npx, name, ...args] = command.split(' ')
          assert.deepEqual([npx, name], ['npx', 'remixcn'], command)
          await remixcn([...args, '--cwd', app])
        }
        for (let file of manual)
          assert.equal(readFileSync(join(app, file.installsTo), 'utf8'), file.code, file.installsTo)
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    "installs the Form recipe in a fresh remix new app, where the Form reference's usage is the home page: it typechecks and renders the form at /",
    { timeout: 120_000 },
    async () => {
      let out = join(scratch, 'form-usage-site/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        // The app remix 3.4.0's `remix new` writes, with the consumer fixture's package.json for its pinned versions.
        let fromRemix = createRequire(fileURLToPath(import.meta.resolve('remix/package.json')))
        let template = join(dirname(fromRemix.resolve('@remix-run/cli/package.json')), 'template')
        let app = join(scratch, 'form-usage')
        cpSync(template, app, { recursive: true })
        cpSync(join(root, 'test/fixtures/consumer-app/package.json'), join(app, 'package.json'))
        symlinkSync(join(root, 'node_modules'), join(app, 'node_modules'), 'dir')
        writeFileSync(
          join(app, 'components.json'),
          JSON.stringify({ registries: { '@remixcn': `${workspace.url}{name}.json` } }),
        )
        await remixcn(['init', '--cwd', app])
        await remixcn(['add', 'form', '--cwd', app])

        let file = formUsage.match(/^\/\/ (app\/\S+\.tsx)\b/)?.[1]
        assert.equal(file, 'app/actions/home-page.tsx')
        assert.ok(existsSync(join(app, file)), `remix new writes ${file}`)
        writeFileSync(join(app, file), `${formUsage}\n`)
        writeFileSync(
          join(app, 'app/try-home.ts'),
          [
            "import { router } from './router.ts'",
            '',
            "let response = await router.fetch(new Request('http://localhost/'))",
            'let page = { status: response.status, html: await response.text() }',
            'process.stdout.write(JSON.stringify(page), () => process.exit(0))',
            '',
          ].join('\n'),
        )
        typecheck(app)
        let result = await runNode(['--import', 'remix/node-tsx', 'app/try-home.ts'], app)
        assert.equal(result.status, 0, result.stderr)
        let { status, html } = JSON.parse(result.stdout)
        assert.equal(status, 200)
        assert.match(html, /<title>New invoice<\/title>/)
        assert.match(html, /<form[^>]*action="\/invoices"/)
        assert.match(html, /<input[^>]*name="amount"[^>]*>/)
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    "follows the Typeset guide in a fresh app: its article compiles and renders with the recipe's styles",
    { timeout: 120_000 },
    async () => {
      let out = join(scratch, 'typeset-site/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('typeset', {}, workspace.url)
        await remixcn(['init', '--cwd', app])
        await remixcn(['add', 'typography', '--cwd', app])

        let { article } = typesetGuide
        mkdirSync(join(app, dirname(article.file)), { recursive: true })
        writeFileSync(join(app, article.file), `${article.code}\n`)
        writeFileSync(
          join(app, 'app/actions/render-typeset.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { InvoiceHelp } from './invoice-help.tsx'",
            '',
            'process.stdout.write(await renderToString(<InvoiceHelp />))',
            '',
          ].join('\n'),
        )
        typecheck(app)
        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-typeset.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        assert.match(rendered.stdout, /<h1 class="[^"]+">Payment terms<\/h1>/)
        assert.match(rendered.stdout, /<code class="[^"]+">INV-YYYY-0001<\/code>/)
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    'follows the shimmer and scroll fade guides in a fresh app: their commands, and their files compile and render (#451)',
    { timeout: 120_000 },
    async () => {
      let out = join(scratch, 'utilities-site/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('utilities', {}, workspace.url)
        await remixcn(['init', '--cwd', app])
        for (let command of [shimmerGuide.install, scrollFadeGuide.install].map((snippet) => snippet.code)) {
          let [npx, name, ...args] = command.split(' ')
          assert.deepEqual([npx, name], ['npx', 'remixcn'], command)
          await remixcn([...args, '--cwd', app])
        }

        let { install: _shimmerInstall, ...shimmerFiles } = shimmerGuide
        let { install: _scrollFadeInstall, ...scrollFadeFiles } = scrollFadeGuide
        for (let snippet of [...Object.values(shimmerFiles), ...Object.values(scrollFadeFiles)]) {
          mkdirSync(join(app, dirname(snippet.file)), { recursive: true })
          writeFileSync(join(app, snippet.file), `${snippet.code}\n`)
        }
        writeFileSync(
          join(app, 'app/actions/render-utilities.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { InvoiceList } from './invoice-list.tsx'",
            "import { QuickStatus } from './quick-status.tsx'",
            "import { ReplyStatus } from './reply-status.tsx'",
            "import { UploadRow } from './upload-row.tsx'",
            "import { feed, steps } from './activity-feed.ts'",
            "import { deep, relative, uneven } from './fade-sizes.ts'",
            "import { notes } from './notes.ts'",
            "import { sideList } from './side-list.ts'",
            "import { tagRow } from './tag-row.ts'",
            '',
            'process.stdout.write(',
            '  await renderToString(',
            '    <main>',
            '      <ReplyStatus />',
            '      <ul>',
            '        <UploadRow name="invoice-0042.pdf" uploading />',
            '      </ul>',
            '      <QuickStatus />',
            "      <InvoiceList invoices={['INV-0001', 'INV-0002']} />",
            '      {[tagRow, feed, steps, deep, relative, uneven, notes, sideList].map((mix, index) => (',
            '        <div key={index} mix={mix}>',
            '          Scrolls',
            '        </div>',
            '      ))}',
            '    </main>,',
            '  ),',
            ')',
            '',
          ].join('\n'),
        )
        typecheck(app)
        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-utilities.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        assert.match(rendered.stdout, /<p role="status" class="[^"]+">Writing a reply…<\/p>/)
        assert.match(rendered.stdout, /<li data-state="uploading"><span class="[^"]+">invoice-0042\.pdf<\/span>/)
        assert.match(rendered.stdout, /<ul tabindex="0" aria-label="Invoices" class="[^"]+">/)
        assert.match(rendered.stdout, /<div class="[^"]+"><p class="[^"]+">Sending…<\/p><\/div>/)
        assert.match(rendered.stdout, /remixcn-shimmer/)
        assert.match(rendered.stdout, /remixcn-scroll-fade-t/)
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    "runs each charts gallery page's add command in a fresh app, whose copied charts type-check",
    { timeout: 300_000 },
    async () => {
      let out = join(scratch, 'charts-site/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        for (let category of chartCategories) {
          let app = createApp(`charts-${category.name}`, {}, workspace.url)
          await remixcn(['init', '--cwd', app])
          await remixcn([...argumentsOf(categoryCommand(category), 'npx remixcn'), '--cwd', app])
          for (let chart of category.charts) {
            let file = join(app, defaultDirectories.components, chartPath(chart))
            mkdirSync(dirname(file), { recursive: true })
            writeFileSync(file, copiedCharts.get(chart.name)!)
          }
          let result = typecheckApp(app)
          assert.equal(result.status, 0, `${category.title}\n${result.stdout}${result.stderr}`)
        }
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    'copies Button and Dialog by hand as their pages show them, and they compile, render and serve',
    { timeout: 120_000 },
    async () => {
      let app = join(scratch, 'manual-copy')
      cpSync(join(root, 'test/fixtures/consumer-app'), app, { recursive: true })
      symlinkSync(join(root, 'node_modules'), join(app, 'node_modules'), 'dir')

      // Copy each file the Manual panels show, exactly as they show it, to the path above it.
      let files = installedSources(['button', 'dialog'])
      for (let file of files) {
        let target = join(app, file.installsTo)
        mkdirSync(dirname(target), { recursive: true })
        writeFileSync(target, file.code)
      }
      assert.ok(files.some((file) => file.installsTo === themePath))
      assert.ok(
        installedSources(['toggle-group'])
          .find((file) => file.installsTo === relativeImportExample.file)!
          .code.includes(relativeImportExample.to),
        'the guide shows the import remixcn add writes',
      )
      assert.deepEqual(JSON.parse(readFileSync(join(app, 'package.json'), 'utf8')).dependencies, { remix: '3.4.0' })

      mkdirSync(join(app, 'app/actions'), { recursive: true })
      writeFileSync(
        join(app, 'app/actions/render-dialog.tsx'),
        [
          "import { renderToString } from 'remix/component/server'",
          '',
          "import { Button } from '../ui/public/components/ui/button.tsx'",
          "import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '../ui/public/components/ui/dialog.tsx'",
          '',
          'process.stdout.write(',
          '  await renderToString(',
          '    <Dialog>',
          '      <DialogTrigger>Edit profile</DialogTrigger>',
          '      <DialogContent>',
          '        <DialogTitle>Edit profile</DialogTitle>',
          '        <Button variant="outline">Save</Button>',
          '      </DialogContent>',
          '    </Dialog>,',
          '  ),',
          ')',
          '',
        ].join('\n'),
      )
      typecheck(app)
      let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-dialog.tsx'], app)
      assert.equal(rendered.status, 0, rendered.stderr)
      // The trigger opens the native dialog by invoker command, before any script runs.
      assert.match(rendered.stdout, /<button [^>]*data-slot="dialog-trigger"[^>]*command="show-modal"/)
      assert.match(rendered.stdout, /<dialog [^>]*data-slot="dialog-content"/)
      assert.match(rendered.stdout, /<button [^>]*data-slot="button"[^>]*data-variant="outline"[^>]*>Save/)

      let assets = createAssetServer({
        basePath: '/assets',
        rootDir: app,
        allowFiles: ['app/**/public/**'],
        allowPackages: ['remix'],
        watch: false,
      })
      try {
        for (let file of files.filter((candidate) => /\.(tsx?|css)$/.test(candidate.installsTo))) {
          let response = await assets.fetch(new Request(`http://localhost/assets/${file.installsTo}`))
          assert.equal(response?.status, 200, file.installsTo)
        }
      } finally {
        await assets.close()
      }
    },
  )

  it(
    'follows the Registry examples walkthrough: builds, serves and installs a component with its helper, which renders',
    { timeout: 180_000 },
    async () => {
      let folder = join(scratch, 'walkthrough')
      let registryFolder = join(folder, 'my-registry')
      for (let file of [...sourceFiles, { path: 'serve.mjs', content: serveScript }]) {
        mkdirSync(dirname(join(registryFolder, file.path)), { recursive: true })
        writeFileSync(join(registryFolder, file.path), file.content)
      }
      let port = await freePort()
      let origin = `http://127.0.0.1:${port}`
      let source = (path: string) => sourceFiles.find((file) => file.path === path)!.content

      let cloned = cliSetup.match(/^git clone (\S+)\nexport REMIXCN="\$PWD\/(remixcn\/\S+)"$/)
      assert.ok(cloned, cliSetup)
      assert.equal(cloned[1], 'https://github.com/janhesters/remixcn.git')
      let fromSource = join(root, cloned[2]!.replace(/^remixcn\//, ''))
      assert.ok(existsSync(fromSource), fromSource)
      let walk = async (args: string[], cwd: string) => {
        let result = await runNode([fromSource, ...args], cwd)
        assert.equal(result.status, 0, `remixcn ${args.join(' ')}\n${result.stdout}${result.stderr}`)
        return result
      }

      let built = await walk(argumentsOf(buildCommand(origin), remixcnCommand), registryFolder)
      assert.match(built.stdout, new RegExp(`✓ Built ${builtItems.length} items: ${builtItems.join(', ')}\n`))
      let expected = builtFiles(origin)
      assert.deepEqual(readdirSync(join(registryFolder, 'dist/r')).sort(), [...expected.keys()].sort())
      for (let [name, text] of expected) {
        assert.equal(readFileSync(join(registryFolder, 'dist/r', name), 'utf8'), text, name)
      }

      let [node, script] = serveCommand.split(' ')
      assert.equal(node, 'node')
      let server = spawn(process.execPath, [script!], {
        cwd: registryFolder,
        env: { ...process.env, PORT: String(port) },
        stdio: ['ignore', 'pipe', 'pipe'],
      })
      try {
        await new Promise<void>((resolve, reject) => {
          let output = ''
          let timer = setTimeout(() => reject(new Error(`serve.mjs never started: ${output}`)), 10_000)
          server.stdout.setEncoding('utf8').on('data', (chunk: string) => {
            output += chunk
            if (output.includes(`Serving ${servedUrl(origin)}`)) {
              clearTimeout(timer)
              resolve()
            }
          })
          server.on('exit', (code) => reject(new Error(`serve.mjs exited with ${code}: ${output}`)))
        })
        assert.equal((await fetch(`${servedUrl(origin)}button.json`)).headers.get('content-type'), 'application/json')
        assert.equal((await fetch(`${origin}/dist/r/button.json`)).status, 404)

        let commands = installCommands(origin)
        let typecheckArgs = argumentsOf(typecheckCommand, 'npx tsc')
        let renderArgs = argumentsOf(renderCommand, 'node')
        let button = new RegExp(
          renderedButton
            .split('…')
            .map((part) => part.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'))
            .join('[^"]+'),
        )
        let createApp = (name: string, config: object, withoutRewrite = false) => {
          let app = join(folder, name)
          cpSync(join(root, 'test/fixtures/consumer-app'), app, { recursive: true })
          symlinkSync(join(root, 'node_modules'), join(app, 'node_modules'), 'dir')
          let pkg = JSON.parse(readFileSync(join(app, 'package.json'), 'utf8'))
          writeFileSync(join(app, 'package.json'), JSON.stringify({ ...pkg, imports: appImports }, null, 2))
          writeFileSync(join(app, 'components.json'), JSON.stringify(config, null, 2))
          if (withoutRewrite) {
            let tsconfig = readFileSync(join(app, 'tsconfig.json'), 'utf8')
            assert.match(tsconfig, new RegExp(`"${rewriteOption}": true`))
            writeFileSync(join(app, 'tsconfig.json'), tsconfig.replace(new RegExp(`\\s*"${rewriteOption}": true,`), ''))
          }
          return app
        }
        let installed = (app: string, path: string) => readFileSync(join(app, path), 'utf8')
        let renders = async (app: string, installer: 'remixcn' | 'shadcn') => {
          writeFileSync(join(app, renderFile), renderScript(installer))
          let checked = spawnSync(process.execPath, [tsc, ...typecheckArgs, '-p', app], { encoding: 'utf8' })
          assert.equal(checked.status, 0, checked.stdout + checked.stderr)
          let rendered = await runNode(renderArgs, app)
          assert.equal(rendered.status, 0, rendered.stderr)
          assert.match(rendered.stdout, button)
        }
        let cx = installedFiles.find((file) => file.item === 'cx')!.path
        let buttonFile = installedFiles.find((file) => file.item === 'button')!.path

        let withRemixcn = createApp('with-remixcn', remixcnConfig(origin))
        let added = await walk(
          [...argumentsOf(commands.remixcn.namespaced, remixcnCommand), '--cwd', withRemixcn],
          folder,
        )
        assert.match(added.stdout, new RegExp(`✓ Created ${installedFiles.length} files:`))
        for (let file of installedFiles) {
          let content = source(file.source)
          let expectedContent =
            file.item === 'button' ? content.replace("'#remixcn/lib/cx.ts'", "'../../lib/cx.ts'") : content
          assert.equal(installed(withRemixcn, file.path), expectedContent, file.path)
        }
        let again = await walk([...argumentsOf(commands.remixcn.url, remixcnCommand), '--cwd', withRemixcn], folder)
        assert.match(again.stdout, new RegExp(`Nothing to change: ${installedFiles.length} files already up to date`))
        await renders(withRemixcn, 'remixcn')

        let missing = await runNode([fromSource, 'add', '@acme/buton', '--cwd', withRemixcn], folder)
        assert.equal(missing.status, 5, missing.stderr)
        assert.match(missing.stderr, new RegExp(`Nothing at ${servedUrl(origin)}buton\\.json \\(404\\)`))

        writeFileSync(join(withRemixcn, cx), `${source('registry/lib/cx.ts')}// mine\n`)
        let conflict = await runNode([fromSource, 'add', '@acme/button', '--cwd', withRemixcn], folder)
        assert.equal(conflict.status, 7, conflict.stderr)
        assert.match(installed(withRemixcn, cx), /\/\/ mine\n$/)
        await walk(['add', '@acme/button', '--overwrite', '--cwd', withRemixcn], folder)
        assert.equal(installed(withRemixcn, cx), source('registry/lib/cx.ts'))

        let withoutHeader = (content: string) => content.replace(/^(\/\/.*\n)+/, '')
        let shadcnAdd = async (command: string, app: string, ...options: string[]) => {
          let result = await runNode([shadcn, ...argumentsOf(command, 'npx shadcn@latest'), '--yes', ...options], app)
          assert.equal(result.status, 0, result.stdout + result.stderr)
          return result.stdout + result.stderr
        }
        for (let [name, command, config] of [
          ['shadcn-namespaced', commands.shadcn.namespaced, shadcnConfig(origin)],
          ['shadcn-url', commands.shadcn.url, shadcnComponentsJson],
        ] as const) {
          let app = createApp(name, config, true)
          let packageJson = readFileSync(join(app, 'package.json'), 'utf8')
          await shadcnAdd(command, app)
          for (let file of installedFiles) {
            let content = source(file.source)
            assert.equal(
              installed(app, file.path),
              /\.tsx?$/.test(file.path) ? withoutHeader(content) : content,
              file.path,
            )
          }
          assert.match(installed(app, buttonFile), /from '#remixcn\/lib\/cx\.ts'/)
          assert.equal(readFileSync(join(app, 'package.json'), 'utf8'), packageJson)
          await renders(app, 'shadcn')
        }

        let withShadcn = join(folder, 'shadcn-namespaced')
        let changed = `${withoutHeader(source('registry/lib/cx.ts'))}// mine\n`
        writeFileSync(join(withShadcn, cx), changed)
        let asked = await shadcnAdd(commands.shadcn.namespaced, withShadcn)
        assert.match(asked, /The file cx\.ts already exists\. Would you like to overwrite\?/)
        assert.equal(installed(withShadcn, cx), changed)
        await shadcnAdd(commands.shadcn.namespaced, withShadcn, '--overwrite')
        assert.equal(installed(withShadcn, cx), withoutHeader(source('registry/lib/cx.ts')))
      } finally {
        server.kill()
      }
    },
  )
})
