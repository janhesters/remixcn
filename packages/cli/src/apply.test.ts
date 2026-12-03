import * as fs from 'node:fs'
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { after, before, describe, it } from 'remix/test'

import { serveRegistry } from '../../../test/static-server.ts'
import { buildRegistryFolder } from './build.ts'
import { run } from './cli.ts'
import type { CliEnvironment } from './cli.ts'
import { defaultPreset, encodePreset } from './preset.ts'
import type { PresetConfig } from './preset.ts'
import { mergePreset, presetStyleSheetFile } from './preset-install.ts'
import { presetFontStack } from './preset-fonts.ts'
import { presetStyleSheet, resolvePreset } from './preset-theme.ts'

const root = fileURLToPath(new URL('../../../', import.meta.url))
const fixture = join(root, 'test/fixtures/registries/installable')
const ui = 'app/ui/public/components/ui'
const lib = 'app/ui/public/lib'

const preset = (choices: Partial<PresetConfig>): PresetConfig => ({ ...defaultPreset, ...choices })
const vega = preset({ style: 'vega', theme: 'blue', chartColor: 'blue', font: 'figtree' })
const nova = preset({ style: 'nova', baseColor: 'stone', theme: 'stone', chartColor: 'stone', font: 'lora' })
const vegaCode = encodePreset(vega)
const novaCode = encodePreset(nova)

let scratch = ''
let registry: Awaited<ReturnType<typeof serveRegistry>>
let plain = ''
let styled = ''

/** Builds the fixture as RemixCN's unstyled registry and as the nova and vega families, where vega's files differ. */
before(async () => {
  scratch = mkdtempSync(join(tmpdir(), 'remixcn-apply-'))
  let out = join(scratch, 'r')
  buildRegistryFolder({ root: fixture, out, remix: '3.3.0' })
  for (let style of ['nova', 'vega']) {
    let folder = join(out, 'styles', style)
    buildRegistryFolder({ root: fixture, out: folder, remix: '3.3.0', url: `https://remixcn.com/r/styles/${style}/` })
    if (style !== 'vega') continue
    for (let [name, marker] of [
      ['button', '// The vega family.\n'],
      ['theme', '/* The vega family. */\n'],
    ]) {
      let path = join(folder, `${name}.json`)
      let item = JSON.parse(readFileSync(path, 'utf8'))
      item.files[0].content += marker
      writeFileSync(path, JSON.stringify(item, null, 2))
    }
  }
  registry = await serveRegistry(out, '/remixcn/r/')
  plain = `${registry.url}{name}.json`
  styled = `${registry.url}styles/{style}/{name}.json`
})

after(async () => {
  await registry?.close()
  rmSync(scratch, { recursive: true, force: true })
})

async function remixcn(argv: string[], environment: Partial<CliEnvironment> = {}) {
  let output = { stdout: '', stderr: '' }
  let code = await run(argv, {
    stdout: (text) => (output.stdout += text),
    stderr: (text) => (output.stderr += text),
    version: '1.2.3',
    cwd: scratch,
    ...environment,
  })
  return { code, ...output }
}

let apps = 0

function createApp(config: Record<string, unknown>) {
  let app = join(scratch, `app-${++apps}`)
  cpSync(join(root, 'test/fixtures/consumer-app'), app, { recursive: true })
  writeFileSync(join(app, 'components.json'), JSON.stringify(config, null, 2))
  return app
}

function snapshot(directory: string) {
  return Object.fromEntries(
    readdirSync(directory, { recursive: true, encoding: 'utf8' })
      .filter((path) => !path.startsWith('node_modules'))
      .sort()
      .map((path) => {
        let full = join(directory, path)
        return [path, statSync(full).isDirectory() ? '<dir>' : readFileSync(full, 'utf8')]
      }),
  )
}

const read = (app: string, path: string) => readFileSync(join(app, path), 'utf8')
const config = (app: string) => JSON.parse(read(app, 'components.json'))
/** An item's first file as the app holds it: Button imports its helper from the lib directory. */
const payload = (path: string, name: string) =>
  (JSON.parse(readFileSync(join(scratch, 'r', path, `${name}.json`), 'utf8')).files[0].content as string).replace(
    "'#remixcn/lib/cx.ts'",
    "'../../lib/cx.ts'",
  )

async function ok(argv: string[], environment?: Partial<CliEnvironment>) {
  let result = await remixcn(argv, environment)
  assert.equal(result.code, 0, result.stderr || result.stdout)
  return result
}

/** An app set up in the vega preset, with Button added. */
async function vegaApp(settings: Record<string, unknown> = {}) {
  let app = createApp({ registries: { '@remixcn': styled }, ...settings })
  await ok(['init', '--preset', vegaCode, '--cwd', app])
  await ok(['add', 'button', '--cwd', app])
  return app
}

describe('remixcn init --preset', () => {
  it('keeps the preset, installs from its style family and writes the preview’s stylesheet', async () => {
    let app = createApp({ registries: { '@remixcn': styled }, iconLibrary: 'mine' })

    let result = await ok(['init', '--preset', vegaCode, '--cwd', app])

    let settings = config(app)
    assert.deepEqual(settings.preset, { code: vegaCode, parts: ['style', 'theme', 'font'] })
    assert.equal(settings.registries['@remixcn'], styled)
    assert.equal(settings.iconLibrary, 'mine')
    assert.equal(read(app, `${lib}/theme.css`), payload('styles/vega', 'theme'))
    assert.equal(read(app, `${lib}/preset.css`), presetStyleSheetFile(mergePreset(undefined, vega)))
    assert.ok(read(app, `${lib}/preset.css`).endsWith(presetStyleSheet(resolvePreset(vega))))
    assert.match(result.stdout, /Link the preset right after the theme/)
    assert.ok(result.stdout.includes(`getHref('${lib}/preset.css')`))
  })

  it('makes later adds install from the same style family', async () => {
    let app = await vegaApp()
    assert.equal(read(app, `${ui}/button.tsx`), payload('styles/vega', 'button'))
    assert.match(read(app, `${ui}/button.tsx`), /The vega family/)
  })

  it('changes nothing when it runs again', async () => {
    let app = await vegaApp()
    let before = snapshot(app)

    let result = await ok(['init', '--preset', vegaCode, '--cwd', app])

    assert.match(result.stdout, /Nothing to change/)
    assert.deepEqual(snapshot(app), before)
  })

  it('writes nothing for an invalid preset, a dry run, a mirror without {style} or another kept preset', async () => {
    let app = createApp({ registries: { '@remixcn': styled } })
    let before = snapshot(app)

    let invalid = await remixcn(['init', '--preset', 'b!', '--cwd', app])
    assert.equal(invalid.code, 2)
    assert.match(invalid.stderr, /isn't a preset code/)

    let dryRun = await ok(['init', '--preset', vegaCode, '--cwd', app, '--dry-run'])
    assert.match(dryRun.stdout, /Dry run: nothing was written/)
    assert.deepEqual(snapshot(app), before)

    let mirror = createApp({ registries: { '@remixcn': plain } })
    let mirrorBefore = snapshot(mirror)
    let oneStyle = await remixcn(['init', '--preset', vegaCode, '--cwd', mirror])
    assert.equal(oneStyle.code, 3)
    assert.match(oneStyle.stderr, /serves one style/)
    assert.deepEqual(snapshot(mirror), mirrorBefore)

    let kept = await vegaApp()
    let keptBefore = snapshot(kept)
    let other = await remixcn(['init', '--preset', novaCode, '--cwd', kept, '--yes'])
    assert.equal(other.code, 7)
    assert.ok(other.stderr.includes(`remixcn apply --preset ${novaCode}`))
    assert.deepEqual(snapshot(kept), keptBefore)
  })
})

describe('remixcn apply', () => {
  it('switches the style family only with --overwrite, then changes nothing on a repeat', async () => {
    let app = await vegaApp()
    let before = snapshot(app)

    let refused = await remixcn(['apply', '--preset', novaCode, '--cwd', app, '--yes'])
    assert.equal(refused.code, 7)
    assert.ok(refused.stderr.includes('--overwrite'))
    assert.deepEqual(snapshot(app), before)

    let switched = await ok(['apply', novaCode, '--cwd', app, '--overwrite'])
    assert.match(switched.stdout, /Overwrote/)
    assert.deepEqual(config(app).preset, { code: novaCode, parts: ['style', 'theme', 'font'] })
    assert.equal(read(app, `${ui}/button.tsx`), payload('styles/nova', 'button'))
    assert.equal(read(app, `${lib}/theme.css`), payload('styles/nova', 'theme'))
    assert.equal(read(app, `${lib}/preset.css`), presetStyleSheetFile(mergePreset(undefined, nova)))

    let after = snapshot(app)
    let repeat = await ok(['apply', '--preset', novaCode, '--cwd', app])
    assert.match(repeat.stdout, /Nothing to change/)
    assert.deepEqual(snapshot(app), after)
  })

  it('takes only the theme, keeping the components, fonts and other settings', async () => {
    let app = await vegaApp({ iconLibrary: 'mine' })
    let button = read(app, `${ui}/button.tsx`)
    let theme = read(app, `${lib}/theme.css`)

    await ok(['apply', '--preset', novaCode, '--only', 'theme', '--cwd', app, '--yes'])

    let settings = config(app)
    let kept = { ...vega, baseColor: nova.baseColor, theme: nova.theme, chartColor: nova.chartColor }
    assert.deepEqual(settings.preset, { code: encodePreset(kept), parts: ['style', 'theme', 'font'] })
    assert.equal(settings.iconLibrary, 'mine')
    assert.equal(settings.registries['@remixcn'], styled)
    assert.equal(read(app, `${ui}/button.tsx`), button)
    assert.equal(read(app, `${lib}/theme.css`), theme)
    let sheet = read(app, `${lib}/preset.css`)
    assert.ok(sheet.includes(`--font-sans: ${presetFontStack(vega.font)};`))
    assert.ok(sheet.includes(`--primary: light-dark(${resolvePreset(kept).tokens.light.primary}`))
  })

  it('takes only the fonts in an app without a preset, which keeps installing unstyled items', async () => {
    let app = createApp({ registries: { '@remixcn': plain } })
    await ok(['init', '--cwd', app])
    let theme = read(app, `${lib}/theme.css`)

    let result = await ok(['apply', '--preset', vegaCode, '--only', 'fonts', '--cwd', app, '--yes'])
    assert.match(result.stdout, /Link the preset right after the theme/)

    let settings = config(app)
    assert.deepEqual(settings.preset.parts, ['font'])
    assert.equal(settings.registries['@remixcn'], plain)
    assert.equal(read(app, `${lib}/theme.css`), theme)
    let sheet = read(app, `${lib}/preset.css`)
    assert.ok(sheet.includes(`--font-sans: ${presetFontStack(vega.font)};`))
    assert.ok(!sheet.includes('--primary'))

    await ok(['add', 'button', '--cwd', app])
    assert.equal(read(app, `${ui}/button.tsx`), payload('', 'button'))
  })

  it('refuses an edited preset.css, and a mirror without {style} for the whole preset', async () => {
    let app = await vegaApp()
    writeFileSync(join(app, lib, 'preset.css'), '/* mine */\n')
    let before = snapshot(app)

    let edited = await remixcn(['apply', '--preset', novaCode, '--only', 'theme', '--cwd', app, '--yes'])
    assert.equal(edited.code, 7)
    assert.ok(edited.stderr.includes(`${lib}/preset.css`))
    assert.deepEqual(snapshot(app), before)

    let mirror = createApp({ registries: { '@remixcn': plain } })
    await ok(['init', '--cwd', mirror])
    let mirrorBefore = snapshot(mirror)
    let oneStyle = await remixcn(['apply', '--preset', vegaCode, '--cwd', mirror])
    assert.equal(oneStyle.code, 3)
    assert.deepEqual(snapshot(mirror), mirrorBefore)
  })

  it('undoes every file when a write fails', async () => {
    let app = await vegaApp()
    let before = snapshot(app)
    let renames = 0
    let failing = {
      ...fs,
      renameSync: (...args: Parameters<typeof fs.renameSync>) => {
        if (++renames === 3) throw new Error('disk full')
        return fs.renameSync(...args)
      },
    } as typeof fs

    let result = await remixcn(['apply', '--preset', novaCode, '--cwd', app, '--overwrite'], { fs: failing })

    assert.equal(result.code, 8, result.stderr)
    assert.deepEqual(snapshot(app), before)
  })

  it('refuses a missing preset, two presets, bad parts and an app remixcn did not set up', async () => {
    let app = await vegaApp()
    for (let argv of [
      ['apply'],
      ['apply', vegaCode, '--preset', novaCode],
      ['apply', vegaCode, '--only', 'style'],
      ['apply', 'nope'],
    ]) {
      let result = await remixcn([...argv, '--cwd', app])
      assert.equal(result.code, 2, argv.join(' '))
    }

    let bare = join(scratch, `app-${++apps}`)
    cpSync(join(root, 'test/fixtures/consumer-app'), bare, { recursive: true })
    let unset = await remixcn(['apply', vegaCode, '--cwd', bare])
    assert.equal(unset.code, 3)
    assert.match(unset.stderr, /Run remixcn init first/)
  })
})

describe('remixcn preset', () => {
  it('prints a preset’s choices, commands and stylesheet, as Get Code shows them', async () => {
    let result = await ok(['preset', vegaCode, '--json'])
    let shown = JSON.parse(result.stdout)

    assert.equal(shown.code, vegaCode)
    assert.deepEqual(shown.config, vega)
    assert.equal(shown.commands.init, `init --preset ${vegaCode}`)
    assert.equal(shown.commands.apply.theme, `apply --preset ${vegaCode} --only theme`)
    assert.equal(shown.stylesheet, presetStyleSheetFile(mergePreset(undefined, vega)))

    let text = await ok(['preset', vegaCode, '--only', 'theme'])
    assert.ok(text.stdout.includes(`remixcn apply --preset ${vegaCode} --only font`))
    assert.ok(!text.stdout.includes('--font-sans'))
  })
})
