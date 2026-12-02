// The parts pages are written with, rendered on the server. Text and code
// arrive as strings and JSX, which Remix escapes, so no page needs a Markdown
// runtime and no snippet can add markup. The parts that run in the browser,
// a source pane's copy button and an example's guard, are client entries.
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../../../registry/ui/breadcrumb.tsx'
import { buttonVariants } from '../../../registry/ui/button.tsx'
import { Icon } from '../../../registry/lib/icons.tsx'
import type { IconProps } from '../../../registry/lib/icons.tsx'
import { visuallyHidden } from '../../../registry/lib/styles.ts'
import { typography } from '../../../registry/examples/typography.tsx'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../registry/ui/table.tsx'
import { ExampleGuard } from './public/example-guard.tsx'
import { SourcePane } from './public/source-pane.tsx'
import { href } from './site.ts'
import { readExample } from './source.ts'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: string) => ({ fontSize: `var(--text-${size})`, lineHeight: `var(--text-${size}--line-height)` })

// Restrained headings (C-977) at the reading sizes of shadcn/ui's docs
// (#184). Sizes and spacing read the custom properties docs.css sets on the
// page, so they grow a step on a narrow screen, as there, and the registry's
// theme keeps its own values. A word longer than the line, as at 320px with
// large text, breaks.
const heading = { margin: 0, overflowWrap: 'break-word', scrollMarginBlockStart: space(20) }
const body = { fontSize: 'var(--docs-body-size)', lineHeight: 'var(--docs-body-leading)' }
const styles = {
  header: css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(2) }),
  // The title keeps its row while it has 12rem; with less, as at 320px with
  // large text, the actions move below it.
  titleRow: css({ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: space(2) }),
  h1: css({
    ...heading,
    flex: '1 1 12rem',
    minWidth: 0,
    ...text('3xl'),
    fontWeight: 600,
    letterSpacing: '-0.025em',
    textWrap: 'balance',
  }),
  // Centered on the title's first line, at the end of its row.
  titleActions: css({
    display: 'flex',
    alignItems: 'center',
    gap: space(2),
    minHeight: `calc(var(--text-3xl) * var(--text-3xl--line-height))`,
    marginInlineStart: 'auto',
  }),
  hidden: css(visuallyHidden),
  // Shown from 40rem, as on shadcn/ui's site, where the title's arrows have
  // room for named links below the article too.
  pager: css({
    display: 'none',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: space(2),
    '@media (width >= 40rem)': { display: 'flex' },
  }),
  lead: css({
    margin: 0,
    fontSize: 'var(--docs-lead-size)',
    lineHeight: 'var(--text-base--line-height)',
    color: 'var(--muted-foreground)',
    '@media (width >= 40rem)': { maxWidth: '80%', textWrap: 'balance' },
  }),
  section: css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--docs-flow)' }),
  h2: css({
    ...heading,
    fontSize: 'var(--docs-h2-size)',
    lineHeight: 'var(--text-xl--line-height)',
    fontWeight: 600,
  }),
  h3: css({ ...heading, ...text('base'), fontWeight: 600 }),
  p: css({ margin: 0, ...body }),
  list: css({
    margin: 0,
    paddingInlineStart: space(6),
    ...body,
    '& > li:not(:first-child)': { marginBlockStart: space(2) },
  }),
  // Regular weight, and a step smaller than the text around it.
  code: css({
    position: 'relative',
    paddingInline: '0.3rem',
    paddingBlock: '0.2rem',
    borderRadius: 'var(--radius-sm)',
    backgroundColor: 'var(--muted)',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.85em',
    fontWeight: 400,
    overflowWrap: 'break-word',
  }),
  link: css({ '&:hover': { textDecorationThickness: '2px' } }),
  example: css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(3) }),
  description: css({ margin: 0, ...text('sm'), color: 'var(--muted-foreground)', maxWidth: '72ch' }),
  preview: css({
    position: 'relative',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: space(4),
    padding: space(6),
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    '@media (width < 40rem)': { padding: space(4) },
  }),
  // Shows at once without scripting, and after two seconds while the guard
  // still hasn't run, such as when its script never loads.
  pendingNote: css({
    '@keyframes remixcn-docs-pending-note': {
      to: { position: 'static', visibility: 'visible', height: 'auto', overflow: 'visible' },
    },
    margin: 0,
    ...text('sm'),
    color: 'var(--muted-foreground)',
    position: 'absolute',
    insetInline: 0,
    visibility: 'hidden',
    height: 0,
    overflow: 'hidden',
    ':where([data-pending]) > &': { animation: 'remixcn-docs-pending-note 0s 2s forwards' },
    '@media (scripting: none)': { position: 'static', visibility: 'visible', height: 'auto', overflow: 'visible' },
  }),
}

export interface Crumb {
  title: string
  path: string
}

/**
 * The page's place in the site, its title and its summary. The title's
 * actions, such as the links to the previous and next pages, sit at the end
 * of its row.
 */
export function PageHeader(handle: Handle<{ crumbs: Crumb[]; title: string; summary: string; actions?: RemixNode }>) {
  return () => {
    let { crumbs, title, summary, actions } = handle.props

    return (
      <header mix={styles.header}>
        {crumbs.length > 0 ? (
          <Breadcrumb>
            <BreadcrumbList>
              {crumbs.flatMap((crumb) => [
                <BreadcrumbItem key={crumb.path}>
                  <BreadcrumbLink href={href(crumb.path)}>{crumb.title}</BreadcrumbLink>
                </BreadcrumbItem>,
                <BreadcrumbSeparator key={`${crumb.path}-separator`} />,
              ])}
              <BreadcrumbItem>
                <BreadcrumbPage>{title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        ) : null}
        <div data-docs-title-row="" mix={styles.titleRow}>
          <h1 mix={styles.h1}>{title}</h1>
          {actions ? (
            <div data-docs-title-actions="" mix={styles.titleActions}>
              {actions}
            </div>
          ) : null}
        </div>
        <p mix={styles.lead}>{summary}</p>
      </header>
    )
  }
}

function ArrowLeftIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M20 12H4" />
      <path d="m10 6-6 6 6 6" />
    </Icon>
  )
}

function ArrowRightIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M4 12h16" />
      <path d="m14 6 6 6-6 6" />
    </Icon>
  )
}

export interface PageLink {
  title: string
  href: string
}

export interface NeighborProps {
  previous?: PageLink
  next?: PageLink
}

/** Arrows to the previous and next pages, beside the title on every screen, each named by its page. */
export function TitlePager(handle: Handle<NeighborProps>) {
  return () => {
    let { previous, next } = handle.props
    let look = buttonVariants({ variant: 'secondary', size: 'icon-sm' })

    return (
      <>
        {previous ? (
          <a href={previous.href} rel="prev" mix={look}>
            <ArrowLeftIcon />
            <span mix={styles.hidden}>Previous: {previous.title}</span>
          </a>
        ) : null}
        {next ? (
          <a href={next.href} rel="next" mix={look}>
            <span mix={styles.hidden}>Next: {next.title}</span>
            <ArrowRightIcon />
          </a>
        ) : null}
      </>
    )
  }
}

/** The previous and next pages by name, below the article on wider screens. */
export function FooterPager(handle: Handle<NeighborProps>) {
  return () => {
    let { previous, next } = handle.props
    let look = buttonVariants({ variant: 'secondary', size: 'sm' })

    return (
      <nav aria-label="Previous and next pages" data-docs-pager="" mix={styles.pager}>
        {previous ? (
          <a href={previous.href} rel="prev" mix={look}>
            <ArrowLeftIcon data-icon="inline-start" />
            <span mix={styles.hidden}>Previous: </span>
            {previous.title}
          </a>
        ) : null}
        {next ? (
          <a href={next.href} rel="next" mix={look}>
            <span mix={styles.hidden}>Next: </span>
            {next.title}
            <ArrowRightIcon data-icon="inline-end" />
          </a>
        ) : null}
      </nav>
    )
  }
}

export interface SectionInfo {
  id: string
  title: string
}

/**
 * A section of a page, with the heading the table of contents links to. The
 * search finds its heading and text, unless `unsearched` keeps it out, as for
 * the credits every component page repeats.
 */
export function Section(handle: Handle<SectionInfo & { unsearched?: boolean; children?: RemixNode }>) {
  return () => (
    <section
      aria-labelledby={handle.props.id}
      data-docs-unsearched={handle.props.unsearched ? '' : undefined}
      mix={styles.section}
    >
      <h2 id={handle.props.id} mix={styles.h2}>
        {handle.props.title}
      </h2>
      {handle.props.children}
    </section>
  )
}

/** A heading inside a section, with an id to link to. */
export function H3(handle: Handle<{ id: string; children?: RemixNode }>) {
  return () => (
    <h3 id={handle.props.id} mix={styles.h3}>
      {handle.props.children}
    </h3>
  )
}

const cell = css({ whiteSpace: 'normal', verticalAlign: 'top', '& code': { overflowWrap: 'break-word' } })

/**
 * A reference table: a column heading for each column, and a row of cells.
 * It scrolls sideways in its own region on a narrow screen, so the page doesn't.
 */
export function ReferenceTable(handle: Handle<{ label: string; columns: string[]; rows: RemixNode[][] }>) {
  return () => {
    let { label, columns, rows } = handle.props
    return (
      <Table containerProps={{ role: 'region', 'aria-label': label, tabIndex: 0 }}>
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column} scope="col">
                {column}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, index) => (
            <TableRow key={index}>
              {row.map((value, column) => (
                <TableCell key={column} mix={cell}>
                  {value}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    )
  }
}

export function P(handle: Handle<{ children?: RemixNode }>) {
  return () => <p mix={styles.p}>{handle.props.children}</p>
}

export function List(handle: Handle<{ children?: RemixNode; ordered?: boolean }>) {
  return () =>
    handle.props.ordered ? (
      <ol mix={styles.list}>{handle.props.children}</ol>
    ) : (
      <ul mix={styles.list}>{handle.props.children}</ul>
    )
}

export function Code(handle: Handle<{ children?: RemixNode }>) {
  return () => <code mix={styles.code}>{handle.props.children}</code>
}

/** A link to a page of the site (`to`, such as `docs/cli/`) or to another site (`href`). */
export function A(handle: Handle<{ to?: string; href?: string; children?: RemixNode }>) {
  return () => (
    <a
      href={handle.props.to === undefined ? handle.props.href : href(handle.props.to)}
      mix={[typography.link, styles.link]}
    >
      {handle.props.children}
    </a>
  )
}

/** Code to read and copy, such as a command or a usage snippet. */
export function Snippet(handle: Handle<{ title: string; code: string; label: string }>) {
  return () => <SourcePane title={handle.props.title} code={handle.props.code} label={handle.props.label} />
}

export interface ExampleProps {
  id: string
  title: string
  description: RemixNode
  /** The example file in registry/examples, and the export the preview renders. */
  file: string
  name: string
  /**
   * A height for an example that fills the window in an app, such as a
   * Sidebar layout: its preview then contains it, fixed parts too, at that
   * height, and its page scrolls inside.
   */
  contained?: string
  children?: RemixNode
}

/**
 * One example: the component running in its own preview, its guard, and its
 * source. Each example hydrates on its own, and the guard keeps its forms and
 * links on the page, so it can't reset another example or move the page.
 * Until the guard runs, the example is inert: without scripting, or while
 * the guard's script loads or if it never does, nothing in it can submit,
 * follow a link or take focus, and a note says it runs with JavaScript.
 */
export function Example(handle: Handle<ExampleProps>) {
  return () => {
    let { id, title, description, file, name, contained, children } = handle.props

    return (
      <section aria-labelledby={id} data-docs-example={name} mix={styles.example}>
        <h3 id={id} mix={styles.h3}>
          {title}
        </h3>
        <p mix={styles.description}>{description}</p>
        <div data-docs-preview="" data-pending="" mix={styles.preview}>
          <div
            data-docs-canvas=""
            data-docs-contained={contained === undefined ? undefined : ''}
            inert
            mix={contained === undefined ? undefined : css({ height: contained })}
          >
            {children}
          </div>
          <p mix={styles.pendingNote}>This example runs with JavaScript. Its source is below.</p>
          <ExampleGuard />
        </div>
        <SourcePane title={name} code={readExample(file, name)} label={`the ${name} source`} />
      </section>
    )
  }
}
