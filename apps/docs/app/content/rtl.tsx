import { shadcnAddCommand } from '../install.ts'
import type { DocsPage } from '../page.ts'
import { repository } from '../site.ts'
import { A, Code, List, P, Section, Snippet } from '../ui.tsx'

const sections = {
  document: { id: 'page-direction', title: "Set the page's direction" },
  scope: { id: 'scope-a-section', title: 'Scope a section' },
  logical: { id: 'logical-properties', title: 'Logical properties' },
  read: { id: 'read-the-direction', title: 'Read the direction in your components' },
  overlays: { id: 'popups-and-dialogs', title: 'Popups and dialogs' },
  example: { id: 'try-it', title: 'Try it' },
}

/** A snippet the guide shows: the file it belongs in, in an app with the default aliases, and its code. */
export interface GuideSnippet {
  file: string
  code: string
}

/**
 * The code the guide shows. test/cli.test.ts runs its commands in a fresh
 * Remix 3 app, writes its modules into the files they name, and typechecks
 * and renders them. test/fixtures/rtl/page.tsx follows the same code in the
 * browser, and rtl.test.ts checks that it still does.
 */
export const snippets = {
  document: {
    file: 'app/actions/document.tsx',
    code: `<html lang="ar" dir="rtl">
  <head>…</head>
  <body>…</body>
</html>`,
  },
  install: { file: 'Terminal', code: shadcnAddCommand(['direction']) },
  scope: {
    file: 'app/actions/arabic-section.tsx',
    code: `import { DirectionProvider } from '../ui/public/components/ui/direction.tsx'
import { InvoiceToolbar } from './invoice-toolbar.tsx'

export function ArabicSection() {
  return () => (
    <DirectionProvider direction="rtl" lang="ar">
      <InvoiceToolbar />
    </DirectionProvider>
  )
}`,
  },
  logical: {
    file: 'app/actions/note.ts',
    code: `import { css } from 'remix/component'

export const note = css({
  paddingInlineStart: 'calc(var(--spacing) * 3)',
  borderInlineStart: '2px solid var(--border)',
  textAlign: 'start',
})`,
  },
  helpers: { file: 'Terminal', code: shadcnAddCommand(['styles', 'icons']) },
  mirror: {
    file: 'app/actions/onward-icon.tsx',
    code: `import { css } from 'remix/component'
import { ChevronRightIcon } from '../ui/public/lib/icons.tsx'
import { mergeStyles, mirrorInRtl } from '../ui/public/lib/styles.ts'

const onward = css(mergeStyles({ display: 'inline-flex' }, mirrorInRtl))

export function OnwardIcon() {
  return () => (
    <span mix={onward}>
      <ChevronRightIcon />
    </span>
  )
}`,
  },
  read: {
    file: 'app/actions/invoice-total.tsx',
    code: `import type { Handle } from 'remix/component'
import { getDirection } from '../ui/public/components/ui/direction.tsx'

export function InvoiceTotal(handle: Handle) {
  return () => <p>{getDirection(handle) === 'rtl' ? 'المجموع' : 'Total'}</p>
}`,
  },
  page: {
    file: 'app/actions/document.tsx',
    code: `<html lang="ar" dir="rtl">
  <head>…</head>
  <body>
    <DirectionProvider direction="rtl" lang="ar">
      …
    </DirectionProvider>
  </body>
</html>`,
  },
} satisfies Record<string, GuideSnippet>

export const page: DocsPage = {
  path: 'docs/rtl/',
  title: 'Right to left',
  navTitle: 'RTL',
  summary:
    'Set up right-to-left text for a whole page or one section, and see how RemixCN components follow it with logical properties.',
  seo: { title: 'Right-to-left layouts with Remix 3 UI components' },
  keywords: [
    'rtl',
    'ltr',
    'right to left',
    'direction',
    'dir',
    'lang',
    'bidi',
    'arabic',
    'hebrew',
    'persian',
    'DirectionProvider',
    'getDirection',
    'directionOf',
    'logical properties',
    'mirrorInRtl',
  ],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Section {...sections.document}>
        <P>
          For a page that reads right to left as a whole, such as an Arabic or Hebrew page, set <Code>lang</Code> and{' '}
          <Code>dir</Code> on <Code>{'<html>'}</Code> in your document component:
        </P>
        <Snippet title={snippets.document.file} code={snippets.document.code} label="the document's direction" />
        <List>
          <li>
            <Code>dir="rtl"</Code> tells the browser the direction. It lays out text, flex and grid rows and logical
            properties from right to left, and it does so in the server's HTML, before any script runs.
          </li>
          <li>
            <Code>lang</Code> names the language, so screen readers read the text in it and the browser picks the right
            fonts and line breaks. RemixCN uses the system's fonts, so no font needs to load for Arabic or Hebrew.
          </li>
          <li>
            RemixCN's components need nothing more: they read the direction from the browser, so their layout and their
            arrow keys follow it.
          </li>
        </List>
      </Section>
      <Section {...sections.scope}>
        <P>
          For one right-to-left section on a left-to-right page, or the other way round, add the{' '}
          <A to="docs/components/direction/">Direction</A> component. Set your app up for shadcn's CLI first, as the{' '}
          <A to="docs/installation/#shadcn">Installation</A> guide shows, or copy the files by hand as its manual steps
          say.
        </P>
        <Snippet title={snippets.install.file} code={snippets.install.code} label="the Direction install command" />
        <P>
          Wrap the section in <Code>DirectionProvider</Code>, with a <Code>lang</Code> that matches its text. Import it
          by its relative path, which works whether shadcn's CLI installed it or you copied it by hand. The paths here
          are the default ones, from a file in <Code>app/actions/</Code>, and <Code>InvoiceToolbar</Code> stands for
          your own content:
        </P>
        <Snippet title={snippets.scope.file} code={snippets.scope.code} label="the scoped direction" />
        <List>
          <li>
            The provider renders a <Code>{'<div dir="rtl">'}</Code> with <Code>display: contents</Code>, so it adds no
            box and changes no layout around its content. It takes every <Code>{'<div>'}</Code> prop, such as{' '}
            <Code>lang</Code>.
          </li>
          <li>
            <Code>direction</Code> is <Code>"ltr"</Code> or <Code>"rtl"</Code>, and <Code>"ltr"</Code> when you leave it
            out.
          </li>
          <li>
            A provider inside another sets its own direction for its part, such as <Code>{'direction="ltr"'}</Code> for
            an English quote on an Arabic page.
          </li>
        </List>
      </Section>
      <Section {...sections.logical}>
        <P>
          RemixCN's components style themselves with logical properties, such as <Code>paddingInline</Code>,{' '}
          <Code>marginInlineStart</Code> and <Code>borderInlineStart</Code>. The start of a line is the left in
          left-to-right text and the right in right-to-left text, so the components mirror without a second set of
          styles. Write your own styles the same way:
        </P>
        <Snippet title={snippets.logical.file} code={snippets.logical.code} label="the logical note style" />
        <P>
          In right-to-left text, this note's border and padding sit on the right, and its text starts there. A{' '}
          <Code>paddingLeft</Code> or <Code>textAlign: 'left'</Code> would stay on the left.
        </P>
        <P>
          Text and layout mirror, but an icon doesn't. Mirror an icon that points onward, such as a chevron, with{' '}
          <Code>mirrorInRtl</Code> from the shared styles, as Breadcrumb's separators, Pagination's arrows and Dropdown
          Menu's submenu chevrons do. <Code>mirrorInRtl</Code> comes with the shared styles, and the chevron with the
          icons. A component that uses them installs them for you; to use them on their own, add them:
        </P>
        <Snippet
          title={snippets.helpers.file}
          code={snippets.helpers.code}
          label="the shared helpers' install command"
        />
        <Snippet title={snippets.mirror.file} code={snippets.mirror.code} label="the mirrored icon" />
      </Section>
      <Section {...sections.read}>
        <P>
          A component that needs the direction while it renders, such as to pick its words, reads it with{' '}
          <Code>getDirection(handle)</Code>:
        </P>
        <Snippet title={snippets.read.file} code={snippets.read.code} label="the direction reader" />
        <P>
          <Code>getDirection</Code> reads the nearest <Code>DirectionProvider</Code>, on the server and in the browser.
          Without one it returns <Code>"ltr"</Code>, also on a page whose <Code>{'<html>'}</Code> says{' '}
          <Code>dir="rtl"</Code>. On a right-to-left page, wrap the content in a provider too:
        </P>
        <Snippet title={snippets.page.file} code={snippets.page.code} label="the page-wide provider" />
        <List>
          <li>
            A client entry doesn't see a provider rendered only on the server, outside any client entry: in the browser
            it reads <Code>"ltr"</Code>, and its HTML doesn't match the server's. Put the provider inside the entry, as
            the Direction page's <A to="docs/components/direction/#example-switch">Switch example</A> does. The entry
            can take the direction as a prop for it.
          </li>
          <li>
            In an event handler, <Code>directionOf(element)</Code> returns the direction the browser uses for an
            element, from any <Code>dir</Code> above it, such as to map arrow keys to onward and back.
          </li>
        </List>
      </Section>
      <Section {...sections.overlays}>
        <P>
          Popovers, tooltips, menus, selects and dialogs stay where you render them in the document and show in the
          browser's top layer, so they take the direction of the section you render them in. No extra provider is
          needed. RemixCN's tests check these in right-to-left text:
        </P>
        <List>
          <li>A Popover aligned to its trigger's start lines up with the trigger's right edge.</li>
          <li>A Tooltip on the inline start side shows on the right.</li>
          <li>
            A Dropdown Menu aligned to its trigger's start lines up with the trigger's right edge, one aligned to its
            end with the left edge, and its check marks sit at the line's end, on the left. Its submenus open to the
            left, with <kbd>ArrowLeft</kbd>, and a Context Menu opens to the left of the pointer.
          </li>
          <li>Select and Combobox mirror their chevrons and checks, and a Dialog's close button sits at the left.</li>
        </List>
      </Section>
      <Section {...sections.example}>
        <P>
          The <A to="docs/components/direction/#example-switch">Switch example</A> on the Direction page turns a section
          right to left and back: the breadcrumb and its chevrons mirror, and the words follow.
        </P>
        <P>
          On your own page, check a component with arrow keys. In a{' '}
          <A to="docs/components/toggle-group/">Toggle Group</A> in right-to-left text, the first item sits on the
          right, and <kbd>ArrowLeft</kbd> moves focus onward to the next item. RemixCN's{' '}
          <A href={`${repository}/blob/main/test/rtl.test.e2e.ts`}>right-to-left tests</A> follow this guide in a Remix
          3 app and check the layout and the arrow keys in both directions.
        </P>
      </Section>
    </>
  ),
}
