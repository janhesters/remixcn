import { spawnSync } from 'node:child_process'
import { posix } from 'node:path'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { defaultPreset, updatePreset } from '../../../../packages/cli/src/preset.ts'
import { resolvePreset } from '../../../../packages/cli/src/preset-theme.ts'
import { presetStyleSheet } from './create-state.ts'
import {
  applyModes,
  fontFacesCss,
  getCodeOutput,
  joinSteps,
  linkSnippet,
  linkedStyleSheets,
  newAppSteps,
  packageManagers,
  presetFontDownloads,
  presetFontsCss,
  presetThemeCss,
} from './create-get-code.ts'
import type { GetCodeSetup } from './create-get-code.ts'

const setup: GetCodeSetup = {
  remixVersion: '3.3.0',
  lib: 'app/ui/public/lib',
  registry: 'https://registry.example.com/r/',
  setup: ['echo components.json', "cat > a.json <<'EOF'\n{}\nEOF"],
  shadcn: 'shadcn@latest',
  guide: '/docs/installation/',
}

function preset(changes: Record<string, string>) {
  let applied = updatePreset(defaultPreset, changes)
  assert.ok(applied.ok)
  return applied.config
}

const violet = () => preset({ theme: 'violet', iconLibrary: 'tabler', font: 'figtree', fontHeading: 'dm-sans' })

/** The commands a list runs, without the heredocs' text. */
const commandsOf = (code: string) =>
  code
    .replace(/<<'EOF'( &&)?\n[\s\S]*?\nEOF/g, "<<'EOF'$1")
    .split('\n')
    .map((line) => line.replace(/ &&$/, ''))

/** What a heredoc in the list writes to `path`. */
function written(code: string, path: string) {
  let match = new RegExp(`cat > ${path.replaceAll('.', '\\.')} <<'EOF'(?: &&)?\\n([\\s\\S]*?)\\nEOF`).exec(code)
  assert.ok(match, `nothing writes ${path}`)
  return `${match[1]}\n`
}

describe('Get Code’s output', () => {
  it('joins its steps into one list a shell reads whole and stops at the first failure', () => {
    let code = joinSteps(['echo one', "cat > a.txt <<'EOF'\nline\nEOF", 'echo two'])
    assert.equal(code, "echo one &&\ncat > a.txt <<'EOF' &&\nline\nEOF\necho two")

    let config = violet()
    let output = getCodeOutput(setup, config)
    for (let code of [...output.newProject.map((command) => command.code), ...Object.values(output.apply)]) {
      let parsed = spawnSync('sh', ['-n'], { input: code, encoding: 'utf8' })
      assert.equal(parsed.status, 0, parsed.stderr)
    }
  })

  it('starts a new Remix app in every package manager with its own runner and install, then sets it up with the preset', () => {
    let config = violet()
    let { newProject } = getCodeOutput(setup, config)

    assert.deepEqual(
      newProject.map((command) => command.id),
      packageManagers.map((manager) => manager.id),
    )
    for (let [index, { run, install }] of packageManagers.entries()) {
      let commands = commandsOf(newProject[index]!.code)
      assert.deepEqual(commands.slice(0, 3), [`${run} remix@3.3.0 new my-app`, 'cd my-app', install])
      assert.deepEqual(commands.slice(3, 5), ['echo components.json', "cat > a.json <<'EOF'"])
      assert.equal(commands[5], `${run} shadcn@latest add @remixcn/icons-tabler @remixcn/theme`)
      assert.equal(newProject[index]!.code.endsWith(joinSteps(newAppSteps(setup, config, run).slice(-1))), true)
    }
  })

  it('applies the full preset, its theme or its fonts to an existing app, each part only touching its own files', () => {
    let config = violet()
    let { apply } = getCodeOutput(setup, config)
    let lib = setup.lib
    let fonts = [
      `curl --create-dirs -fsSLo ${lib}/remixcn/presets/fonts/figtree/figtree-latin-wght-normal.woff2 https://registry.example.com/r/presets/fonts/figtree/figtree-latin-wght-normal.woff2`,
      `curl --create-dirs -fsSLo ${lib}/remixcn/presets/fonts/figtree/LICENSE https://registry.example.com/r/presets/fonts/figtree/LICENSE`,
      `curl --create-dirs -fsSLo ${lib}/remixcn/presets/fonts/dm-sans/dm-sans-latin-wght-normal.woff2 https://registry.example.com/r/presets/fonts/dm-sans/dm-sans-latin-wght-normal.woff2`,
      `curl --create-dirs -fsSLo ${lib}/remixcn/presets/fonts/dm-sans/LICENSE https://registry.example.com/r/presets/fonts/dm-sans/LICENSE`,
      `cat > ${lib}/remixcn/presets/fonts.css <<'EOF'`,
      `cat > ${lib}/preset-fonts.css <<'EOF'`,
    ]
    let theme = [`cat > ${lib}/preset-theme.css <<'EOF'`]

    assert.deepEqual(commandsOf(apply.full), ['npx shadcn@latest add @remixcn/icons-tabler', ...fonts, ...theme])
    assert.deepEqual(commandsOf(apply.theme), theme)
    assert.deepEqual(commandsOf(apply.font), fonts)

    assert.equal(written(apply.theme, `${lib}/preset-theme.css`), presetThemeCss(config))
    assert.equal(written(apply.font, `${lib}/preset-fonts.css`), presetFontsCss(config))
    assert.equal(written(apply.font, `${lib}/remixcn/presets/fonts.css`), fontFacesCss(config))
    assert.deepEqual(
      applyModes.map((mode) => mode.title),
      ['Full preset', 'Theme only', 'Fonts only'],
    )
  })

  it("splits the preview frame's stylesheet into the theme's part and the fonts' part", () => {
    let config = violet()
    let resolved = resolvePreset(config)
    assert.ok(presetThemeCss(config).endsWith(presetStyleSheet(resolved, ['theme'])))
    assert.ok(presetFontsCss(config).endsWith(presetStyleSheet(resolved, ['font'])))
    assert.ok(presetFontsCss(config).includes("@import './remixcn/presets/fonts.css';"))
    assert.equal(presetThemeCss(config).includes('--font-'), false)
    assert.equal(presetFontsCss(config).includes('--primary'), false)
  })

  it('loads each font from the file it downloads, beside the stylesheet that names it', () => {
    let config = violet()
    let downloaded = new Set(presetFontDownloads(setup, config).map(({ path }) => path))
    let urls = [...fontFacesCss(config).matchAll(/url\("([^"]+)"\)/g)].map((match) => match[1]!)

    assert.equal(urls.length, 2)
    for (let url of urls) assert.ok(downloaded.has(posix.join(setup.lib, 'remixcn/presets', url)), url)
  })

  it('downloads only the body font when the heading takes it', () => {
    let downloads = presetFontDownloads(setup, preset({ font: 'outfit', fontHeading: 'inherit' }))
    assert.deepEqual(
      downloads.map(({ path }) => path),
      [
        `${setup.lib}/remixcn/presets/fonts/outfit/outfit-latin-wght-normal.woff2`,
        `${setup.lib}/remixcn/presets/fonts/outfit/LICENSE`,
      ],
    )
  })

  it('links the stylesheets a mode wrote, and lets the asset server serve font files only with the fonts', () => {
    assert.deepEqual(linkedStyleSheets('full'), ['preset-theme.css', 'preset-fonts.css'])
    assert.deepEqual(linkedStyleSheets('theme'), ['preset-theme.css'])
    assert.deepEqual(linkedStyleSheets('font'), ['preset-fonts.css'])

    let themeOnly = linkSnippet(setup, linkedStyleSheets('theme'))
    assert.ok(
      themeOnly.includes("export const presetThemeHref = await assets.getHref('app/ui/public/lib/preset-theme.css')"),
    )
    assert.ok(themeOnly.includes('<link rel="stylesheet" href={presetThemeHref} />'))
    assert.equal(themeOnly.includes('woff2'), false)
    assert.equal(themeOnly.includes('themeHref'), false)

    let fresh = linkSnippet(setup, linkedStyleSheets('full'), true)
    assert.ok(fresh.includes("files: { extensions: ['.woff2'] },"))
    assert.deepEqual(
      [...fresh.matchAll(/href=\{(\w+)\}/g)].map((match) => match[1]),
      ['themeHref', 'presetThemeHref', 'presetFontsHref'],
    )
  })

  it('gives the theme CSS the preview frame applies for the same preset', () => {
    let config = violet()
    let { theme } = getCodeOutput(setup, config)
    assert.equal(theme, presetStyleSheet(resolvePreset(config)))
    assert.notEqual(theme, getCodeOutput(setup, defaultPreset).theme)
  })
})
