// The Typeset guide, after shadcn/ui's (#229), for the typography RemixCN
// ships: the type tokens of theme.css, read from the file, and the Typography
// recipe's styles, read from its module, so the guide can't list a token or a
// style that doesn't exist.
import { readFileSync } from 'node:fs'

import { typography } from '../../../../registry/examples/typography.tsx'
import { installCommand } from '../install.ts'
import type { DocsPage } from '../page.ts'
import { A, Code, H3, List, P, ReferenceTable, Section, Snippet } from '../ui.tsx'

const theme = readFileSync(new URL('../../../../registry/lib/theme.css', import.meta.url), 'utf8')

/** Each `--text-*` size of theme.css with its line height, smallest first, such as `sm`, 0.875rem and 1.25rem. */
export const typeScale = [
  ...theme.matchAll(/--text-([a-z0-9]+):\s*([\d.]+)rem;\s*--text-\1--line-height:\s*calc\(([\d.]+) \/ [\d.]+\);/g),
].map(([, name, size, leading]) => ({ name: name!, size: `${size}rem`, lineHeight: `${leading}rem` }))

/** The font stacks of theme.css. */
export const fontTokens = [...theme.matchAll(/(--font-[a-z]+):/g)].map(([, token]) => token!)

/** The Typography recipe's styles, in the order its module lists them. */
export const typographyStyles = Object.keys(typography)

const sections = {
  ships: { id: 'what-ships', title: 'What ships' },
  scale: { id: 'type-scale', title: 'Type scale' },
  recipe: { id: 'typography-recipe', title: 'The Typography recipe' },
  rendered: { id: 'rendered-content', title: 'Rendered content' },
  tune: { id: 'tune-the-type', title: 'Tune the type' },
  access: { id: 'accessibility-and-dark-mode', title: 'Accessibility and dark mode' },
  tables: { id: 'wide-tables', title: 'Wide tables' },
  streaming: { id: 'streaming', title: 'Streaming' },
  compared: { id: 'compared-with-shadcn-typeset', title: "Compared with shadcn's Typeset" },
}

/**
 * The guide's snippets, each with the file it belongs in. test/cli.test.ts
 * compiles and renders the article in a fresh app, and
 * test/site.test.e2e.ts applies the rendered content's rules around a Code Block.
 */
export const snippets = {
  article: {
    file: 'app/actions/invoice-help.tsx',
    code: `import { typography } from '../ui/public/components/typography.tsx'

export function InvoiceHelp() {
  return () => (
    <article>
      <h1 mix={typography.h1}>Payment terms</h1>
      <p mix={typography.lead}>When invoices are due, and what happens when they're late.</p>
      <h2 mix={typography.h2}>Due dates</h2>
      <p mix={typography.p}>
        Invoices are due in 14 days. The number follows <code mix={typography.inlineCode}>INV-YYYY-0001</code>.
      </p>
      <ul mix={typography.list}>
        <li>First reminder: 3 days after the due date</li>
        <li>Final notice: 30 days after the due date</li>
      </ul>
    </article>
  )
}`,
  },
  prose: {
    file: 'app/ui/public/app.css',
    code: `@layer app {
  /* Each element of the rendered HTML, but no component inside it. */
  .prose :where(:not([data-slot], .prose [data-slot] *)) {
    &:where(h2) {
      margin-block-start: calc(var(--spacing) * 10);
      font-size: var(--text-3xl);
      line-height: var(--text-3xl--line-height);
    }

    &:where(p) {
      line-height: calc(var(--spacing) * 7);
    }

    &:where(p:not(:first-child)) {
      margin-block-start: calc(var(--spacing) * 6);
    }

    &:where(code) {
      font-family: var(--font-mono);
      font-size: var(--text-sm);
    }
  }
}`,
  },
  tune: {
    file: 'app/ui/public/app.css',
    code: `@layer app {
  /* Larger type and more room in the help center's articles. */
  .help-article {
    --text-3xl: 2rem;
    --text-3xl--line-height: 2.5rem;
    --spacing: 0.3rem;
  }

  /* A reading font for the whole app. */
  :root {
    --font-sans: Charter, "Bitstream Charter", "Sitka Text", Cambria, serif;
  }
}`,
  },
  table: {
    file: 'TSX',
    code: `<div mix={typography.tableRegion} role="region" aria-label="Late fees" tabIndex={0}>
  <table mix={typography.table}>
    <caption>Late fees by days overdue</caption>
    …
  </table>
</div>`,
  },
}

export const page: DocsPage = {
  path: 'docs/typeset/',
  title: 'Typeset',
  summary:
    "Style headings, paragraphs, lists, quotes, code and tables in long-form text with the theme's type scale and the Typography recipe.",
  seo: { title: 'Typeset: typography for Remix 3 articles' },
  keywords: ['typeset', 'typography', 'prose', 'markdown', 'type scale', 'fonts', 'text', 'font-size', 'line height'],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <P>
        Long-form text, such as a help article, a changelog or a chat reply, needs sizes and spacing for its headings,
        paragraphs, lists and tables. RemixCN gives you two parts you own: the type tokens in your theme, and the
        Typography recipe, a style for each native element. Both use your theme, so dark mode and your own tokens
        follow.
      </P>
      <Section {...sections.ships}>
        <List>
          <li>
            <strong>Type tokens.</strong> <Code>theme.css</Code> defines a type scale and the font stacks. Every
            component and the recipe read them, so one change reaches all of them.
          </li>
          <li>
            <strong>The Typography recipe.</strong> <Code>{installCommand(['typography'])}</Code> installs{' '}
            <Code>typography.tsx</Code> in your components directory. It exports one style for each element, and styles
            nothing you don't give a style to.
          </li>
        </List>
        <P>
          RemixCN doesn't ship shadcn's <Code>typeset.css</Code>, its typeset builder or a class that styles everything
          inside a container. <A href="#compared-with-shadcn-typeset">The comparison below</A> lists the differences.
        </P>
      </Section>
      <Section {...sections.scale}>
        <P>
          The sizes keep Tailwind's names, so shadcn's <Code>text-sm</Code> is <Code>var(--text-sm)</Code> with{' '}
          <Code>var(--text-sm--line-height)</Code>. They are in rem, so a reader's text size scales them.
        </P>
        <ReferenceTable
          label="Type scale"
          columns={['Token', 'Size', 'Line height']}
          rows={typeScale.map(({ name, size, lineHeight }) => [<Code>{`--text-${name}`}</Code>, size, lineHeight])}
        />
        <P>
          Each size's line height is its own token, such as <Code>--text-sm--line-height</Code>, a ratio of the size, so
          it scales with it. The fonts are stacks of installed fonts,{' '}
          {fontTokens.map((token, index) => (
            <>
              {index === 0 ? '' : ' and '}
              <Code>{token}</Code>
            </>
          ))}
          . <Code>--font-sans</Code> names Inter, shadcn's default font, first, and nothing loads a web font, so Inter
          shows where it's installed.
        </P>
      </Section>
      <Section {...sections.recipe}>
        <P>
          Give each element the style that matches it with <Code>mix</Code>. Import the recipe by its relative path, as
          every file <Code>remixcn add</Code> installs is imported in your own code. The path here is the default one,
          from a file in <Code>app/actions/</Code>. The recipe's <A to="docs/components/typography/">reference page</A>{' '}
          shows each style.
        </P>
        <Snippet title={snippets.article.file} code={snippets.article.code} label="an article styled with the recipe" />
        <P>The recipe has these styles:</P>
        <P>
          {typographyStyles.map((name, index) => (
            <>
              {index === 0 ? '' : ', '}
              <Code>{name}</Code>
            </>
          ))}
          .
        </P>
        <P>
          A style only reaches the element you give it, so copying the recipe never restyles the rest of your app, and
          there's nothing to opt out of. Headings keep clear of a sticky header when a link scrolls to them.
        </P>
      </Section>
      <Section {...sections.rendered}>
        <P>
          When your text arrives as HTML, such as Markdown you render on the server, its elements can't take{' '}
          <Code>mix</Code>. Give its container a class of your own and write the rules in <Code>@layer app</Code> with
          the same tokens. <Code>:where()</Code> keeps them at the container's specificity, so a style you set on one
          element still wins.
        </P>
        <Snippet title={snippets.prose.file} code={snippets.prose.code} label="rules for rendered HTML" />
        <H3 id="components-in-text">Components in text</H3>
        <P>
          Rules in <Code>@layer app</Code> beat every component's styles, so a rule for <Code>code</Code> would also
          restyle the code of a Code Block inside the text. Every RemixCN component marks its parts with{' '}
          <Code>data-slot</Code>, so the rules above skip each element that has one and everything inside it. A
          component inside the text, such as a Card or a Code Block, keeps its own styles.
        </P>
      </Section>
      <Section {...sections.tune}>
        <P>
          Set a token on a container to change the type inside it, or on <Code>:root</Code> for the whole app. A token
          you set reaches every component inside, not just the text.
        </P>
        <Snippet title={snippets.tune.file} code={snippets.tune.code} label="tuned type tokens" />
        <P>
          <A to="docs/theming/">Theming</A> explains the tokens and the cascade layers.
        </P>
      </Section>
      <Section {...sections.access}>
        <List>
          <li>The styles keep native elements, so headings, lists, quotes and tables keep their roles.</li>
          <li>Sizes are in rem, so text zoom scales them, and long text wraps to fit a 320px screen.</li>
          <li>
            Colors come from the theme's tokens, such as <Code>--muted-foreground</Code>, which keep text at 4.5:1 in
            light and dark. Dark mode needs nothing more.
          </li>
          <li>Keep heading levels in order: the styles don't change what a heading is.</li>
        </List>
      </Section>
      <Section {...sections.tables}>
        <P>
          Tables stay real tables. A wide one scrolls sideways inside <Code>tableRegion</Code>, not the page. Name the
          region and give it <Code>tabIndex={'{0}'}</Code>, so a keyboard can scroll it.
        </P>
        <Snippet title={snippets.table.file} code={snippets.table.code} label="a table in a scroll region" />
      </Section>
      <Section {...sections.streaming}>
        <P>A reply that streams in adds blocks at the end. The recipe never restyles the blocks above a new one:</P>
        <List>
          <li>
            Each block's space comes from its own margins, so a new block brings its own and moves nothing above it.
          </li>
          <li>
            The only structural selectors are <Code>:first-child</Code> and <Code>:nth-child()</Code>, which a new last
            element doesn't change. Nothing uses <Code>:last-child</Code>, <Code>:has()</Code> or <Code>:empty</Code>.
          </li>
        </List>
      </Section>
      <Section {...sections.compared}>
        <ReferenceTable
          label="RemixCN typography compared with shadcn's Typeset"
          columns={['', "shadcn's Typeset", 'RemixCN']}
          rows={[
            ['Distribution', 'One CSS file you own', 'Tokens in theme.css and one recipe file you own'],
            ['Scope', 'Everything inside a typeset container', 'Each element you give a style'],
            ['Sizing', 'Relative to the container', 'The rem type scale, which text zoom follows'],
            ['Tuning', 'Size, leading and flow on a preset class', 'Type and space tokens on any container'],
            ['Dark mode', 'Your theme tokens', 'Your theme tokens'],
            ['Opting out', 'not-typeset or data-not-typeset', 'Leave out the style'],
            ['Builder', 'The typeset builder', 'None'],
          ]}
        />
      </Section>
    </>
  ),
}
