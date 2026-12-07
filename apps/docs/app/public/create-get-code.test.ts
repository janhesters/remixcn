import { spawnSync } from 'node:child_process'
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join, posix } from 'node:path'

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
  placeFunction,
  presetFontDownloads,
  presetFontsCss,
  presetThemeCss,
} from './create-get-code.ts'
import type { GetCodeSetup } from './create-get-code.ts'

const setup: GetCodeSetup = {
  remixVersion: '3.4.0',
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
    .replace(/<<'EOF'([^\n]*)\n[\s\S]*?\nEOF/g, "<<'EOF'$1")
    .split('\n')
    .map((line) => line.replace(/ &&$/, ''))

/** What a heredoc in the list writes to `path`. */
function written(code: string, path: string) {
  let escaped = path.replaceAll('.', '\\.')
  let match = new RegExp(
    `(?:cat > ${escaped} <<'EOF'|<<'EOF' && remixcn_place "\\$remixcn_tmp" ${escaped})(?: &&)?\\n([\\s\\S]*?)\\nEOF`,
  ).exec(code)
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
      assert.deepEqual(commands.slice(0, 3), [`${run} remix@3.4.0 new my-app`, 'cd my-app', install])
      assert.deepEqual(commands.slice(3, 5), ['echo components.json', "cat > a.json <<'EOF'"])
      assert.equal(commands[5], `${run} shadcn@latest add @remixcn/icons-tabler @remixcn/theme`)
      assert.equal(newProject[index]!.code.endsWith(joinSteps(newAppSteps(setup, config, run).slice(-1))), true)
    }
  })

  it('applies the full preset, its theme or its fonts to an existing app, each part only touching its own files', () => {
    let config = violet()
    let { apply } = getCodeOutput(setup, config)
    let lib = setup.lib
    let fetched = (file: string) =>
      `remixcn_tmp=$(mktemp) && { curl -fsSLo "$remixcn_tmp" https://registry.example.com/r/presets/fonts/${file} || ` +
      `{ remixcn_status=$?; rm -f "$remixcn_tmp"; (exit "$remixcn_status"); }; } && ` +
      `remixcn_place "$remixcn_tmp" ${lib}/remixcn/presets/fonts/${file}`
    let fonts = [
      fetched('figtree/figtree-latin-wght-normal.woff2'),
      fetched('figtree/LICENSE'),
      fetched('dm-sans/dm-sans-latin-wght-normal.woff2'),
      fetched('dm-sans/LICENSE'),
      `remixcn_tmp=$(mktemp) && cat > "$remixcn_tmp" <<'EOF' && remixcn_place "$remixcn_tmp" ${lib}/remixcn/presets/fonts.css`,
      `remixcn_tmp=$(mktemp) && cat > "$remixcn_tmp" <<'EOF' && remixcn_place "$remixcn_tmp" ${lib}/preset-fonts.css`,
    ]
    let theme = [
      `remixcn_tmp=$(mktemp) && cat > "$remixcn_tmp" <<'EOF' && remixcn_place "$remixcn_tmp" ${lib}/preset-theme.css`,
    ]

    assert.deepEqual(commandsOf(apply.full), [
      placeFunction,
      'npx shadcn@latest add @remixcn/icons-tabler',
      ...fonts,
      ...theme,
    ])
    assert.deepEqual(commandsOf(apply.theme), [placeFunction, ...theme])
    assert.deepEqual(commandsOf(apply.font), [placeFunction, ...fonts])

    assert.equal(written(apply.theme, `${lib}/preset-theme.css`), presetThemeCss(config))
    assert.equal(written(apply.font, `${lib}/preset-fonts.css`), presetFontsCss(config))
    assert.equal(written(apply.font, `${lib}/remixcn/presets/fonts.css`), fontFacesCss(config))
    assert.deepEqual(
      applyModes.map((mode) => mode.title),
      ['Full preset', 'Theme only', 'Fonts only'],
    )
  })

  it('asks before it replaces a preset file the app has with other content, keeps it without a yes, and touches no other file', () => {
    let config = violet()
    let { theme } = getCodeOutput(setup, config).apply
    let app = mkdtempSync(join(tmpdir(), 'get-code-'))
    let temporary = mkdtempSync(join(tmpdir(), 'get-code-tmp-'))
    let path = join(app, setup.lib, 'preset-theme.css')
    let draft = `${path}.new`
    let run = (input: string) => {
      let ran = spawnSync('sh', ['-c', theme], {
        cwd: app,
        input,
        encoding: 'utf8',
        env: { ...process.env, TMPDIR: temporary },
      })
      assert.equal(ran.status, 0, ran.stderr)
      assert.deepEqual(readdirSync(temporary), [], 'it removes its temporary file')
      return ran.stdout
    }
    try {
      mkdirSync(join(app, setup.lib), { recursive: true })
      assert.equal(run(''), '')
      assert.equal(readFileSync(path, 'utf8'), presetThemeCss(config))
      let placed = statSync(path).mtimeMs
      assert.equal(run(''), '')
      assert.equal(statSync(path).mtimeMs, placed, 'a file with the same bytes stays as it is')

      writeFileSync(path, ':root { --primary: red; }\n')
      chmodSync(path, 0o600)
      writeFileSync(draft, "a draft of the reader's own\n")
      for (let input of ['', '\n', 'n\n', 'no\n']) {
        assert.match(run(input), /preset-theme\.css differs from the preset\. Replace it\? \[y\/N\] [\s\S]*Kept /)
        assert.equal(readFileSync(path, 'utf8'), ':root { --primary: red; }\n')
        assert.equal(readFileSync(draft, 'utf8'), "a draft of the reader's own\n")
      }
      run('y\n')
      assert.equal(readFileSync(path, 'utf8'), presetThemeCss(config))
      assert.equal(statSync(path).mode & 0o777, 0o600, 'the replaced file keeps its permissions')
      assert.equal(readFileSync(draft, 'utf8'), "a draft of the reader's own\n")
      assert.deepEqual(readdirSync(join(app, setup.lib)).sort(), ['preset-theme.css', 'preset-theme.css.new'])
    } finally {
      rmSync(app, { recursive: true, force: true })
      rmSync(temporary, { recursive: true, force: true })
    }
  })

  it('stops at a failed download with its status, removes its temporary file and leaves the app as it was', () => {
    let config = violet()
    let { font } = getCodeOutput(setup, config).apply
    let fonts = join(setup.lib, 'remixcn/presets/fonts')
    let placed = join(fonts, 'figtree/figtree-latin-wght-normal.woff2')
    let failed = join(fonts, 'figtree/LICENSE')
    let sheet = join(setup.lib, 'preset-fonts.css')
    let bin = mkdtempSync(join(tmpdir(), 'get-code-bin-'))
    writeFileSync(
      join(bin, 'curl'),
      [
        '#!/bin/sh',
        'for argument; do output=$url; url=$argument; done',
        'case "$url" in',
        '  */figtree/LICENSE) printf partial > "$output"; echo "curl: (22) 503" >&2; exit 22 ;;',
        '  *) printf "bytes of %s" "$url" > "$output" ;;',
        'esac',
      ].join('\n'),
    )
    chmodSync(join(bin, 'curl'), 0o755)
    let run = (app: string, temporary: string) =>
      spawnSync('sh', ['-c', font], {
        cwd: app,
        input: '',
        encoding: 'utf8',
        env: { ...process.env, PATH: `${bin}:${process.env.PATH}`, TMPDIR: temporary },
      })
    let scratch: string[] = [bin]
    let made = (prefix: string) => {
      let directory = mkdtempSync(join(tmpdir(), prefix))
      scratch.push(directory)
      return directory
    }
    try {
      for (let destination of ["the app's own license\n", undefined]) {
        let app = made('get-code-')
        let temporary = made('get-code-tmp-')
        mkdirSync(join(app, fonts, 'figtree'), { recursive: true })
        writeFileSync(join(app, sheet), "/* the app's own fonts */\n")
        if (destination !== undefined) writeFileSync(join(app, failed), destination)

        let ran = run(app, temporary)

        assert.equal(ran.status, 22, ran.stderr)
        assert.match(ran.stderr, /curl: \(22\) 503/)
        assert.deepEqual(readdirSync(temporary), [], 'it removes the failed download’s temporary file')
        assert.equal(
          readFileSync(join(app, placed), 'utf8'),
          `bytes of ${setup.registry}presets/fonts/figtree/figtree-latin-wght-normal.woff2`,
        )
        assert.equal(readFileSync(join(app, sheet), 'utf8'), "/* the app's own fonts */\n")
        if (destination === undefined) assert.equal(existsSync(join(app, failed)), false)
        else assert.equal(readFileSync(join(app, failed), 'utf8'), destination)
        assert.equal(existsSync(join(app, fonts, 'dm-sans')), false, 'it stops before the next download')
        assert.equal(
          existsSync(join(app, setup.lib, 'remixcn/presets/fonts.css')),
          false,
          'it stops before the next file',
        )
      }
    } finally {
      for (let directory of scratch) rmSync(directory, { recursive: true, force: true })
    }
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
