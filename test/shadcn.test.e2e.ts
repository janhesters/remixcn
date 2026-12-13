// Installs RemixCN items with shadcn's pinned CLI into fresh copies of the
// Remix 3.4.0 consumer fixture, set up as the Installation guide says, from a
// registry build served at the root of a local static host, as GitHub Pages
// serves it. Each app type-checks, renders through its own router, asset
// server and browser entry, and loads every module and stylesheet it needs.
import { spawn, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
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
import * as http from 'node:http'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import { dirname, join, posix } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

import * as assert from 'remix/assert'
import { createRequestListener } from 'remix/node-fetch-server'
import { createTestServer } from 'remix/node-fetch-server/test'
import { after, before, describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { agentPrompt, agentPromptCommands } from '../apps/docs/app/agent-prompt.ts'
import { guideCommands } from '../apps/docs/app/content/cli.tsx'
import { getCodeSetup } from '../apps/docs/app/create.tsx'
import {
  getCodeOutput,
  iconsItemOf,
  joinSteps,
  linkedStyleSheets,
  linkSnippet,
  newAppSteps,
  presetFontDownloads,
  presetStyleSheets,
  presetThemeCss,
} from '../apps/docs/app/public/create-get-code.ts'
import { skill, skillCommands } from '../apps/docs/app/skill.ts'
import { readModuleApi } from '../apps/docs/app/api.ts'
import { exportPrefix } from '../apps/docs/app/component-page.tsx'
import {
  buttonSnippet,
  packageImports,
  registryBase,
  registryUrl,
  rewriteOption,
  shadcnCommands,
  shadcnComponentsJson,
  themePath,
} from '../apps/docs/app/install.ts'
import { createStaticSite } from '../apps/docs/preview.ts'
import { defaultPreset, updatePreset } from '../packages/cli/src/preset.ts'
import { isIconVariant } from '../packages/cli/src/registry.ts'
import { findCssImports, findScriptImports, findTailwindDirectives } from '../packages/cli/src/source.ts'
import { tsc } from '../scripts/typescript.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const shadcn = join(root, 'node_modules/shadcn/dist/index.js')

interface Payload {
  name: string
  registryDependencies?: string[]
  files: Array<{ path: string; type: string; target: string; content: string }>
}

interface CatalogEntry {
  name: string
  title: string
  target: string
  exampleTarget?: string
}

/** Runs a Node script without blocking this process, which serves the registry it fetches. */
function runNode(args: string[], cwd: string): Promise<{ status: number | null; output: string }> {
  return new Promise((resolve) => {
    let child = spawn(process.execPath, args, { cwd, stdio: ['ignore', 'pipe', 'pipe'] })
    let output = ''
    child.stdout.setEncoding('utf8').on('data', (chunk: string) => (output += chunk))
    child.stderr.setEncoding('utf8').on('data', (chunk: string) => (output += chunk))
    child.on('close', (status) => resolve({ status, output }))
  })
}

/** Where a target placeholder installs, through the package.json imports the guide shows. */
function installPath(target: string) {
  let match = /^@(ui|lib|components)\/(.+)$/.exec(target)
  assert.ok(match, target)
  return posix.normalize(packageImports[`#remixcn/${match[1]}/*`]!.replace('*', match[2]!))
}

/** Every file under `directory`, relative to `app`. */
function filesUnder(app: string, directory: string) {
  if (!existsSync(join(app, directory))) return []
  return readdirSync(join(app, directory), { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => posix.relative(app, join(entry.parentPath, entry.name)))
    .sort()
}

/** The text shadcn's CLI writes for a TypeScript file: the file without the comments before its first statement, the license header among them. */
function withoutHeader(content: string) {
  return content.replace(/^(\s*(\/\/[^\n]*|\/\*[\s\S]*?\*\/))*\s*/, '')
}

describe("shadcn's CLI", () => {
  let scratch = ''
  let origin = ''
  let server: http.Server | undefined
  let version = ''
  let apps = 0

  async function fetchPayload(url: string): Promise<Payload> {
    let response = await fetch(url)
    assert.equal(response.status, 200, url)
    return response.json()
  }

  /** The payloads `urls` install, with everything they depend on, by name. */
  async function closure(urls: string[]) {
    let payloads = new Map<string, Payload>()
    async function visit(url: string) {
      let payload = await fetchPayload(url)
      if (payloads.has(payload.name)) return
      payloads.set(payload.name, payload)
      for (let dependency of payload.registryDependencies ?? []) {
        assert.ok(dependency.startsWith(`${origin}r/`), `${payload.name} depends on ${dependency}`)
        await visit(dependency)
      }
    }
    for (let url of urls) await visit(url)
    return payloads
  }

  /**
   * Copies the consumer fixture and sets it up as the Installation guide's
   * shadcn steps say: its components.json, with or without the @remixcn
   * registry, the #remixcn/ imports, and tsconfig.json without the option that
   * reports them.
   */
  function createApp(name: string, form: 'namespaced' | 'url') {
    let app = join(scratch, `${++apps}-${name}`)
    cpSync(join(root, 'test/fixtures/consumer-app'), app, { recursive: true })
    symlinkSync(join(root, 'node_modules'), join(app, 'node_modules'), 'dir')

    let { registries, ...settings } = shadcnComponentsJson
    let config =
      form === 'namespaced'
        ? {
            ...settings,
            registries: { '@remixcn': registries['@remixcn'].replace(registryUrl, `${origin}r/{name}.json`) },
          }
        : settings
    writeFileSync(join(app, 'components.json'), JSON.stringify(config, null, 2))

    let pkg = JSON.parse(readFileSync(join(app, 'package.json'), 'utf8'))
    writeFileSync(join(app, 'package.json'), JSON.stringify({ ...pkg, imports: packageImports }, null, 2))

    let tsconfig = JSON.parse(readFileSync(join(app, 'tsconfig.json'), 'utf8'))
    assert.equal(tsconfig.compilerOptions[rewriteOption], true)
    delete tsconfig.compilerOptions[rewriteOption]
    writeFileSync(join(app, 'tsconfig.json'), JSON.stringify(tsconfig, null, 2))
    return app
  }

  /** Runs the guide's command for `form` with `items` in place of Button, against the local registry. */
  async function add(app: string, form: 'namespaced' | 'url', items: string[]) {
    let [npx, cli, command, button, ...rest] = shadcnCommands[form].split(' ')
    assert.deepEqual([npx, cli, command, rest], ['npx', 'shadcn@latest', 'add', []])
    let args = items.map((item) =>
      button!.replace('button', item).replace(registryUrl.replace('{name}.json', ''), `${origin}r/`),
    )
    let before = readFileSync(join(app, 'package.json'), 'utf8')

    let result = await runNode([shadcn, 'add', ...args, '--yes'], app)

    assert.equal(result.status, 0, result.output)
    assert.equal(readFileSync(join(app, 'package.json'), 'utf8'), before, 'shadcn changed package.json')
    for (let lockfile of ['package-lock.json', 'bun.lock', 'pnpm-lock.yaml', 'yarn.lock']) {
      assert.equal(existsSync(join(app, lockfile)), false, lockfile)
    }
    return args
  }

  /**
   * Checks that the app holds exactly the files of `payloads` and its `own`
   * files, each installed one where its target says and as the registry
   * serves it, and that each imports only remix/component and installed files.
   */
  function checkInstalled(app: string, payloads: Map<string, Payload>, own: string[] = []) {
    let expected = new Map<string, string>()
    for (let payload of payloads.values()) {
      for (let file of payload.files) {
        let path = installPath(file.target)
        assert.equal(expected.has(path), false, `${path} is installed twice`)
        expected.set(path, file.type === 'registry:file' ? file.content : withoutHeader(file.content))
      }
    }

    assert.deepEqual(filesUnder(app, 'app/ui'), [...expected.keys(), ...own].sort())
    for (let [path, content] of expected) {
      let installed = readFileSync(join(app, path), 'utf8')
      assert.equal(installed, content, path)

      let imports = /\.tsx?$/.test(path)
        ? findScriptImports(installed, { jsx: path.endsWith('.tsx') })
        : path.endsWith('.css')
          ? findCssImports(installed)
          : []
      for (let specifier of imports) {
        let alias = /^#remixcn\/(ui|lib|components)\/(.+)$/.exec(specifier)
        if (alias) assert.ok(expected.has(installPath(`@${alias[1]}/${alias[2]}`)), `${path} imports ${specifier}`)
        else assert.match(specifier, /^remix\/component(\/jsx-runtime)?$/, `${path} imports ${specifier}`)
      }
      if (path.endsWith('.css')) assert.deepEqual(findTailwindDirectives(installed), [], path)
    }
  }

  function typecheck(app: string) {
    let result = spawnSync(process.execPath, [tsc, '--noEmit', '-p', app], { encoding: 'utf8' })
    assert.equal(result.status, 0, result.stdout + result.stderr)
  }

  /** Adds the route `/<name>` that renders `page`, a module of the app that exports InstalledPage. */
  function addRoute(app: string, page: string, name = 'installed') {
    let component = `Page${name.replace(/[^a-z0-9]/gi, '')}`
    writeFileSync(join(app, `app/${name}.tsx`), page)
    writeFileSync(
      join(app, 'app/router.tsx'),
      `${readFileSync(join(app, 'app/router.tsx'), 'utf8')}
import { InstalledPage as ${component} } from './${name}.tsx'

router.get('/${name}', (context) => context.render(<${component} />))
`,
    )
  }

  /**
   * Serves the app and records every asset request, every one that failed,
   * and every page or console error. `visit` opens one of its pages and waits
   * until the browser entry has hydrated it.
   */
  async function serveInstalled(t: TestContext, app: string) {
    let { router } = await import(pathToFileURL(join(app, 'app/router.tsx')).href)
    let page = await t.serve(await createTestServer(router.fetch))
    let requested = new Set<string>()
    let failures: string[] = []
    page.on('response', (response) => {
      let { pathname } = new URL(response.url())
      if (pathname.startsWith('/assets/')) requested.add(decodeURIComponent(pathname.slice('/assets/'.length)))
      if (response.status() >= 400) failures.push(`${response.status()} ${pathname}`)
    })
    page.on('requestfailed', (request) => failures.push(`failed ${request.url()}`))
    page.on('pageerror', (error) => failures.push(`page error: ${error.message}`))
    page.on('console', (message) => {
      if (message.type() === 'error') failures.push(`console error: ${message.text()}`)
    })

    async function visit(path: string, timeout?: number) {
      let response = await page.goto(path, { waitUntil: 'commit', timeout })
      assert.equal(response?.status(), 200, path)
      try {
        await page.locator('html[data-hydrated]').waitFor({ state: 'attached', timeout })
      } catch (error) {
        throw new Error(`${path} didn't hydrate. The failures so far:\n${failures.join('\n') || 'none'}`, {
          cause: error,
        })
      }
    }

    return { page, requested, failures, visit }
  }

  async function openInstalled(t: TestContext, app: string) {
    let installed = await serveInstalled(t, app)
    await installed.visit('/installed')
    return installed
  }

  before(async () => {
    scratch = mkdtempSync(join(tmpdir(), 'remixcn-shadcn-'))
    let site = join(scratch, 'site')
    server = http.createServer(createRequestListener(createStaticSite(site, '/')))
    await new Promise<void>((resolve) => server?.listen(0, '127.0.0.1', resolve))
    origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}/`

    let build = spawnSync(
      process.execPath,
      ['scripts/build-registry.ts', '--out', join(site, 'r'), '--url', `${origin}r/`],
      { cwd: root, encoding: 'utf8' },
    )
    assert.equal(build.status, 0, build.stdout + build.stderr)
    version = spawnSync(process.execPath, [shadcn, '--version'], { encoding: 'utf8' }).stdout.trim()
  })

  after(async () => {
    await new Promise((resolve) => server?.close(resolve))
    rmSync(scratch, { recursive: true, force: true })
  })

  it('is the version the workspace pins', () => {
    let pinned = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).devDependencies.shadcn
    assert.equal(version, pinned)
  })

  for (let form of ['namespaced', 'url'] as const) {
    it(
      `follows the home page's prompt for your agent with its ${form === 'url' ? 'URL' : 'named'} command`,
      { timeout: 120_000 },
      async () => {
        // The prompt recommends the named command and keeps the URL form as an option, so the test picks each one.
        // The named app maps @remixcn to the local registry, as shadcn saves the directory's mapping on a named install.
        let app = createApp('agent-prompt', form)
        let command = agentPromptCommands[form]

        let [npx, cli, verb, address, ...rest] = command.split(' ')
        assert.deepEqual([npx, cli, verb, rest], ['npx', 'shadcn@latest', 'add', []])
        let local = address!.replace('<name>', 'button').replace(registryUrl.replace('{name}.json', ''), `${origin}r/`)
        let result = await runNode([shadcn, 'add', local, '--yes'], app)

        assert.equal(result.status, 0, result.output)
        checkInstalled(app, await closure([`${origin}r/button.json`]))
        // shadcn's components.json names no stylesheet, so the prompt links the default path, where the theme landed.
        let config = JSON.parse(readFileSync(join(app, 'components.json'), 'utf8'))
        assert.equal(config.css, undefined)
        assert.ok(existsSync(join(app, themePath)), themePath)
        typecheck(app)
      },
    )
  }

  it(
    "follows the prompt in an app whose components.json exists: the theme lands where the prompt links it, and the app's own stylesheet and registries stay",
    { timeout: 120_000 },
    async () => {
      // The prompt keeps an existing components.json, with its other settings and registries, and links the theme at its default path.
      let app = createApp('agent-prompt-existing', 'namespaced')
      let given = JSON.parse(readFileSync(join(app, 'components.json'), 'utf8'))
      let existing = {
        ...given,
        tailwind: { ...given.tailwind, css: 'app/styles/app.css' },
        registries: { ...given.registries, '@acme': 'https://registry.example.com/r/{name}.json' },
      }
      writeFileSync(join(app, 'components.json'), JSON.stringify(existing, null, 2))
      let stylesheet = 'body { margin: 0; }\n'
      mkdirSync(join(app, 'app/styles'), { recursive: true })
      writeFileSync(join(app, 'app/styles/app.css'), stylesheet)

      let address = agentPromptCommands.namespaced.split(' ')[3]!.replace('<name>', 'button')
      let result = await runNode([shadcn, 'add', address, '--yes'], app)

      assert.equal(result.status, 0, result.output)
      checkInstalled(app, await closure([`${origin}r/button.json`]))
      assert.ok(agentPrompt.includes(themePath), themePath)
      assert.ok(existsSync(join(app, themePath)), themePath)
      assert.equal(readFileSync(join(app, 'app/styles/app.css'), 'utf8'), stylesheet)
      let config = JSON.parse(readFileSync(join(app, 'components.json'), 'utf8'))
      assert.equal(config.css, undefined)
      assert.equal(config.tailwind.css, existing.tailwind.css)
      assert.deepEqual(config.registries, existing.registries)
      typecheck(app)
    },
  )

  /** Runs a documented shadcn command, such as `npx shadcn@latest add @remixcn/button`, with the pinned CLI against the local registry. */
  async function runShadcn(command: string, app: string, ...options: string[]) {
    let [npx, cli, ...args] = command.split(' ')
    assert.deepEqual([npx, cli], ['npx', 'shadcn@latest'], command)
    let local = args.map((arg) => arg.replace(registryUrl.replace('{name}.json', ''), `${origin}r/`))
    let result = await runNode([shadcn, ...local, ...options], app)
    assert.equal(result.status, 0, `${command}\n${result.output}`)
    return result.output
  }

  it("runs the CLI guide's commands: list, search and view, a dry run and a diff that write nothing, several items, and an overwrite", async () => {
    let app = createApp('cli-guide', 'namespaced')

    assert.ok((await runShadcn(guideCommands.list, app)).includes('@remixcn/button'))
    assert.ok((await runShadcn(guideCommands.listLib, app)).includes('@remixcn/'))
    assert.ok((await runShadcn(guideCommands.search, app)).includes('@remixcn/dialog'))
    assert.ok((await runShadcn(guideCommands.searchJson, app)).includes('"@remixcn/dialog"'))
    let viewed = await runShadcn(guideCommands.view, app)
    assert.ok(viewed.includes('"name": "button"'), viewed)
    assert.ok(viewed.includes(`${origin}r/theme.json`), viewed)
    await runShadcn(guideCommands.dryRun, app)
    await runShadcn(guideCommands.diff, app)
    assert.equal(existsSync(join(app, 'app/ui')), false, 'list, search, view, --dry-run and --diff wrote files')

    await runShadcn(guideCommands.addSeveral, app, '--yes')
    checkInstalled(app, await closure([`${origin}r/card.json`, `${origin}r/dialog.json`]))

    await runShadcn(guideCommands.add, app, '--yes')
    let button = join(app, installPath('@ui/button.tsx'))
    let installed = readFileSync(button, 'utf8')
    writeFileSync(button, `${installed}// My change\n`)
    await runShadcn(guideCommands.overwrite, app, '--yes')
    assert.equal(readFileSync(button, 'utf8'), installed)

    let withUrls = createApp('cli-guide-urls', 'url')
    await runShadcn(guideCommands.addUrls, withUrls, '--yes')
    checkInstalled(withUrls, await closure([`${origin}r/card.json`, `${origin}r/dialog.json`]))
    typecheck(withUrls)
  })

  it('follows the RemixCN skill in a clean app: finds, previews and installs Dialog, which compiles and renders', async () => {
    assert.equal(skill.name, 'remixcn')
    assert.equal(skill.allowedTools, 'Bash(npx shadcn@latest *)')
    assert.ok(skillCommands.length > 0)
    for (let command of skillCommands) assert.match(command, /^npx shadcn@latest (search|list|view|add) /)

    let app = createApp('skill', 'namespaced')
    let outputs = new Map<string, string>()
    for (let command of skillCommands) {
      outputs.set(command, await runShadcn(command, app, ...(command.includes(' add ') ? ['--yes'] : [])))
      if (command.endsWith('--dry-run')) assert.equal(existsSync(join(app, 'app/ui')), false, command)
    }
    assert.ok([...outputs.values()][0]!.includes('@remixcn/dialog'))
    checkInstalled(app, await closure([`${origin}r/dialog.json`]))
    writeFileSync(
      join(app, 'app/render.tsx'),
      "import { renderToString } from 'remix/component/server'\n\nimport { Dialog, DialogContent, DialogTitle, DialogTrigger } from '#remixcn/ui/dialog.tsx'\n\nprocess.stdout.write(\n  await renderToString(\n    <Dialog>\n      <DialogTrigger>Delete invoice</DialogTrigger>\n      <DialogContent>\n        <DialogTitle>Delete INV-2026-0001?</DialogTitle>\n      </DialogContent>\n    </Dialog>,\n  ),\n)\n",
    )
    typecheck(app)
    let rendered = await runNode(['--import', 'remix/node-tsx', 'app/render.tsx'], app)
    assert.equal(rendered.status, 0, rendered.output)
    assert.match(rendered.output, /<dialog\b[^>]*>[\s\S]*Delete INV-2026-0001\?/)
  })

  describe("Create's Get Code", () => {
    /** Get Code's setup with the local registry in place of the published one. */
    let localSetup = () => ({
      ...getCodeSetup,
      registry: `${origin}r/`,
      setup: getCodeSetup.setup.map((command) => command.replaceAll(registryBase, `${origin}r/`)),
    })

    function presetOf(changes: Record<string, string>) {
      let result = updatePreset(defaultPreset, changes)
      assert.ok(result.ok, JSON.stringify(result))
      return result.config
    }

    /**
     * Runs a list of Get Code's steps with sh in `app`, where `npx shadcn@latest`
     * starts the pinned CLI. `answer` is what the reader types at shadcn's prompts.
     */
    function runSteps(app: string, code: string, answer?: string): Promise<{ status: number | null; output: string }> {
      let bin = join(app, '.bin')
      mkdirSync(bin, { recursive: true })
      writeFileSync(
        join(bin, 'npx'),
        `#!/bin/sh\n[ "$1" = shadcn@latest ] || { echo "unexpected npx $*" >&2; exit 64; }\nshift\nexec "${process.execPath}" "${shadcn}" "$@"\n`,
        { mode: 0o755 },
      )
      return new Promise((resolve) => {
        let child = spawn('sh', ['-c', code], {
          cwd: app,
          env: { ...process.env, PATH: `${bin}:${process.env.PATH}` },
          stdio: [answer === undefined ? 'ignore' : 'pipe', 'pipe', 'pipe'],
        })
        let output = ''
        child.stdout!.setEncoding('utf8').on('data', (chunk: string) => (output += chunk))
        child.stderr!.setEncoding('utf8').on('data', (chunk: string) => (output += chunk))
        if (answer !== undefined) child.stdin!.end(answer)
        child.on('close', (status) => resolve({ status, output }))
      })
    }

    /** Every file under app/ui with its content's hash. */
    function snapshot(app: string) {
      return new Map(
        filesUnder(app, 'app/ui').map((path) => [
          path,
          createHash('sha256')
            .update(readFileSync(join(app, path)))
            .digest('hex'),
        ]),
      )
    }

    /** The files that changed, appeared or went away between two snapshots. */
    function changed(before: Map<string, string>, after: Map<string, string>) {
      return [...new Set([...before.keys(), ...after.keys()])]
        .filter((path) => before.get(path) !== after.get(path))
        .sort()
    }

    /** Links the stylesheets as the dialog's snippet shows, and adds a page with a heading, text and an icon. */
    function linkAndRoute(app: string, snippet: string) {
      let assetsFile = join(app, 'app/assets.ts')
      let assetsSource = readFileSync(assetsFile, 'utf8')
      let lines = snippet.split('\n')
      let files = lines.find((line) => line.startsWith('files: '))
      if (files)
        assetsSource = assetsSource.replace(
          "  allowPackages: ['remix'],\n",
          `  allowPackages: ['remix'],\n  ${files}\n`,
        )
      let exports = lines.filter((line) => line.startsWith('export const '))
      writeFileSync(assetsFile, `${assetsSource}\n${exports.join('\n')}\n`)
      let links = lines.filter((line) => line.startsWith('<link '))
      let names = links.map((line) => /href=\{(\w+)\}/.exec(line)![1]!)
      // An existing app links its theme already; this one gets its link here, before the preset's.
      let ownTheme = !names.includes('themeHref')
      addRoute(
        app,
        `import { CheckIcon } from '#remixcn/lib/icons.tsx'

import { assets, ${names.join(', ')} } from './assets.ts'
import { Document } from './document.tsx'
${ownTheme ? `\nconst themeHref = await assets.getHref('${themePath}')\n` : ''}
export function InstalledPage() {
  return () => (
    <Document
      title="Preset"
      head={
        <>
          ${(ownTheme ? ['<link rel="stylesheet" href={themeHref} />', ...links] : links).join('\n          ')}
        </>
      }
    >
      <main>
        <h1>Invoices</h1>
        <p>Two invoices are due.</p>
        <p data-saved="">
          <CheckIcon /> Saved
        </p>
      </main>
    </Document>
  )
}
`,
      )
    }

    /** Opens the page and reads the fonts, the primary color and the icon it shows. */
    async function readPage(t: TestContext, app: string, theme: string) {
      let { page, requested, failures } = await openInstalled(t, app)
      let expected = { primary: declared(theme, '--primary')!, radius: declared(theme, '--radius')! }
      let shown = await page.evaluate(async (expected) => {
        await document.fonts.ready
        // The asset server rewrites the stylesheet's numbers, so compare what the browser computes from each.
        let computed = (color: string) => {
          let probe = document.body.appendChild(document.createElement('span'))
          probe.style.color = color
          let value = getComputedStyle(probe).color
          probe.remove()
          return value
        }
        let length = (value: string) => {
          let probe = document.body.appendChild(document.createElement('span'))
          probe.style.display = 'block'
          probe.style.width = value
          let width = getComputedStyle(probe).width
          probe.remove()
          return width
        }
        let font = (selector: string) => getComputedStyle(document.querySelector(selector)!).fontFamily
        return {
          heading: font('h1'),
          body: font('p'),
          loaded: [...document.fonts].filter((face) => face.status === 'loaded').map((face) => face.family),
          primary: [computed('var(--primary)'), computed(expected.primary)],
          radius: [length('var(--radius)'), length(expected.radius)],
          icon: document.querySelector('[data-saved] svg')?.innerHTML ?? '',
        }
      }, expected)
      return { ...shown, requested, failures }
    }

    /** The value a stylesheet gives a custom property, as written. */
    const declared = (css: string, property: string) => new RegExp(`${property}: ([^;]+);`).exec(css)?.[1]?.trim()

    it(
      'sets up a new app with a non-default preset: theme, icons, fonts and preset theme, which render',
      { timeout: 180_000 },
      async (t) => {
        let config = presetOf({
          baseColor: 'stone',
          theme: 'blue',
          iconLibrary: 'tabler',
          font: 'figtree',
          fontHeading: 'dm-sans',
          radius: 'large',
        })
        let setup = localSetup()
        let app = join(scratch, `${++apps}-create-new`)
        cpSync(join(root, 'test/fixtures/consumer-app'), app, { recursive: true })
        symlinkSync(join(root, 'node_modules'), join(app, 'node_modules'), 'dir')

        let ran = await runSteps(app, joinSteps(newAppSteps(setup, config)))
        assert.equal(ran.status, 0, ran.output)
        let icons = await closure([`${origin}r/${iconsItemOf(config)}.json`, `${origin}r/theme.json`])
        let fonts = presetFontDownloads(setup, config).map(({ path }) => path)
        checkInstalled(app, icons, [
          ...fonts,
          `${setup.lib}/remixcn/presets/fonts.css`,
          `${setup.lib}/${presetStyleSheets.font}`,
          `${setup.lib}/${presetStyleSheets.theme}`,
        ])
        for (let { url, path } of presetFontDownloads(setup, config)) {
          assert.deepEqual(readFileSync(join(app, path)), Buffer.from(await (await fetch(url)).arrayBuffer()), path)
        }

        linkAndRoute(app, linkSnippet(setup, linkedStyleSheets('full'), true))
        typecheck(app)
        let shown = await readPage(t, app, presetThemeCss(config))
        assert.match(shown.heading, /^"?DM Sans Variable/)
        assert.match(shown.body, /^"?Figtree Variable/)
        assert.ok(
          shown.loaded.includes('DM Sans Variable') && shown.loaded.includes('Figtree Variable'),
          shown.loaded.join(', '),
        )
        assert.equal(shown.primary[0], shown.primary[1])
        assert.equal(shown.radius[0], shown.radius[1])
        assert.notEqual(shown.icon, '')
        for (let path of fonts.filter((file) => file.endsWith('.woff2'))) assert.ok(shown.requested.has(path), path)
        assert.deepEqual(shown.failures, [])
      },
    )

    it(
      "applies a preset to an existing app: the full preset after the reader agrees to replace its icons, then only another's theme and only its fonts, keeping each file the reader doesn't agree to replace",
      { timeout: 180_000 },
      async (t) => {
        let first = presetOf({
          baseColor: 'stone',
          theme: 'blue',
          iconLibrary: 'tabler',
          font: 'figtree',
          fontHeading: 'dm-sans',
        })
        let second = presetOf({
          baseColor: 'zinc',
          theme: 'amber',
          iconLibrary: 'hugeicons',
          font: 'outfit',
          fontHeading: 'inherit',
          radius: 'none',
        })
        let setup = localSetup()
        let app = createApp('create-existing', 'namespaced')
        await add(app, 'namespaced', ['button', 'select'])
        let components = filesUnder(app, 'app/ui/public/components')
        let before = snapshot(app)

        let full = await runSteps(app, getCodeOutput(setup, first).apply.full, 'y\n')
        assert.equal(full.status, 0, full.output)
        assert.match(
          full.output,
          new RegExp(`${iconsItemOf(first)}\\.tsx already exists\\. Would you like to overwrite\\?`),
        )
        let tabler = (await fetchPayload(`${origin}r/${iconsItemOf(first)}.json`)).files.find(
          (file) => file.target === '@lib/icons.tsx',
        )!
        assert.equal(readFileSync(join(app, installPath('@lib/icons.tsx')), 'utf8'), withoutHeader(tabler.content))
        for (let path of components) assert.equal(snapshot(app).get(path), before.get(path), `${path} changed`)

        let themePath = join(app, setup.lib, presetStyleSheets.theme)
        let edited = `${readFileSync(themePath, 'utf8')}\n:root { --radius: 0.75rem; }\n`
        writeFileSync(themePath, edited)
        // A file of the reader's own beside it, at a name a fixed temporary path could take.
        writeFileSync(`${themePath}.new`, "a draft of the reader's own\n")
        let applied = snapshot(app)
        for (let answer of [undefined, 'n\n']) {
          let kept = await runSteps(app, getCodeOutput(setup, second).apply.theme, answer)
          assert.equal(kept.status, 0, kept.output)
          assert.match(kept.output, /preset-theme\.css differs from the preset\. Replace it\? \[y\/N\][\s\S]*Kept /)
          assert.equal(readFileSync(themePath, 'utf8'), edited)
          assert.equal(readFileSync(`${themePath}.new`, 'utf8'), "a draft of the reader's own\n")
          assert.deepEqual(changed(applied, snapshot(app)), [])
        }
        let theme = await runSteps(app, getCodeOutput(setup, second).apply.theme, 'y\n')
        assert.equal(theme.status, 0, theme.output)
        let themed = snapshot(app)
        assert.deepEqual(changed(applied, themed), [`${setup.lib}/${presetStyleSheets.theme}`])

        let unanswered = await runSteps(app, getCodeOutput(setup, second).apply.font)
        assert.equal(unanswered.status, 0, unanswered.output)
        assert.deepEqual(
          changed(themed, snapshot(app)),
          presetFontDownloads(setup, second)
            .map(({ path }) => path)
            .sort(),
          'only the files the app lacked',
        )
        let fonts = await runSteps(app, getCodeOutput(setup, second).apply.font, 'y\ny\n')
        assert.equal(fonts.status, 0, fonts.output)
        let fontsChanged = changed(themed, snapshot(app))
        assert.deepEqual(
          fontsChanged,
          [
            ...presetFontDownloads(setup, second).map(({ path }) => path),
            `${setup.lib}/${presetStyleSheets.font}`,
            `${setup.lib}/remixcn/presets/fonts.css`,
          ].sort(),
        )

        linkAndRoute(app, linkSnippet(setup, linkedStyleSheets('full')))
        typecheck(app)
        let shown = await readPage(t, app, presetThemeCss(second))
        assert.match(shown.heading, /^"?Outfit Variable/)
        assert.match(shown.body, /^"?Outfit Variable/)
        assert.ok(shown.loaded.includes('Outfit Variable'), shown.loaded.join(', '))
        assert.equal(shown.primary[0], shown.primary[1])
        assert.equal(shown.radius[0], shown.radius[1])
        assert.equal(shown.radius[0], '0px')
        assert.notEqual(shown.icon, '')
        assert.deepEqual(shown.failures, [])
      },
    )
  })

  for (let form of ['namespaced', 'url'] as const) {
    it(
      `adds Button by its ${form === 'url' ? 'URL' : 'name'} into a fresh app that renders it with the theme`,
      { timeout: 120_000 },
      async (t) => {
        let app = createApp('button', form)
        let [address] = await add(app, form, ['button'])

        checkInstalled(app, await closure([form === 'url' ? address! : `${origin}r/button.json`]))
        mkdirSync(join(app, 'app/actions'), { recursive: true })
        writeFileSync(join(app, 'app/actions/invoice-actions.tsx'), `${buttonSnippet}\n`)
        addRoute(
          app,
          `import { assets } from './assets.ts'
import { Document } from './document.tsx'
import { InvoiceActions } from './actions/invoice-actions.tsx'

const themeHref = await assets.getHref('${themePath}')

export function InstalledPage() {
  return () => (
    <Document title="Invoice" head={<link rel="stylesheet" href={themeHref} />}>
      <main>
        <InvoiceActions />
      </main>
    </Document>
  )
}
`,
        )
        typecheck(app)

        let { page, requested, failures } = await openInstalled(t, app)

        let save = page.getByRole('button', { name: 'Save invoice' })
        await save.waitFor()
        assert.notEqual(
          await save.evaluate((button) => getComputedStyle(button).backgroundColor),
          'rgba(0, 0, 0, 0)',
          'Button has no color: the theme did not load',
        )
        assert.ok(requested.has(themePath), [...requested].join('\n'))
        assert.deepEqual(failures, [])
      },
    )

    it(
      `adds Dialog by its ${form === 'url' ? 'URL' : 'name'} into a fresh app where it opens and closes`,
      { timeout: 120_000 },
      async (t) => {
        let app = createApp('dialog', form)
        let [address] = await add(app, form, ['dialog'])

        let payloads = await closure([form === 'url' ? address! : `${origin}r/dialog.json`])
        assert.deepEqual([...payloads.keys()].sort(), [
          'aria',
          'button',
          'dialog',
          'focus-scope',
          'icons',
          'layer',
          'licenses',
          'modal',
          'portal',
          'styles',
          'theme',
          'top-layer',
        ])
        checkInstalled(app, payloads)
        mkdirSync(join(app, 'app/actions/public'), { recursive: true })
        writeFileSync(
          join(app, 'app/actions/public/edit-invoice.tsx'),
          `import { clientEntry } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '#remixcn/ui/dialog.tsx'

export const EditInvoice = clientEntry(import.meta.url, function EditInvoice() {
  return () => (
    <Dialog>
      <DialogTrigger>Edit invoice</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit invoice</DialogTitle>
          <DialogDescription>Change the due date of INV-0001 for Fixture Co.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose>Cancel</DialogClose>
          <button type="button" mix={button()}>
            Save
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
})
`,
        )
        addRoute(
          app,
          `import { assets } from './assets.ts'
import { Document } from './document.tsx'
import { EditInvoice } from './actions/public/edit-invoice.tsx'

const themeHref = await assets.getHref('${themePath}')

export function InstalledPage() {
  return () => (
    <Document title="Invoice" head={<link rel="stylesheet" href={themeHref} />}>
      <main>
        <EditInvoice />
      </main>
    </Document>
  )
}
`,
        )
        typecheck(app)

        let { page, requested, failures } = await openInstalled(t, app)

        await page.getByRole('button', { name: 'Edit invoice' }).click()
        let dialog = page.getByRole('dialog', { name: 'Edit invoice' })
        await dialog.waitFor()
        assert.notEqual(
          await dialog.evaluate((element) => getComputedStyle(element).backgroundColor),
          'rgba(0, 0, 0, 0)',
          'Dialog has no surface color: the theme did not load',
        )
        await page.getByRole('button', { name: 'Cancel' }).click()
        await dialog.waitFor({ state: 'hidden' })

        for (let file of [themePath, ...filesUnder(app, 'app/ui').filter((path) => /\.tsx?$/.test(path))]) {
          assert.ok(requested.has(file), `${file} was not requested:\n${[...requested].join('\n')}`)
        }
        assert.deepEqual(failures, [])
      },
    )
  }

  for (let form of ['namespaced', 'url'] as const) {
    it(
      `adds every block together by its ${form === 'url' ? 'URL' : 'name'}, beside the app's own files, and renders each`,
      { timeout: 240_000 },
      async (t) => {
        let catalog = JSON.parse(readFileSync(join(root, 'registry/catalog.json'), 'utf8'))
        let blocks: Array<{ name: string; title: string; category: string; files: string[] }> = catalog.blocks.items
        let app = createApp('blocks', form)

        // An app's own files where a block could land: its own sidebar, login and signup forms, as shadcn's blocks name theirs, and its own block.
        let own = {
          'app/ui/public/components/app-sidebar.tsx': 'export const AppSidebar = "the app\'s own"\n',
          'app/ui/public/components/login-form.tsx': 'export const LoginForm = "the app\'s own"\n',
          'app/ui/public/components/signup-form.tsx': 'export const SignupForm = "the app\'s own"\n',
          'app/ui/public/components/blocks/sidebar-99/page.tsx': 'export const Page = "the app\'s own"\n',
        }
        for (let [path, content] of Object.entries(own)) {
          mkdirSync(join(app, dirname(path)), { recursive: true })
          writeFileSync(join(app, path), content)
        }

        let addresses = await add(
          app,
          form,
          blocks.map((block) => block.name),
        )
        for (let [path, content] of Object.entries(own))
          assert.equal(readFileSync(join(app, path), 'utf8'), content, path)

        let payloads = await closure(
          form === 'url' ? addresses : blocks.map((block) => `${origin}r/${block.name}.json`),
        )
        for (let block of blocks) {
          let payload = payloads.get(block.name)
          assert.ok(payload, `${block.name} wasn't installed`)
          assert.deepEqual(
            payload.files.map((file) => [file.path, file.type, file.target]),
            block.files.map((path) => [path, 'registry:component', `@components/${path.slice('registry/'.length)}`]),
          )
          for (let dependency of payload.registryDependencies ?? []) {
            assert.ok(payloads.has(dependency.slice(`${origin}r/`.length, -'.json'.length)), dependency)
          }
        }
        checkInstalled(app, payloads, Object.keys(own))

        // One typecheck, once every block has its route, covers the installed files and the routes alike.
        for (let block of blocks) {
          let id = block.name.replace('-', '')
          // A block with a calendar takes today, so its month stays the same, and a login or signup takes the app's routes, as the site shows.
          let today = /\btoday\?: CivilDate\b/.test(readFileSync(join(root, block.files[0]!), 'utf8'))
          let routes =
            block.category === 'login'
              ? ` action="/login"${block.name === 'login-05' ? '' : ' forgotPasswordHref="/forgot-password"'} signUpHref="/signup"`
              : block.category === 'signup'
                ? ` action="/signup" signInHref="/login"${['signup-01', 'signup-02'].includes(block.name) ? '' : ' termsHref="/terms" privacyHref="/privacy"'}`
                : ''
          addRoute(
            app,
            `import { assets } from './assets.ts'
import { Document } from './document.tsx'
import { Page } from './ui/public/components/blocks/${block.name}/page.tsx'

const themeHref = await assets.getHref('${themePath}')

export function InstalledPage() {
  return () => (
    <Document title="${block.title}" head={<link rel="stylesheet" href={themeHref} />}>
      <Page${today ? ' today="2026-10-08"' : ''}${routes} />
    </Document>
  )
}
`,
            id,
          )
        }
        typecheck(app)

        let { page, failures, visit } = await serveInstalled(t, app)
        await page.setViewportSize({ width: 1280, height: 720 })
        for (let block of blocks) {
          await visit(`/${block.name.replace('-', '')}`, 60_000)
          if (block.category === 'login') {
            let form = page.locator('form[method="post"][action="/login"]')
            assert.ok(await form.getByRole('textbox', { name: 'Email' }).isVisible(), `${block.name} shows its form`)
            assert.ok(await form.getByRole('button', { name: 'Login', exact: true }).isEnabled(), block.name)
          } else if (block.category === 'signup') {
            let form = page.locator('form[method="post"][action="/signup"]')
            assert.ok(await form.getByRole('textbox', { name: 'Email' }).isVisible(), `${block.name} shows its form`)
            assert.ok(await form.getByRole('button', { name: 'Create Account', exact: true }).isEnabled(), block.name)
            assert.equal(await page.getByRole('link', { name: 'Sign in' }).getAttribute('href'), '/login', block.name)
          } else if (block.category === 'dashboard') {
            // The installed dashboard runs its chart's ranges, its table's selection, a keyboard reorder and a row's drawer.
            let chart = page.locator('[data-slot="chart-area-interactive"]')
            await chart.getByRole('group', { name: 'Time range' }).getByRole('button', { name: 'Last 7 days' }).click()
            await chart.locator('[data-slot="chart-table"] tbody tr:nth-child(8)').waitFor({ state: 'detached' })
            assert.equal(await chart.locator('[data-slot="chart-table"] tbody tr').count(), 7, block.name)
            let table = page.getByRole('table', { name: 'Document sections' })
            await table.getByRole('checkbox', { name: 'Select Cover page' }).check()
            await page.getByText('1 of 68 row(s) selected.').waitFor()
            await table.getByRole('button', { name: 'Reorder Cover page' }).press('Space')
            await page.keyboard.press('ArrowDown')
            await page.keyboard.press('Space')
            await page.getByText('Dropped Cover page in row 2 of 10.').waitFor({ state: 'attached' })
            await table.getByRole('button', { name: 'Cover page', exact: true }).click()
            let drawer = page.getByRole('dialog', { name: 'Cover page' })
            await drawer.getByLabel('Header').waitFor()
            await drawer.getByRole('button', { name: 'Done' }).click()
            await drawer.waitFor({ state: 'hidden' })

            // Its sidebar collapses and comes back with the header's trigger, and on a phone opens as a sheet.
            let trigger = page.getByRole('main').getByRole('button', { name: 'Toggle Sidebar' })
            await trigger.click()
            await page.locator('[data-slot="sidebar"][data-state="collapsed"]').waitFor({ state: 'attached' })
            await trigger.click()
            await page.locator('[data-slot="sidebar"][data-state="expanded"]').waitFor({ state: 'attached' })
            await page.setViewportSize({ width: 390, height: 720 })
            await visit(`/${block.name.replace('-', '')}`, 60_000)
            assert.equal(await page.locator('[data-slot="sidebar"]:visible').count(), 0, `${block.name} hides its rail`)
            let range = chart.getByRole('combobox', { name: 'Time range' })
            assert.equal(await range.innerText(), 'Last 7 days', `${block.name} starts on 7 days on a phone`)
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390, block.name)
            await trigger.click()
            let sheet = page.getByRole('dialog')
            await sheet.getByRole('link', { name: 'Lifecycle' }).waitFor()
            await page.keyboard.press('Escape')
            await sheet.waitFor({ state: 'hidden' })
            await page.setViewportSize({ width: 1280, height: 720 })
          } else {
            assert.ok(
              await page.locator('[data-slot="sidebar"]').first().isVisible(),
              `${block.name} shows its sidebar`,
            )
          }
        }
        assert.deepEqual(failures, [])
      },
    )
  }

  it(
    'adds every item of the index but the icon libraries’ into a fresh app that type-checks and renders every example',
    { timeout: 240_000 },
    async (t) => {
      let index = (await fetchPayload(`${origin}r/registry.json`)) as unknown as { items: Array<{ name: string }> }
      // Each icon library's item replaces icons.tsx, as remixcn apply installs it for a preset.
      let names = index.items.map((item) => item.name).filter((name) => !isIconVariant(name))
      let app = createApp('all', 'namespaced')
      await add(app, 'namespaced', names)

      let payloads = await closure(names.map((name) => `${origin}r/${name}.json`))
      assert.deepEqual([...payloads.keys()].sort(), [...names].sort())
      checkInstalled(app, payloads)
      assert.deepEqual(JSON.parse(readFileSync(join(app, 'package.json'), 'utf8')).dependencies, { remix: '3.4.0' })
      for (let upstream of ['react', 'react-dom', 'tailwindcss', '@base-ui/react', 'radix-ui']) {
        assert.equal(existsSync(join(app, 'node_modules', upstream)), false, upstream)
      }
      typecheck(app)

      // The app renders every example: the components' example files, copied in as the app's own code, which
      // import the installed files through the aliases, and the examples recipes and patterns ship themselves.
      let catalog = JSON.parse(readFileSync(join(root, 'registry/catalog.json'), 'utf8'))
      let modules: Array<{ file: string; parts: Array<{ name: string; props: Record<string, unknown> }> }> = []
      let entryModules: string[] = []
      for (let entry of [...catalog.entries, ...catalog.patterns] as CatalogEntry[]) {
        if (!payloads.has(entry.name)) continue
        let source = entry.exampleTarget ?? entry.target
        let file = entry.exampleTarget
          ? `app/ui/public/examples/${posix.basename(source)}`
          : installPath(`@components/${posix.basename(source)}`)
        if (entry.exampleTarget) {
          mkdirSync(join(app, dirname(file)), { recursive: true })
          cpSync(join(root, source), join(app, file))
        }

        let api = readModuleApi(source)
        let prefix = exportPrefix(entry.title)
        let parts = entry.exampleTarget
          ? api.parts.filter((part) => part.name.startsWith(prefix))
          : api.parts.some((part) => part.clientEntry)
            ? api.parts.filter((part) => part.clientEntry)
            : api.parts.filter((part) => part.name.startsWith(prefix))
        assert.ok(parts.length > 0, `${source} has no examples`)
        if (parts.some((part) => part.clientEntry)) entryModules.push(file)

        modules.push({
          file,
          parts: parts.map((part) => {
            let required = part.props.members.filter((member) => !member.optional && member.name !== 'children')
            let props = {
              ...(required.some((member) => member.name === 'action') && { action: '/echo' }),
              ...exampleProps[part.name],
            }
            let missing = required.filter((member) => !(member.name in props)).map((member) => member.name)
            assert.deepEqual(missing, [], `${part.name} needs props: add them to exampleProps`)
            return { name: part.name, props }
          }),
        })
      }

      // WebKit hydrates one page of all 571 examples in over a minute, though a page of 70 takes a few seconds:
      // its work grows faster than the page. So the examples render on pages of about 60 each, a module's together.
      let pages: Array<typeof modules> = [[]]
      for (let module of modules) {
        let current = pages.at(-1)!
        let size = current.reduce((total, { parts }) => total + parts.length, 0)
        if (current.length > 0 && size + module.parts.length > examplesPerPage) pages.push([module])
        else current.push(module)
      }
      pages.forEach((group, number) =>
        addRoute(
          app,
          [
            "import { assets } from './assets.ts'",
            "import { Document } from './document.tsx'",
            ...group.map(({ file }, index) => `import * as example${index} from './${posix.relative('app', file)}'`),
            '',
            `const themeHref = await assets.getHref('${themePath}')`,
            '',
            'export function InstalledPage() {',
            '  return () => (',
            `    <Document title="Examples ${number + 1}" head={<link rel="stylesheet" href={themeHref} />}>`,
            '      <main>',
            ...group.flatMap(({ parts }, index) =>
              parts.map(
                ({ name, props }) =>
                  `        <section aria-label=${JSON.stringify(name)}><example${index}.${name} {...${JSON.stringify(props)}} /></section>`,
              ),
            ),
            '      </main>',
            '    </Document>',
            '  )',
            '}',
            '',
          ].join('\n'),
          `examples-${number + 1}`,
        ),
      )

      // The installed items compile with the fixture's noUncheckedIndexedAccess, as checked above. The examples
      // copied in as the app's own code are written for the workspace's settings, which don't set it.
      let tsconfig = JSON.parse(readFileSync(join(app, 'tsconfig.json'), 'utf8'))
      delete tsconfig.compilerOptions.noUncheckedIndexedAccess
      writeFileSync(join(app, 'tsconfig.json'), JSON.stringify(tsconfig, null, 2))
      typecheck(app)

      let { page, requested, failures, visit } = await serveInstalled(t, app)
      let shown: string[] = []
      for (let number = 1; number <= pages.length; number++) {
        await visit(`/examples-${number}`, 60_000)
        shown.push(
          ...(await page
            .locator('main > section')
            .evaluateAll((sections) => sections.map((section) => section.getAttribute('aria-label')!))),
        )
      }

      assert.deepEqual(
        shown,
        modules.flatMap(({ parts }) => parts.map(({ name }) => name)),
      )
      for (let file of [themePath, ...entryModules]) {
        assert.ok(requested.has(file), `${file} was not requested`)
      }
      assert.deepEqual(failures, [])
    },
  )
})

/** How many examples a page renders at most. */
const examplesPerPage = 60

/** Invented values for the examples whose props have no default. Every required `action` gets /echo. */
const exampleProps: Record<string, Record<string, unknown>> = {
  AttachmentTriggers: { href: '/files/invoice-0001.pdf' },
  ButtonForm: { draftAction: '/echo' },
  ButtonGroupStepper: { label: 'Seats', name: 'seats' },
  CheckboxSelectAll: {
    people: [
      { id: '1', name: 'Ada Example', email: 'ada@example.com', role: 'Owner' },
      { id: '2', name: 'Ben Sample', email: 'ben@example.com', role: 'Member' },
    ],
    selected: ['1'],
  },
  DataTableStates: { status: 'loading' },
  RadioGroupControlled: { initialValue: 'yearly' },
  SwitchControlled: { initiallyOn: true },
  ToggleGroupJoined: { label: 'Text style' },
  ChainOfThoughtPreview: {
    title: 'Checking the invoice',
    steps: [{ id: 'read', label: 'Read INV-0001', status: 'pending' }],
  },
  ReasoningPreview: { text: 'INV-0001 is due in 30 days, so no reminder goes out yet.' },
  PlanPreview: { title: 'Send the reminders', steps: [{ title: 'List late invoices', status: 'done' }] },
}
