import type { DocsPage } from '../page.ts'
import { installedSources } from '../reference.ts'
import { A, Callout, Code, FileSource, H3, List, P, ReferenceTable, Section, Snippet } from '../ui.tsx'

const sections = {
  tokens: { id: 'tokens', title: 'Tokens' },
  schemes: { id: 'light-and-dark', title: 'Light and dark' },
  radius: { id: 'radius-scale', title: 'Radius scale' },
  change: { id: 'change-a-token', title: 'Change a token' },
  add: { id: 'add-a-token', title: 'Add a token' },
  layers: { id: 'layers', title: 'Cascade layers' },
  overrides: { id: 'override-a-style', title: 'Override a style' },
  keeper: { id: 'theme-keeper', title: "Keep the user's choice" },
  css: { id: 'theme-css', title: 'The theme file' },
}

const warningTokens = `@layer app {
  :root {
    --warning: light-dark(oklch(0.84 0.16 84), oklch(0.41 0.11 46));
    --warning-foreground: light-dark(oklch(0.28 0.07 46), oklch(0.99 0.02 95));
  }
}`

const theme = installedSources(['theme']).find((file) => file.installsTo.endsWith('theme.css'))!

// The radius tokens as theme.css declares them, so the scale shown can't drift from the file.
const radiusScale = theme.code
  .split('\n')
  .filter((line) => /^\s*--radius[\w-]*:/.test(line))
  .map((line) => line.trim())
  .join('\n')

const colorTokens: Array<[tokens: string, controls: string, usedBy: string]> = [
  [
    'background / foreground',
    "The page's background and its text.",
    'The page, and parts that sit on it, such as Tabs.',
  ],
  ['card / card-foreground', 'Raised surfaces and the content on them.', 'Card, Alert, Attachment.'],
  [
    'popover / popover-foreground',
    'Surfaces that float above the page.',
    'Popover, Dialog, Sheet, Dropdown Menu, Select, Command, Toast.',
  ],
  [
    'primary / primary-foreground',
    'The main action, and what is checked or selected.',
    "Button's default variant, Checkbox, Switch, Slider, Progress.",
  ],
  ['secondary / secondary-foreground', 'A quieter action.', "Button's and Badge's secondary variants."],
  [
    'muted / muted-foreground',
    'Subdued surfaces, and descriptions and hints.',
    'Field descriptions, Empty, Code Block, Avatar fallbacks.',
  ],
  ['accent / accent-foreground', 'The highlighted item of a list or menu.', 'Dropdown Menu, Select, Combobox.'],
  ['destructive', 'Errors and actions that delete.', "Invalid fields, Alert's and Button's destructive variants."],
  ['border', 'Dividers and the borders of surfaces.', 'Card, Separator, Table, Accordion.'],
  ['input', 'The borders of form controls.', 'Input, Textarea, Native Select, Checkbox.'],
  ['ring', 'The focus ring.', 'Every focusable element, through theme.css.'],
  ['chart-1 to chart-5', "A chart's series.", 'Chart.'],
  ['sidebar-*', "The sidebar's own surface, text, accent, border and ring.", 'Sidebar.'],
]

export const page: DocsPage = {
  path: 'docs/theming/',
  title: 'Theming and style overrides',
  navTitle: 'Theming',
  summary:
    'Change the tokens every component reads, switch between light and dark, and override a style with cascade layers.',
  seo: { title: 'Theming Remix 3 UI components: tokens, dark mode and overrides' },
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
      <P>
        RemixCN themes with CSS custom properties, its tokens. Components style themselves with Remix's{' '}
        <Code>css()</Code> and read a token for every color, size and shadow, such as <Code>--primary</Code>. Set the
        tokens in your CSS to change the look of your app without changing a component.
      </P>
      <Snippet
        title="TSX"
        code={`import { css } from 'remix/component'

const banner = css({
  backgroundColor: 'var(--primary)',
  color: 'var(--primary-foreground)',
})`}
        label="a style that reads tokens"
      />
      <P>
        Components never set a token, so a token you set on any element reaches every component inside it. The tokens
        live in <Code>theme.css</Code>, which every component installs with it and your document links first.
      </P>
      <Section {...sections.tokens}>
        <P>
          Colors come in pairs of a surface and its foreground. The surface token sets the background, and the{' '}
          <Code>-foreground</Code> token the text and icons on it.
        </P>
        <Callout label="Note">
          The surface token leaves out a <Code>-background</Code> suffix: <Code>--primary</Code> pairs with{' '}
          <Code>--primary-foreground</Code>.
        </Callout>
        <ReferenceTable
          label="Color tokens"
          columns={['Token', 'What it controls', 'Used by']}
          rows={colorTokens.map(([tokens, controls, usedBy]) => [
            <>
              {tokens.split(' / ').map((token, index) => (
                <>
                  {index > 0 ? ' / ' : null}
                  <Code>{token}</Code>
                </>
              ))}
            </>,
            controls,
            usedBy,
          ])}
        />
        <P>The names are shadcn's, in kebab case, so a shadcn theme's colors carry over one to one.</P>
        <H3 id="type-space-and-motion">Type, space and motion</H3>
        <List>
          <li>
            Type, space, radius and shadow follow Tailwind's theme names, so a shadcn class translates one to one:{' '}
            <Code>text-sm</Code> is <Code>var(--text-sm)</Code>, <Code>p-4</Code> is{' '}
            <Code>calc(var(--spacing) * 4)</Code>, <Code>rounded-md</Code> is <Code>var(--radius-md)</Code>. Sizes are
            in rem, so text zoom scales them.
          </li>
          <li>
            Set <Code>--radius</Code> on <Code>:root</Code> to round everything more or less: <Code>--radius-sm</Code>{' '}
            to <Code>--radius-4xl</Code> scale with it, as in shadcn's theme. To change one part of a page, set a radius
            token on an element around it.
          </li>
          <li>
            Each component reads the radius its shadcn class names. Buttons, inputs, selects, toggles, popovers and
            menus read <Code>--radius-lg</Code>; small buttons and selects cap <Code>--radius-md</Code> at 10 or 12px.
            Input Group's <Code>xs</Code> and <Code>icon-xs</Code> buttons take <Code>--radius</Code> less 3px, 7px at
            the default radius, and keys in its addons <Code>--radius</Code> less 5px. Inline code in Typography has
            fixed 4px corners. Menu, select and combobox rows, Menubar triggers and Navigation Menu links read{' '}
            <Code>--radius-md</Code>, Empty and dialogs <Code>--radius-xl</Code>, and toasts <Code>--radius-2xl</Code>.
          </li>
          <li>
            Overrides you set before RemixCN took shadcn's default look keep working. A part that read another token
            then follows it once you set it: Button, Input, Select, Toggle, Popover and the other parts that moved to{' '}
            <Code>--radius-lg</Code> follow <Code>--radius-md</Code>; select and combobox rows, Menubar triggers and
            Navigation Menu links, Input Group's <Code>xs</Code> and <Code>icon-xs</Code> buttons and its keys, and
            Typography's inline code follow <Code>--radius-sm</Code>; Empty follows <Code>--radius-lg</Code>, and toasts{' '}
            <Code>--radius-xl</Code>. Set the radii, never the <Code>--theme-radius-*</Code> values the theme keeps to
            tell your override from its own.
          </li>
          <li>
            A value equal to the theme's own counts as the stock value, so the part keeps its new corner. With the
            default <Code>--radius</Code>, <Code>--radius-md: 8px</Code> is the theme's value, and the default Button
            keeps its 10px corner; <Code>--radius-md: 6px</Code> gives it 6px.
          </li>
          <li>
            Fonts are stacks of installed fonts, <Code>--font-sans</Code> and <Code>--font-mono</Code>.{' '}
            <Code>--font-sans</Code> names Inter, shadcn's default font, first, then the system's. Nothing loads a web
            font, so Inter shows where it's installed.
          </li>
          <li>
            Motion uses <Code>--duration-fast</Code>, <Code>--duration-normal</Code>, <Code>--ease-out</Code> and{' '}
            <Code>--ease-in-out</Code>. A control's colors change over <Code>--duration-fast</Code>, 150ms, and popups
            and dialogs open and close in two thirds of it. Centered dialogs move on <Code>ease</Code> until you set{' '}
            <Code>--ease-out</Code>, which then sets their curve. Leave <Code>--theme-ease-out</Code> as it is: the
            theme tells your curve from its own by it. A popup fades, grows and slides in from its trigger. A drawer
            opens in 450ms and closes in 400ms, multiples of <Code>--duration-normal</Code>, on curves of its own that
            your <Code>--ease-out</Code> replaces the same way. Reduced motion sets both durations to <Code>0s</Code>.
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
      <Section {...sections.radius}>
        <P>
          <Code>--radius</Code> is the base radius. The other radii follow it, so components keep consistent corners
          from one value:
        </P>
        <Snippet title="theme.css" code={radiusScale} label="the radius scale" />
        <List>
          <li>
            <Code>--radius-lg</Code> is the base value.
          </li>
          <li>Smaller and larger radii step down and up from it.</li>
          <li>
            Changing <Code>--radius</Code> changes the whole scale.
          </li>
        </List>
      </Section>
      <Section {...sections.change}>
        <P>
          Write a token in the same form, in your own stylesheet linked after the theme. Keep the{' '}
          <Code>light-dark()</Code> pair, so both schemes stay right.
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
        <P>
          The colors of <Code>theme.css</Code> are shadcn's Neutral theme. For readers who ask their system for more
          contrast, it replaces <Code>--input</Code>, <Code>--ring</Code>, <Code>--sidebar-ring</Code>,{' '}
          <Code>--muted-foreground</Code> and <Code>--destructive</Code> with stronger values, which keep text at 4.5:1
          and focus rings and control borders at 3:1 against their backgrounds. A token you set in{' '}
          <Code>@layer app</Code> replaces both, so give it a stronger value of its own where it misses those ratios:
        </P>
        <Snippet
          title="app/ui/public/app.css"
          code={`@layer app {
  @media (prefers-contrast: more) {
    :root {
      --input: light-dark(oklch(0.62 0 0), oklch(0.556 0 0));
    }
  }
}`}
          label="the more-contrast override"
        />
      </Section>
      <Section {...sections.add}>
        <P>
          A token is a custom property like any other. Define it with a <Code>light-dark()</Code> pair in{' '}
          <Code>@layer app</Code>, and read it in a <Code>css()</Code> style:
        </P>
        <Snippet title="app/ui/public/app.css" code={warningTokens} label="a new token" />
        <Snippet
          title="TSX"
          code={`const warning = css({
  backgroundColor: 'var(--warning)',
  color: 'var(--warning-foreground)',
})`}
          label="a style that reads the new token"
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
import { button } from '#remixcn/ui/button.tsx'

const wide = css({ width: '100%' })

<button mix={[button(), wide]}>Pay invoice</button>`}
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
          <Code>npx shadcn@latest add @remixcn/theme-keeper</Code> adds the theme keeper this site uses. Its script in{' '}
          <Code>{'<head>'}</Code> applies a saved Light or Dark choice before the page paints, and its keeper sets the
          choice from a control, keeps it in <Code>localStorage</Code>, and holds <Code>data-theme</Code> on{' '}
          <Code>{'<html>'}</Code> when Remix's runtime opens a page in place. System clears the attribute, so CSS alone
          follows a device change. The <A to="docs/components/dropdown-menu/">Dropdown Menu</A> page shows a theme
          picker.
        </P>
      </Section>
      <Section {...sections.css}>
        <P>
          This is the whole <Code>theme.css</Code>, as <Code>npx shadcn@latest add @remixcn/theme</Code> installs it.
          Copy it into your app and change the tokens you need.
        </P>
        <FileSource path={theme.installsTo} code={theme.code} />
      </Section>
    </>
  ),
}
