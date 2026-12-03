// The Create editor's pages (#263): the editor at `create/`, and a preview
// page for each canvas its frame shows, at `create/preview/<name>/`: the style
// sample, the default canvas of cards (#264), each component's and AI
// Elements pattern's live examples, and each block. Every canvas renders the same preview entry, which takes the presets
// the editor sends, so later canvases join the same way.
import type { RemixNode } from 'remix/component'

import { allBlocks, blockToday } from './blocks.ts'
import type { BlockPage } from './document.tsx'
import { aiElementPages } from './content/ai-elements.tsx'
import { componentPages } from './content/components.tsx'
import type { DocsPage } from './page.ts'
import { canvasName, DefaultCanvas } from './public/canvas-01.tsx'
import type { CreateItem } from './public/create-state.ts'
import { defaultItem } from './public/create-state.ts'
import { href } from './site.ts'

/** The editor's page path. */
export const createPath = 'create/'

export const createTitle = 'Create'

export const createSummary =
  'Build your own RemixCN preset: pick a style, colors, fonts, radius and menus, watch them on the components, and share the preset as a code or a link.'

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

/** Every canvas, the style sample first, then the default canvas of cards, the components, the AI Elements patterns and the blocks, each in the site's order. */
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
