// The scroll fade guide, after shadcn/ui's utility guide (#451), for
// scrollFade() in registry/lib/styles.ts: its edges, its sizes, and where it
// leaves the content whole.
import { shadcnAddCommand } from '../install.ts'
import type { DocsPage } from '../page.ts'
import { A, Code, List, P, ReferenceTable, Section, Snippet } from '../ui.tsx'
import type { GuideSnippet } from './rtl.tsx'

const sections = {
  installation: { id: 'installation', title: 'Installation' },
  usage: { id: 'usage', title: 'Usage' },
  overflow: { id: 'no-overflow-no-fade', title: 'No overflow, no fade' },
  horizontal: { id: 'horizontal-scrolling', title: 'Horizontal scrolling' },
  edges: { id: 'edge-fades', title: 'Edge fades' },
  size: { id: 'fade-size', title: 'Fade size' },
  state: { id: 'while-a-state-lasts', title: 'While a state lasts' },
  disable: { id: 'disabling-the-fade', title: 'Disabling the fade' },
  fallback: { id: 'fallback', title: 'Fallback' },
  rtl: { id: 'rtl', title: 'RTL' },
  inComponents: { id: 'in-components', title: 'In components' },
  compared: { id: 'compared-with-shadcn', title: "Compared with shadcn's scroll-fade" },
}

/**
 * The code the guide shows, in the files it names in an app with the default
 * aliases. test/cli.test.ts installs the helper in a fresh Remix 3 app,
 * writes these modules, and typechecks and renders them.
 */
export const snippets = {
  install: { file: 'Terminal', code: shadcnAddCommand(['styles', 'theme']) },
  usage: {
    file: 'app/actions/invoice-list.tsx',
    code: `import { css } from 'remix/component'
import type { Handle } from 'remix/component'
import { mergeStyles, scrollFade } from '../ui/public/lib/styles.ts'

const card = css({
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-lg)',
  background: 'var(--card)',
})

const list = css(
  mergeStyles(
    {
      maxHeight: '12rem',
      overflowY: 'auto',
      margin: 0,
      padding: 'calc(var(--spacing) * 3)',
    },
    scrollFade(),
  ),
)

export function InvoiceList(handle: Handle<{ invoices: string[] }>) {
  return () => (
    <div mix={card}>
      <ul mix={list} tabIndex={0} aria-label="Invoices">
        {handle.props.invoices.map((invoice) => (
          <li key={invoice}>{invoice}</li>
        ))}
      </ul>
    </div>
  )
}`,
  },
  horizontal: {
    file: 'app/actions/tag-row.ts',
    code: `import { css } from 'remix/component'
import { mergeStyles, scrollFade } from '../ui/public/lib/styles.ts'

export const tagRow = css(
  mergeStyles(
    { display: 'flex', gap: 'calc(var(--spacing) * 2)', overflowX: 'auto' },
    scrollFade('x'),
  ),
)`,
  },
  edges: {
    file: 'app/actions/activity-feed.ts',
    code: `import { css } from 'remix/component'
import { mergeStyles, scrollFade } from '../ui/public/lib/styles.ts'

export const feed = css(mergeStyles({ maxHeight: '20rem', overflowY: 'auto' }, scrollFade('bottom')))

export const steps = css(mergeStyles({ display: 'flex', overflowX: 'auto' }, scrollFade('end')))`,
  },
  size: {
    file: 'app/actions/fade-sizes.ts',
    code: `import { css } from 'remix/component'
import { mergeStyles, scrollFade } from '../ui/public/lib/styles.ts'

const scroller = { maxHeight: '16rem', overflowY: 'auto' }

export const deep = css(mergeStyles(scroller, scrollFade('y', { size: 24 })))

export const relative = css(mergeStyles(scroller, scrollFade('y', { size: '15%' })))

export const uneven = css(
  mergeStyles(scroller, scrollFade(), {
    '--scroll-fade-t-size': 'calc(var(--spacing) * 2)',
    '--scroll-fade-b-size': 'calc(var(--spacing) * 8)',
    '--scroll-fade-reveal': '4rem',
  }),
)`,
  },
  state: {
    file: 'app/actions/notes.ts',
    code: `import { css } from 'remix/component'
import { mergeStyles, scrollFade } from '../ui/public/lib/styles.ts'

export const notes = css(
  mergeStyles(
    { '&[data-capped]': { maxHeight: '10rem', overflowY: 'auto' } },
    scrollFade('y', { selector: '&[data-capped]' }),
  ),
)`,
  },
  disable: {
    file: 'app/actions/side-list.ts',
    code: `import { css } from 'remix/component'
import { mergeStyles, scrollFade } from '../ui/public/lib/styles.ts'

export const sideList = css(
  mergeStyles({ maxHeight: '24rem', overflowY: 'auto' }, scrollFade(), {
    '@media (min-width: 64rem)': scrollFade('none'),
  }),
)`,
  },
} satisfies Record<string, GuideSnippet>

export const page: DocsPage = {
  path: 'docs/utils/scroll-fade/',
  title: 'Scroll Fade',
  summary:
    'Fade the edges of a scroll container while more content lies beyond them, with scrollFade() from the shared styles and no script.',
  seo: { title: 'scrollFade(): scroll edge fades for Remix 3 UI' },
  keywords: [
    'scroll fade',
    'scroll-fade',
    'scrollFade()',
    'fade',
    'mask',
    'overflow',
    'scroll shadow',
    'scroll-driven animations',
    'animation-timeline',
    'styles.ts',
    '--scroll-fade-size',
    '--scroll-fade-reveal',
    '--scroll-fade-mask',
    'utilities',
  ],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Section {...sections.installation}>
        <P>
          <Code>scrollFade()</Code> ships in <Code>styles.ts</Code>, the shared style helpers. Every component that
          fades installs it, and you can add it on its own, with the theme:
        </P>
        <Snippet title={snippets.install.file} code={snippets.install.code} label="the install command" />
        <P>
          <Code>styles.ts</Code> and <Code>theme.css</Code> land in your lib directory, which is{' '}
          <Code>app/ui/public/lib/</Code> with the default aliases. Link <Code>theme.css</Code> as the{' '}
          <A to="docs/installation/">installation guide</A> shows: it registers the custom properties the edges animate,
          so they ease in and out. Without it, an edge jumps between sharp and faded halfway through.
        </P>
      </Section>
      <Section {...sections.usage}>
        <P>
          Merge <Code>scrollFade()</Code> into the <Code>css()</Code> of the element that scrolls, the one with{' '}
          <Code>overflow: auto</Code>. With no argument, it fades the top and bottom edges.
        </P>
        <Snippet title={snippets.usage.file} code={snippets.usage.code} label="a list that fades as it scrolls" />
        <P>The fade follows the scroll:</P>
        <List>
          <li>At the start, the top edge is sharp and the bottom edge fades, since more lies below.</li>
          <li>Midway, both edges fade.</li>
          <li>At the end, the bottom edge turns sharp, so the reader sees they reached the last item.</li>
        </List>
        <P>
          It's a <Code>mask-image</Code>, so it dissolves the content itself rather than painting a color over it, and
          works on any background. Put the background and border on a wrapper, as the card above does, so the fade
          dissolves the list and not the card. The scrollbar is part of the scroller, so it fades at the edges too.
        </P>
        <ReferenceTable
          label="What scrollFade() takes and reads"
          columns={['Name', 'Default', 'What it does']}
          rows={[
            [
              <Code>edges</Code>,
              <Code>'y'</Code>,
              <>
                Which edges fade: <Code>'y'</Code>, <Code>'x'</Code>, <Code>'top'</Code>, <Code>'bottom'</Code>,{' '}
                <Code>'start'</Code>, <Code>'end'</Code> or <Code>'none'</Code>.
              </>,
            ],
            [<Code>selector</Code>, <Code>'&'</Code>, 'Fades only while this selector matches.'],
            [
              <Code>size</Code>,
              'None',
              <>
                Sets <Code>--scroll-fade-size</Code>: a number of spacing steps, or any length or percentage.
              </>,
            ],
            [<Code>--scroll-fade-size</Code>, '12% of the container, at most 2.5rem', 'How deep each edge fades.'],
            [
              <Code>--scroll-fade-t-size</Code>,
              <Code>--scroll-fade-size</Code>,
              'How deep one edge fades: t, b, s or e for top, bottom, start and end.',
            ],
            [
              <Code>--scroll-fade-reveal</Code>,
              <Code>6rem</Code>,
              'How far the reader scrolls while an edge fades in or out.',
            ],
            [
              <Code>--scroll-fade-mask</Code>,
              'None',
              <>
                Set to <Code>none</Code>, turns the fade off.
              </>,
            ],
          ]}
        />
      </Section>
      <Section {...sections.overflow}>
        <P>
          When the content fits, nothing fades, so you can add <Code>scrollFade()</Code> to any list without checking
          whether it scrolls. A list that grows past its height starts to fade then.
        </P>
      </Section>
      <Section {...sections.horizontal}>
        <P>
          Pass <Code>'x'</Code> for an element that scrolls sideways, the one with <Code>overflow-x: auto</Code>. Its
          start and end edges fade, which follow the text's direction (see <A href="#rtl">RTL</A>).
        </P>
        <Snippet
          title={snippets.horizontal.file}
          code={snippets.horizontal.code}
          label="a row that fades as it scrolls sideways"
        />
      </Section>
      <Section {...sections.edges}>
        <P>
          Name one edge to fade only that one. A start edge, <Code>'top'</Code> or <Code>'start'</Code>, fades in once
          the content leaves it. An end edge, <Code>'bottom'</Code> or <Code>'end'</Code>, fades while more content lies
          beyond it and clears once the reader reaches it.
        </P>
        <Snippet title={snippets.edges.file} code={snippets.edges.code} label="a fade on one edge" />
      </Section>
      <Section {...sections.size}>
        <P>
          An edge fades over 12% of the container, at most 2.5rem, so a tall scroller stays subtle. Pass{' '}
          <Code>size</Code> to change it: a number counts spacing steps, as <Code>p-4</Code> does, so <Code>24</Code> is
          6rem, and a string takes any length or percentage. Set <Code>--scroll-fade-t-size</Code>, <Code>-b-size</Code>
          , <Code>-s-size</Code> or <Code>-e-size</Code> to fade one edge by another amount.
        </P>
        <Snippet title={snippets.size.file} code={snippets.size.code} label="fades of other sizes" />
        <P>
          An edge doesn't appear at once: it eases in over <Code>--scroll-fade-reveal</Code>, 6rem of scrolling by
          default, or the whole scroll when that's shorter. Lower it for a quicker reveal, or raise it for a slower one.
          It doesn't change how deep the edge fades.
        </P>
      </Section>
      <Section {...sections.state}>
        <P>
          Give <Code>selector</Code> to fade only while it matches, such as while a list is capped. Write <Code>&</Code>{' '}
          for the element itself.
        </P>
        <Snippet title={snippets.state.file} code={snippets.state.code} label="a fade while the notes are capped" />
      </Section>
      <Section {...sections.disable}>
        <P>
          <Code>scrollFade('none')</Code>, or <Code>--scroll-fade-mask</Code> set to <Code>none</Code>, turns the fade
          off. It wins whatever the order of the rules, so you can turn it off for a screen size or a state, or in your
          own rule in <Code>@layer app</Code>.
        </P>
        <Snippet title={snippets.disable.file} code={snippets.disable.code} label="a fade on narrow screens only" />
      </Section>
      <Section {...sections.fallback}>
        <P>
          The fade runs on{' '}
          <A href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations">
            CSS scroll-driven animations
          </A>
          , with no script and no scroll listener. Where it would hide something, it steps aside and the content shows
          whole:
        </P>
        <List>
          <li>
            <strong>Without scroll-driven animations</strong>, such as in Firefox before version 159, nothing fades. The
            scrollbar still shows that the content scrolls.
          </li>
          <li>
            <strong>In forced colors</strong>, such as Windows' contrast themes, nothing fades.
          </li>
          <li>
            <strong>With keyboard focus</strong> on the scroller or on something in it, nothing fades, so no focus ring
            is faded or cut off.
          </li>
        </List>
        <P>
          To see each case, open a <A to="docs/components/code-block/">Code Block</A> with long lines:
        </P>
        <List>
          <li>
            In the browser's console, <Code>CSS.supports('animation-timeline: scroll()')</Code> says which path it
            takes. With <Code>true</Code>, as in current Chrome, Edge and Firefox, the end of a long line fades. With{' '}
            <Code>false</Code>, as in Firefox 158 or earlier with its default settings, the lines show whole.
          </li>
          <li>
            In Chrome's or Edge's developer tools, emulate <Code>forced-colors: active</Code> under Rendering: the fade
            goes, and comes back when you turn it off.
          </li>
          <li>Press Tab into the code: its edges turn sharp, and fade again once focus leaves.</li>
        </List>
      </Section>
      <Section {...sections.rtl}>
        <P>
          <Code>'x'</Code>, <Code>'start'</Code> and <Code>'end'</Code> are logical edges, so they follow the text's
          direction with nothing to add. At the start of a sideways scroll, the start edge is sharp and the end edge
          fades: the right edge in left-to-right text, the left edge under <Code>dir="rtl"</Code>. There are no left or
          right edges to name. See the <A to="docs/rtl/">right-to-left guide</A> for setting the direction.
        </P>
      </Section>
      <Section {...sections.inComponents}>
        <P>These components use it, so you can see it run:</P>
        <List>
          <li>
            <A to="docs/components/code-block/">Code Block</A>: the start and end of long lines, and the top and bottom
            of wrapped code with a capped height.
          </li>
          <li>
            <A to="docs/components/attachment/">Attachment</A>: a group of attachments that scrolls sideways.
          </li>
        </List>
      </Section>
      <Section {...sections.compared}>
        <P>
          shadcn's <Code>scroll-fade</Code> is a set of Tailwind utility classes. RemixCN's is a function that returns a
          style object for <Code>css()</Code>, with these differences:
        </P>
        <ReferenceTable
          label="RemixCN's scrollFade() compared with shadcn's scroll-fade"
          columns={['', "shadcn's scroll-fade", 'RemixCN']}
          rows={[
            ['Use', <Code>className="scroll-fade"</Code>, <Code>mix={'{css(scrollFade())}'}</Code>],
            ['Edges', 'y, x, t, b, l, r, s, e', "'y', 'x', 'top', 'bottom', 'start', 'end'"],
            ['Size', 'scroll-fade-<number>, scroll-fade-[<value>]', 'size, or --scroll-fade-size'],
            ["One edge's size", 'scroll-fade-{t,b,s,e}-<number>', '--scroll-fade-{t,b,s,e}-size'],
            ['Turn off', 'scroll-fade-none', "scrollFade('none'), or --scroll-fade-mask: none"],
            ['Without scroll-driven animations', 'A still fade on the edges', 'No fade'],
          ]}
        />
      </Section>
    </>
  ),
}
