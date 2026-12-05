// Fetches the pinned font and icon releases of Create's presets from npm,
// checks each tarball against its pinned integrity, and writes what RemixCN
// bundles: each font's Latin WOFF2 file and license, unmodified, under
// registry/presets/fonts/, each icon set's license under registry/presets/icons/,
// the faces and drawings as data in packages/cli/src/preset-font-faces.ts
// and preset-icon-glyphs.ts, the SHA-256 of every file under registry/presets/
// in preset-asset-files.ts, which the installer checks each download against,
// and each icon library's registry/lib/icons-<library>.tsx. It reaches npm and
// GitHub, so no check lane runs it. Usage: bun run preset-assets
import { createHash } from 'node:crypto'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gunzipSync } from 'node:zlib'

import { fontOptions } from '../packages/cli/src/preset.ts'
import type { PresetFont, PresetIconLibrary } from '../packages/cli/src/preset.ts'
import { presetIconLibraries, presetIconRoles } from '../packages/cli/src/preset-icons.ts'
import type { PresetIconNode } from '../packages/cli/src/preset-icons.ts'
import { presetIconItems } from './preset-icon-items.ts'
import type { IconGlyphs } from './preset-icon-items.ts'
import { woff2Copyright } from './woff2.ts'

const root = fileURLToPath(new URL('..', import.meta.url))

/** Each font's package, as shadcn's font definitions name it, and its release. */
const fontReleases: Record<PresetFont, { version: string; integrity: string }> = {
  geist: release('5.3.0', 'j0m+vLQuG5XAYoHtGCVu0spvlGreR3EzpECUVzkFmI1mTVnAO38l/NEPDCFgZ177JxzYJCLSmTQibIiYPilGrA=='),
  inter: release('5.3.0', 'OupL48va4JNofb97w6NYeF9S7W/kHNKM0Er8Dem5nqi4jeOLrVJDoE8tZEpnMJmtkvNbB1EIPPwHcdkF6b1oUA=='),
  'noto-sans': release(
    '5.3.0',
    'e3ZuxzY9AL2psXPZlhwhnYrHUHv6PMoyK9MQ7croF0CUgURLqu9EMjW7q2FgVLwij1tjLsIHQrnwQ8aUcg4BiA==',
  ),
  'nunito-sans': release(
    '5.3.0',
    'Vk1PSfckNDwgw2yGcsvJP3o/0zEW8Rp6KzbD8Ql/6iRHQshnhhAjt+cSIfAUyp5vQuSlleGHFW2LfYaaex0diw==',
  ),
  figtree: release('5.3.0', 'VRVodD7OiG7apQwE8/2fMjaqpY/a0qRJqL5HtYj8CKIVps+9amaFcdfKmDIf7iqYQx6iPLlArVXAfKeIZmVcNQ=='),
  roboto: release('5.3.0', 'BoaaZiQf8fgtxv07KXkTwx1bKz/EoqIlTXq2OOKKXINxp6qXWdnlChqV+hSaDANS49yyUASFl3OVBMMDTCIHFA=='),
  raleway: release('5.3.0', 'aSV2k+V6Zz+od0dHpBOzkVxEzmgEdiXcxDfant39jLOx+T89dielQRrZylukwK3Fp+FY255gPqz67ruOfs1rqA=='),
  'dm-sans': release(
    '5.3.0',
    'BpUG5bqePiDFMBM4ZtLSlPdAIOM990uB1dlXzIf4aw21yQR7BmykedLXXXMqGWsR18aMLOsbWccwJNh3ztTQaA==',
  ),
  'public-sans': release(
    '5.3.0',
    'AVfkmAt50BMXWpOO21FAntiJFKGX6xTc2dSL8dxtDteONe9IuRXJWGbs0EbG955vAMCq23ENeuopuW87cGWDSQ==',
  ),
  outfit: release('5.3.0', 'fPb5XnYK0k7SbR++HEmm4+ZqDszmLKQ+sPRUr8oQ/KNC0vy6r6hazJFe8iYozv4cqlHbvJ/JECkJWrfDodUMVQ=='),
  oxanium: release('5.3.0', 'oVOH5mHRMDLQsxG6h2XAOCxyD+uQL2w5zAjy1FgnAlqt183JDVGPxy9FWK7dDnhEO8huXfP6V2C3QJUj1Ac/Sw=='),
  manrope: release('5.3.0', '6D5dgokHsWDDMtmXHznKa0hK229NN+1a4BLPmUCLqcO1Pw5EEhWY5RFt0AcXnVRAljFFPfRtLkJePQj6LSsV6g=='),
  'space-grotesk': release(
    '5.3.0',
    '2IxmvfB08i9vnGB3Ym/AXvhRE+8XOjWMXIyDum03c+tPwH0FUoMNQfGpU8NXPxjbws0Vvss3AH0Zqt4oJBBAdw==',
  ),
  montserrat: release(
    '5.3.0',
    '7PaZoxaxrWLAyrhO46v65An9LhUhfkTExWLhfbywYZCnZEgg/W1rEHnlNmZKjNZ3nJTVYyicqxlJt10z/26yTA==',
  ),
  'ibm-plex-sans': release(
    '5.3.0',
    'agG8tXFEo0hD9+J7npa4vbbWult52eMLVaQ6WQRlhs/iCAojrMAoejru85W9HTVXHfyUj96KM7gp/KGAS87XaQ==',
  ),
  'source-sans-3': release(
    '5.3.1',
    'u0p5Z/PM2e1uxYOMiodLM6NVzxHwULcB6Oi7QSr2WU/sdoLBFP/BeOZ3YYHeJ6rHsjPZA1nZweZVaV7sf2MAyQ==',
  ),
  'instrument-sans': release(
    '5.3.0',
    'u4gKbDBTNFGkg997tfQn3eHOhHuquWUFTRT/rwzuKtrxX5P2ekfs2x+LgBPP4P32+cC+vUwF1Cr+IdRoPQbrGw==',
  ),
  'geist-mono': release(
    '5.3.0',
    'vBbuwDEo9AkrqADMXOrlAR3DFcJi4/JxeuU43FoiQERnNwsfXNnvxvReZG02cQKmyk4DZkZdBZX3oTDvy2zBAw==',
  ),
  'jetbrains-mono': release(
    '5.3.0',
    'F32xpS2NsGYoQi2ADSkKTgpJj7ozajsGgDJ8woTnqjmIB+dxDIqImjl4pXZVEExu8UFZ2ndhmX18EBS/hdz3Lw==',
  ),
  'noto-serif': release(
    '5.3.0',
    'GxGAScLRifXH02gDoJGroO/NIX83It7m1TYPPp1bhNPaii6/+GBYKxl/uL5GabFe0PBfiUV92wA4MdMdEDUu6A==',
  ),
  'roboto-slab': release(
    '5.3.0',
    'eByKAjLM9td0qsXCOZhlUGfhsjen//epd6/cAJOg+o73RtYBijrI1jz+lTp2X0ebwTCLmKB1+Kt/QiRMgmNPTw==',
  ),
  merriweather: release(
    '5.3.0',
    'wK7S4NtPXWUWll/sZCdub93pqSCnFkpKFbnoOE8fh+9Ut6JFjgkc9UlBxHJ0RVMkDpoWwGwMwYYTMvd3G9aAXA==',
  ),
  lora: release('5.3.0', '2ph8KiZ8Bn141hWuC3ErtpJ+Ui8p2MJQn8TJNRSRmLmnCIOCtHfiBM9R7WLRPeUG/q6hXyHOxWQ8DvRSX+ixvQ=='),
  'playfair-display': release(
    '5.3.0',
    'IHdzTvE8eGIXHteZql7KXoqdc3Gfm+Zs1u4XlSC3MeplkwviT3sx/P6gI0tLwg/xIYLF4ZJYveZ5V+bl9cnDwA==',
  ),
  'eb-garamond': release(
    '5.3.0',
    '656OJsA9Vv24yhqRZFEzXnzS2AYgKdEILLgHJYLzzXndgcWFKfSXFqzbRI5/6Yk1Yt7UfWrUeppE5nRQPQMwlQ==',
  ),
  'instrument-serif': release(
    '5.3.0',
    'mDiaIg0u67sYV59fie92Wz4sM8UiVlbL7fLxnFPCKkX15DMASEnQTREbaP5S5/3DCcsoAOcQ0sV9E4AeY4QqYQ==',
  ),
}

function release(version: string, sha512: string) {
  return { version, integrity: `sha512-${sha512}` }
}

/** Instrument Serif has one static face; every other family is a variable font. */
const fontPackage = (font: PresetFont) =>
  font === 'instrument-serif' ? '@fontsource/instrument-serif' : `@fontsource-variable/${font}`

const iconIntegrity: Record<PresetIconLibrary, string> = {
  lucide: 'sha512-CmghgHkh0OJNmxGKWc0qfPJCYHASPMVSyGY8fj3xgk4v84ItqDg64JNKFZn5hC6E0vHi6gxnbCgwhyVB09wQtA==',
  tabler: 'sha512-9gTnUvd7Fd/DmQgr3MKY+oJLa1RfNsQo8c/ir3TJAWghOuZXodbtbVp0QBY2DxWuuvrSZFys0HEbv1CoiI5y6A==',
  hugeicons: 'sha512-ho0QdGMkgL+kt+QsZocCsKvJou1rfyVQWARrxIhNLi+9tCKayUUtD9jlHgioaRphmskSl84TxrDm9Ae0G4Uu1g==',
  phosphor: 'sha512-vt8Tvq8GLjheAZZYa+YG/pW7HDbov8El/MANW8pOAz4eGxrwhnbfrQZq0Cp4q8zBEu8NIhHdnr+r8thnfRSNYA==',
  remixicon: 'sha512-g2pHOofQWARWpxdbrQu5+K3C8ZbqguQFzE54HIMWFCpFa63pumaAltIgZmFMRQpKKBScRWQASQfWxS9asNCcHQ==',
}

/** License texts the npm releases leave out, from their repositories at a fixed commit. */
const repositoryNotices: Record<string, string> = {
  'registry/presets/icons/lucide/FEATHER-LICENSE':
    'https://raw.githubusercontent.com/feathericons/feather/3dc050d97405062eba78aa57115c0a15c63abdaa/LICENSE',
  'registry/presets/icons/hugeicons/LICENSE.md':
    'https://raw.githubusercontent.com/hugeicons/hugeicons/880ed49546d87c06fd1ef854a73776c1df7397df/packages/core-free-icons/LICENSE.md',
}

type Files = Map<string, Uint8Array>

async function download(url: string): Promise<Uint8Array> {
  let response = await fetch(url)
  if (!response.ok) throw new Error(`${url} answered ${response.status}`)
  return new Uint8Array(await response.arrayBuffer())
}

/** A release's files by their path inside the package, once its tarball matches the pinned integrity. */
async function packageFiles(name: string, version: string, integrity: string): Promise<Files> {
  let base = name.split('/').at(-1)
  let tarball = await download(`https://registry.npmjs.org/${name}/-/${base}-${version}.tgz`)
  let [algorithm, expected] = integrity.split(/-(.*)/s)
  let actual = createHash(algorithm!).update(tarball).digest('base64')
  if (actual !== expected) throw new Error(`${name}@${version} doesn't match its pinned integrity`)
  return readTar(gunzipSync(tarball))
}

/** Reads a ustar archive's regular files, with pax paths, as npm writes them. */
function readTar(archive: Uint8Array): Files {
  let files: Files = new Map()
  let text = (start: number, length: number) =>
    new TextDecoder().decode(archive.subarray(start, start + length)).replace(/\0.*$/s, '')
  let paxPath: string | undefined
  for (let offset = 0; offset + 512 <= archive.length;) {
    let name = text(offset, 100)
    if (!name) break
    let size = Number.parseInt(text(offset + 124, 12).trim() || '0', 8)
    let type = text(offset + 156, 1) || '0'
    let prefix = text(offset + 345, 155)
    let body = archive.subarray(offset + 512, offset + 512 + size)
    if (type === 'x') {
      paxPath = /\d+ path=([^\n]*)\n/.exec(new TextDecoder().decode(body))?.[1]
    } else {
      if (type === '0') files.set((paxPath ?? (prefix ? `${prefix}/${name}` : name)).replace(/^package\//, ''), body)
      paxPath = undefined
    }
    offset += 512 + Math.ceil(size / 512) * 512
  }
  return files
}

function read(files: Files, path: string): string {
  let body = files.get(path)
  if (!body) throw new Error(`The release has no ${path}`)
  return new TextDecoder().decode(body)
}

/** Reads the attributes of a JavaScript object literal of string values, such as `{ d: "M0 0", key: "a" }`. */
function readObject(source: string): Record<string, string> {
  let attributes: Record<string, string> = {}
  for (let match of source.matchAll(/(["']?)([A-Za-z_][\w-]*)\1\s*:\s*(?:"([^"]*)"|'([^']*)'|(-?[\d.]+))/g)) {
    attributes[match[2]!] = match[3] ?? match[4] ?? match[5]!
  }
  return attributes
}

/** Reads `["tag", { … }]` pairs, the icon nodes Lucide and HugeIcons write. */
function readNodes(source: string): [string, Record<string, string>][] {
  return [...source.matchAll(/\[\s*"(\w+)"\s*,\s*(\{[^}]*\})\s*\]/g)].map((match) => [match[1]!, readObject(match[2]!)])
}

/** Writes an attribute as SVG does, such as strokeWidth as stroke-width, and leaves React's key out. */
function svgAttributes(attributes: Record<string, string>): Record<string, string> {
  let written: Record<string, string> = {}
  for (let [name, value] of Object.entries(attributes)) {
    if (name === 'key') continue
    written[name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)] = value
  }
  return written
}

const kebab = (name: string) =>
  name
    .replace(/([a-z])([A-Z0-9])/g, '$1-$2')
    .replace(/([0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .toLowerCase()

function glyphNames(library: PresetIconLibrary): string[] {
  return [...new Set(Object.values(presetIconRoles).map((names) => names[library]))].sort()
}

/** The module a package's index re-exports a name from, such as an alias of another icon's file. */
function exportedFile(files: Files, index: string, name: string): string {
  let line = read(files, index)
    .split('\n')
    .find((candidate) => new RegExp(`default as ${name}[,\\s]`).test(candidate))
  let file = line && /from '\.\/([\w/.-]+\.js)'/.exec(line)?.[1]
  if (!file) throw new Error(`${index} exports no ${name}`)
  return `${dirname(index)}/${file}`
}

function lucideGlyph(files: Files, name: string): PresetIconNode[] {
  let file = exportedFile(files, 'dist/esm/lucide-react.js', name)
  let source = /const __iconNode = (\[[\s\S]*?\]);/.exec(read(files, file))?.[1]
  if (!source) throw new Error(`lucide-react's ${file} has no icon node`)
  return readNodes(source).map(([tag, attributes]) => [tag, svgAttributes(attributes)])
}

function tablerGlyph(files: Files, name: string): PresetIconNode[] {
  let filled = name.endsWith('Filled')
  let id = kebab(name.replace(/^Icon/, '').replace(/Filled$/, ''))
  let nodes = JSON.parse(read(files, `tabler-nodes-${filled ? 'filled' : 'outline'}.json`)) as Record<
    string,
    [string, Record<string, string>][] | undefined
  >
  let drawing = nodes[id]
  if (!drawing) throw new Error(`@tabler/icons has no ${filled ? 'filled' : 'outline'} ${id}`)
  // Tabler's renderer fills a filled icon in the text color, without a stroke.
  let paint: Record<string, string> = filled ? { fill: 'currentColor', stroke: 'none' } : {}
  return drawing.map(([tag, attributes]) => [tag, { ...svgAttributes(attributes), ...paint }])
}

function hugeiconsGlyph(files: Files, name: string): PresetIconNode[] {
  let file = exportedFile(files, 'dist/esm/index.js', name)
  let source = /= \/\*#__PURE__\*\/ (\[[\s\S]*?\]);/.exec(read(files, file))?.[1]
  if (!source) throw new Error(`@hugeicons/core-free-icons has no ${name}`)
  // As @hugeicons/react draws it with Create's strokeWidth of 2: translucent parts first, every part stroked.
  let nodes = readNodes(source)
  let ordered = [
    ...nodes.filter(([, a]) => a.opacity !== undefined),
    ...nodes.filter(([, a]) => a.opacity === undefined),
  ]
  return ordered.map(([tag, attributes]) => [
    tag,
    { ...svgAttributes(attributes), stroke: 'currentColor', 'stroke-width': '2' },
  ])
}

function phosphorGlyph(files: Files, name: string): PresetIconNode[] {
  let component = [...files.keys()].find(
    (path) => /^dist\/csr\/\w+\.es\.js$/.test(path) && new RegExp(`\\bas ${name}\\b`).test(read(files, path)),
  )
  let base = component && /from "\.\.\/defs\/(\w+)\.es\.js"/.exec(read(files, component))?.[1]
  if (!base) throw new Error(`@phosphor-icons/react exports no ${name}`)
  let source = read(files, `dist/defs/${base}.es.js`)
  let regular = /\[\s*"regular",([\s\S]*?)\n {2}\]/.exec(source)?.[1]
  if (!regular) throw new Error(`@phosphor-icons/react's ${base} has no regular weight`)
  let nodes = [...regular.matchAll(/createElement\(\s*"(\w+)",\s*(\{[^}]*\})\s*\)/g)].map((match): PresetIconNode => [
    match[1]!,
    svgAttributes(readObject(match[2]!)),
  ])
  if (nodes.length === 0) throw new Error(`@phosphor-icons/react's ${base} draws nothing in its regular weight`)
  return nodes
}

function remixiconGlyph(files: Files, name: string): PresetIconNode[] {
  let file = `${kebab(name.replace(/^Ri/, ''))}.svg`
  let path = [...files.keys()].find((candidate) => candidate.startsWith('icons/') && candidate.endsWith(`/${file}`))
  if (!path) throw new Error(`remixicon has no ${file}`)
  let svg = read(files, path)
  let inner = /<svg[^>]*>([\s\S]*)<\/svg>/.exec(svg)?.[1] ?? ''
  let nodes = [...inner.matchAll(/<(\w+)((?:\s+[\w-]+="[^"]*")*)\s*\/>/g)].map((match): PresetIconNode => {
    let attributes: Record<string, string> = {}
    for (let [, key, value] of match[2]!.matchAll(/([\w-]+)="([^"]*)"/g)) attributes[key!] = value!
    return [match[1]!, attributes]
  })
  if (nodes.length === 0) throw new Error(`remixicon's ${path} draws nothing RemixCN reads`)
  return nodes
}

const iconReaders: Record<PresetIconLibrary, (files: Files, name: string) => PresetIconNode[]> = {
  lucide: lucideGlyph,
  tabler: tablerGlyph,
  hugeicons: hugeiconsGlyph,
  phosphor: phosphorGlyph,
  remixicon: remixiconGlyph,
}

const iconLicenseFiles: Record<PresetIconLibrary, string> = {
  lucide: 'LICENSE',
  tabler: 'LICENSE',
  hugeicons: '',
  phosphor: 'LICENSE',
  remixicon: 'License',
}

const generatedHeader = (what: string) =>
  `// ${what}.\n// scripts/preset-assets.ts writes it from the pinned releases SOURCES.md lists.\n// Don't edit it by hand: change the script and run it again.\n`

/** What the script writes: each file by its path from the repository root. */
export async function presetAssets(): Promise<Map<string, string | Uint8Array>> {
  let out = new Map<string, string | Uint8Array>()

  let faces = []
  for (let option of fontOptions) {
    let { version, integrity } = fontReleases[option.value]
    let name = fontPackage(option.value)
    let files = await packageFiles(name, version, integrity)
    let css = read(files, 'index.css')
    let block = [...css.matchAll(/\/\* ([\w-]+) \*\/\s*@font-face \{([^}]*)\}/g)].find(([, id]) =>
      /-latin-(wght|400)-normal$/.test(id!),
    )
    if (!block) throw new Error(`${name} has no Latin face`)
    let rule = (property: string) => new RegExp(`${property}:\\s*([^;]+);`).exec(block[2]!)?.[1]?.trim() ?? ''
    let src = /url\(\.\/files\/([\w.-]+)\) format\('([\w-]+)'\)/.exec(rule('src'))
    if (!src) throw new Error(`${name}'s Latin face names no file`)
    let metadata = JSON.parse(read(files, 'metadata.json')) as { license: { type: string } }
    let folder = `registry/presets/fonts/${option.value}`
    let font = files.get(`files/${src[1]}`)!
    out.set(`${folder}/${src[1]}`, font)
    out.set(`${folder}/LICENSE`, read(files, 'LICENSE'))
    faces.push({
      font: option.value,
      family: rule('font-family').replace(/^'(.*)'$/, '$1'),
      style: rule('font-style'),
      weight: rule('font-weight'),
      unicodeRange: rule('unicode-range'),
      format: src[2],
      file: `${folder}/${src[1]}`,
      package: name,
      version,
      license: metadata.license.type,
      attribution: woff2Copyright(font),
      notice: `${folder}/LICENSE`,
    })
  }
  out.set(
    'packages/cli/src/preset-font-faces.ts',
    `${generatedHeader("Each preset font's Latin face")}import type { PresetFontFace } from './preset-fonts.ts'\n\nexport const presetFontFaces: readonly PresetFontFace[] = ${JSON.stringify(faces)}\n`,
  )

  let glyphs: Record<string, Record<string, PresetIconNode[]>> = {}
  for (let library of Object.keys(presetIconLibraries) as PresetIconLibrary[]) {
    let source = presetIconLibraries[library]
    let files = await packageFiles(source.package, source.version, iconIntegrity[library])
    glyphs[library] = Object.fromEntries(glyphNames(library).map((name) => [name, iconReaders[library](files, name)]))
    let license = iconLicenseFiles[library]
    if (license) out.set(`registry/presets/icons/${library}/${license}`, read(files, license))
  }
  for (let [path, url] of Object.entries(repositoryNotices))
    out.set(path, new TextDecoder().decode(await download(url)))
  out.set(
    'packages/cli/src/preset-icon-glyphs.ts',
    `${generatedHeader("Each preset icon library's drawings of Create's icon roles")}// A drawing is a list of SVG elements, with the attributes its library's renderer gives them.\nimport type { PresetIconLibrary } from './preset.ts'\nimport type { PresetIconNode } from './preset-icons.ts'\n\nexport const presetIconGlyphs: Readonly<Record<PresetIconLibrary, Readonly<Record<string, readonly PresetIconNode[]>>>> = ${JSON.stringify(glyphs)}\n`,
  )

  let hashes = Object.fromEntries(
    [...out]
      .filter(([path]) => path.startsWith('registry/presets/'))
      .sort(([left], [right]) => (left < right ? -1 : 1))
      .map(([path, body]) => [path, `sha256-${createHash('sha256').update(body).digest('base64')}`]),
  )
  out.set(
    'packages/cli/src/preset-asset-files.ts',
    `${generatedHeader('The SHA-256 of each file under registry/presets/, by its path from the repository root')}// The installer takes a preset's font and notice files only when they match.\n\nexport const presetAssetFiles: Readonly<Record<string, string>> = ${JSON.stringify(hashes)}\n`,
  )
  for (let [path, content] of await presetIconItems(glyphs as unknown as IconGlyphs)) out.set(path, content)

  return out
}

if (import.meta.main) {
  let files = await presetAssets()
  rmSync(join(root, 'registry/presets'), { recursive: true, force: true })
  for (let [path, body] of files) {
    mkdirSync(dirname(join(root, path)), { recursive: true })
    writeFileSync(join(root, path), body)
  }
  process.stdout.write(`✓ Wrote ${files.size} files. Run \`bun run format\` to format the data modules.\n`)
}
