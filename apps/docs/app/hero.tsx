// The hero that opens the home page and the Blocks gallery, after shadcn/ui's
// PageHeader and Announcement (MIT, Copyright (c) 2023 shadcn; SOURCES.md
// names the files): an announcement of a shipped feature, the heading, a
// short introduction and the ways in, centered across the whole width.
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { Icon } from '../../../registry/lib/icons.tsx'
import { badge } from '../../../registry/ui/badge.tsx'
import { button } from '../../../registry/ui/button.tsx'

import { href } from './site.ts'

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
  primary: css({ height: '35px' }),
}

/** The shipped feature the pill announces, and where it leads. The same on every hero, as shadcn/ui's Announcement is. */
const announcement = { title: 'AI Elements for chat and agents', path: 'docs/ai-elements/' }

function ArrowRight() {
  return () => (
    <Icon>
      <path d="M4.5 12h15M13.5 6l6 6-6 6" />
    </Icon>
  )
}

export interface HeroAction {
  title: string
  href: string
  /** Optional Remix link prefetch trigger for read-only docs destinations. */
  prefetch?: 'intent' | 'viewport'
}

export interface HeroProps {
  /** The heading's id, which names the hero's region. */
  id: string
  title: string
  summary: string
  /** The main way in, a primary button. */
  primary: HeroAction
  /** The other way in, a secondary button. */
  secondary: HeroAction
  /** What follows the two ways in on this page alone, such as the home page's Copy prompt for your agent. */
  children?: RemixNode
}

/** A page's opening: the announcement, its heading, its introduction and two ways in. */
export function Hero(handle: Handle<HeroProps>) {
  return () => {
    let { id, title, summary, primary, secondary, children } = handle.props

    return (
      <section aria-labelledby={id} data-docs-hero="" mix={styles.hero}>
        <a
          href={href(announcement.path)}
          data-docs-announcement=""
          mix={[badge({ variant: 'secondary' }), styles.announcement]}
        >
          {announcement.title} <ArrowRight />
        </a>
        <h1 id={id} mix={styles.h1}>
          {title}
        </h1>
        <p mix={styles.lead}>{summary}</p>
        <div mix={styles.actions}>
          <a href={primary.href} data-rmx-prefetch={primary.prefetch} mix={[button(), styles.primary]}>
            {primary.title}
          </a>
          <a href={secondary.href} data-rmx-prefetch={secondary.prefetch} mix={button({ variant: 'secondary' })}>
            {secondary.title}
          </a>
        </div>
        {children}
      </section>
    )
  }
}
