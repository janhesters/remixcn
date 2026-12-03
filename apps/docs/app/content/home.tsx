// The landing page, after shadcn/ui's home page (MIT, Copyright (c) 2023
// shadcn; SOURCES.md names the files): an announcement of a shipped feature,
// the approved phrase as its heading (C-976), a short introduction, the two
// ways in, Get Started and View Components (C-979), and the examples gallery
// across the whole width. It has no docs sidebar; the shared header and the
// footer with the credits frame it as every page.
import { Hero } from '../hero.tsx'
import type { DocsPage } from '../page.ts'
import { Showcase } from '../public/showcase.tsx'
import { href, seoPhrase } from '../site.ts'

const summary =
  'RemixCN is shadcn/ui for Remix: a Remix V3 component library of accessible Remix 3 UI components. Copy them into your app and own their source: they need nothing but remix.'

/** What search results and link previews say about the project, and the short description for the repository's About. */
export const projectDescription =
  'shadcn/ui for Remix: a Remix V3 component library of accessible Remix 3 UI components you copy and own, with a Remix 3 shadcn registry, CLI and MCP server.'

export const page: DocsPage = {
  path: '',
  title: seoPhrase,
  summary,
  seo: { description: projectDescription },
  landing: true,
  sections: [],
  Content: () => () => (
    <>
      <Hero
        id="home-title"
        title={seoPhrase}
        summary={summary}
        primary={{ title: 'Get Started', href: href('docs/installation/') }}
        secondary={{ title: 'View Components', href: href('docs/components/') }}
      />
      <Showcase home={href()} />
    </>
  ),
}
