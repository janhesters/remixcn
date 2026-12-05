import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { CliError } from './errors.ts'
import { defaultPreset, encodePreset, parsePresetCode } from './preset.ts'
import type { PresetConfig } from './preset.ts'
import { fontStyleSheet, presetFilePath, presetFontFiles } from './preset-files.ts'
import { presetIconLibraries } from './preset-icons.ts'
import {
  checkPresetIcons,
  checkStoredPreset,
  mergePreset,
  parseOnly,
  presetFileChanges,
  presetReplacements,
  presetStyleSheetFile,
  readPresetInput,
  storedPreset,
} from './preset-install.ts'
import { presetFontFace, presetFontStack } from './preset-fonts.ts'
import type { Item } from './resolve.ts'
import { presetCommands, presetStyleSheet, resolvePreset } from './preset-theme.ts'

const root = fileURLToPath(new URL('../../../', import.meta.url))
const preset = (choices: Partial<PresetConfig>): PresetConfig => ({ ...defaultPreset, ...choices })

function failure(run: () => unknown): CliError {
  try {
    run()
  } catch (error) {
    if (error instanceof CliError) return error
    throw error
  }
  throw new Error('expected a CliError')
}

async function rejection(run: () => Promise<unknown>): Promise<CliError> {
  try {
    await run()
  } catch (error) {
    if (error instanceof CliError) return error
    throw error
  }
  throw new Error('expected a CliError')
}

describe('readPresetInput', () => {
  it('reads a code, or the --preset text Create shows', () => {
    let code = encodePreset(preset({ style: 'vega', theme: 'blue' }))
    assert.equal(readPresetInput(code).code, code)
    assert.equal(readPresetInput(`--preset ${code}`).code, code)
  })

  it('refuses a code that does not parse as a usage error', () => {
    let error = failure(() => readPresetInput('z9'))
    assert.equal(error.code, 'USAGE')
    assert.match(error.message, /"z9" isn't a preset code/)
  })
})

describe('parseOnly', () => {
  it('reads theme, font and fonts, in the parts order', () => {
    assert.deepEqual(parseOnly('theme'), ['theme'])
    assert.deepEqual(parseOnly('fonts'), ['font'])
    assert.deepEqual(parseOnly(' font , theme '), ['theme', 'font'])
  })

  it('refuses style, empty and unknown parts', () => {
    for (let value of ['style', '', ',', 'theme,colors']) assert.equal(failure(() => parseOnly(value)).code, 'USAGE')
  })
})

describe('mergePreset', () => {
  let kept = mergePreset(
    undefined,
    preset({ style: 'lyra', iconLibrary: 'phosphor', font: 'jetbrains-mono', theme: 'blue', chartColor: 'blue' }),
  )
  let incoming = preset({
    style: 'maia',
    iconLibrary: 'hugeicons',
    baseColor: 'stone',
    theme: 'rose',
    chartColor: 'emerald',
    radius: 'large',
    menuColor: 'inverted',
    menuAccent: 'bold',
    font: 'figtree',
    fontHeading: 'lora',
  })

  it('takes the whole preset without --only', () => {
    let merged = mergePreset(kept, incoming)
    assert.deepEqual(merged.config, incoming)
    assert.deepEqual(merged.parts, ['style', 'theme', 'font'])
  })

  it('takes only the theme, and keeps the style, icons and fonts', () => {
    let merged = mergePreset(kept, incoming, ['theme'])
    assert.deepEqual(merged.config, {
      ...kept.config,
      baseColor: 'stone',
      theme: 'rose',
      chartColor: 'emerald',
      radius: 'large',
      menuColor: 'inverted',
      menuAccent: 'bold',
    })
    assert.deepEqual(merged.parts, ['style', 'theme', 'font'])
    assert.equal(merged.code, encodePreset(merged.config))
  })

  it('takes only the fonts, and keeps the rest', () => {
    let merged = mergePreset(kept, incoming, ['font'])
    assert.deepEqual(merged.config, { ...kept.config, font: 'figtree', fontHeading: 'lora' })
  })

  it('keeps an app without a preset in its own family, adding only the parts it took', () => {
    let theme = mergePreset(undefined, incoming, ['theme'])
    assert.deepEqual(theme.parts, ['theme'])
    assert.equal(theme.config.style, defaultPreset.style)
    assert.equal(theme.config.font, defaultPreset.font)

    let both = mergePreset(theme, incoming, ['font'])
    assert.deepEqual(both.parts, ['theme', 'font'])
    assert.equal(both.config.theme, 'rose')
    assert.equal(both.config.font, 'figtree')
  })
})

describe('the stored preset', () => {
  it('reads what components.json keeps and lists what it cannot read', () => {
    let code = encodePreset(preset({ style: 'vega' }))
    assert.deepEqual(storedPreset({ preset: { code, parts: ['style', 'theme', 'font'] } })?.config.style, 'vega')
    assert.equal(storedPreset({}), undefined)

    assert.match(checkStoredPreset('b0')[0], /preset must be/)
    assert.match(checkStoredPreset({ code: 'zz', parts: ['theme'] })[0], /preset\.code/)
    assert.match(checkStoredPreset({ code: 'b0', parts: [] })[0], /preset\.parts/)
    assert.match(checkStoredPreset({ code: 'b0', parts: ['theme', 'theme'] })[0], /preset\.parts/)
    assert.match(checkStoredPreset({ code: 'b0', parts: ['icons'] })[0], /preset\.parts/)
    assert.equal(failure(() => storedPreset({ preset: { code: 'b0', parts: ['icons'] } })).code, 'PROJECT')
  })
})

describe('preset.css', () => {
  let config = preset({ theme: 'blue', chartColor: 'blue', font: 'figtree', menuColor: 'inverted-translucent' })
  let resolved = resolvePreset(config)

  it('holds the Create preview’s stylesheet for the whole preset, under its code', () => {
    let file = presetStyleSheetFile(mergePreset(undefined, config))
    let code = encodePreset(config)
    assert.ok(file.startsWith(`/*\n * RemixCN preset ${code}.\n`))
    assert.ok(file.endsWith(presetStyleSheet(resolved)))
  })

  it('holds only the theme for theme only, and only the fonts for fonts only', () => {
    let theme = presetStyleSheetFile(mergePreset(undefined, config, ['theme']))
    assert.ok(theme.includes(`--primary: light-dark(${resolved.tokens.light.primary}`))
    assert.ok(theme.includes('backdrop-filter'))
    assert.ok(!theme.includes('--font-sans'))
    assert.ok(!theme.includes('--font-heading'))
    assert.match(theme, /, theme only\./)

    let font = presetStyleSheetFile(mergePreset(undefined, config, ['font']))
    assert.ok(font.includes(`--font-sans: ${presetFontStack(resolved.fonts.body.value)};`))
    assert.ok(font.includes('font-family: var(--font-heading)'))
    assert.ok(!font.includes('--primary'))
    assert.ok(!font.includes('--radius'))
    assert.ok(!font.includes('color-scheme: dark'))
  })

  it('loads the fonts’ stylesheet only with the fonts', () => {
    let fonts = "@import './remixcn/presets/fonts.css';"
    assert.ok(presetStyleSheetFile(mergePreset(undefined, config)).includes(fonts))
    assert.ok(presetStyleSheetFile(mergePreset(undefined, config, ['font'])).includes(fonts))
    assert.ok(!presetStyleSheetFile(mergePreset(undefined, config, ['theme'])).includes(fonts))
  })
})

describe('presetReplacements', () => {
  it('draws the saved icon library only for a preset with its style', () => {
    let full = mergePreset(undefined, preset({ iconLibrary: 'remixicon' }))
    assert.deepEqual(presetReplacements(full), { icons: 'icons-remixicon' })
    assert.deepEqual(presetReplacements(mergePreset(full, preset({ iconLibrary: 'tabler' }), ['theme'])), {
      icons: 'icons-remixicon',
    })
    assert.equal(presetReplacements(mergePreset(undefined, preset({ iconLibrary: 'tabler' }), ['font'])), undefined)
    assert.equal(presetReplacements(undefined), undefined)
  })
})

describe('checkPresetIcons', () => {
  let tabler = mergePreset(undefined, preset({ iconLibrary: 'tabler' }))
  let icons = readFileSync(join(root, 'registry/lib/icons-tabler.tsx'), 'utf8')
  let notices = presetIconLibraries.tabler.notices.map((path) => ({
    path,
    type: 'registry:file',
    target: `@lib/remixcn/${presetFilePath(path)}`,
    content: readFileSync(join(root, path), 'utf8'),
  }))
  let item = (files: Item['files']): Item => ({
    name: 'icons-tabler',
    type: 'registry:lib',
    registryDependencies: [],
    files,
    source: 'https://remixcn.com/r/icons-tabler.json',
  })
  let iconsFile = {
    path: 'registry/lib/icons-tabler.tsx',
    type: 'registry:lib',
    target: '@lib/icons.tsx',
    content: icons,
  }

  it('takes the library’s icons with every export and its published licenses', () => {
    checkPresetIcons([item([iconsFile, ...notices])], tabler)
  })

  it('refuses a missing icon, a changed drawing, a changed license and a missing license', () => {
    let missing = { ...iconsFile, content: icons.replace('export function ClockIcon(', 'function ClockIcon(') }
    let changed = notices.map((notice) => ({ ...notice, content: `${notice.content}\nMore terms.` }))
    let error = failure(() => checkPresetIcons([item([missing, ...changed])], tabler))
    assert.equal(error.code, 'REGISTRY')
    assert.ok(error.details.some((detail) => detail.includes("icons.tsx doesn't match the drawings RemixCN publishes")))
    assert.ok(error.details.some((detail) => detail.includes("doesn't match the file RemixCN publishes")))

    // Every export and license kept, but one icon drawn as another.
    let check = /export function CheckIcon[\s\S]*?<path d="([^"]+)"/.exec(icons)![1]!
    let minus = /export function MinusIcon[\s\S]*?<path d="([^"]+)"/.exec(icons)![1]!
    let redrawn = { ...iconsFile, content: icons.replace(`d="${check}"`, `d="${minus}"`) }
    assert.notEqual(redrawn.content, icons)
    let swapped = failure(() => checkPresetIcons([item([redrawn, ...notices])], tabler))
    assert.deepEqual(swapped.details, ["icons-tabler's icons.tsx doesn't match the drawings RemixCN publishes"])

    let unlicensed = failure(() => checkPresetIcons([item([iconsFile])], tabler))
    assert.match(unlicensed.details[0]!, /ships no presets\/icons\/tabler\/LICENSE/)
  })
})

describe('presetFileChanges', () => {
  let registries = { '@remixcn': 'https://mirror.test/r/{name}.json' }
  let served = (url: string) => {
    let path = `registry/${url.slice('https://mirror.test/r/'.length)}`
    try {
      return Promise.resolve(new Uint8Array(readFileSync(join(root, path))))
    } catch {
      return Promise.reject(new CliError('REGISTRY', `Nothing at ${url} (404).`))
    }
  }
  let fonts = preset({ font: 'figtree', fontHeading: 'lora' })

  it('downloads the body and heading faces with their licenses beside the registry, and their fonts.css', async () => {
    let changes = await presetFileChanges(mergePreset(undefined, fonts), {
      lib: '/app/lib',
      registries,
      fetchBytes: served,
    })
    let paths = changes.map((change) => change.path)
    for (let font of ['figtree', 'lora'] as const) {
      let face = presetFontFace(font)
      assert.ok(paths.includes(`/app/lib/remixcn/${presetFilePath(face.file)}`))
      assert.ok(paths.includes(`/app/lib/remixcn/${presetFilePath(face.notice)}`))
    }
    assert.equal(changes.at(-1)?.path, '/app/lib/remixcn/presets/fonts.css')
    assert.equal(changes.at(-1)?.content, fontStyleSheet(fonts))
    assert.match(fontStyleSheet(fonts), /url\("\.\/fonts\/figtree\/figtree-latin-wght-normal\.woff2"\)/)
  })

  it('downloads them beside a mirror whose URL keeps a query string, with that query', async () => {
    let urls: string[] = []
    let changes = await presetFileChanges(mergePreset(undefined, fonts), {
      lib: '/app/lib',
      registries: { '@remixcn': 'https://mirror.test/r/{name}.json?version=1' },
      fetchBytes: (url) => {
        urls.push(url)
        return served(url.replace('?version=1', ''))
      },
    })
    assert.equal(changes.length, 5)
    assert.deepEqual(
      urls.sort(),
      presetFontFiles(fonts)
        .map((path) => `https://mirror.test/r/${presetFilePath(path)}?version=1`)
        .sort(),
    )
  })

  it('takes the body’s file for an inherited heading, and nothing without fonts', async () => {
    let inherited = await presetFileChanges(mergePreset(undefined, preset({ font: 'lora', fontHeading: 'inherit' })), {
      lib: '/app/lib',
      registries,
      fetchBytes: served,
    })
    assert.equal(inherited.length, 3)
    assert.equal(fontStyleSheet(preset({ font: 'lora' })).match(/@font-face/g)?.length, 1)

    let theme = await presetFileChanges(mergePreset(undefined, fonts, ['theme']), { lib: '/app/lib', registries })
    assert.deepEqual(theme, [])
  })

  it('refuses a changed or missing file, and a registry URL without {name}.json at its end', async () => {
    let changed = (url: string) =>
      url.endsWith('.woff2') ? Promise.resolve(new Uint8Array([1, 2, 3])) : served(url.replace('lora', 'nope'))
    let error = await rejection(() =>
      presetFileChanges(mergePreset(undefined, fonts), { lib: '/app/lib', registries, fetchBytes: changed }),
    )
    assert.equal(error.code, 'REGISTRY')
    assert.equal(error.details.filter((detail) => detail.includes("doesn't match")).length, 2)
    assert.ok(error.details.some((detail) => detail.includes('Nothing at')))

    let odd = await rejection(() =>
      presetFileChanges(mergePreset(undefined, fonts), {
        lib: '/app/lib',
        registries: { '@remixcn': 'https://mirror.test/r/{name}' },
        fetchBytes: served,
      }),
    )
    assert.equal(odd.code, 'PROJECT')

    let elsewhere = await rejection(() =>
      presetFileChanges(mergePreset(undefined, fonts), {
        lib: '/app/lib',
        registries: { '@remixcn': 'https://mirror.test/r/item.json?name={name}' },
        fetchBytes: served,
      }),
    )
    assert.equal(elsewhere.code, 'PROJECT')
  })
})

describe('presetCommands', () => {
  it('gives the commands Get Code shows, each for a code the parser reads', () => {
    let code = encodePreset(preset({ style: 'luma' }))
    assert.ok(parsePresetCode(code).ok)
    assert.deepEqual(presetCommands(code), {
      init: `init --preset ${code}`,
      apply: {
        full: `apply --preset ${code}`,
        theme: `apply --preset ${code} --only theme`,
        font: `apply --preset ${code} --only font`,
      },
    })
  })
})
