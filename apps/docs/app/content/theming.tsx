import type { DocsPage } from '../page.ts'
import { A, Code, List, P, Section, Snippet } from '../ui.tsx'

const sections = {
  tokens: { id: 'tokens', title: 'Tokens' },
  schemes: { id: 'light-and-dark', title: 'Light and dark' },
  change: { id: 'change-a-token', title: 'Change a token' },
  layers: { id: 'layers', title: 'Cascade layers' },
  overrides: { id: 'override-a-style', title: 'Override a style' },
  keeper: { id: 'theme-keeper', title: "Keep the user's choice" },
}

export const page: DocsPage = {
  path: 'docs/theming/',
  title: 'Theming and style overrides',
  navTitle: 'Theming',
  summary:
    'Change the tokens every component reads, switch between light and dark, and override a style with cascade layers.',
  group: 'Getting started',
  keywords: [
    'theme',
    'tokens',
    'css variables',
    'dark mode',
    'light-dark',
    'data-theme',
    'override',
    'css()',
    'mix',
    '@layer',
    'colors',
    'radius',
  ],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Section {...sections.tokens}>
        <P>
          Components style themselves with Remix's <Code>css()</Code> and read the tokens of <Code>theme.css</Code>.
          They never set a token, so a token you set on any element reaches every component inside it.
        </P>
        <List>
          <li>
            Colors keep shadcn's names in kebab case: <Code>--background</Code>, <Code>--foreground</Code>,{' '}
            <Code>--primary</Code>, <Code>--primary-foreground</Code>, <Code>--muted</Code>, <Code>--border</Code>,{' '}
            <Code>--ring</Code>, <Code>--destructive</Code>, <Code>--chart-1</Code> to <Code>--chart-5</Code> and the{' '}
            <Code>--sidebar-*</Code> colors.
          </li>
          <li>
            Type, space, radius and shadow follow Tailwind's theme names, so a shadcn class translates one to one:{' '}
            <Code>text-sm</Code> is <Code>var(--text-sm)</Code>, <Code>p-4</Code> is{' '}
            <Code>calc(var(--spacing) * 4)</Code>, <Code>rounded-md</Code> is <Code>var(--radius-md)</Code>. Sizes are
            in rem, so text zoom scales them.
          </li>
          <li>
            Fonts are system stacks, <Code>--font-sans</Code> and <Code>--font-mono</Code>. Nothing loads a web font.
          </li>
          <li>
            Motion uses <Code>--duration-fast</Code>, <Code>--duration-normal</Code>, <Code>--ease-out</Code> and{' '}
            <Code>--ease-in-out</Code>. Reduced motion sets both durations to <Code>0s</Code>.
          </li>
        </List>
      </Section>
      <Section {...sections.schemes}>
        <P>
          Each color is <Code>light-dark(light, dark)</Code>, so the system preference picks it. Set{' '}
          <Code>data-theme="light"</Code> or <Code>data-theme="dark"</Code> on any element to fix the scheme for
          everything inside, such as a dark panel on a light page.
        </P>
        <Snippet
          title="TSX"
          code={'<html lang="en" data-theme="dark">\n\n<section data-theme="light">…</section>'}
          label="the theme attribute"
        />
      </Section>
      <Section {...sections.change}>
        <P>
          Write a token in the same form, in your own stylesheet linked after the theme. Keep the{' '}
          <Code>light-dark()</Code> pair, so both schemes stay right. The tokens of <Code>theme.css</Code> keep text at
          4.5:1 and focus rings and borders at 3:1 against their backgrounds; check your colors against the same ratios.
        </P>
        <Snippet
          title="app/ui/public/app.css"
          code={`@layer app {
  :root {
    --primary: light-dark(oklch(0.45 0.2 264), oklch(0.75 0.15 264));
    --radius: 0.625rem;
  }
}`}
          label="the token override"
        />
      </Section>
      <Section {...sections.layers}>
        <P>
          <Code>theme.css</Code> starts with <Code>@layer base, rmx, app;</Code>, which is why it goes first in{' '}
          <Code>{'<head>'}</Code>. From the weakest to the strongest:
        </P>
        <List ordered>
          <li>
            <Code>base</Code>: the tokens and a small reset.
          </li>
          <li>
            <Code>rmx</Code>: every <Code>css()</Code> rule, the component's own and the ones you pass with{' '}
            <Code>mix</Code>.
          </li>
          <li>
            <Code>app</Code>: your own rules. They beat every component, whatever their specificity.
          </li>
          <li>
            CSS outside any layer beats them all. Keep your rules in <Code>app</Code>, so this stays a choice.
          </li>
        </List>
      </Section>
      <Section {...sections.overrides}>
        <P>
          For one place, pass a <Code>css()</Code> style with <Code>mix</Code>. Remix orders <Code>css()</Code> rules by
          where they first render, so a style made for that call site, after the component's own, wins:
        </P>
        <Snippet
          title="TSX"
          code={`import { css } from 'remix/component'
import { Button } from '#remixcn/ui/button.tsx'

const wide = css({ width: '100%' })

<Button mix={wide}>Pay invoice</Button>`}
          label="the mix override"
        />
        <P>
          For a rule that must always win, write it in <Code>@layer app</Code> and select the part by its{' '}
          <Code>data-slot</Code>, such as <Code>[data-slot="card"]</Code>. Or change the file: it's your copy. Don't
          style a child from a parent's <Code>css()</Code>, since the child's own rule may come later and win.
        </P>
      </Section>
      <Section {...sections.keeper}>
        <P>
          <Code>remixcn add theme-keeper</Code> adds the theme keeper this site uses. Its script in{' '}
          <Code>{'<head>'}</Code> applies a saved Light or Dark choice before the page paints, and its keeper sets the
          choice from a control, keeps it in <Code>localStorage</Code>, and holds <Code>data-theme</Code> on{' '}
          <Code>{'<html>'}</Code> when Remix's runtime opens a page in place. System clears the attribute, so CSS alone
          follows a device change. The <A to="docs/components/dropdown-menu/">Dropdown Menu</A> page shows a theme
          picker.
        </P>
      </Section>
    </>
  ),
}
