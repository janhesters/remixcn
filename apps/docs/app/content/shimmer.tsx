// The shimmer guide, after shadcn/ui's utility guide (#451), for shimmer()
// in registry/lib/styles.ts: what it takes, the custom properties it reads,
// and how it steps aside for reduced motion, forced colors and right-to-left
// text.
import { shadcnAddCommand } from '../install.ts'
import type { DocsPage } from '../page.ts'
import { A, Code, List, P, ReferenceTable, Section, Snippet } from '../ui.tsx'
import type { GuideSnippet } from './rtl.tsx'

const sections = {
  installation: { id: 'installation', title: 'Installation' },
  usage: { id: 'usage', title: 'Usage' },
  state: { id: 'while-a-state-lasts', title: 'While a state lasts' },
  customize: { id: 'color-duration-and-spread', title: 'Color, duration and spread' },
  reducedMotion: { id: 'reduced-motion', title: 'Reduced motion' },
  forcedColors: { id: 'forced-colors', title: 'Forced colors' },
  rtl: { id: 'rtl', title: 'RTL' },
  inComponents: { id: 'in-components', title: 'In components' },
  compared: { id: 'compared-with-shadcn', title: "Compared with shadcn's shimmer" },
}

/**
 * The code the guide shows, in the files it names in an app with the default
 * aliases. test/cli.test.ts installs the helper in a fresh Remix 3 app,
 * writes these modules, and typechecks and renders them.
 */
export const snippets = {
  install: { file: 'Terminal', code: shadcnAddCommand(['styles']) },
  usage: {
    file: 'app/actions/reply-status.tsx',
    code: `import { css } from 'remix/component'
import { shimmer } from '../ui/public/lib/styles.ts'

const thinking = css(shimmer())

export function ReplyStatus() {
  return () => (
    <p role="status" mix={thinking}>
      Writing a reply…
    </p>
  )
}`,
  },
  state: {
    file: 'app/actions/upload-row.tsx',
    code: `import { css } from 'remix/component'
import type { Handle } from 'remix/component'
import { shimmer } from '../ui/public/lib/styles.ts'

const fileName = css(shimmer(':where([data-state="uploading"]) &'))

export function UploadRow(handle: Handle<{ name: string; uploading: boolean }>) {
  return () => (
    <li data-state={handle.props.uploading ? 'uploading' : 'done'}>
      <span mix={fileName}>{handle.props.name}</span> {handle.props.uploading ? 'Uploading' : 'Uploaded'}
    </li>
  )
}`,
  },
  customize: {
    file: 'app/actions/quick-status.tsx',
    code: `import { css } from 'remix/component'
import { mergeStyles, shimmer } from '../ui/public/lib/styles.ts'

const quick = css(
  mergeStyles(shimmer(), {
    '--shimmer-duration': '1s',
    '--shimmer-spread': 'calc(var(--spacing) * 24)',
  }),
)

const bubble = css({
  backgroundColor: 'var(--primary)',
  color: 'var(--primary-foreground)',
  borderRadius: 'var(--radius-lg)',
  paddingBlock: 'calc(var(--spacing) * 2)',
  paddingInline: 'calc(var(--spacing) * 3)',
})

const onPrimary = css(
  mergeStyles(shimmer(), {
    '--shimmer-color': 'color-mix(in oklab, var(--primary-foreground) 75%, var(--primary))',
  }),
)

export function QuickStatus() {
  return () => (
    <>
      <p mix={quick}>Checking the invoice…</p>
      <div mix={bubble}>
        <p mix={onPrimary}>Sending…</p>
      </div>
    </>
  )
}`,
  },
} satisfies Record<string, GuideSnippet>

export const page: DocsPage = {
  path: 'docs/utils/shimmer/',
  title: 'Shimmer',
  summary:
    'Sweep a highlight across text that is still in progress, such as a status while a reply streams, with shimmer() from the shared styles.',
  seo: { title: 'shimmer(): a text shimmer for Remix 3 UI' },
  keywords: [
    'shimmer',
    'shimmer()',
    'loading text',
    'thinking',
    'streaming',
    'pending',
    'animation',
    'styles.ts',
    '--shimmer-color',
    '--shimmer-duration',
    '--shimmer-spread',
    'reduced motion',
    'forced colors',
    'utilities',
  ],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Section {...sections.installation}>
        <P>
          <Code>shimmer()</Code> ships in <Code>styles.ts</Code>, the shared style helpers. Every component that
          shimmers installs it, and you can add it on its own:
        </P>
        <Snippet title={snippets.install.file} code={snippets.install.code} label="the install command" />
        <P>
          It installs <Code>styles.ts</Code> in your lib directory, which is <Code>app/ui/public/lib/</Code> with the
          default aliases. The highlight reads the theme's colors, so link <Code>theme.css</Code> as the{' '}
          <A to="docs/installation/">installation guide</A> shows.
        </P>
      </Section>
      <Section {...sections.usage}>
        <P>
          Pass <Code>shimmer()</Code> to <Code>css()</Code> and mix it into the element whose text is in progress. The
          text keeps its own color, and a lighter band sweeps across it in a loop.
        </P>
        <Snippet title={snippets.usage.file} code={snippets.usage.code} label="a status that shimmers" />
        <ReferenceTable
          label="What shimmer() takes and reads"
          columns={['Name', 'Default', 'What it does']}
          rows={[
            [<Code>selector</Code>, <Code>'&'</Code>, 'Shimmers only while this selector matches.'],
            [
              <Code>--shimmer-color</Code>,
              "The text's color at 20% in light, and a brighter one in dark",
              'The color of the band at its brightest.',
            ],
            [<Code>--shimmer-duration</Code>, <Code>2s</Code>, 'How long one sweep takes.'],
            [<Code>--shimmer-spread</Code>, <Code>calc(3ch + 40px)</Code>, 'How wide the band is.'],
          ]}
        />
        <P>
          The text is painted with <Code>background-clip: text</Code>, so it stays real text: a reader can select it,
          copy it, and hear it read. The shimmer is only a hint. Say the state in words too, such as "Writing a reply…",
          and put a status that changes in a <Code>role="status"</Code> region.
        </P>
      </Section>
      <Section {...sections.state}>
        <P>
          Give <Code>shimmer()</Code> a selector to shimmer only while it matches, such as while a row uploads. Write{' '}
          <Code>&</Code> for the element itself. A <Code>:where()</Code> around the ancestor keeps the rule as specific
          as the element's own.
        </P>
        <Snippet
          title={snippets.state.file}
          code={snippets.state.code}
          label="a file name that shimmers while it uploads"
        />
        <P>
          Once the selector stops matching, the text turns plain. That's how you turn the shimmer off: there's no
          separate <Code>none</Code> style to add.
        </P>
      </Section>
      <Section {...sections.customize}>
        <P>
          Set the custom properties on the same element, or on an ancestor, since they inherit. Merge them with{' '}
          <Code>mergeStyles()</Code>, so they share one rule with the shimmer.
        </P>
        <Snippet
          title={snippets.customize.file}
          code={snippets.customize.code}
          label="a faster sweep and a sweep on a filled surface"
        />
        <List>
          <li>
            <strong>Duration.</strong> <Code>--shimmer-duration</Code> takes any time, such as <Code>1s</Code> or{' '}
            <Code>1500ms</Code>.
          </li>
          <li>
            <strong>Spread.</strong> <Code>--shimmer-spread</Code> takes any length, such as{' '}
            <Code>calc(var(--spacing) * 24)</Code> on the spacing scale, or <Code>5rem</Code>.
          </li>
          <li>
            <strong>Color.</strong> The default highlight is shadcn's, made from the text's own color. In light, it
            fades the text to about 1.3:1 for a moment. When the reader's system asks for more contrast, the highlight
            sits halfway between <Code>--foreground</Code> and <Code>--muted-foreground</Code>, so the text keeps 4.5:1
            on the page and on cards through the whole sweep. A color you set applies to every reader. On another
            surface, such as a filled bubble, set <Code>--shimmer-color</Code> to a color that keeps your contrast on
            that surface. The bubble above has <Code>--primary-foreground</Code> text on <Code>--primary</Code>, and its
            highlight a quarter of the way toward <Code>--primary</Code>, so the text keeps 7.8:1 or more through the
            sweep in both themes.
          </li>
          <li>
            <strong>Fills.</strong> Put a surface's background on a wrapper, as the bubble does. The shimmer paints the
            text with <Code>background-clip: text</Code>, which clips the element's own background to its text too.
          </li>
        </List>
      </Section>
      <Section {...sections.reducedMotion}>
        <P>
          When the reader asks for reduced motion, the text stays still and plain, in its own color. Nothing needs
          setting. To check it, turn on reduced motion in your system's settings, or emulate{' '}
          <Code>prefers-reduced-motion: reduce</Code> in the browser's developer tools: the band stops and the text
          looks as it would without <Code>shimmer()</Code>.
        </P>
      </Section>
      <Section {...sections.forcedColors}>
        <P>
          In forced colors, such as Windows' contrast themes, the browser may drop the gradient, which would leave
          painted text clear. So the shimmer turns off there, and the text takes the system's text color. Emulate{' '}
          <Code>forced-colors: active</Code> in Chromium's developer tools to see it.
        </P>
      </Section>
      <Section {...sections.rtl}>
        <P>
          The band follows the reading direction: left to right in left-to-right text, and right to left under{' '}
          <Code>dir="rtl"</Code>, with nothing to add. See the <A to="docs/rtl/">right-to-left guide</A> for setting the
          direction.
        </P>
      </Section>
      <Section {...sections.inComponents}>
        <P>These components and examples use it, so you can see it run:</P>
        <List>
          <li>
            <A to="docs/components/marker/">Marker</A>: a step that is still running, in its demo and its Shimmer
            example.
          </li>
          <li>
            <A to="docs/components/attachment/">Attachment</A>: a file's name while it uploads or processes.
          </li>
          <li>
            <A to="docs/components/trace/">Trace</A>: a line while it runs.
          </li>
          <li>
            <A to="docs/components/message/">Message</A>: a typing note, and a step while it's checked.
          </li>
        </List>
      </Section>
      <Section {...sections.compared}>
        <P>
          shadcn's <Code>shimmer</Code> is a Tailwind utility class. RemixCN's is a function that returns a style object
          for <Code>css()</Code>, with these differences:
        </P>
        <ReferenceTable
          label="RemixCN's shimmer() compared with shadcn's shimmer"
          columns={['', "shadcn's shimmer", 'RemixCN']}
          rows={[
            ['Use', <Code>className="shimmer"</Code>, <Code>mix={'{css(shimmer())}'}</Code>],
            ['Highlight', 'Derived from the text color', 'The same, and one that keeps 4.5:1 with more contrast'],
            [
              'Color, duration, spread',
              'shimmer-color-*, shimmer-duration-*, shimmer-spread-*',
              'The same custom properties',
            ],
            ['Angle', 'shimmer-angle-*', 'Fixed'],
            ['Play once, reverse', 'shimmer-once, shimmer-reverse', 'Not shipped'],
            ['Turn off', 'shimmer-none', 'A selector that stops matching'],
            ['Reduced motion', 'Still text', 'Still text'],
            ['RTL', 'Follows the direction', 'Follows the direction'],
          ]}
        />
      </Section>
    </>
  ),
}
