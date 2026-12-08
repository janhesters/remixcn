// The Create editor's pages (#263): the editor at `create/`, and a preview
// page for each canvas its frame shows, at `create/preview/<name>/`: the style
// sample, the two canvases of cards (#264, #265), each component's and AI
// Elements pattern's live examples, and each block. Every canvas renders the same preview entry, which takes the presets
// the editor sends, so later canvases join the same way.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import type { RemixNode } from 'remix/component'

import { presetFontFaces } from '../../../packages/cli/src/preset-fonts.ts'
import { presetIconLibraries } from '../../../packages/cli/src/preset-icons.ts'
import { supportedRemix } from '../../../packages/cli/src/project.ts'
import { allBlocks, blockToday } from './blocks.ts'
import type { BlockPage } from './document.tsx'
import { aiElementPages } from './content/ai-elements.tsx'
import { componentPages } from './content/components.tsx'
import { standalonePageMetadata } from './metadata.ts'
import type { DocsPage } from './page.ts'
import { canvasName, DefaultCanvas } from './public/canvas-01.tsx'
import { AlternateCanvas, alternateCanvasName, alternateCanvasTitle } from './public/create-alternate.tsx'
import type { CreateItem } from './public/create-state.ts'
import { defaultItem } from './public/create-state.ts'
import type { GetCodeSetup } from './public/create-get-code.ts'
import { registryBase, setupCommands, shadcnPackage } from './install.ts'
import { defaultDirectories } from '../../../packages/cli/src/init.ts'
import { basePath, href } from './site.ts'

/** The editor's page path. */
export const createPath = 'create/'

export const createTitle = 'Create'

export const createSummary =
  'Build your own RemixCN preset: pick a style, colors, fonts, radius and menus, watch them on the components, and share the preset as a code or a link.'

/** Where the static site serves the license and notice texts of the fonts and icons Create's previews load. */
export const createNoticesUrl = `${basePath}${createPath}third-party-notices.txt`

/**
 * The license and notice texts of every preset font and icon library, each
 * under the release it comes from, read from the files beside the fonts and
 * icons in registry/presets/, as THIRD_PARTY_NOTICES.md quotes them.
 */
export function presetNotices(root: string): string {
  let read = (file: string) => readFileSync(join(root, file), 'utf8').trimEnd()
  let fonts = presetFontFaces.map((face) =>
    [
      `## ${face.family}: ${face.package}@${face.version}, ${face.license}`,
      '',
      `${face.attribution}`,
      `Unmodified file: ${face.file}`,
      '',
      read(face.notice),
    ].join('\n'),
  )
  let icons = Object.values(presetIconLibraries).map((library) =>
    [
      `## ${library.package}@${library.version}, ${library.license}`,
      '',
      'RemixCN stores the drawings of the icons Create shows as SVG element data, with the paint its',
      'renderer sets, and draws them inside its own Icon. It changes no path or shape.',
      '',
      library.notices.map(read).join('\n\n'),
    ].join('\n'),
  )
  return [
    "# Create's preset fonts and icons",
    '',
    "RemixCN's Create editor previews these fonts and icons, and an install with a preset copies the ones it names.",
    "Every other RemixCN page and install uses system fonts and RemixCN's own icons. SOURCES.md lists each file.",
    '',
    '# Fonts',
    '',
    ...fonts.flatMap((text) => [text, '']),
    '# Icons',
    '',
    ...icons.flatMap((text) => [text, '']),
  ].join('\n')
}

/** What search results and link previews say about the editor. */
export const createMetadata = standalonePageMetadata({
  path: createPath,
  title: createTitle,
  seoTitle: 'Create a RemixCN theme preset',
  summary: createSummary,
})

/**
 * What Get Code's steps need: the Remix version RemixCN supports, the lib
 * directory and setup the installation guide shows, the registry's folder,
 * whose presets/ serves the font files, and shadcn's CLI.
 */
export const getCodeSetup: GetCodeSetup = {
  remixVersion: supportedRemix,
  lib: defaultDirectories.lib,
  registry: registryBase,
  setup: setupCommands,
  shadcn: shadcnPackage,
  guide: href('docs/installation/'),
}

/** A canvas and what its preview page renders. */
export interface CreateCanvasPage extends CreateItem {
  /** The page path of its preview, under the site's base path. */
  previewPath: string
  render: () => RemixNode
}

function examplesCanvas(page: DocsPage, group: CreateItem['group']): CreateCanvasPage {
  let { Canvas, reference } = page
  if (!Canvas || !reference) throw new Error(`${page.path} has no live examples for the Create editor`)
  let previewPath = `${createPath}preview/${reference.name}/`
  return {
    name: reference.name,
    title: page.title,
    group,
    preview: href(previewPath),
    previewPath,
    render: () => <Canvas />,
  }
}

/** Every canvas, the style sample first, then the two canvases of cards, the components, the AI Elements patterns and the blocks, each in the site's order. */
export async function createCanvases(): Promise<CreateCanvasPage[]> {
  let samplePath = `${createPath}preview/${defaultItem}/`
  let canvasPath = `${createPath}preview/${canvasName}/`
  let blocks = await Promise.all(
    allBlocks.map(async (block): Promise<CreateCanvasPage> => {
      let module = await import(new URL(`../../../${block.files[0]!.path}`, import.meta.url).href)
      let Page = module.Page as BlockPage
      let previewPath = `${createPath}preview/${block.name}/`
      return {
        name: block.name,
        title: block.title,
        group: 'Blocks',
        preview: href(previewPath),
        previewPath,
        render: () => <Page today={blockToday} />,
      }
    }),
  )
  let canvases: CreateCanvasPage[] = [
    {
      name: defaultItem,
      title: 'Style sample',
      group: 'Sample',
      preview: href(samplePath),
      previewPath: samplePath,
      // The preview document renders the sample, which needs no server part.
      render: () => null,
    },
    {
      name: canvasName,
      title: 'Canvas 01',
      group: 'Canvases',
      preview: href(canvasPath),
      previewPath: canvasPath,
      render: () => <DefaultCanvas today={blockToday} />,
    },
    {
      name: alternateCanvasName,
      title: alternateCanvasTitle,
      group: 'Canvases',
      preview: href(`${createPath}preview/${alternateCanvasName}/`),
      previewPath: `${createPath}preview/${alternateCanvasName}/`,
      render: () => <AlternateCanvas />,
    },
    ...componentPages.map((page) => examplesCanvas(page, 'Components')),
    ...aiElementPages.map((page) => examplesCanvas(page, 'AI Elements')),
    ...blocks,
  ]
  let names = new Set<string>()
  for (let canvas of canvases) {
    if (names.has(canvas.name)) throw new Error(`Two Create canvases are named ${canvas.name}`)
    names.add(canvas.name)
  }
  return canvases
}

/** What the editor's item search lists: each canvas without its renderer. */
export function createItems(canvases: readonly CreateCanvasPage[]): CreateItem[] {
  return canvases.map(({ name, title, group, preview }) => ({ name, title, group, preview }))
}
