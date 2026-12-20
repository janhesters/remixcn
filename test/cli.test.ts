// Checks the remixcn package as npm would ship it: packs packages/cli, runs
// the packed executable against a fixture registry on a local host, and
// proves that the Remix 3.5.0 app it sets up compiles and renders the component.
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
import { basename, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { Client } from '@modelcontextprotocol/client'
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio'
import * as assert from 'remix/assert'
import { createAssetServer } from 'remix/assets'
import { after, before, describe, it } from 'remix/test'

import { chartCategories } from '../apps/docs/app/charts.ts'
import { categoryCommand, chartPath, copiedChart } from '../apps/docs/app/content/charts.tsx'
import { usage as messageUsage } from '../apps/docs/app/content/ai-elements/ai-message.tsx'
import { usage as chatUsage } from '../apps/docs/app/content/ai-elements/chat.tsx'
import { usage as checkpointUsage } from '../apps/docs/app/content/ai-elements/checkpoint.tsx'
import { usage as confirmationUsage } from '../apps/docs/app/content/ai-elements/confirmation.tsx'
import { usage as chainOfThoughtUsage } from '../apps/docs/app/content/ai-elements/chain-of-thought.tsx'
import { usage as contextUsage } from '../apps/docs/app/content/ai-elements/context.tsx'
import { usage as citationUsage } from '../apps/docs/app/content/ai-elements/inline-citation.tsx'
import { usage as modelSelectorUsage } from '../apps/docs/app/content/ai-elements/model-selector.tsx'
import { usage as promptInputUsage } from '../apps/docs/app/content/ai-elements/prompt-input.tsx'
import { usage as queueUsage } from '../apps/docs/app/content/ai-elements/queue.tsx'
import { usage as reasoningUsage } from '../apps/docs/app/content/ai-elements/reasoning.tsx'
import { usage as sourcesUsage } from '../apps/docs/app/content/ai-elements/sources.tsx'
import { usage as stackTraceUsage } from '../apps/docs/app/content/ai-elements/stack-trace.tsx'
import { usage as subagentUsage } from '../apps/docs/app/content/ai-elements/subagent.tsx'
import { usage as suggestionUsage } from '../apps/docs/app/content/ai-elements/suggestion.tsx'
import { usage as taskUsage } from '../apps/docs/app/content/ai-elements/task.tsx'
import { usage as terminalUsage } from '../apps/docs/app/content/ai-elements/terminal.tsx'
import { usage as testResultsUsage } from '../apps/docs/app/content/ai-elements/test-results.tsx'
import { usage as toolUsage } from '../apps/docs/app/content/ai-elements/tool.tsx'
import { usage as formUsage } from '../apps/docs/app/content/components/form.tsx'
import { snippets as formsGuide } from '../apps/docs/app/content/forms.tsx'
import { mixinRows, snippets as mixinsGuide } from '../apps/docs/app/content/mixins.tsx'
import { snippets as rtlGuide } from '../apps/docs/app/content/rtl.tsx'
import { snippets as scrollFadeGuide } from '../apps/docs/app/content/scroll-fade.tsx'
import { snippets as shimmerGuide } from '../apps/docs/app/content/shimmer.tsx'
import { snippets as typesetGuide } from '../apps/docs/app/content/typeset.tsx'
import { packageImports, relativeImportExample, themePath } from '../apps/docs/app/install.ts'
import { loginRoutes } from '../apps/docs/app/login-routes.ts'
import { installedSources } from '../apps/docs/app/reference.ts'
import { readExample } from '../apps/docs/app/source.ts'
import {
  appImports,
  buildCommand,
  builtFiles,
  builtItems,
  cliSetup,
  installCommands,
  installedFiles,
  installPath,
  remixcnCommand,
  renderCommand,
  renderedButton,
  renderFile,
  renderScript,
  serveCommand,
  servedUrl,
  serveScript,
  shadcnConfig,
  sourceFiles,
  typecheckCommand,
} from '../apps/docs/app/registry-example.ts'
import { defaultDirectories } from '../packages/cli/src/init.ts'
import { allowsJsx, findScriptImports } from '../packages/cli/src/source.ts'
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
import { attributes, shown, slots, text } from './html.ts'
import { startMcp } from './mcp-client.ts'
import { buildWorkspaceRegistry, createConsumerApp, inPool, packCli, runNode, typecheckApp } from './packed-cli.ts'
import type { PackedCli } from './packed-cli.ts'
import { serveRegistry } from './static-server.ts'

const root = fileURLToPath(new URL('..', import.meta.url))

/**
 * Lists every import of the installed scripts `files` in `directory`, static,
 * side-effect or dynamic, that is neither remix/component nor another
 * installed file, as `<file> imports <specifier>`.
 */
function foreignImports(directory: string, files: string[]): string[] {
  return files.flatMap((file) =>
    findScriptImports(readFileSync(join(directory, file), 'utf8'), { jsx: allowsJsx(file) })
      .filter((specifier) => specifier !== 'remix/component' && !specifier.startsWith('.'))
      .map((specifier) => `${file} imports ${specifier}`),
  )
}
const fixture = join(root, 'test/fixtures/registries/installable')
const shadcn = join(root, 'node_modules/shadcn/dist/index.js')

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

/**
 * The arguments a documented command passes after its program, such as
 * `add @remixcn/button` after `npx shadcn@latest`. The guides' shadcn add
 * commands run here with the executable in shadcn's place: it installs the
 * same items, and test/shadcn.test.e2e.ts runs shadcn's own CLI.
 */
function argumentsOf(command: string, program: string) {
  assert.ok(command.startsWith(`${program} `), command)
  return command.slice(program.length + 1).split(' ')
}

/** The first TSX block of a component's guide, its usage. */
function guideUsage(name: string) {
  let guide = readFileSync(join(root, `docs/components/${name}.md`), 'utf8')
  return guide.match(/```tsx\n([\s\S]*?)\n```/)![1]
}

/** A page's usage without the comment that says how to install it, which the guide leaves out. */
function withoutInstallNote(usage: string) {
  return usage.replace(/^\/\/ npx .*\n/, '')
}

/** A usage as a file of app/ui/public/, with its #remixcn/ imports relative, as the installer writes them. */
function installedUsage(usage: string) {
  return `${usage
    .replaceAll("'#remixcn/components/", "'./components/")
    .replaceAll("'#remixcn/ui/", "'./components/ui/")
    .replaceAll("'#remixcn/lib/", "'./lib/")}\n`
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

  /** Copies the Remix 3.5.0 consumer fixture next to the workspace's installed packages. */
  function createApp(name: string, config: Record<string, unknown>, registryUrl = registry.url) {
    return createConsumerApp(join(scratch, name), registryUrl, config)
  }

  function typecheck(app: string) {
    let result = typecheckApp(app)
    let exit = result.status === null ? 'tsc exited without a status' : `tsc exited with status ${result.status}`
    assert.equal(result.status, 0, `${exit}\n${result.stdout}${result.stderr}`)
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
      "import { renderToString } from 'remix/component/server'\n\nimport { button } from '../ui/public/components/ui/button.tsx'\n\nprocess.stdout.write(await renderToString(<button type=\"button\" mix={button({ variant: 'outline' })}>Save</button>))\n",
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
      let build = await buildWorkspaceRegistry(out, scratch)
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
          await remixcn(['add', 'button', 'select', 'checkbox', 'dialog', 'icons', '--cwd', app])
          let again = await remixcn(['add', 'button', 'select', 'checkbox', 'dialog', 'icons', '--cwd', app])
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
      // fixture's button() mixin, and Chat imports Suggestion from the components directory.
      let copy = join(scratch, 'patterns-registry')
      cpSync(fixture, copy, { recursive: true })
      let header = (title: string) =>
        `// RemixCN ${title}: https://remixcn.com/\n// Copyright (c) 2026 Jan Hesters. MIT License.\n// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).\n// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md\n`
      mkdirSync(join(copy, 'registry/examples'))
      writeFileSync(
        join(copy, 'registry/examples/suggestion.tsx'),
        `${header('Suggestion')}import type { Handle } from 'remix/component'\n\nimport { button } from '#remixcn/ui/button.tsx'\n\nexport function Suggestion(handle: Handle<{ text: string }>) {\n  return () => (\n    <button type="button" mix={button({ variant: 'outline' })}>\n      {handle.props.text}\n    </button>\n  )\n}\n`,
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
          /import \{ button \} from '\.\/ui\/button\.tsx'/,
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
      let build = await buildWorkspaceRegistry(out, scratch)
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
        assert.ok(files.includes('lib/ai-message-mixins.tsx'), files.join('\n'))
        for (let name of ['checkpoint-mixins', 'suggestion-mixins']) {
          assert.ok(files.includes(`lib/${name}.tsx`), files.join('\n'))
        }
        // The base Message keeps its own name and install path.
        assert.ok(files.includes('components/ui/message.tsx'), files.join('\n'))
        // Each installed file imports only Remix's component package and other installed files.
        assert.deepEqual(foreignImports(installed, files), [])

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
        // The page's and the guide's usage, whose events and roles must typecheck.
        assert.equal(guideUsage('ai-message'), withoutInstallNote(messageUsage))
        writeFileSync(join(app, 'app/ui/public/thread.tsx'), installedUsage(messageUsage))
        writeFileSync(
          join(app, 'app/actions/render-thread.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { Thread } from '../ui/public/thread.tsx'",
            '',
            "let question = { id: 'q1', text: 'Is it <b>done</b>?' }",
            "let reply = { id: 'r1', text: 'Not yet.' }",
            'process.stdout.write(await renderToString(<Thread question={question} reply={reply} streaming />))',
            '',
          ].join('\n'),
        )
        // The pages' and the guides' usage, whose roles and events must typecheck.
        assert.equal(guideUsage('checkpoint'), withoutInstallNote(checkpointUsage))
        assert.equal(guideUsage('suggestion'), withoutInstallNote(suggestionUsage))
        writeFileSync(join(app, 'app/ui/public/turns.tsx'), installedUsage(checkpointUsage))
        writeFileSync(join(app, 'app/ui/public/prompts.tsx'), installedUsage(suggestionUsage))
        writeFileSync(
          join(app, 'app/actions/render-usage.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { Prompts } from '../ui/public/prompts.tsx'",
            "import { Turns } from '../ui/public/turns.tsx'",
            '',
            'let turns = [',
            "  { id: 't1', text: 'Rename the button.', label: 'Button renamed' },",
            "  { id: 't2', text: 'Update the docs.', label: 'Docs updated' },",
            ']',
            'process.stdout.write(await renderToString(<Turns turns={turns} />))',
            "process.stdout.write(await renderToString(<Prompts prompts={['Ship it']} />))",
            '',
          ].join('\n'),
        )
        typecheck(app)

        let thread = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-thread.tsx'], app)
        assert.equal(thread.status, 0, thread.stderr)
        assert.match(thread.stdout, />Is it &lt;b&gt;done&lt;\/b&gt;\?</)
        assert.match(thread.stdout, /<div[^>]*aria-busy="true"[^>]*>/)
        for (let name of ['Edit', 'Copy', 'Good response', 'Bad response', 'Retry']) {
          assert.match(thread.stdout, new RegExp(`<button[^>]*aria-label="${name}"`), name)
        }

        let usage = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-usage.tsx'], app)
        assert.equal(usage.status, 0, usage.stderr)
        // Only the first turn has something after it to drop.
        assert.deepEqual(usage.stdout.match(/aria-label="Restore to [^"]*"/g), [
          'aria-label="Restore to Button renamed"',
        ])
        assert.match(usage.stdout, /<button\b[^>]*value="Ship it"[^>]*>Ship it<\/button>/)

        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        for (let text of [
          'How do I add a settings dialog?',
          'npx shadcn@latest add @remixcn/dialog',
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
      let build = await buildWorkspaceRegistry(out, scratch)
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
        for (let mixins of ['tool-mixins.ts', 'confirmation-mixins.tsx', 'stack-trace-mixins.ts']) {
          assert.ok(files.includes(`lib/${mixins}`), files.join('\n'))
        }
        // Each installed file imports only Remix's component package and other installed files.
        assert.deepEqual(foreignImports(installed, files), [])
        assert.match(
          readFileSync(join(installed, 'components/confirmation.tsx'), 'utf8'),
          /import \{ ToolIcon, ToolLine \} from '\.\/tool\.tsx'/,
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
        // The page's and the guide's usage: a call with nothing to show, one that runs and one that failed.
        assert.equal(guideUsage('tool'), withoutInstallNote(toolUsage))
        writeFileSync(join(app, 'app/ui/public/tool-calls.tsx'), installedUsage(toolUsage))
        writeFileSync(
          join(app, 'app/actions/render-tool.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { ToolCalls } from '../ui/public/tool-calls.tsx'",
            '',
            'let calls = [',
            "  { id: 'a', state: 'output-denied' as const, action: 'rm -rf dist' },",
            "  { id: 'b', state: 'input-available' as const, action: 'ls', input: 'ls' },",
            "  { id: 'c', state: 'output-error' as const, action: 'pnpm -v', input: 'pnpm -v', errorText: 'not found' },",
            ']',
            'process.stdout.write(await renderToString(<ToolCalls calls={calls} streaming />))',
            '',
          ].join('\n'),
        )
        // A question that waits, one its owner answered, and a failed call, from the other two pages' usage.
        assert.equal(guideUsage('confirmation'), withoutInstallNote(confirmationUsage))
        writeFileSync(join(app, 'app/ui/public/approval.tsx'), installedUsage(confirmationUsage))
        assert.equal(guideUsage('stack-trace'), withoutInstallNote(stackTraceUsage))
        writeFileSync(join(app, 'app/ui/public/failed-call.tsx'), installedUsage(stackTraceUsage))
        writeFileSync(
          join(app, 'app/actions/render-answers.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { Approval } from '../ui/public/approval.tsx'",
            "import { FailedCall } from '../ui/public/failed-call.tsx'",
            '',
            "let stack = 'TypeError: x is undefined\\n    at seed (db/seed.ts:27:34)'",
            'for (let node of [',
            '  <Approval approvalId="a" command="rm -rf dist" />,',
            '  <Approval approvalId="b" command="bun install" approved />,',
            '  <FailedCall stack={stack} root="app" />,',
            "]) process.stdout.write((await renderToString(node)) + '\\n')",
            '',
          ].join('\n'),
        )
        typecheck(app)

        let calls = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-tool.tsx'], app)
        assert.equal(calls.status, 0, calls.stderr)
        assert.match(calls.stdout, /Denied rm -rf dist/)
        assert.match(
          calls.stdout,
          /data-tool-state="input-available"[^>]*data-status="running"|data-status="running"[^>]*data-tool-state="input-available"/,
        )
        assert.match(calls.stdout, /Running ls/)
        assert.match(calls.stdout, /Failed to run pnpm -v/)
        assert.match(calls.stdout, /data-variant="destructive"/)
        assert.equal(calls.stdout.match(/aria-expanded="false"/g)?.length, 2)

        let answers = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-answers.tsx'], app)
        assert.equal(answers.status, 0, answers.stderr)
        assert.match(answers.stdout, /role="group"[^>]*data-confirmation="pending"/)
        assert.match(answers.stdout, /role="group"[^>]*data-confirmation="approved"/)
        assert.match(answers.stdout, /Failed: TypeError: x is undefined/)
        assert.match(answers.stdout, /href="vscode:\/\/file\/app\/db\/seed\.ts:27"/)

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
      let build = await buildWorkspaceRegistry(out, scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('dropdown-menu', {}, workspace.url)
        let { compilerOptions } = JSON.parse(readFileSync(join(app, 'tsconfig.json'), 'utf8'))
        assert.equal(compilerOptions.noUncheckedIndexedAccess, true)

        await remixcn(['init', '--cwd', app])
        await remixcn(['add', 'dropdown-menu', 'context-menu', 'menubar', 'navigation-menu', '--cwd', app])
        for (let file of [
          'components/ui/dropdown-menu.tsx',
          'components/ui/context-menu.tsx',
          'components/ui/menubar.tsx',
          'components/ui/navigation-menu.tsx',
          'lib/anchor-position.ts',
          'lib/composite.ts',
          'lib/context-menu-mixins.tsx',
          'lib/hover-intent.ts',
          'lib/layer.ts',
          'lib/menubar-mixins.tsx',
        ]) {
          assert.ok(existsSync(join(app, 'app/ui/public', file)), `${file} isn't installed`)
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
      let build = await buildWorkspaceRegistry(out, scratch)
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
          'components/ui/collapsible.tsx',
          'lib/announce.tsx',
          'lib/queue-mixins.tsx',
          'lib/subagent-mixins.tsx',
          'lib/task-mixins.tsx',
          'lib/trace-mixins.tsx',
        ]) {
          assert.ok(added.stdout.includes(`app/ui/public/${file}`), added.stdout)
        }

        // Each installed file imports only remix and the files the installer put beside it.
        let scripts = readdirSync(join(app, 'app/ui/public'), { recursive: true, encoding: 'utf8' }).filter((name) =>
          /\.tsx?$/.test(name),
        )
        assert.deepEqual(foreignImports(join(app, 'app/ui/public'), scripts), [])

        mkdirSync(join(app, 'app/actions'), { recursive: true })
        writeFileSync(
          join(app, 'app/actions/render-agent-work.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { QueueDemo, QueueExample } from '../ui/public/components/queue.tsx'",
            "import { SubagentDemo, SubagentExample } from '../ui/public/components/subagent.tsx'",
            "import { TaskDemo, TaskExample } from '../ui/public/components/task.tsx'",
            "import { Runs } from '../ui/public/runs.tsx'",
            "import { Tasks } from '../ui/public/tasks.tsx'",
            "import { Todos } from '../ui/public/todos.tsx'",
            "import * as copied from './copied-agent-work.tsx'",
            '',
            'for (let Example of [TaskExample, TaskDemo, QueueExample, QueueDemo, SubagentExample, SubagentDemo]) {',
            '  process.stdout.write(`${await renderToString(<Example />)}\\n`)',
            '}',
            "process.stdout.write('<!-- copied -->')",
            'process.stdout.write(await renderToString(<copied.TaskExample />))',
            'process.stdout.write(await renderToString(<copied.QueueExample />))',
            'process.stdout.write(await renderToString(<copied.SubagentDetails />))',
            "process.stdout.write('<!-- usage -->')",
            "let steps = [{ id: 'log', title: 'Reading the build log', status: 'running' as const }]",
            "process.stdout.write(await renderToString(<Tasks tasks={[{ id: 'build', title: 'Checking the build', steps }]} />))",
            "let todos = [{ id: 'sitemap', title: 'Add the sitemap', status: 'in_progress' as const }]",
            'process.stdout.write(await renderToString(<Todos todos={todos} running />))',
            "let runs = [{ type: 'subagent' as const, id: 'lint', title: 'Ran the lint agent', status: 'done' as const, result: 'No problems.' }]",
            'process.stdout.write(await renderToString(<Runs runs={runs} />))',
            '',
          ].join('\n'),
        )
        // The usage each page copies, and each guide shows, as a file of the app.
        assert.equal(guideUsage('task'), withoutInstallNote(taskUsage))
        assert.equal(guideUsage('queue'), withoutInstallNote(queueUsage))
        assert.equal(guideUsage('subagent'), withoutInstallNote(subagentUsage))
        writeFileSync(join(app, 'app/ui/public/tasks.tsx'), installedUsage(taskUsage))
        writeFileSync(join(app, 'app/ui/public/todos.tsx'), installedUsage(queueUsage))
        writeFileSync(join(app, 'app/ui/public/runs.tsx'), installedUsage(subagentUsage))
        // The code each page copies for its written-out example needs only its imports.
        writeFileSync(
          join(app, 'app/actions/copied-agent-work.tsx'),
          [
            "import { clientEntry, css } from 'remix/component'",
            '',
            "import { queue, QueueLine, QueueSectionLine } from '../ui/public/components/queue.tsx'",
            "import type { QueueTodo } from '../ui/public/components/queue.tsx'",
            "import { subagent, SubagentItems, SubagentLine } from '../ui/public/components/subagent.tsx'",
            "import { getTaskStatus, task, TaskLine } from '../ui/public/components/task.tsx'",
            "import type { TaskData } from '../ui/public/components/task.tsx'",
            "import { badge } from '../ui/public/components/ui/badge.tsx'",
            "import { collapsible } from '../ui/public/components/ui/collapsible.tsx'",
            "import { trace } from '../ui/public/components/ui/trace.tsx'",
            '',
            readExample('registry/examples/task.tsx', 'TaskExample'),
            '',
            readExample('registry/examples/queue.tsx', 'QueueExample'),
            '',
            readExample('registry/examples/subagent.tsx', 'SubagentDetails'),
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
          'Ran the review agent',
          'Ran the lint agent',
        ]) {
          assert.ok(rendered.stdout.includes(text), text)
        }
        let [, copied, usage] = rendered.stdout.split(/<!-- (?:copied|usage) -->/)
        assert.match(copied, /Running the metadata tests.*\(in progress\).*3 to do.*2 completed/s)
        assert.match(usage, /Checking the build.*\(in progress\).*Reading the build log.*1 to do.*Add the sitemap/s)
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
      let build = await buildWorkspaceRegistry(out, scratch)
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
          'components/ui/hover-card.tsx',
          'components/ui/collapsible.tsx',
          'lib/composite.ts',
          'lib/inline-citation-mixins.ts',
          'lib/sources-mixins.ts',
          'lib/trace-mixins.tsx',
          'lib/disclosure.ts',
          'lib/state.ts',
        ]) {
          assert.ok(added.stdout.includes(`app/ui/public/${file}`), added.stdout)
        }

        // Each installed file imports only remix and the files the installer put beside it.
        let scripts = readdirSync(join(app, 'app/ui/public'), { recursive: true, encoding: 'utf8' }).filter((name) =>
          /\.tsx?$/.test(name),
        )
        assert.deepEqual(foreignImports(join(app, 'app/ui/public'), scripts), [])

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
        // The page's and the guide's usage, with a source a link may open and two it mayn't.
        assert.equal(guideUsage('inline-citation'), withoutInstallNote(citationUsage))
        writeFileSync(join(app, 'app/ui/public/cite.tsx'), installedUsage(citationUsage))
        writeFileSync(
          join(app, 'app/actions/render-cite.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { Cite } from '../ui/public/cite.tsx'",
            '',
            'let pages: string[] = []',
            "for (let url of ['https://docs.example.com/guide', '/notes/meeting', 'javascript:alert(1)']) {",
            '  pages.push(await renderToString(<Cite source={{ url }} />))',
            '}',
            'process.stdout.write(JSON.stringify(pages))',
            '',
          ].join('\n'),
        )
        // The same for Sources, with a repeat and a URL that mayn't be a link.
        assert.equal(guideUsage('sources'), withoutInstallNote(sourcesUsage))
        writeFileSync(join(app, 'app/ui/public/used-sources.tsx'), installedUsage(sourcesUsage))
        writeFileSync(
          join(app, 'app/actions/render-used-sources.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { UsedSources } from '../ui/public/used-sources.tsx'",
            '',
            "let urls = ['https://docs.example.com/guide', 'https://docs.example.com/guide', 'javascript:alert(1)']",
            'process.stdout.write(await renderToString(<UsedSources parts={urls.map((url) => ({ url }))} />))',
            '',
          ].join('\n'),
        )
        typecheck(app)

        let cited = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-cite.tsx'], app)
        assert.equal(cited.status, 0, cited.stderr)
        let [linked, ...unlinked] = JSON.parse(cited.stdout) as string[]
        assert.equal(linked.match(/<a\b[^>]*href="https:\/\/docs\.example\.com\/guide"/g)?.length, 2)
        for (let html of unlinked) {
          assert.doesNotMatch(html, /<a\b/)
          assert.match(html, /<button\b[^>]*data-slot="inline-citation-card-trigger"/)
        }

        let used = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-used-sources.tsx'], app)
        assert.equal(used.status, 0, used.stderr)
        assert.match(used.stdout, /Used 2 sources/)
        assert.deepEqual(
          [...used.stdout.matchAll(/<a\b[^>]*href="([^"]*)"/g)].map(([, href]) => href),
          ['https://docs.example.com/guide'],
        )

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
      let build = await buildWorkspaceRegistry(out, scratch)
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
          'lib/chain-of-thought-mixins.ts',
          'lib/plan-mixins.ts',
          'lib/reasoning-mixins.ts',
          'lib/trace-mixins.tsx',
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
            "import { PlanWithActions } from './copied-plan.tsx'",
            '',
            'for (let Example of [ChainOfThoughtFinished, ReasoningEmpty, PlanInProgress, PlanWithActions]) {',
            "  process.stdout.write((await renderToString(<Example />)) + '<!-- next -->')",
            '}',
            '',
          ].join('\n'),
        )
        // The code Plan's page copies for its approval example needs only its imports.
        writeFileSync(
          join(app, 'app/actions/copied-plan.tsx'),
          [
            "import { clientEntry, css, on } from 'remix/component'",
            "import type { Handle } from 'remix/component'",
            '',
            "import { plan, PlanIcon, PlanStepIcon, planStepWords } from '../ui/public/components/plan.tsx'",
            "import { button } from '../ui/public/components/ui/button.tsx'",
            "import { collapsible } from '../ui/public/components/ui/collapsible.tsx'",
            "import { trace } from '../ui/public/components/ui/trace.tsx'",
            '',
            readExample('registry/examples/plan.tsx', 'PlanWithActions'),
            '',
          ].join('\n'),
        )
        assert.equal(guideUsage('chain-of-thought'), withoutInstallNote(chainOfThoughtUsage))
        writeFileSync(join(app, 'app/ui/public/research.tsx'), installedUsage(chainOfThoughtUsage))
        writeFileSync(
          join(app, 'app/actions/render-research.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { Research } from '../ui/public/research.tsx'",
            '',
            "let steps = [{ id: 'log', label: 'Reading the build log', status: 'running' as const }]",
            'process.stdout.write(await renderToString(<Research running steps={steps} />))',
            '',
          ].join('\n'),
        )
        assert.equal(guideUsage('reasoning'), withoutInstallNote(reasoningUsage))
        writeFileSync(join(app, 'app/ui/public/thinking.tsx'), installedUsage(reasoningUsage))
        writeFileSync(
          join(app, 'app/actions/render-reasoning.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { Thinking } from '../ui/public/thinking.tsx'",
            '',
            'process.stdout.write(await renderToString(<Thinking text="Install takes 38s." streaming={false} seconds={12} />) + \'<!-- next -->\')',
            'process.stdout.write(await renderToString(<Thinking text="" streaming />))',
            '',
          ].join('\n'),
        )
        typecheck(app)

        let research = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-research.tsx'], app)
        assert.equal(research.status, 0, research.stderr)
        assert.match(research.stdout, /<button [^>]*aria-expanded="true"[^>]*>Researching</)
        assert.match(research.stdout, /<li [^>]*data-status="running"[^>]*>.*Reading the build log.*\(in progress\)/)
        let thought = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-reasoning.tsx'], app)
        assert.equal(thought.status, 0, thought.stderr)
        let [done, empty] = thought.stdout.split('<!-- next -->')
        assert.match(done, /<button [^>]*aria-expanded="false"[^>]*>.*Thought.*12s/)
        assert.match(done, /<div [^>]*hidden[^>]*>Install takes 38s\.<\/div>/)
        assert.doesNotMatch(empty, /<button/)
        assert.match(empty, /data-status="running".*Thinking.*\(in progress\)/)

        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-thinking.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        let [chain, reasoning, plan, approval] = rendered.stdout.split('<!-- next -->')
        assert.match(chain, /<button [^>]*aria-expanded="true"[^>]*>.*Researched in 5 steps/)
        assert.match(chain, /Read the build log for dpl_8Kx2/)
        assert.doesNotMatch(reasoning, /<button/)
        assert.match(reasoning, /Thinking.*\(in progress\)/)
        assert.match(plan, /Plan: migrate to Base UI.*2 of 4 done/)
        assert.match(plan, /Rename asChild to render.*\(in progress\)/)
        assert.match(approval, /Waiting for approval.*Approve<\/button>.*Nothing runs until you approve the plan/)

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
      let build = await buildWorkspaceRegistry(out, scratch)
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
          'lib/context-mixins.ts',
          'lib/model-selector-mixins.ts',
          'lib/navigation.ts',
          'lib/prompt-input-mixins.ts',
          'lib/state.ts',
        ]) {
          assert.ok(added.stdout.includes(`app/ui/public/${file}`), added.stdout)
        }
        let prompt = readFileSync(join(app, 'app/ui/public/components/prompt-input.tsx'), 'utf8')
        assert.match(prompt, /from '\.\/model-selector\.tsx'/)
        assert.match(prompt, /from '\.\/ui\/attachment\.tsx'/)
        assert.match(prompt, /from '\.\.\/lib\/prompt-input-mixins\.ts'/)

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
        // The page's and the guide's usage, with a limit and without a known one.
        assert.equal(guideUsage('context'), withoutInstallNote(contextUsage))
        writeFileSync(join(app, 'app/ui/public/context-used.tsx'), installedUsage(contextUsage))
        writeFileSync(
          join(app, 'app/actions/render-context.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { ContextUsed } from '../ui/public/context-used.tsx'",
            '',
            'let pages: string[] = []',
            'for (let limit of [128_000, 0]) {',
            '  pages.push(await renderToString(<ContextUsed input={8420} output={1260} limit={limit} />))',
            '}',
            'process.stdout.write(JSON.stringify(pages))',
            '',
          ].join('\n'),
        )
        // The page's and the guide's usage, on its first model and on one it doesn't know.
        assert.equal(guideUsage('model-selector'), withoutInstallNote(modelSelectorUsage))
        writeFileSync(join(app, 'app/ui/public/model-menu.tsx'), installedUsage(modelSelectorUsage))
        writeFileSync(
          join(app, 'app/actions/render-model-menu.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { ModelMenu } from '../ui/public/model-menu.tsx'",
            '',
            'let pages: string[] = []',
            "for (let model of ['claude-sonnet-4-5', 'gpt-4']) {",
            '  pages.push(await renderToString(<ModelMenu model={model} />))',
            '}',
            'process.stdout.write(JSON.stringify(pages))',
            '',
          ].join('\n'),
        )
        // The page's and the guide's usage.
        assert.equal(guideUsage('prompt-input'), withoutInstallNote(promptInputUsage))
        writeFileSync(join(app, 'app/ui/public/composer.tsx'), installedUsage(promptInputUsage))
        writeFileSync(
          join(app, 'app/actions/render-composer.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { Composer } from '../ui/public/composer.tsx'",
            '',
            'process.stdout.write(await renderToString(<Composer action="/messages" />))',
            '',
          ].join('\n'),
        )
        typecheck(app)

        let used = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-context.tsx'], app)
        assert.equal(used.status, 0, used.stderr)
        let [known, unknown] = JSON.parse(used.stdout) as string[]
        assert.match(known, />8% context<\/button>/)
        assert.match(known, /role="progressbar"/)
        assert.match(unknown, />Context<\/button>/)
        assert.doesNotMatch(unknown, /role="progressbar"/)

        let menus = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-model-menu.tsx'], app)
        assert.equal(menus.status, 0, menus.stderr)
        let [chosen, fallback] = JSON.parse(menus.stdout) as string[]
        assert.match(chosen, /<button\b(?=[^>]*aria-haspopup="menu")(?=[^>]*\sdisabled)/)
        assert.match(chosen, /<input type="hidden" name="model" value="claude-sonnet-4-5"/)
        assert.match(chosen, /role="menuitemradio" value="claude-sonnet-4-5" aria-checked="true"/)
        assert.match(fallback, /<input type="hidden" name="model" value="gpt-5"/)

        let composer = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-composer.tsx'], app)
        assert.equal(composer.status, 0, composer.stderr)
        assert.match(
          composer.stdout,
          /<form\b(?=[^>]*method="post")(?=[^>]*action="\/messages")(?=[^>]*enctype="multipart\/form-data")/,
        )

        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        assert.match(rendered.stdout, />8% context</)
        assert.match(rendered.stdout, /<input type="hidden" name="model" value="gpt-5"/)
        assert.match(rendered.stdout, /<input type="file" name="files" multiple[^>]* id="[^"]+"/)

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
      let build = await buildWorkspaceRegistry(out, scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('terminal', {}, workspace.url)
        await remixcn(['init', '--cwd', app])
        await remixcn(['add', 'terminal', 'test-results', '--cwd', app])

        let components = join(app, 'app/ui/public/components')
        for (let file of ['terminal.tsx', 'test-results.tsx']) {
          let source = readFileSync(join(components, file), 'utf8')
          assert.match(source, /import \{ trace\b[^}]*\} from '\.\/ui\/trace\.tsx'/, file)
          assert.match(source, /import \{ codeBlock, CodeBlockContent \} from '\.\/ui\/code-block\.tsx'/, file)
          assert.doesNotMatch(source, /#remixcn\//, file)
        }

        // The pages' and the guides' usage: complete client entries an app writes with the mixins.
        assert.equal(guideUsage('terminal'), withoutInstallNote(terminalUsage))
        assert.equal(guideUsage('test-results'), withoutInstallNote(testResultsUsage))
        writeFileSync(join(app, 'app/ui/public/commands.tsx'), installedUsage(terminalUsage))
        writeFileSync(join(app, 'app/ui/public/test-run.tsx'), installedUsage(testResultsUsage))

        mkdirSync(join(app, 'app/actions'), { recursive: true })
        writeFileSync(
          join(app, 'app/actions/render.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { TerminalError } from '../ui/public/components/terminal.tsx'",
            "import { TestResultsSuites } from '../ui/public/components/test-results.tsx'",
            "import { Commands } from '../ui/public/commands.tsx'",
            "import { TestRunRow } from '../ui/public/test-run.tsx'",
            '',
            'let runs = [',
            "  { command: 'pnpm build', exitCode: 0, output: 'Built 12 routes' },",
            "  { command: 'pnpm lint', exitCode: 1, output: 'Found 2 errors.' },",
            ']',
            "let suites = [{ name: 'tax.test.ts', tests: [{ name: 'rounds a total', status: 'failed' as const, error: 'Expected 2.60, received 2.6' }] }]",
            'process.stdout.write(',
            '  await renderToString(',
            '    <>',
            '      <TerminalError />',
            '      <TestResultsSuites />',
            '      <Commands runs={runs} />',
            "      <TestRunRow run={{ command: 'pnpm test', suites }} />",
            '    </>,',
            '  ),',
            ')',
            '',
          ].join('\n'),
        )
        writeFileSync(
          join(app, 'app/actions/render-runs.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import type { TestRun } from '../ui/public/components/test-results.tsx'",
            "import { TestRunRow } from '../ui/public/test-run.tsx'",
            '',
            "let command = 'pnpm test'",
            'let tests = [',
            "  { name: 'rounds a total', status: 'failed' as const, error: 'Expected 2.60, received 2.6' },",
            "  { name: 'adds a fee', status: 'skipped' as const },",
            ']',
            'let runs: TestRun[] = [',
            "  { command, error: 'spawn pnpm ENOENT' },",
            "  { command, suites: [{ name: 'tax.test.ts', tests }] },",
            '  { command, running: true },',
            '  { command, suites: [] },',
            ']',
            'let pages: string[] = []',
            'for (let run of runs) pages.push(await renderToString(<TestRunRow run={run} />))',
            'process.stdout.write(JSON.stringify(pages))',
            '',
          ].join('\n'),
        )
        typecheck(app)

        // The usage keeps each state of a run readable: an error that kept it from starting, and each test by its status.
        let runPages = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-runs.tsx'], app)
        assert.equal(runPages.status, 0, runPages.stderr)
        let [broken, failed, running, empty] = JSON.parse(runPages.stdout) as string[]
        assert.match(text(shown(broken!)), /^Failed to run pnpm testspawn pnpm ENOENT/)
        assert.match(
          text(shown(failed!)),
          /^Ran 2 tests, 1 failed, 1 skippedtax\.test\.ts, 2 tests, 1 failed, 1 skippedrounds a total \(failed\)Expected 2\.60, received 2\.6Skipped adds a fee/,
        )
        assert.deepEqual(
          slots(failed!, 'trace-trigger').map((trigger) => trigger.get('aria-expanded')),
          ['true', 'true', 'true'],
          'the run, the suite and the failed test each open and close',
        )
        assert.equal(attributes(running!, 'slot:trace-trigger').get('aria-expanded'), 'false')
        assert.match(text(running!), /Waiting for results/)
        assert.match(text(empty!), /^Found no tests for pnpm testNo tests matched/)

        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        assert.match(rendered.stdout, /pnpm lint exited with code 1/)
        assert.match(rendered.stdout, /Command failed with exit code 1\./)
        assert.match(rendered.stdout, /Ran 8 tests, 2 failed, 1 skipped/)
        assert.match(rendered.stdout, /Expected status 200, received 500/)
        assert.match(rendered.stdout, /Ran pnpm build/)
        assert.match(rendered.stdout, /Found 2 errors\./)
        assert.match(rendered.stdout, /Ran 1 test, 1 failed/)
        assert.match(rendered.stdout, /Expected 2\.60, received 2\.6/)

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
            'app/ui/public/lib/terminal-mixins.tsx',
            'app/ui/public/lib/test-results-mixins.tsx',
            'app/ui/public/lib/trace-mixins.tsx',
            'app/ui/public/lib/scroll-follow.ts',
            'app/ui/public/commands.tsx',
            'app/ui/public/test-run.tsx',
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
      let build = await buildWorkspaceRegistry(out, scratch)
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
          'lib/empty-mixins.ts',
          'lib/chat-mixins.tsx',
          'components/ui/input-group.tsx',
          'components/ui/spinner.tsx',
        ]) {
          assert.ok(files.includes(file), files.join('\n'))
        }
        assert.deepEqual(foreignImports(installed, files), [])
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
            "import { Conversation } from '../ui/public/conversation.tsx'",
            '',
            'process.stdout.write(',
            '  await renderToString(',
            '    <main>',
            '      <ChatDemo />',
            "      <ChatDemo messages={[{ id: 'q', role: 'user', text: 'Ship <it>' }]} title=\"Saved\" />",
            "      <Conversation messages={[{ id: 'u', role: 'user', text: 'Usage <here>' }]} />",
            '    </main>,',
            '  ),',
            ')',
            '',
          ].join('\n'),
        )
        // The page's and the guide's usage, whose roles and events must typecheck.
        assert.equal(guideUsage('chat'), withoutInstallNote(chatUsage))
        writeFileSync(join(app, 'app/ui/public/conversation.tsx'), installedUsage(chatUsage))
        typecheck(app)

        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        for (let text of [
          'What should we build?',
          'Add a dark mode toggle to the settings page.',
          'Ship &lt;it&gt;',
          'Usage &lt;here&gt;',
        ]) {
          assert.ok(rendered.stdout.includes(text), text)
        }
        assert.match(rendered.stdout, /data-message-id="q"/)
        assert.match(rendered.stdout, /<form[^>]*action="\/chat"/)
        assert.match(rendered.stdout, /data-slot="chat-notice"/)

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
      let build = await buildWorkspaceRegistry(out, scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('form', {}, workspace.url)
        await remixcn(['init', '--cwd', app])
        let themePath = join(app, 'app/ui/public/lib/theme.css')
        let theme = readFileSync(themePath, 'utf8')
        let added = await remixcn(['add', '@remixcn/form', '--cwd', app])
        let files = [
          'components/form.tsx',
          'components/ui/alert.tsx',
          'components/ui/field.tsx',
          'components/ui/native-select.tsx',
          'components/ui/textarea.tsx',
          'lib/alert-mixins.ts',
          'lib/icons.tsx',
          'lib/field-mixins.ts',
          'lib/field-wiring.tsx',
          'lib/state.ts',
          'lib/native-select-mixin.ts',
          'lib/navigation.ts',
        ]
        for (let file of files) assert.ok(added.stdout.includes(`app/ui/public/${file}`), added.stdout)
        assert.match(added.stdout, /✓ Created 17 files:/, 'init installed the theme')
        assert.equal(readFileSync(themePath, 'utf8'), theme, 'add keeps the theme init installed')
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
          /<div (?=[^>]*role="alert")(?=[^>]*data-slot="field-error")[^>]*id="invoice-form-amount-error"[^>]*>.*Too much\./,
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
        assert.match(await call('view_items_in_registries', { items: ['button'] }), /export function button\(/)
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
    'installs from the workspace registry with only remix at runtime, a missing theme, a server-only render, a changed file and another Remix',
    { timeout: 120_000 },
    async () => {
      let out = join(scratch, 'guide-site/r')
      let build = await buildWorkspaceRegistry(out, scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('getting-started', {}, workspace.url)
        let dependencies = () => JSON.parse(readFileSync(join(app, 'package.json'), 'utf8')).dependencies
        assert.deepEqual(dependencies(), { remix: '3.5.0' })

        let init = await remixcn(['init', '--cwd', app])
        assert.match(init.stdout, /Link the theme in <head>, before any other stylesheet/)
        assert.match(init.stdout, /run\(\) in app\/actions\/public\/entry\.ts/)
        await remixcn(['add', 'switch', 'native-select', 'toggle-group', '--cwd', app])
        assert.deepEqual(dependencies(), { remix: '3.5.0' }, 'the components add no dependency')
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
            "import { nativeSelect } from '../ui/public/components/ui/native-select.tsx'",
            "import { switchControl } from '../ui/public/components/ui/switch.tsx'",
            "import { toggleGroup } from '../ui/public/components/ui/toggle-group.tsx'",
            '',
            'process.stdout.write(',
            '  await renderToString(',
            '    <form action="/settings" method="post">',
            '      <input type="checkbox" role="switch" name="autopay" aria-label="Pay automatically" mix={switchControl()} />',
            '      <select name="plan" aria-label="Plan" mix={nativeSelect()}>',
            '        <option value="solo">Solo</option>',
            '        <option value="team" mix={nativeSelect.option({ selected: true })}>Team</option>',
            '      </select>',
            "      <toggleGroup.Context defaultValue={['start']}>",
            '        <div aria-label="Alignment" mix={toggleGroup.root()}>',
            "          <button mix={toggleGroup.item({ value: 'start' })}>Start</button>",
            "          <button mix={toggleGroup.item({ value: 'end' })}>End</button>",
            '        </div>',
            '      </toggleGroup.Context>',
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
        let start = /<button [^>]*value="start"[^>]*>/.exec(rendered.stdout)?.[0] ?? ''
        assert.match(start, /aria-pressed="true"/)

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
      let build = await buildWorkspaceRegistry(out, scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('right-to-left', {}, workspace.url)
        await remixcn(['init', '--cwd', app])
        for (let command of [rtlGuide.install, rtlGuide.helpers].map((snippet) => snippet.code)) {
          await remixcn([...argumentsOf(command, 'npx shadcn@latest'), '--cwd', app])
        }

        // The guide's modules, in the files it names, with the reader's own toolbar beside them.
        for (let snippet of [rtlGuide.scope, rtlGuide.logical, rtlGuide.mirror, rtlGuide.read]) {
          mkdirSync(join(app, dirname(snippet.file)), { recursive: true })
          writeFileSync(join(app, snippet.file), `${snippet.code}\n`)
        }
        writeFileSync(
          join(app, 'app/actions/invoice-toolbar.tsx'),
          [
            "import type { Handle } from 'remix/component'",
            '',
            "export function InvoiceToolbar(handle: Handle<{ locale: 'ar' | 'en' }>) {",
            "  return () => <p>{handle.props.locale === 'ar' ? 'شريط الفواتير' : 'Invoice toolbar'}</p>",
            '}',
            '',
          ].join('\n'),
        )
        writeFileSync(
          join(app, 'app/actions/render-rtl.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { directionOf } from '../ui/public/components/ui/direction.tsx'",
            "import { ArabicSection } from './arabic-section.tsx'",
            "import { InvoiceTotal } from './invoice-total.tsx'",
            "import { note } from './note.ts'",
            "import { OnwardIcon } from './onward-icon.tsx'",
            '',
            'process.stdout.write(',
            '  await renderToString(',
            '    <main>',
            '      <ArabicSection />',
            '      <div dir="rtl" lang="ar">',
            '        <InvoiceTotal locale="ar" />',
            '        <OnwardIcon />',
            '      </div>',
            '      <InvoiceTotal locale="en" />',
            '      <p mix={note}>Two invoices are due.</p>',
            '    </main>,',
            '  ),',
            ')',
            'process.stdout.write(`\\n${typeof directionOf}`)',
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
        assert.match(rendered.stdout, /\nfunction$/)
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
      let build = await buildWorkspaceRegistry(out, scratch)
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
          /<div (?=[^>]*role="alert")[^>]*id="invoice-form-amount-error"[^>]*><svg[^>]*aria-hidden="true">.*?<\/svg><span>Invoices over 10,000 need a second approver\.<\/span><\/div>/s,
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
        await remixcn(['init', '--cwd', app])
        await remixcn([...argumentsOf(formsGuide.install.code, 'npx shadcn@latest'), '--cwd', app])
        for (let file of manual)
          assert.equal(readFileSync(join(app, file.installsTo), 'utf8'), file.code, file.installsTo)
      } finally {
        await workspace.close()
      }
    },
  )

  it(
    "follows the Login blocks' route guide in a fresh app: Login 01 refuses a bad post, signs in before it redirects, and Login 05 sends a link for its email alone",
    { timeout: 120_000 },
    async () => {
      let out = join(scratch, 'login-site/r')
      let build = await buildWorkspaceRegistry(out, scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('login-routes', {}, workspace.url)
        await remixcn(['init', '--cwd', app])
        await remixcn(['add', 'login-01', 'login-05', '--cwd', app])

        // The guide's files, beside the home controller and the document `remix new` writes in app/actions/.
        let { routes, signIn, session, controller, emailOnly, router } = loginRoutes
        for (let snippet of [signIn, session, controller, router]) {
          mkdirSync(join(app, dirname(snippet.file)), { recursive: true })
          writeFileSync(join(app, snippet.file), `${snippet.code}\n`)
        }
        let starterRoutes = "  assets: get('/assets/*path'),\n  home: '/',"
        writeFileSync(join(app, routes.file), `${routes.code.replace(/^ {2}\/\/ .*$/m, starterRoutes)}\n`)
        assert.match(readFileSync(join(app, routes.file), 'utf8'), /home: '\/',\n {2}login: form\('\/login'\),/)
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
            '    home(context) {',
            "      return new Response(`Home: ${context.session.get('userId') ?? 'signed out'}`)",
            '    },',
            '  },',
            '})',
            '',
          ].join('\n'),
        )
        writeFileSync(
          join(app, 'app/actions/try-login.ts'),
          [
            "process.env.SESSION_SECRET = 'a test secret that only this run uses'",
            "let { router } = await import('../router.ts')",
            "let { sentLinks } = await import('./login/sign-in.ts')",
            '',
            "let login = 'http://localhost/login'",
            'let post = (fields: Record<string, string>, headers: Record<string, string> = {}) =>',
            '  router.fetch(',
            "    new Request(login, { method: 'POST', headers, body: new URLSearchParams(fields), redirect: 'manual' }),",
            '  )',
            "let account = { email: 'ada@example.com', password: 'a long secret' }",
            'let read = async (response: Response) => ({',
            '  status: response.status,',
            "  location: response.headers.get('Location'),",
            "  cookie: response.headers.get('Set-Cookie'),",
            '  html: await response.text(),',
            '})',
            'let home = async (cookie?: string) =>',
            "  (await router.fetch(new Request('http://localhost/', { headers: cookie ? { Cookie: cookie } : {} }))).text()",
            '',
            'let page = await read(await router.fetch(new Request(login)))',
            "let noPassword = await read(await post({ email: 'ada@example.com' }))",
            "let wrong = await read(await post({ email: 'ada@example.com', password: 'a guess' }))",
            'let signedIn = await read(',
            "  await post({ ...account, email: ' Ada@example.com ' }, { 'Sec-Fetch-Site': 'same-origin', Origin: 'http://localhost' }),",
            ')',
            "let crossSite = await read(await post(account, { 'Sec-Fetch-Site': 'cross-site', Origin: 'https://other.example' }))",
            "let otherOrigin = await read(await post(account, { Origin: 'https://other.example' }))",
            "let sessionCookie = signedIn.cookie?.split(';')[0]",
            'let nextRequest = await home(sessionCookie)',
            'let withoutCookie = await home()',
            "let forged = await home(sessionCookie?.replace(/=./, (start) => start.slice(0, -1) + (start.endsWith('A') ? 'B' : 'A')))",
            "let noEmail = await read(await post({ email: 'ada' }))",
            "let link = await read(await post({ email: 'ada@example.com' }))",
            'let sent = link.location ? await read(await router.fetch(new Request(new URL(link.location, login)))) : null',
            'process.stdout.write(',
            '  JSON.stringify({',
            '    page, noPassword, wrong, signedIn, crossSite, otherOrigin, nextRequest, withoutCookie, forged,',
            '    noEmail, link, sent, sentLinks,',
            '  }),',
            '  () => process.exit(0),',
            ')',
            '',
          ].join('\n'),
        )
        let tryLogin = async () => {
          typecheck(app)
          let result = await runNode(['--import', 'remix/node-tsx', 'app/actions/try-login.ts'], app)
          assert.equal(result.status, 0, result.stderr)
          return JSON.parse(result.stdout)
        }
        let form = (html: string) => html.match(/<form\b[^>]*>/)?.[0] ?? ''
        let alert = (html: string) => html.match(/<p role="alert">([^<]*)<\/p>/)?.[1]

        // Login 01 in the starter's Document: its form posts email and password to the route.
        let password = await tryLogin()
        assert.equal(password.page.status, 200)
        assert.match(password.page.html, /<title>Login<\/title>/)
        assert.match(form(password.page.html), /action="\/login"/)
        assert.match(form(password.page.html), /method="post"/)
        assert.match(password.page.html, /<input[^>]*name="password"[^>]*>/)
        assert.match(password.page.html, /href="\/forgot-password"/)
        assert.equal(alert(password.page.html), undefined)

        // A post the server refuses comes back with the form and says why; only a sign-in redirects.
        assert.equal(password.noPassword.status, 400)
        assert.equal(alert(password.noPassword.html), 'Enter your email address and your password.')
        assert.match(form(password.noPassword.html), /action="\/login"/)
        assert.equal(password.wrong.status, 401)
        assert.match(
          alert(password.wrong.html) ?? '',
          /^That email address and password don.{1,6}t match an account\.$/,
        )
        assert.equal(password.wrong.location, null)
        assert.equal(password.wrong.cookie, null)
        assert.equal(password.signedIn.status, 303)
        assert.equal(password.signedIn.location, '/')

        // The sign-in sets a signed, HTTP-only session cookie with the 303, and the next request reads the user from it.
        assert.match(password.signedIn.cookie ?? '', /^__session=/)
        assert.match(password.signedIn.cookie ?? '', /HttpOnly/i)
        assert.match(password.signedIn.cookie ?? '', /SameSite=Lax/i)
        assert.equal(password.nextRequest, 'Home: user-1')
        assert.equal(password.withoutCookie, 'Home: signed out')
        assert.equal(password.forged, 'Home: signed out')

        // A sign-in another site's page posts, told by Sec-Fetch-Site or by Origin alone, gets no session.
        for (let refused of [password.crossSite, password.otherOrigin]) {
          assert.equal(refused.status, 403)
          assert.equal(refused.cookie, null)
          assert.equal(refused.location, null)
        }
        assert.deepEqual(password.sentLinks, [])

        // Without SESSION_SECRET the app refuses to start rather than sign cookies with a guessable secret.
        let unsigned = await runNode(['--import', 'remix/node-tsx', session.file], app)
        assert.notEqual(unsigned.status, 0)
        assert.match(unsigned.stderr, /Set SESSION_SECRET/)

        // Login 05's controller instead: email alone, a link sent, and a note on the page it comes back to.
        writeFileSync(join(app, emailOnly.file), `${emailOnly.code}\n`)
        let link = await tryLogin()
        assert.equal(link.page.status, 200)
        assert.match(form(link.page.html), /action="\/login"/)
        assert.doesNotMatch(link.page.html, /name="password"/)
        assert.doesNotMatch(link.page.html, /forgot-password/)
        assert.match(link.page.html, /href="\/terms"/)
        assert.equal(link.noEmail.status, 400)
        assert.equal(alert(link.noEmail.html), 'Enter your email address.')
        assert.equal(link.link.status, 303)
        assert.equal(link.link.location, '/login?sent')
        assert.equal(link.sent.status, 200)
        assert.match(link.sent.html, /<p role="status">Check your email for a sign-in link\.<\/p>/)
        assert.equal(link.sentLinks.at(-1), 'ada@example.com')
        assert.ok(!link.sentLinks.includes('ada'), 'a refused address gets no link')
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
      let build = await buildWorkspaceRegistry(out, scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        // The app remix 3.5.0's `remix new` writes, with the consumer fixture's package.json for its pinned versions.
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
    "follows the Typeset guide in a fresh app: its article compiles and renders in the recipe's scope",
    { timeout: 120_000 },
    async () => {
      let out = join(scratch, 'typeset-site/r')
      let build = await buildWorkspaceRegistry(out, scratch)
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
        assert.match(rendered.stdout, /<article class="[^"]+" data-slot="typography"><h1>Payment terms<\/h1>/)
        assert.match(rendered.stdout, /<code>INV-YYYY-0001<\/code>/)
        assert.match(rendered.stdout, /:is\(h1\)/)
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
      let build = await buildWorkspaceRegistry(out, scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('utilities', {}, workspace.url)
        await remixcn(['init', '--cwd', app])
        for (let command of [shimmerGuide.install, scrollFadeGuide.install].map((snippet) => snippet.code)) {
          await remixcn([...argumentsOf(command, 'npx shadcn@latest'), '--cwd', app])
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
    'installs every item the mixins reference links, whose installed files export what it names, and follows its usage in a fresh app (#1178)',
    { timeout: 120_000 },
    async () => {
      let out = join(scratch, 'mixins-site/r')
      let build = await buildWorkspaceRegistry(out, scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let app = createApp('mixins', {}, workspace.url)
        await remixcn(['init', '--cwd', app])
        await remixcn([...argumentsOf(mixinsGuide.install.code, 'npx shadcn@latest'), '--cwd', app])
        await remixcn(['add', ...new Set(mixinRows.map((row) => row.item)), '--cwd', app])

        for (let row of mixinRows) {
          let installed = readFileSync(join(app, 'app/ui/public/lib', basename(row.file)), 'utf8')
          let declared =
            row.kind === 'component'
              ? `export function ${row.name}(`
              : row.kind === 'function'
                ? `export function ${row.name}(`
                : `export const ${row.name}: MixinFactory<${row.element},`
          assert.ok(installed.includes(declared), `${row.file} installs with ${declared}`)
          assert.doesNotMatch(installed, /from '#remixcn\//, `${row.file} installs with relative imports`)
        }

        let { usage } = mixinsGuide
        mkdirSync(join(app, dirname(usage.file)), { recursive: true })
        writeFileSync(join(app, usage.file), `${usage.code}\n`)
        writeFileSync(
          join(app, 'app/render-mixins.tsx'),
          [
            "import { renderToString } from 'remix/component/server'",
            '',
            "import { DigestSettings } from './ui/public/components/digest-settings.tsx'",
            '',
            'process.stdout.write(await renderToString(<DigestSettings />))',
            '',
          ].join('\n'),
        )
        typecheck(app)
        let rendered = await runNode(['--import', 'remix/node-tsx', 'app/render-mixins.tsx'], app)
        assert.equal(rendered.status, 0, rendered.stderr)
        // The mixins run only in the browser, so the server's toolbar keeps every button and the box its own value.
        assert.match(
          rendered.stdout,
          /<div role="toolbar" aria-label="Digest"><button name="digest" value="daily">Daily<\/button>/,
        )
        assert.match(rendered.stdout, /<input type="checkbox" name="reminders" value="on"\s*\/?>/)
        assert.doesNotMatch(rendered.stdout, /tabindex/)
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
      let build = await buildWorkspaceRegistry(out, scratch)
      assert.equal(build.status, 0, build.stderr)
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        for (let category of chartCategories) {
          let app = createApp(`charts-${category.name}`, {}, workspace.url)
          await remixcn(['init', '--cwd', app])
          await remixcn([...argumentsOf(categoryCommand(category), 'npx shadcn@latest'), '--cwd', app])
          for (let chart of category.charts) {
            let file = join(app, defaultDirectories.components, chartPath(chart))
            mkdirSync(dirname(file), { recursive: true })
            writeFileSync(file, copiedChart(chart))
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
      assert.deepEqual(JSON.parse(readFileSync(join(app, 'package.json'), 'utf8')).dependencies, { remix: '3.5.0' })

      mkdirSync(join(app, 'app/actions'), { recursive: true })
      writeFileSync(
        join(app, 'app/actions/render-dialog.tsx'),
        [
          "import { renderToString } from 'remix/component/server'",
          '',
          "import { button } from '../ui/public/components/ui/button.tsx'",
          "import { dialog } from '../ui/public/components/ui/dialog.tsx'",
          '',
          'process.stdout.write(',
          '  await renderToString(',
          '    <dialog.Context>',
          '      <button mix={dialog.trigger()}>Edit profile</button>',
          '      <dialog mix={dialog.content()}>',
          '        <h2 mix={dialog.title()}>Edit profile</h2>',
          "        <button mix={button({ variant: 'outline' })}>Save</button>",
          '      </dialog>',
          '    </dialog.Context>,',
          '  ),',
          ')',
          '',
        ].join('\n'),
      )
      typecheck(app)
      let rendered = await runNode(['--import', 'remix/node-tsx', 'app/actions/render-dialog.tsx'], app)
      assert.equal(rendered.status, 0, rendered.stderr)
      // The trigger opens the native dialog by invoker command, before any script runs.
      let trigger = /<button [^>]*data-slot="dialog-trigger"[^>]*>/.exec(rendered.stdout)?.[0] ?? ''
      assert.match(trigger, /command="show-modal"/)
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
    "runs the Registry examples guide's render script against the workspace registry's Button, installed with shadcn's CLI",
    { timeout: 180_000 },
    async () => {
      // The walkthrough above installs the small example registry. This installs the real one, so the guide's
      // script fails here once the registry's Button stops exporting what it imports, whatever the example keeps.
      let out = join(scratch, 'render-script-workspace/r')
      let workspace = await serveRegistry(out, '/remixcn/r/')
      try {
        let build = await buildWorkspaceRegistry(out, scratch, workspace.url)
        assert.equal(build.status, 0, build.stdout + build.stderr)

        let app = join(scratch, 'render-script')
        cpSync(join(root, 'test/fixtures/consumer-app'), app, { recursive: true })
        symlinkSync(join(root, 'node_modules'), join(app, 'node_modules'), 'dir')
        let pkg = JSON.parse(readFileSync(join(app, 'package.json'), 'utf8'))
        writeFileSync(join(app, 'package.json'), JSON.stringify({ ...pkg, imports: appImports }, null, 2))
        writeFileSync(
          join(app, 'components.json'),
          JSON.stringify(
            { ...shadcnComponentsJson, registries: { '@remixcn': `${workspace.url}{name}.json` } },
            null,
            2,
          ),
        )
        let tsconfig = JSON.parse(readFileSync(join(app, 'tsconfig.json'), 'utf8'))
        assert.equal(tsconfig.compilerOptions[rewriteOption], true)
        delete tsconfig.compilerOptions[rewriteOption]
        writeFileSync(join(app, 'tsconfig.json'), JSON.stringify(tsconfig, null, 2))

        let added = await runNode([shadcn, 'add', '@remixcn/button', '--yes'], app)
        assert.equal(added.status, 0, added.stdout + added.stderr)
        assert.ok(existsSync(join(app, installPath('@ui/button.tsx'))), added.stdout)

        writeFileSync(join(app, renderFile), renderScript)
        let checked = spawnSync(process.execPath, [tsc, ...argumentsOf(typecheckCommand, 'npx tsc'), '-p', app], {
          encoding: 'utf8',
        })
        assert.equal(checked.status, 0, checked.stdout + checked.stderr)
        let rendered = await runNode(argumentsOf(renderCommand, 'node'), app)
        assert.equal(rendered.status, 0, rendered.stderr)

        let rendering = attributes(rendered.stdout, 'button')
        assert.equal(rendering.get('type'), 'button')
        assert.equal(rendering.get('data-slot'), 'button')
        assert.equal(rendering.get('data-variant'), 'outline')
        let classes = (rendering.get('class') ?? '').split(' ').filter(Boolean)
        assert.ok(classes.length > 0, rendered.stdout)
        for (let name of classes) {
          assert.match(rendered.stdout, new RegExp(`<style[^>]*>[^<]*\\.${name}\\b`), name)
        }
        assert.equal(text(rendered.stdout).trim(), 'Save')
      } finally {
        await workspace.close()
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
        let output = ''
        let timer: NodeJS.Timeout | undefined
        try {
          await new Promise<void>((resolve, reject) => {
            timer = setTimeout(() => reject(new Error(`serve.mjs never started: ${output}`)), 10_000)
            server.stderr.setEncoding('utf8').on('data', (chunk: string) => (output += chunk))
            server.stdout.setEncoding('utf8').on('data', (chunk: string) => {
              output += chunk
              if (output.includes(`Serving ${servedUrl(origin)}`)) resolve()
            })
            server.on('exit', (code) => reject(new Error(`serve.mjs exited with ${code}: ${output}`)))
          })
        } finally {
          clearTimeout(timer)
        }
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
        let renders = async (app: string) => {
          writeFileSync(join(app, renderFile), renderScript)
          let checked = spawnSync(process.execPath, [tsc, ...typecheckArgs, '-p', app], { encoding: 'utf8' })
          assert.equal(checked.status, 0, checked.stdout + checked.stderr)
          let rendered = await runNode(renderArgs, app)
          assert.equal(rendered.status, 0, rendered.stderr)
          assert.match(rendered.stdout, button)
        }
        let cx = installedFiles.find((file) => file.item === 'cx')!.path
        let buttonFile = installedFiles.find((file) => file.item === 'button')!.path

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
          await renders(app)
        }

        let withShadcn = join(folder, 'shadcn-namespaced')
        let changed = `${withoutHeader(source('registry/lib/cx.ts'))}// mine\n`
        writeFileSync(join(withShadcn, cx), changed)
        let asked = await shadcnAdd(commands.shadcn.namespaced, withShadcn)
        assert.match(asked, /The file cx\.ts already exists\. Would you like to overwrite\?/)
        assert.equal(installed(withShadcn, cx), changed)
        await shadcnAdd(commands.shadcn.namespaced, withShadcn, '--overwrite')
        assert.equal(installed(withShadcn, cx), withoutHeader(source('registry/lib/cx.ts')))

        let missing = await runNode([shadcn, 'add', '@acme/buton', '--yes'], withShadcn)
        assert.equal(missing.status, 1, missing.stdout + missing.stderr)
        assert.match(
          missing.stdout + missing.stderr,
          new RegExp(`The item at ${servedUrl(origin)}buton\\.json was not found`),
        )
      } finally {
        if (server.exitCode === null && server.signalCode === null) {
          let exited = new Promise((resolve) => server.once('exit', resolve))
          server.kill()
          let limit: NodeJS.Timeout | undefined
          await Promise.race([exited, new Promise((resolve) => (limit = setTimeout(resolve, 5_000)))])
          clearTimeout(limit)
          if (server.exitCode === null && server.signalCode === null) server.kill('SIGKILL')
        }
      }
    },
  )
})
