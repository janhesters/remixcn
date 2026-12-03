// The landing page, after shadcn/ui's home page (MIT, Copyright (c) 2023
// shadcn; SOURCES.md names the files): an announcement of a shipped feature,
// the approved phrase as its heading (C-976), a short introduction, the two
// ways in, Get Started and View Components (C-979), and the examples gallery
// across the whole width. It has no docs sidebar; the shared header and the
// footer with the credits frame it as every page.
import { css } from 'remix/component'

import { Icon } from '../../../../registry/lib/icons.tsx'
import { badgeVariants } from '../../../../registry/ui/badge.tsx'
import { buttonVariants } from '../../../../registry/ui/button.tsx'
import type { DocsPage } from '../page.ts'
import { Showcase } from '../public/showcase.tsx'
import { href, seoPhrase } from '../site.ts'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: string) => ({ fontSize: `var(--text-${size})`, lineHeight: `var(--text-${size}--line-height)` })

const styles = {
  hero: css({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: space(2),
    paddingBlock: space(8),
    paddingInline: space(6),
    textAlign: 'center',
    '@media (width >= 48rem)': { paddingBlock: `${space(16)} ${space(8)}` },
    '@media (width >= 64rem)': { paddingBlock: `${space(20)} ${space(12)}` },
    '@media (width >= 80rem)': { gap: space(4) },
  }),
  announcement: css({
    maxWidth: '100%',
    whiteSpace: 'normal',
    backgroundColor: 'var(--muted)',
    textDecoration: 'none',
    '& svg': { width: '0.75rem', height: '0.75rem' },
  }),
  h1: css({
    maxWidth: '56rem',
    margin: 0,
    ...text('3xl'),
    lineHeight: 1.1,
    fontWeight: 600,
    letterSpacing: '-0.025em',
    textWrap: 'balance',
    overflowWrap: 'anywhere',
    color: 'var(--primary)',
    '@media (width >= 80rem)': { fontSize: '3rem', lineHeight: 1.1, letterSpacing: '-0.05em' },
  }),
  lead: css({
    maxWidth: '56rem',
    margin: 0,
    ...text('base'),
    color: 'var(--foreground)',
    textWrap: 'balance',
    '@media (width >= 40rem)': text('lg'),
  }),
  actions: css({
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space(2),
    width: '100%',
    paddingBlockStart: space(2),
    '& [data-slot]': { boxShadow: 'none' },
  }),
  start: css({ height: '35px' }),
}

const summary =
  'RemixCN is shadcn/ui for Remix: a Remix V3 component library of accessible Remix 3 UI components. Copy them into your app and own their source: they need nothing but remix.'

/** What search results and link previews say about the project, and the short description for the repository's About. */
export const projectDescription =
  'shadcn/ui for Remix: a Remix V3 component library of accessible Remix 3 UI components you copy and own, with a Remix 3 shadcn registry, CLI and MCP server.'

/** The shipped feature the pill announces, and where it leads. */
const announcement = { title: 'AI Elements for chat and agents', path: 'docs/ai-elements/' }

function ArrowRight() {
  return () => (
    <Icon>
      <path d="M4.5 12h15M13.5 6l6 6-6 6" />
    </Icon>
  )
}

export const page: DocsPage = {
  path: '',
  title: seoPhrase,
  summary,
  seo: { description: projectDescription },
  landing: true,
  sections: [],
  Content: () => () => (
    <>
      <section aria-labelledby="home-title" mix={styles.hero}>
        <a
          href={href(announcement.path)}
          data-docs-announcement=""
          mix={[badgeVariants({ variant: 'secondary' }), styles.announcement]}
        >
          {announcement.title} <ArrowRight />
        </a>
        <h1 id="home-title" mix={styles.h1}>
          {seoPhrase}
        </h1>
        <p mix={styles.lead}>{summary}</p>
        <div mix={styles.actions}>
          <a href={href('docs/installation/')} mix={[buttonVariants(), styles.start]}>
            Get Started
          </a>
          <a href={href('docs/components/')} mix={buttonVariants({ variant: 'secondary' })}>
            View Components
          </a>
        </div>
      </section>
      <Showcase home={href()} />
    </>
  ),
}
