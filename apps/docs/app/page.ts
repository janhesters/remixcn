import type { Handle, RemixNode } from 'remix/component'

import type { SectionInfo } from './ui.tsx'

/** A page of the site, as its content module describes it. */
export interface DocsPage {
  /** The path under the site's base path, such as `docs/cli/`, or `''` for the home page. */
  path: string
  /** The page's own title: its heading, its name in the navigation and the search, and the start of its document title. */
  title: string
  /** A shorter name in the navigation, where the group already says the rest, such as "All components". */
  navTitle?: string
  /** A shorter name in the breadcrumbs of the pages below it, such as "Docs". */
  crumbTitle?: string
  /** One or two sentences under the heading, and the page's description for search and link previews unless `seo` says another. */
  summary: string
  /**
   * What search results and link previews show, where it differs from what
   * the page and its navigation show readers who are already on the site:
   * `title` names the subject for someone searching, such as "Button
   * component for Remix V3", and `description` replaces the summary. The
   * document title adds RemixCN to a title without it.
   */
  seo?: { title?: string; description?: string }
  /** Other words the search finds the page by. */
  keywords?: string[]
  /** The page's sections in order. Each renders its heading with `<Section>`, and the table of contents links to them. */
  sections: SectionInfo[]
  /**
   * A landing page, such as the home page: its content renders its own
   * heading and summary, and it shows no breadcrumbs or table of contents.
   */
  landing?: boolean
  /**
   * A page of the Blocks gallery: its content lays out its own hero and the
   * whole width, without the docs sidebar, Copy Page or the links to the
   * previous and next pages, as shadcn/ui's Blocks pages do. It still reads
   * as an article, with its Markdown file and its sections in the search.
   */
  gallery?: boolean
  /** For a component page: its catalog entry, and the examples it shows from its example file. */
  reference?: {
    name: string
    examples: string[]
    /** The example that opens the page, before its Installation, if any. */
    lead?: string
    exampleFile: string
    /** The usage snippet's code. */
    usage: string
    /** The items the install command names, such as `select` and `field`. */
    installs: string[]
    /** The repository files the page tells readers to install or copy. */
    files: string[]
    /** The upstream packages its "In place of upstream packages" section covers. */
    replaces: string[]
    /** The catalog entries its Related section links. */
    related: string[]
  }
  Content: (handle: Handle) => () => RemixNode
  /** For a component page: its live examples alone, without their source, which the Create editor's canvas shows. */
  Canvas?: (handle: Handle) => () => RemixNode
}
