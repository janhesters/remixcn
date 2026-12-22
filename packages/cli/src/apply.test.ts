import * as fs from 'node:fs'
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { after, before, describe, it } from 'remix/test'

import { readRegistryManifest } from '../../../scripts/registry-manifest.ts'
import { serveRegistry } from '../../../test/static-server.ts'
import { buildRegistryFolder } from './build.ts'
import { run } from './cli.ts'
import type { CliEnvironment } from './cli.ts'
import { defaultPreset, encodePreset, styleOptions } from './preset.ts'
import type { PresetConfig } from './preset.ts'
import { fontStyleSheet, presetFilePath } from './preset-files.ts'
import { presetFontFace, presetFontStack } from './preset-fonts.ts'
import { presetIconLibraries } from './preset-icons.ts'
import { mergePreset, presetStyleSheetFile } from './preset-install.ts'
import { presetStyleSheet, resolvePreset } from './preset-theme.ts'

const root = fileURLToPath(new URL('../../../', import.meta.url))
const ui = 'app/ui/public/components/ui'
const lib = 'app/ui/public/lib'

const preset = (choices: Partial<PresetConfig>): PresetConfig => ({ ...defaultPreset, ...choices })
const vega = preset({
  style: 'vega',
  theme: 'blue',
  chartColor: 'blue',
  iconLibrary: 'tabler',
  font: 'figtree',
  fontHeading: 'lora',
})
const nova = preset({
  style: 'nova',
  baseColor: 'stone',
  theme: 'stone',
  chartColor: 'stone',
  iconLibrary: 'phosphor',
  font: 'inter',
})
const vegaCode = encodePreset(vega)
const novaCode = encodePreset(nova)

let scratch = ''
let registry: Awaited<ReturnType<typeof serveRegistry>>
let mirror: Awaited<ReturnType<typeof serveRegistry>>
let broken: Awaited<ReturnType<typeof serveRegistry>>
let queried: Awaited<ReturnType<typeof serveRegistry>>
let plain = ''

/**
 * Builds RemixCN's own registry from its item files, with its preset font
 * files, and serves it as remixcn.com does, as a mirror whose URL names the
 * style, as a mirror of its own for a URL with a query string, and as a copy
 * where one font file was changed and one license is missing.
 */
before(async () => {
  scratch = mkdtempSync(join(tmpdir(), 'remixcn-apply-'))
  let out = join(scratch, 'r')
  buildRegistryFolder({ root, out, remix: '3.5.0', readInput: readRegistryManifest })
  registry = await serveRegistry(out, '/remixcn/r/')
  plain = `${registry.url}{name}.json`
  mirror = await serveRegistry(out, `/mirror/${vega.style}/`)
  queried = await serveRegistry(out, '/queried/r/')

  let changed = join(scratch, 'broken')
  cpSync(out, changed, { recursive: true })
  let figtree = join(changed, presetFilePath(presetFontFace('figtree').file))
  let bytes = readFileSync(figtree)
  bytes[100] = (bytes[100]! + 1) % 256
  writeFileSync(figtree, bytes)
  rmSync(join(changed, presetFilePath(presetFontFace('lora').notice)))
  broken = await serveRegistry(changed, '/broken/r/')
})

after(async () => {
  await Promise.all([registry?.close(), mirror?.close(), queried?.close(), broken?.close()])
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
        return [path, statSync(full).isDirectory() ? '<dir>' : readFileSync(full).toString('base64')]
      }),
  )
}

const read = (app: string, path: string) => readFileSync(join(app, path), 'utf8')
const exists = (app: string, path: string) => fs.existsSync(join(app, path))
const config = (app: string) => JSON.parse(read(app, 'components.json'))
/** The file an item installs at `target`, as the registry serves it. */
const payload = (name: string, target: string) =>
  JSON.parse(readFileSync(join(scratch, 'r', `${name}.json`), 'utf8')).files.find(
    (file: { target: string }) => file.target === target,
  ).content as string

/** Checks that the app holds the font files and licenses a preset loads, as RemixCN publishes them, and its fonts.css. */
function assertFonts(app: string, config: PresetConfig, fonts: PresetConfig['font'][]) {
  for (let font of fonts) {
    let face = presetFontFace(font)
    for (let path of [face.file, face.notice]) {
      assert.ok(
        readFileSync(join(app, lib, 'remixcn', presetFilePath(path))).equals(readFileSync(join(root, path))),
        path,
      )
    }
  }
  assert.equal(read(app, `${lib}/remixcn/presets/fonts.css`), fontStyleSheet(config))
}

async function ok(argv: string[], environment?: Partial<CliEnvironment>) {
  let result = await remixcn(argv, environment)
  assert.equal(result.code, 0, result.stderr || result.stdout)
  return result
}

/** An app set up in the vega preset, with Field added. */
async function vegaApp(settings: Record<string, unknown> = {}) {
  let app = createApp({ registries: { '@remixcn': plain }, ...settings })
  await ok(['init', '--preset', vegaCode, '--cwd', app])
  await ok(['add', 'field', '--cwd', app])
  return app
}

describe('remixcn init --preset', () => {
  it('keeps the preset and writes the preview’s stylesheet, its fonts and their licenses', async () => {
    let app = createApp({ registries: { '@remixcn': plain }, iconLibrary: 'mine' })

    let result = await ok(['init', '--preset', vegaCode, '--cwd', app])

    let settings = config(app)
    assert.deepEqual(settings.preset, { code: vegaCode, parts: ['style', 'theme', 'font'] })
    assert.equal(settings.registries['@remixcn'], plain)
    assert.equal(settings.iconLibrary, 'mine')
    let sheet = read(app, `${lib}/preset.css`)
    assert.equal(sheet, presetStyleSheetFile(mergePreset(undefined, vega)))
    assert.ok(sheet.includes("@import './remixcn/presets/fonts.css';"))
    assert.ok(sheet.endsWith(presetStyleSheet(resolvePreset(vega))))
    assertFonts(app, vega, ['figtree', 'lora'])
    assert.match(read(app, `${lib}/remixcn/presets/fonts.css`), /font-family: "Figtree Variable"/)
    assert.match(result.stdout, /Link the preset right after the theme/)
    assert.ok(result.stdout.includes(`getHref('${lib}/preset.css')`))
    assert.ok(result.stdout.includes("files: { extensions: ['.woff2'] }"))
  })

  it('makes later adds draw the preset’s icon library, with its licenses', async () => {
    let app = await vegaApp()

    assert.equal(read(app, `${lib}/icons.tsx`), payload('icons-tabler', '@lib/icons.tsx'))
    assert.match(read(app, `${lib}/icons.tsx`), /Icons \(Tabler Icons\)/)
    for (let notice of presetIconLibraries.tabler.notices)
      assert.equal(read(app, `${lib}/remixcn/${presetFilePath(notice)}`), readFileSync(join(root, notice), 'utf8'))
    assert.ok(!exists(app, `${lib}/remixcn/presets/icons/lucide`))
  })

  it('installs the same components for every style, and loads an inherited heading from the body’s file', async () => {
    let installed = new Set<string>()
    for (let { value: style } of styleOptions) {
      let chosen = preset({ style, iconLibrary: 'hugeicons', font: 'outfit', fontHeading: 'inherit' })
      let app = createApp({ registries: { '@remixcn': plain } })
      await ok(['init', '--preset', encodePreset(chosen), '--cwd', app])
      await ok(['add', 'field', '--cwd', app])

      assert.equal(config(app).preset.code, encodePreset(chosen))
      assertFonts(app, chosen, ['outfit'])
      assert.equal(readdirSync(join(app, lib, 'remixcn/presets/fonts')).join(), 'outfit')
      installed.add(
        JSON.stringify([`${ui}/field.tsx`, `${lib}/icons.tsx`, `${lib}/styles.ts`].map((path) => read(app, path))),
      )
    }
    assert.equal(installed.size, 1)
  })

  it('installs from a mirror whose URL names the style, fonts included', async () => {
    let app = createApp({
      registries: { '@remixcn': `${mirror.url.replace(`/${vega.style}/`, '/{style}/')}{name}.json` },
    })

    await ok(['init', '--preset', vegaCode, '--cwd', app])
    await ok(['add', 'field', '--cwd', app])

    assert.match(config(app).registries['@remixcn'], /\/mirror\/\{style\}\/\{name\}\.json$/)
    assert.equal(read(app, `${lib}/icons.tsx`), payload('icons-tabler', '@lib/icons.tsx'))
    assertFonts(app, vega, ['figtree', 'lora'])
  })

  it('installs from a mirror whose URL keeps a query string, fonts included', async () => {
    let app = createApp({ registries: { '@remixcn': `${queried.url}{name}.json?version=1` } })

    await ok(['init', '--preset', vegaCode, '--cwd', app])
    await ok(['add', 'field', '--cwd', app])
    await ok(['apply', '--preset', novaCode, '--cwd', app, '--overwrite'])

    assert.equal(read(app, `${lib}/icons.tsx`), payload('icons-phosphor', '@lib/icons.tsx'))
    assertFonts(app, nova, ['inter'])
    let received = queried.requests.map((request) => new URL(request, 'http://localhost'))
    for (let path of [
      '/queried/r/field.json',
      '/queried/r/icons-phosphor.json',
      '/queried/r/presets/fonts/inter/LICENSE',
    ])
      assert.ok(
        received.some((url) => url.pathname === path),
        `${path} wasn't requested: ${queried.requests.join(', ')}`,
      )
    assert.deepEqual(
      queried.requests.filter((request) => !request.endsWith('?version=1')),
      [],
      'every request keeps the query string',
    )
  })

  it('keeps drawing the saved icon library when init runs again without --preset', async () => {
    let app = await vegaApp()

    await ok(['init', 'field', 'select', '--cwd', app, '--yes'])

    assert.deepEqual(config(app).preset, { code: vegaCode, parts: ['style', 'theme', 'font'] })
    assert.equal(read(app, `${lib}/icons.tsx`), payload('icons-tabler', '@lib/icons.tsx'))
    assert.ok(exists(app, `${ui}/select.tsx`))
  })

  it('changes nothing when it runs again', async () => {
    let app = await vegaApp()
    let before = snapshot(app)

    let result = await ok(['init', '--preset', vegaCode, '--cwd', app])

    assert.match(result.stdout, /Nothing to change/)
    assert.deepEqual(snapshot(app), before)
  })

  it('writes nothing for an invalid preset, a dry run, a font file that changed or went missing, or another kept preset', async () => {
    let app = createApp({ registries: { '@remixcn': plain } })
    let before = snapshot(app)

    let invalid = await remixcn(['init', '--preset', 'b!', '--cwd', app])
    assert.equal(invalid.code, 2)
    assert.match(invalid.stderr, /isn't a preset code/)

    let dryRun = await ok(['init', '--preset', vegaCode, '--cwd', app, '--dry-run'])
    assert.match(dryRun.stdout, /Dry run: nothing was written/)
    assert.ok(dryRun.stdout.includes('figtree-latin-wght-normal.woff2'))
    assert.deepEqual(snapshot(app), before)

    let tampered = createApp({ registries: { '@remixcn': `${broken.url}{name}.json` } })
    let tamperedBefore = snapshot(tampered)
    let refused = await remixcn(['init', '--preset', vegaCode, '--cwd', tampered])
    assert.equal(refused.code, 5)
    assert.match(refused.stderr, /fonts can't be installed/)
    assert.match(refused.stderr, /figtree-latin-wght-normal\.woff2 doesn't match the file RemixCN publishes/)
    assert.match(refused.stderr, /Nothing at .*lora\/LICENSE/)
    assert.deepEqual(snapshot(tampered), tamperedBefore)

    let kept = await vegaApp()
    let keptBefore = snapshot(kept)
    let other = await remixcn(['init', '--preset', novaCode, '--cwd', kept, '--yes'])
    assert.equal(other.code, 7)
    assert.ok(other.stderr.includes(`remixcn apply --preset ${novaCode}`))
    assert.deepEqual(snapshot(kept), keptBefore)
  })

  it('keeps the system fonts and RemixCN’s icons without a preset', async () => {
    let app = createApp({ registries: { '@remixcn': plain } })
    await ok(['init', '--cwd', app])
    await ok(['add', 'field', '--cwd', app])

    assert.ok(!exists(app, `${lib}/preset.css`))
    assert.ok(!exists(app, `${lib}/remixcn/presets`))
    assert.equal(read(app, `${lib}/icons.tsx`), payload('icons', '@lib/icons.tsx'))
  })
})

describe('remixcn apply', () => {
  it('moves the icons to another library only with --overwrite, then changes nothing on a repeat', async () => {
    let app = await vegaApp()
    let field = read(app, `${ui}/field.tsx`)
    let before = snapshot(app)

    let refused = await remixcn(['apply', '--preset', novaCode, '--cwd', app, '--yes'])
    assert.equal(refused.code, 7)
    assert.ok(refused.stderr.includes(`${lib}/icons.tsx`))
    assert.ok(refused.stderr.includes('--overwrite'))
    assert.deepEqual(snapshot(app), before)

    let switched = await ok(['apply', novaCode, '--cwd', app, '--overwrite'])
    assert.match(switched.stdout, /Overwrote/)
    assert.deepEqual(config(app).preset, { code: novaCode, parts: ['style', 'theme', 'font'] })
    assert.equal(read(app, `${lib}/icons.tsx`), payload('icons-phosphor', '@lib/icons.tsx'))
    assert.equal(read(app, `${ui}/field.tsx`), field)
    assert.equal(read(app, `${lib}/preset.css`), presetStyleSheetFile(mergePreset(undefined, nova)))
    assertFonts(app, nova, ['inter'])

    let after = snapshot(app)
    let repeat = await ok(['apply', '--preset', novaCode, '--cwd', app])
    assert.match(repeat.stdout, /Nothing to change/)
    assert.deepEqual(snapshot(app), after)
  })

  it('takes only the theme, keeping the icons, fonts, their files and other settings', async () => {
    let app = await vegaApp({ iconLibrary: 'mine' })
    let icons = read(app, `${lib}/icons.tsx`)
    let fonts = snapshot(join(app, lib, 'remixcn'))

    await ok(['apply', '--preset', novaCode, '--only', 'theme', '--cwd', app, '--yes'])

    let settings = config(app)
    let kept = { ...vega, baseColor: nova.baseColor, theme: nova.theme, chartColor: nova.chartColor }
    assert.deepEqual(settings.preset, { code: encodePreset(kept), parts: ['style', 'theme', 'font'] })
    assert.equal(settings.iconLibrary, 'mine')
    assert.equal(read(app, `${lib}/icons.tsx`), icons)
    assert.deepEqual(snapshot(join(app, lib, 'remixcn')), fonts)
    let sheet = read(app, `${lib}/preset.css`)
    assert.ok(sheet.includes(`--font-sans: ${presetFontStack(vega.font)};`))
    assert.ok(sheet.includes(`--primary: light-dark(${resolvePreset(kept).tokens.light.primary}`))

    await ok(['add', 'select', '--cwd', app])
    assert.equal(read(app, `${lib}/icons.tsx`), icons)
  })

  it('takes only the theme without the registry, and keeps an edited fonts.css', async () => {
    let app = await vegaApp()
    writeFileSync(join(app, lib, 'remixcn/presets/fonts.css'), '/* the app’s own faces */\n')
    let offline = { ...config(app), registries: { '@remixcn': 'http://127.0.0.1:9/r/{name}.json' } }
    writeFileSync(join(app, 'components.json'), JSON.stringify(offline, null, 2))
    let fonts = snapshot(join(app, lib, 'remixcn'))

    await ok(['apply', '--preset', novaCode, '--only', 'theme', '--cwd', app, '--overwrite'])

    assert.deepEqual(snapshot(join(app, lib, 'remixcn')), fonts)
    assert.equal(read(app, `${lib}/remixcn/presets/fonts.css`), '/* the app’s own faces */\n')
    assert.ok(read(app, `${lib}/preset.css`).includes("@import './remixcn/presets/fonts.css';"))
  })

  it('takes a whole preset in an app whose mirror names {style} before it has a style', async () => {
    let app = createApp({ registries: { '@remixcn': plain } })
    await ok(['init', '--cwd', app])
    let styled = `${mirror.url.replace(`/${vega.style}/`, '/{style}/')}{name}.json`
    writeFileSync(join(app, 'components.json'), JSON.stringify({ ...config(app), registries: { '@remixcn': styled } }))

    await ok(['apply', '--preset', vegaCode, '--cwd', app])
    await ok(['add', 'field', '--cwd', app])

    assert.equal(config(app).registries['@remixcn'], styled)
    assert.equal(read(app, `${lib}/icons.tsx`), payload('icons-tabler', '@lib/icons.tsx'))
    assertFonts(app, vega, ['figtree', 'lora'])
  })

  it('takes only the fonts in an app without a preset, which keeps RemixCN’s icons', async () => {
    let app = createApp({ registries: { '@remixcn': plain } })
    await ok(['init', '--cwd', app])
    await ok(['add', 'field', '--cwd', app])
    let icons = read(app, `${lib}/icons.tsx`)

    let result = await ok(['apply', '--preset', vegaCode, '--only', 'fonts', '--cwd', app, '--yes'])
    assert.match(result.stdout, /Link the preset right after the theme/)
    assert.ok(result.stdout.includes("files: { extensions: ['.woff2'] }"))

    assert.deepEqual(config(app).preset.parts, ['font'])
    let sheet = read(app, `${lib}/preset.css`)
    assert.ok(sheet.includes(`--font-sans: ${presetFontStack(vega.font)};`))
    assert.ok(!sheet.includes('--primary'))
    assertFonts(app, vega, ['figtree', 'lora'])
    assert.equal(read(app, `${lib}/icons.tsx`), icons)

    await ok(['add', 'select', '--cwd', app])
    assert.equal(read(app, `${lib}/icons.tsx`), payload('icons', '@lib/icons.tsx'))
  })

  it('replaces the fonts.css it wrote without asking, and asks before it replaces an edited one', async () => {
    let app = await vegaApp()
    let icons = read(app, `${lib}/icons.tsx`)

    await ok(['apply', '--preset', novaCode, '--only', 'font', '--cwd', app, '--yes'])

    let fonts = { ...vega, font: nova.font, fontHeading: nova.fontHeading }
    assert.deepEqual(config(app).preset, { code: encodePreset(fonts), parts: ['style', 'theme', 'font'] })
    assertFonts(app, fonts, ['inter'])
    assert.equal(read(app, `${lib}/icons.tsx`), icons)

    writeFileSync(join(app, lib, 'remixcn/presets/fonts.css'), '/* the app’s own faces */\n')
    let before = snapshot(app)
    let edited = await remixcn(['apply', '--preset', vegaCode, '--only', 'font', '--cwd', app, '--yes'])
    assert.equal(edited.code, 7)
    assert.ok(edited.stderr.includes(`${lib}/remixcn/presets/fonts.css`))
    assert.deepEqual(snapshot(app), before)
  })

  let earlierSheets = [
    {
      when: 'before its tokens moved into the base layer',
      fixture: 'preset-before-layers.css',
      config: preset({ ...vega, menuColor: 'inverted-translucent' }),
    },
    {
      when: 'before its link text had to read on card footers',
      fixture: 'preset-before-footers.css',
      config: preset({ baseColor: 'taupe', theme: 'yellow', chartColor: 'yellow', menuAccent: 'bold' }),
    },
  ]
  for (let { when, fixture, config } of earlierSheets) {
    it(`replaces the preset.css an earlier remixcn wrote, ${when}, and asks about an edited one`, async () => {
      let code = encodePreset(config)
      let earlier = readFileSync(join(root, 'test/fixtures/presets', fixture), 'utf8')
      let upgraded = async () => {
        let app = createApp({ registries: { '@remixcn': plain } })
        await ok(['init', '--preset', code, '--cwd', app])
        await ok(['add', 'field', '--cwd', app])
        writeFileSync(join(app, lib, 'preset.css'), earlier)
        return app
      }

      let current = presetStyleSheetFile(mergePreset(undefined, config))
      assert.notEqual(earlier, current)
      let again = await upgraded()
      await ok(['init', '--preset', code, '--cwd', again, '--yes'])
      assert.equal(read(again, `${lib}/preset.css`), current)

      let theme = await upgraded()
      await ok(['apply', '--preset', novaCode, '--only', 'theme', '--cwd', theme, '--yes'])
      assert.ok(read(theme, `${lib}/preset.css`).includes('@layer base {\n  :root {'))

      let fonts = await upgraded()
      await ok(['apply', '--preset', novaCode, '--only', 'font', '--cwd', fonts, '--yes'])
      assertFonts(fonts, { ...config, font: nova.font, fontHeading: nova.fontHeading }, ['inter'])

      let edited = await upgraded()
      writeFileSync(join(edited, lib, 'preset.css'), `${earlier}/* mine */\n`)
      let before = snapshot(edited)
      for (let argv of [
        ['init', '--preset', code],
        ['apply', '--preset', novaCode, '--only', 'theme'],
      ]) {
        let refused = await remixcn([...argv, '--cwd', edited, '--yes'])
        assert.equal(refused.code, 7, argv.join(' '))
        assert.ok(refused.stderr.includes(`${lib}/preset.css`))
      }
      assert.deepEqual(snapshot(edited), before)
    })
  }

  it('takes only the theme in an app without a preset, without fonts', async () => {
    let app = createApp({ registries: { '@remixcn': plain } })
    await ok(['init', '--cwd', app])

    let result = await ok(['apply', '--preset', vegaCode, '--only', 'theme', '--cwd', app, '--yes'])

    assert.ok(!result.stdout.includes('.woff2'))
    assert.ok(!read(app, `${lib}/preset.css`).includes('@import'))
    assert.ok(!exists(app, `${lib}/remixcn/presets`))
  })

  it('refuses an edited preset.css', async () => {
    let app = await vegaApp()
    writeFileSync(join(app, lib, 'preset.css'), '/* mine */\n')
    let before = snapshot(app)

    let edited = await remixcn(['apply', '--preset', novaCode, '--only', 'theme', '--cwd', app, '--yes'])
    assert.equal(edited.code, 7)
    assert.ok(edited.stderr.includes(`${lib}/preset.css`))
    assert.deepEqual(snapshot(app), before)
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

describe('remixcn add --all', () => {
  it('installs the icons the app draws, not every library’s', async () => {
    let app = createApp({ registries: { '@remixcn': plain } })
    await ok(['init', '--preset', vegaCode, '--cwd', app])

    let result = await ok(['add', '--all', '--cwd', app, '--dry-run', '--json'])

    let items: string[] = JSON.parse(result.stdout).items
    assert.ok(items.includes('icons-tabler'))
    assert.deepEqual(
      items.filter((name) => name.startsWith('icons')),
      ['icons-tabler'],
    )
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
