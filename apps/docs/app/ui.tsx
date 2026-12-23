// The parts pages are written with, rendered on the server. Text and code
// arrive as strings and JSX, which Remix escapes, so no page needs a Markdown
// runtime and no snippet can add markup. The parts that run in the browser,
// a source pane's copy button and an example's guard, are client entries.
import { css } from 'remix/component'
import type { Handle, RemixNode, SerializableObject } from 'remix/component'

import { breadcrumb } from '../../../registry/ui/breadcrumb.tsx'
import { alert } from '../../../registry/ui/alert.tsx'
import { button } from '../../../registry/ui/button.tsx'
import { ChevronDownIcon, Icon } from '../../../registry/lib/icons.tsx'
import type { IconProps } from '../../../registry/lib/icons.tsx'
import { mergeStyles, transition, visuallyHidden } from '../../../registry/lib/styles.ts'
import { table } from '../../../registry/ui/table.tsx'
import { codeBlock, CodeBlockContent } from '../../../registry/ui/code-block.tsx'
import type { FrameSize, Stepped } from './example-frames.ts'
import { examplePreviewEntry, GuardedExample } from './public/example-guard.tsx'
import type { PreviewOptions } from './public/example-guard.tsx'
import { languagePreviewEntry } from './public/example-languages.tsx'
import { isEligibleDocsHref } from './public/docs-nav.ts'
import { isPlain, languageOf, tokenize } from './public/highlight.ts'
import type { Language } from './public/highlight.ts'
import { MethodTabs, methodIds } from './public/install-tabs.tsx'
import {
  codeForeground,
  codeSurface,
  CopyShownCode,
  numberedLines,
  SourcePane,
  ToneText,
  toneLines,
  toneNodes,
  toneRule,
} from './public/source-pane.tsx'
import { href } from './site.ts'
import { exampleUrl, readExample } from './source.ts'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: string) => ({ fontSize: `var(--text-${size})`, lineHeight: `var(--text-${size}--line-height)` })

// Restrained headings (C-977) at the reading sizes of shadcn/ui's docs
// (#184). Sizes and spacing read the custom properties docs.css sets on the
// page, so they grow a step on a narrow screen, as there, and the registry's
// theme keeps its own values. A word longer than the line, as at 320px with
// large text, breaks.
const heading = { margin: 0, overflowWrap: 'break-word', scrollMarginBlockStart: space(20) }
const body = { fontSize: 'var(--docs-body-size)', lineHeight: 'var(--docs-body-leading)' }
const h2 = {
  ...heading,
  fontSize: 'var(--docs-h2-size)',
  lineHeight: 'var(--text-xl--line-height)',
  fontWeight: 600,
}
const description = { margin: 0, ...text('sm'), color: 'var(--muted-foreground)', maxWidth: '72ch' }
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
  // Centered on the title's first line, at the end of its row. With large
  // text on a narrow screen, the page links wrap below Copy Page.
  titleActions: css({
    display: 'flex',
    flexWrap: 'wrap',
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
  h2: css(h2),
  // The lead example's heading and description are for screen readers while
  // scripting runs its preview, as Base UI's docs show their first demo, and
  // show without scripting, where the preview waits and View Code is the way in.
  leadHeading: css({ ...h2, '@media (scripting: enabled)': visuallyHidden }),
  leadDescription: css({ ...description, '@media (scripting: enabled)': visuallyHidden }),
  h3: css({ ...heading, ...text('base'), fontWeight: 600 }),
  // An example's title and description read as the page's own headings and text, as the reference's do.
  exampleTitle: css(h2),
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
  link: css({
    color: 'var(--primary)',
    fontWeight: 500,
    textDecoration: 'underline',
    textUnderlineOffset: '4px',
    '&:hover': { textDecorationThickness: '2px' },
  }),
  example: css({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: space(4),
    scrollMarginBlockStart: space(20),
  }),
  // An earlier id takes no grid row, so it adds no gap, and lands where the example starts.
  earlierAnchor: css({ position: 'absolute', scrollMarginBlockStart: space(20) }),
  // The source, closed behind View Code until the reader opens it, natively,
  // so it opens by keyboard and without scripting too.
  source: css({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: space(2),
    minWidth: 0,
  }),
  toggle: css({
    position: 'relative',
    display: 'grid',
    justifyItems: 'center',
    listStyle: 'none',
    cursor: 'pointer',
    borderRadius: 'var(--radius-lg)',
    '&::-webkit-details-marker': { display: 'none' },
    '&::marker': { content: '""' },
    ':where(:not([open])) > &': {
      overflow: 'hidden',
      border: '1px solid var(--input)',
      backgroundColor: 'light-dark(transparent, color-mix(in oklab, var(--input) 15%, transparent))',
    },
    ':where([open]) > &': { justifyItems: 'end' },
  }),
  // The first lines, faded, under the closed toggle. Only the eye needs them:
  // the toggle's name is its label, and the pane below holds the source.
  peek: css({
    display: 'block',
    width: '100%',
    height: '8rem',
    margin: 0,
    padding: space(4),
    overflow: 'hidden',
    fontFamily: 'var(--font-mono)',
    ...text('sm'),
    lineHeight: 1.625,
    whiteSpace: 'pre',
    maskImage: 'linear-gradient(to bottom, black 20%, transparent)',
    ':where([open]) > summary > &': { display: 'none' },
  }),
  label: css({
    display: 'inline-flex',
    alignItems: 'center',
    gap: space(1.5),
    paddingBlock: space(1.5),
    paddingInline: space(3),
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-md)',
    backgroundColor: 'var(--background)',
    color: 'var(--foreground)',
    ...text('sm'),
    fontWeight: 500,
    boxShadow: 'var(--shadow-xs)',
    ':where(summary:hover) > &': { backgroundColor: 'var(--accent)' },
    ':where(:not([open])) > summary > &': {
      position: 'absolute',
      insetBlockEnd: space(4),
    },
  }),
  showLabel: css({ ':where([open]) > summary > * > &': { display: 'none' } }),
  hideLabel: css({ ':where(:not([open])) > summary > * > &': { display: 'none' } }),
  // The toggle draws its focus ring around the label the reader sees.
  focus: css({
    '&:focus-visible': { outline: 'none' },
    '&:focus-visible > [data-docs-code-label]': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
  }),
}

// The installation methods' panels. Once the tabs run, the selected tab
// shows its panel. Without scripting, and two seconds after the page shows
// while the tabs' script still hasn't run, such as when it loads slowly or
// never, every panel shows under its own heading, so its files stay readable.
// Remix layers each css() rule apart, so one rule holds all of it.
const tabsReady = '[data-docs-install-tabs][data-docs-ready]'

const pendingHidden = {
  position: 'absolute',
  insetInline: 0,
  visibility: 'hidden',
  height: 0,
  overflow: 'hidden',
  animation: 'remixcn-docs-install-pending 0s 2s forwards',
} as const

const pendingKeyframes = {
  '@keyframes remixcn-docs-install-pending': {
    to: { position: 'static', visibility: 'visible', height: 'auto', overflow: 'visible' },
  },
}

function methodsRule(values: string[]) {
  return css({
    ...pendingKeyframes,
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: space(4),
    scrollMarginBlockStart: space(20),
    '& > [data-docs-install-panel]': {
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1fr)',
      gap: space(4),
      scrollMarginBlockStart: space(20),
    },
    '@media (scripting: enabled)': {
      [`&:has(${tabsReady}) > [data-docs-install-panel]`]: { display: 'none' },
      [`&:not(:has(${tabsReady})) > [data-docs-install-panel]`]: pendingHidden,
    },
    ...Object.fromEntries(
      values.map((value) => [
        `&:has([data-docs-install-tabs] [role="tab"][value="${value}"][aria-selected="true"]) > [data-docs-install-panel="${value}"]`,
        {
          display: 'grid',
          position: 'static',
          visibility: 'visible',
          height: 'auto',
          overflow: 'visible',
          animation: 'none',
        },
      ]),
    ),
  })
}

const methodHeading = css({
  ...pendingKeyframes,
  ...heading,
  ...text('base'),
  fontWeight: 600,
  '@media (scripting: enabled)': {
    [`:where([data-docs-install]:has(${tabsReady})) > * > &`]: { display: 'none' },
    [`:where([data-docs-install]:not(:has(${tabsReady}))) > * > &`]: pendingHidden,
  },
})

export interface MethodPanel {
  /** The tab's value, such as `command`. */
  value: string
  /** The tab's label, and the panel's heading without scripting, such as Command. */
  title: string
  /** The id of the panel's heading, which a link or a search result may name to select its tab, such as `manual`. */
  panel: string
  content: RemixNode
}

/**
 * Ways to install, as tabs: Command first. The panels are the page's own
 * content, so the source panes and command blocks in them hydrate on their
 * own, and without scripting each shows in turn under its heading. Each
 * heading has the id a link names, such as `manual`, so the search index
 * finds the panel's text under it, and a link to it selects its tab. Each
 * panel has an id of its own, which its tab names in aria-controls, and is
 * a tab stop, since it opens with text before its first control, so Tab from
 * the tabs reaches that text, as the ARIA tabs pattern advises.
 */
export function InstallMethods(handle: Handle<{ id: string; label: string; methods: MethodPanel[] }>) {
  return () => {
    let { id, label, methods } = handle.props
    let ids = methodIds(id)
    return (
      <div data-docs-install="" mix={methodsRule(methods.map((method) => method.value))}>
        <MethodTabs
          id={id}
          label={label}
          methods={methods.map(({ value, title, panel }) => ({ value, title, panel }))}
        />
        {methods.map((method) => (
          <section
            key={method.value}
            id={ids.panel(method.value)}
            role="tabpanel"
            aria-labelledby={ids.tab(method.value)}
            tabindex={0}
            data-docs-install-panel={method.value}
          >
            <h3 id={method.panel} mix={methodHeading}>
              {method.title}
            </h3>
            {method.content}
          </section>
        ))}
      </div>
    )
  }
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
          <nav aria-label="breadcrumb" data-docs-breadcrumb="">
            <ol mix={breadcrumb()}>
              {crumbs.flatMap((crumb) => [
                <li key={crumb.path}>
                  <a href={href(crumb.path)} mix={breadcrumb.link()}>
                    {crumb.title}
                  </a>
                </li>,
                <li key={`${crumb.path}-separator`} mix={breadcrumb.separator()} />,
              ])}
              <li>
                <span aria-current="page" mix={breadcrumb.page()}>
                  {title}
                </span>
              </li>
            </ol>
          </nav>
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
    let look = button({ variant: 'secondary', size: 'icon' })

    return (
      <>
        {previous ? (
          <a
            href={previous.href}
            rel="prev"
            data-rmx-prefetch={isEligibleDocsHref(previous.href) ? 'viewport' : undefined}
            mix={look}
          >
            <ArrowLeftIcon />
            <span mix={styles.hidden}>Previous: {previous.title}</span>
          </a>
        ) : null}
        {next ? (
          <a
            href={next.href}
            rel="next"
            data-rmx-prefetch={isEligibleDocsHref(next.href) ? 'viewport' : undefined}
            mix={look}
          >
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
    let look = button({ variant: 'secondary' })

    return (
      <nav aria-label="Previous and next pages" data-docs-pager="" mix={styles.pager}>
        {previous ? (
          <a
            href={previous.href}
            rel="prev"
            data-rmx-prefetch={isEligibleDocsHref(previous.href) ? 'viewport' : undefined}
            mix={look}
          >
            <ArrowLeftIcon data-icon="inline-start" />
            <span mix={styles.hidden}>Previous: </span>
            {previous.title}
          </a>
        ) : null}
        {next ? (
          <a
            href={next.href}
            rel="next"
            data-rmx-prefetch={isEligibleDocsHref(next.href) ? 'viewport' : undefined}
            mix={look}
          >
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
  /** Headings inside the section that the table of contents lists under it, such as a page's examples. */
  subsections?: SectionInfo[]
}

/**
 * A section of a page, with the heading the table of contents links to. The
 * search finds its heading and text, unless `unsearched` keeps it out, as for
 * the credits every component page repeats.
 */
export function Section(
  handle: Handle<Omit<SectionInfo, 'subsections'> & { unsearched?: boolean; children?: RemixNode }>,
) {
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
      <div role="region" aria-label={label} tabIndex={0} mix={table.container()}>
        <table mix={table()}>
          <thead mix={table.header()}>
            <tr mix={table.row()}>
              {columns.map((column) => (
                <th key={column} scope="col" mix={table.head()}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody mix={table.body()}>
            {rows.map((row, index) => (
              <tr key={index} mix={table.row()}>
                {row.map((value, column) => (
                  <td key={column} mix={[table.cell(), cell]}>
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
}

// The parts of the guides that set content off: a callout, task cards, a
// question that opens in place and a rule, after shadcn/ui's guides (#236).
const guideStyles = {
  callout: css({
    scrollMarginBlockStart: space(20),
    paddingInline: space(4),
    paddingBlock: space(3),
    borderColor: 'transparent',
    borderRadius: 'var(--radius-xl)',
    backgroundColor: 'var(--muted)',
    color: 'var(--foreground)',
  }),
  calloutBody: css({
    ...body,
    fontSize: 'var(--text-sm)',
    lineHeight: '1.625',
    overflowWrap: 'break-word',
    '& p': { margin: 0 },
  }),
  cards: css({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: space(4),
    margin: 0,
    padding: 0,
    listStyle: 'none',
    '@media (width >= 40rem)': {
      gap: space(6),
      '&[data-columns="2"]': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
      '&[data-columns="3"]': { gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' },
    },
  }),
  cardItem: css({ display: 'grid', minWidth: 0 }),
  // The whole card is its link, as on shadcn/ui's site, so the theme's focus
  // ring goes around it.
  card: css({
    display: 'grid',
    minWidth: 0,
    alignContent: 'start',
    gap: space(1),
    padding: space(6),
    border: '1px solid transparent',
    borderRadius: 'var(--radius-xl)',
    backgroundColor: 'var(--muted)',
    color: 'var(--foreground)',
    textDecoration: 'none',
    ...transition('background-color'),
    '&:hover': { backgroundColor: 'var(--accent)' },
  }),
  cardTitle: css({ ...text('base'), fontWeight: 500, overflowWrap: 'anywhere' }),
  cardText: css({
    ...text('sm'),
    color: 'var(--muted-foreground)',
    overflowWrap: 'anywhere',
  }),
  question: css({ borderBlockEnd: '1px solid var(--border)' }),
  questionSummary: css({
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: space(4),
    paddingBlock: space(4),
    ...text('sm'),
    fontWeight: 500,
    cursor: 'pointer',
    listStyle: 'none',
    '&::-webkit-details-marker': { display: 'none' },
    '&::marker': { content: '""' },
    '&:hover': { textDecoration: 'underline' },
    '& > svg': {
      flexShrink: 0,
      width: '1rem',
      height: '1rem',
      translate: '0 0.125rem',
      color: 'var(--muted-foreground)',
      ...transition('rotate'),
    },
    ':where([open]) > & > svg': { rotate: '180deg' },
  }),
  answer: css({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: space(3),
    paddingBlockEnd: space(4),
    ...text('sm'),
    '& p': { margin: 0 },
  }),
  rule: css({ width: '100%', margin: 0, border: 0, borderBlockStart: '1px solid var(--border)' }),
}

/**
 * A paragraph. With `twin`, the page's Markdown twin reads that shorter text
 * instead, such as a direct instruction that links the guide which explains it
 * in full, while the page shows `children`.
 */
export function P(handle: Handle<{ children?: RemixNode; twin?: RemixNode }>) {
  return () => {
    let { children, twin } = handle.props
    if (twin === undefined) return <p mix={styles.p}>{children}</p>
    return (
      <>
        <p mix={styles.p} data-docs-page-only="">
          {children}
        </p>
        <p hidden data-docs-twin-only="">
          {twin}
        </p>
      </>
    )
  }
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

/**
 * A link to a page of the site (`to`, such as `docs/cli/`) or to another site (`href`).
 * `document` leaves it to the browser as a full document load, without Remix's in-place navigation.
 */
export function A(handle: Handle<{ to?: string; href?: string; document?: boolean; children?: RemixNode }>) {
  return () => (
    <a
      href={handle.props.to === undefined ? handle.props.href : href(handle.props.to)}
      data-rmx-document={handle.props.document ? '' : undefined}
      mix={styles.link}
    >
      {handle.props.children}
    </a>
  )
}

/**
 * A note set off from the text, as shadcn's guides set theirs: a muted panel
 * whose label leads in bold, such as Note. It's static, so assistive
 * technology reads it in place as a note, and the Markdown file quotes it.
 */
export function Callout(handle: Handle<{ id?: string; label?: string; children?: RemixNode }>) {
  return () => {
    let { id, label, children } = handle.props
    return (
      <div id={id} role="note" data-docs-callout="" mix={[alert(), guideStyles.callout]}>
        <div mix={guideStyles.calloutBody}>
          <p>
            {label ? <strong>{label}: </strong> : null}
            {children}
          </p>
        </div>
      </div>
    )
  }
}

export interface TaskCard {
  title: string
  description: string
  /** A page of the site or a section of one, such as `docs/registry/examples/` or `docs/installation/#manual`. */
  to: string
}

/**
 * Choices or next steps as cards in a grid, as shadcn's guides offer theirs:
 * each card is one link, its title and its description below. Below 40rem
 * they stack.
 */
export function TaskCards(handle: Handle<{ label: string; cards: TaskCard[]; columns?: 2 | 3 }>) {
  return () => {
    let { label, cards, columns = 2 } = handle.props
    return (
      <ul role="list" aria-label={label} data-docs-cards="" data-columns={columns} mix={guideStyles.cards}>
        {cards.map((card) => (
          <li key={card.to} mix={guideStyles.cardItem}>
            <a href={href(card.to)} mix={guideStyles.card}>
              <span data-docs-card-title="" mix={guideStyles.cardTitle}>
                {card.title}
              </span>
              <span data-docs-card-text="" mix={guideStyles.cardText}>
                {card.description}
              </span>
            </a>
          </li>
        ))}
      </ul>
    )
  }
}

/** A question and its answer that open in place, natively, so they open by keyboard and without scripting. */
export function Question(handle: Handle<{ question: string; children?: RemixNode }>) {
  return () => (
    <details data-docs-question="" mix={guideStyles.question}>
      <summary mix={guideStyles.questionSummary}>
        <span>{handle.props.question}</span>
        <ChevronDownIcon />
      </summary>
      <div mix={guideStyles.answer}>{handle.props.children}</div>
    </details>
  )
}

/** The rule between the parts of a long reference, such as each command of the CLI. */
export function Rule() {
  return () => <hr mix={guideStyles.rule} />
}

/** A short label above a block it names, such as Options above a command's help. */
export function Label(handle: Handle<{ children?: RemixNode }>) {
  return () => (
    <p mix={styles.p}>
      <strong>{handle.props.children}</strong>
    </p>
  )
}

/**
 * Code to read and copy, such as a command or a usage snippet, colored by
 * its language: the title's, such as a file's extension or Terminal for
 * shell commands, unless `language` names another, as for a command's JSON
 * output.
 */
export function Snippet(handle: Handle<{ title: string; code: string; label: string; language?: Language }>) {
  return () => {
    let { title, code, label, language = languageOf(title) } = handle.props
    return <CodePane title={title} code={code} label={label} language={language} />
  }
}

/** One numbered step on the way to an example, such as defining its data. */
export interface ExampleStep {
  title: RemixNode
  /** A sentence or two under the title. */
  text?: RemixNode
  /** The code the step adds, under its file's name. */
  snippet?: { title: string; code: string; label: string }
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
  /**
   * The page's lead example, which opens the page before its Installation,
   * as Base UI's docs do. Its heading and description are there for screen
   * readers while scripting runs, and show without it. Its heading keeps the
   * id its link had before.
   */
  lead?: boolean
  /** Fills the preview's width, as a progress bar or a table needs, instead of sitting in its middle. */
  fill?: boolean
  /**
   * Puts the example at the top of its preview, at a width its content
   * doesn't change, as shadcn's previews with align="start" do. A panel that
   * opens then grows below its trigger, and the trigger stays where it was.
   */
  alignStart?: boolean
  /** Puts the example at the bottom of its preview from 40rem, and at its top below that, as align="end" does there. */
  alignEnd?: boolean
  /**
   * A width for an example that its own content sizes, such as a stack of
   * markers, up to the preview's. A panel it opens then can't widen it and
   * move its trigger sideways.
   */
  width?: string
  /**
   * Another id the example answers to, such as `examples` on a page whose
   * lead is its only example, so a link to the page's Examples lands on it.
   */
  anchor?: string
  /** Earlier ids that land on the example, such as one a removed example had. */
  anchors?: string[]
  /** The size of its frame, where it isn't the default. */
  frame?: FrameSize
  /** The numbered steps that build the example. The last one shows it. */
  steps?: ExampleStep[]
  /** Shows a right-to-left example under a bar where readers pick its language. */
  languages?: boolean
  /** The example module, such as `import * as examples from '…/checkbox-example.tsx'`. */
  module: Record<string, unknown>
  /** The props the example needs, plain data that its preview entry serializes. */
  props?: SerializableObject
}

const peekLines = 6

/** The first lines of the source, colored, for the closed View Code toggle. */
function Peek(handle: Handle<{ code: string; language: Language }>) {
  return () => {
    let { code, language } = handle.props
    return (
      <pre aria-hidden="true" data-docs-code-peek="" mix={[styles.peek, toneRule]}>
        {toneLines(code.split('\n', peekLines).join('\n'), language).map((line, index) => (
          <span key={index}>
            {toneNodes(line)}
            {'\n'}
          </span>
        ))}
      </pre>
    )
  }
}

export interface SourceDisclosureProps {
  /** The pane's title, such as the example's name or the path a file installs to. */
  title: string
  /** The text it shows and copies, exactly. */
  code: string
  /** What the copy button copies, for its name, such as "the ButtonForm source". */
  label: string
  language: Language
}

// Long code scrolls inside the pane, so the page keeps its place.
const paneContent = css({ maxHeight: '24rem' })

export interface CodePaneProps {
  /** The pane's title, such as a file's path, or Terminal for shell commands. */
  title: string
  /** The text it shows and copies, exactly. */
  code: string
  /** What the copy button copies, for its name, such as "the source of app/ui/button.tsx". */
  label: string
  language: Language
  /**
   * Leaves the code as text on the server, and colors it in the browser
   * once it shows, for a long file behind a disclosure.
   */
  colorOnOpen?: boolean
}

/**
 * Source the server renders, colored by its language, with a copy button
 * that copies the text it shows. The page carries the code once, where a
 * SourcePane also carries it in its props. Text, such as a command's
 * output, stays plain.
 */
export function CodePane(handle: Handle<CodePaneProps>) {
  return () => {
    let { title, code, label, language, colorOnOpen = false } = handle.props
    let plain = isPlain(language)
    return (
      <div data-docs-source="" data-language={language} mix={codeBlock()}>
        <div mix={codeBlock.header()}>
          <span mix={codeBlock.title()}>{title}</span>
          <div mix={codeBlock.actions()}>
            <CopyShownCode label={label} />
          </div>
        </div>
        <CodeBlockContent
          aria-label={title}
          data-docs-highlight={colorOnOpen && !plain ? language : undefined}
          mix={[paneContent, toneRule]}
        >
          {colorOnOpen || plain ? code : <ToneText tokens={tokenize(code, language)} />}
        </CodeBlockContent>
      </div>
    )
  }
}

/**
 * A file behind View Code, a native disclosure: it opens and closes by
 * keyboard and pointer, also without scripting, and its pane copies the
 * source once its script runs. The file renders as text and is colored in the
 * browser once it's opened, so a page of long files stays small.
 */
export function SourceDisclosure(handle: Handle<SourceDisclosureProps>) {
  return () => {
    let { title, code, label, language } = handle.props
    return (
      <details data-docs-code="" mix={styles.source}>
        <summary data-docs-code-toggle="" mix={[styles.toggle, styles.focus]}>
          <Peek code={code} language={language} />
          <span data-docs-code-label="" mix={styles.label}>
            <span mix={styles.showLabel}>View Code</span>
            <span mix={styles.hideLabel}>Hide Code</span>
            <span mix={styles.hidden}> for {title}</span>
          </span>
        </summary>
        <CodePane title={title} code={code} label={label} language={language} colorOnOpen />
      </details>
    )
  }
}

const fileStyles = {
  file: css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(2), minWidth: 0 }),
  path: css({ margin: 0, ...text('sm'), fontWeight: 500, overflowWrap: 'anywhere' }),
  shared: css({ margin: 0, ...text('sm'), color: 'var(--muted-foreground)', overflowWrap: 'anywhere' }),
}

/**
 * A file to copy by hand: the path it goes to, and its source behind View Code.
 * A file another item ships says so under its path: it goes to the same path
 * for every component that uses it, so a reader copies it once. It also names
 * the Markdown file that holds that item's files to copy, which the page's
 * Markdown twin links instead of repeating it.
 */
export function FileSource(handle: Handle<{ path: string; code: string; shared?: { item: string; href: string } }>) {
  return () => {
    let { path, code, shared } = handle.props
    return (
      <div
        data-docs-file={path}
        data-docs-file-item={shared?.item}
        data-docs-file-copy={shared?.href}
        mix={fileStyles.file}
      >
        <p mix={fileStyles.path}>
          <Code>{path}</Code>
        </p>
        {shared ? (
          <p data-docs-file-shared="" mix={fileStyles.shared}>
            Shared: part of <Code>{`@remixcn/${shared.item}`}</Code>, which other components use too. It goes to the
            same path for each of them, so copy it once.
          </p>
        ) : null}
        <SourceDisclosure title={path} code={code} label={`the source of ${path}`} language={languageOf(path)} />
      </div>
    )
  }
}

// The frame of an example, after shadcn's docs (#1482): one bordered box that
// holds the preview and, under a line, its code.
const frameStyles = {
  // Clips to its corners without becoming a scroll container, so focus in an
  // example can't scroll the frame. Popups open in the top layer, over it.
  frame: css({
    display: 'flex',
    flexDirection: 'column',
    minWidth: 0,
    overflow: 'clip',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-2xl)',
  }),
  // The code, folded to its first lines until the reader opens it, natively,
  // so it opens by keyboard and without scripting too.
  code: css({
    position: 'relative',
    minWidth: 0,
    borderBlockStart: '1px solid var(--border)',
    borderRadius: '0 0 var(--radius-2xl) var(--radius-2xl)',
    backgroundColor: codeSurface,
    color: codeForeground,
  }),
  // Closed, the toggle is the folded code. Open, it's a button beside Copy.
  toggle: css({
    position: 'relative',
    display: 'block',
    listStyle: 'none',
    cursor: 'pointer',
    '&::-webkit-details-marker': { display: 'none' },
    '&::marker': { content: '""' },
    ':where([open]) > &': {
      position: 'absolute',
      zIndex: 10,
      insetBlockStart: space(3),
      insetInlineEnd: space(11),
    },
    // It draws its focus ring around the button the reader sees.
    '&:focus-visible': { outline: 'none' },
    '&:focus-visible [data-docs-code-button]': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
  }),
  peek: css({
    display: 'block',
    margin: 0,
    paddingBlock: space(3.5),
    overflow: 'hidden',
    fontFamily: 'var(--font-mono)',
    fontSize: 'var(--text-sm)',
    lineHeight: 1.75,
    whiteSpace: 'pre',
    ':where([open]) > summary > &': { display: 'none' },
  }),
  // The fade over the folded code, from the line above it down.
  cover: css({
    position: 'absolute',
    inset: '-1px 0 0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBlockEnd: space(4),
    backgroundImage: `linear-gradient(to top, ${codeSurface}, color-mix(in oklab, ${codeSurface} 60%, transparent), transparent)`,
    ':where([open]) > summary > &': { display: 'none' },
  }),
  view: css(
    mergeStyles(
      {
        display: 'inline-flex',
        alignItems: 'center',
        boxSizing: 'border-box',
        minHeight: space(8),
        paddingInline: space(3),
        border: '1px solid light-dark(var(--border), var(--input))',
        borderRadius: 'var(--radius-lg)',
        backgroundColor: 'var(--background)',
        color: 'var(--foreground)',
        ...text('sm'),
        fontWeight: 500,
        whiteSpace: 'nowrap',
        ':where(summary:hover) &': { backgroundColor: 'var(--muted)', color: 'var(--accent-foreground)' },
      },
      transition('background-color', 'color'),
    ),
  ),
  hide: css(
    mergeStyles(
      {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        width: space(7),
        height: space(7),
        // Forced colors show the border where they drop the fill.
        border: '1px solid transparent',
        borderRadius: 'var(--radius-md)',
        backgroundColor: codeSurface,
        // Covers the code between its corners and Copy's.
        boxShadow: `${space(2)} 0 ${codeSurface}`,
        '& svg': { width: '1rem', height: '1rem', rotate: '180deg' },
        ':where(summary:hover) &': { backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' },
        ':where(:not([open])) > summary > &': { display: 'none' },
      },
      transition('background-color', 'color'),
    ),
  ),
}

const stepWidths = { xs: '30rem', sm: '40rem', md: '48rem', lg: '64rem' } as const

/** A custom property of the frame, with a media query for each width it changes at. */
function steppedProperty(name: string, value: Stepped | undefined): Parameters<typeof mergeStyles>[0] {
  if (value === undefined) return {}
  if (typeof value === 'string') return { [name]: value }
  let styles: Parameters<typeof mergeStyles>[0] = { [name]: value.base }
  for (let step of ['xs', 'sm', 'md', 'lg'] as const) {
    if (value[step] !== undefined) styles[`@media (width >= ${stepWidths[step]})`] = { [name]: value[step] }
  }
  return styles
}

/** What the preview inside reads: its least height, its padding and, for a stretched example, a row that fills it. */
function sizeStyles({ height, padding, stretch, surface }: FrameSize) {
  return css(
    mergeStyles(
      steppedProperty('--docs-preview-height', height),
      steppedProperty('--docs-preview-padding', padding),
      // Only a frame with a height of its own and the usual padding lends the example some of it.
      height === '0' || padding !== undefined || stretch ? { '--docs-canvas-spill': '0px' } : {},
      stretch
        ? {
            '--docs-preview-row': 'minmax(min-content, 1fr)',
            '--docs-canvas-display': 'grid',
            '--docs-canvas-align': 'stretch',
          }
        : {},
      surface ? { '--docs-preview-fill': `light-dark(oklch(0.98 0 0), transparent)` } : {},
    ),
  )
}

/** The box around an example's preview, and its code under it where it shows any. */
export function ExampleFrame(handle: Handle<{ size?: FrameSize; children?: RemixNode }>) {
  return () => {
    let { size = {}, children } = handle.props
    return (
      <div data-docs-frame="" mix={[frameStyles.frame, sizeStyles(size)]}>
        {children}
      </div>
    )
  }
}

/** How many lines the folded code shows, as shadcn's docs do. */
const foldedLines = 3

/**
 * An example's source under its preview: the first lines, numbered, under
 * View Code, then the whole source once it's open. It's a native disclosure,
 * so it opens and closes by keyboard and pointer, also without scripting, and
 * the preview above it stays as it is.
 */
function ExampleSource(handle: Handle<{ file: string; name: string }>) {
  return () => {
    let { file, name } = handle.props
    let code = readExample(file, name)
    return (
      <details data-docs-code="" mix={frameStyles.code}>
        <summary data-docs-code-toggle="" mix={frameStyles.toggle}>
          <pre aria-hidden="true" dir="ltr" data-docs-code-peek="" mix={[frameStyles.peek, numberedLines, toneRule]}>
            {toneLines(code.split('\n', foldedLines).join('\n'), 'tsx').map((line, index) => (
              <span key={index} data-docs-line="">
                {toneNodes(line)}
                {'\n'}
              </span>
            ))}
          </pre>
          <span mix={frameStyles.cover}>
            <span data-docs-code-label="" data-docs-code-button="" mix={frameStyles.view}>
              View Code<span mix={styles.hidden}> for {name}</span>
            </span>
          </span>
          <span data-docs-code-button="" mix={frameStyles.hide}>
            <ChevronDownIcon />
            <span mix={styles.hidden}>Hide Code for {name}</span>
          </span>
        </summary>
        <SourcePane title={name} code={code} label={`the ${name} source`} language="tsx" />
      </details>
    )
  }
}

const stepStyles = {
  // The numbers come from a counter, so the list keeps its role without its markers.
  list: css({
    counterReset: 'step',
    minWidth: 0,
    margin: 0,
    padding: 0,
    listStyle: 'none',
    '@media (width >= 48rem)': {
      marginInlineStart: space(4),
      paddingInlineStart: space(8),
      borderInlineStart: '1px solid var(--border)',
    },
  }),
  step: css({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: space(4),
    counterIncrement: 'step',
    '&:not(:first-child)': { marginBlockStart: space(8) },
    '&:first-child': { marginBlockStart: space(2) },
  }),
  title: css({
    ...heading,
    ...text('base'),
    fontWeight: 600,
    '&::before': {
      content: 'counter(step)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxSizing: 'border-box',
      width: space(6),
      height: space(6),
      marginInlineEnd: space(2),
      borderRadius: '9999px',
      backgroundColor: 'var(--muted)',
      color: 'var(--foreground)',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--text-sm--line-height)',
      fontWeight: 500,
      // On the list's line, which its border in the page's color interrupts.
      '@media (width >= 48rem)': {
        position: 'absolute',
        width: space(9),
        height: space(9),
        marginBlockStart: space(-1),
        marginInlineStart: '-50px',
        border: `${space(1)} solid var(--background)`,
      },
    },
  }),
}

/** The numbered steps that build an example, with the example in the last one. */
function Steps(handle: Handle<{ steps: ExampleStep[]; children?: RemixNode }>) {
  return () => {
    let { steps, children } = handle.props
    return (
      <ol role="list" data-docs-steps="" mix={stepStyles.list}>
        {steps.map(({ title, text, snippet }, index) => (
          <li key={index} mix={stepStyles.step}>
            <h4 mix={stepStyles.title}>{title}</h4>
            {text === undefined ? null : <p mix={styles.p}>{text}</p>}
            {snippet === undefined ? null : <Snippet {...snippet} />}
            {index === steps.length - 1 ? children : null}
          </li>
        ))}
      </ol>
    )
  }
}

export interface ExamplePreviewProps extends PreviewOptions {
  /** The example module, such as `import * as examples from '…/checkbox-example.tsx'`. */
  module: Record<string, unknown>
  /** The example file in registry/examples, which names the module's preview entry. */
  file: string
  /** The export the preview renders. */
  name: string
  /** The props the example needs, plain data that its entry serializes. */
  props?: SerializableObject
  /** Shows a right-to-left example under a bar where readers pick its language, which it takes as its `language` prop. */
  languages?: boolean
}

/**
 * An example running in its own preview, with its guard: inert until the
 * guard runs, with a note that says it runs with JavaScript. The component
 * pages show it above the example's source, and the Create editor's canvas
 * shows it alone. An example that is a client entry hydrates on its own
 * inside `GuardedExample`; a plain one renders in its module's preview entry,
 * in the same tree as its guarded preview, so its mixins run in the browser.
 */
export function ExamplePreview(handle: Handle<ExamplePreviewProps>) {
  return () => {
    let { module, file, name, props = {}, languages = false, ...options } = handle.props
    if (languages) {
      let Entry = languagePreviewEntry(module, exampleUrl(file).href)
      return <Entry example={name} props={props} {...options} />
    }
    let Shown = module[name]
    if (isClientEntry(Shown)) {
      return (
        <GuardedExample {...options}>
          <Shown {...props} />
        </GuardedExample>
      )
    }
    let Entry = examplePreviewEntry(module, exampleUrl(file).href)
    return <Entry example={name} props={props} {...options} />
  }
}

/** Whether an export is a client entry, which hydrates on its own and takes only serializable props. */
function isClientEntry(value: unknown): value is (handle: Handle<SerializableObject>) => () => RemixNode {
  return typeof value === 'function' && (value as { $entry?: unknown }).$entry === true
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
    let {
      id,
      title,
      description,
      file,
      name,
      contained,
      lead = false,
      fill = false,
      alignStart = false,
      alignEnd = false,
      width,
      anchor,
      anchors = [],
      frame,
      steps = [],
      languages = false,
      module,
      props,
    } = handle.props
    let shown = (
      <ExampleFrame size={frame}>
        <ExamplePreview
          module={module}
          file={file}
          name={name}
          languages={languages}
          {...(props === undefined ? {} : { props })}
          fill={fill}
          alignStart={alignStart}
          alignEnd={alignEnd}
          {...(width === undefined ? {} : { width })}
          {...(contained === undefined ? {} : { contained })}
        />
        <ExampleSource file={file} name={name} />
      </ExampleFrame>
    )

    return (
      <section
        id={anchor}
        aria-labelledby={id}
        data-docs-example={name}
        data-docs-lead={lead ? '' : undefined}
        mix={styles.example}
      >
        {anchors.map((earlier) => (
          <span key={earlier} id={earlier} data-docs-anchor="" mix={styles.earlierAnchor} />
        ))}
        {lead ? (
          <h2 id={id} mix={styles.leadHeading}>
            {title}
          </h2>
        ) : (
          <h3 id={id} mix={styles.exampleTitle}>
            {title}
          </h3>
        )}
        <p mix={lead ? styles.leadDescription : styles.p}>{description}</p>
        {steps.length === 0 ? shown : <Steps steps={steps}>{shown}</Steps>}
      </section>
    )
  }
}
