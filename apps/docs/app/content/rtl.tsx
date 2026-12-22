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
    code: `import { InvoiceToolbar } from './invoice-toolbar.tsx'

export function ArabicSection() {
  return () => (
    <div dir="rtl" lang="ar">
      <InvoiceToolbar locale="ar" />
    </div>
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

export function InvoiceTotal(handle: Handle<{ locale: 'ar' | 'en' }>) {
  return () => <p>{handle.props.locale === 'ar' ? 'المجموع' : 'Total'}</p>
}`,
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
    'directionOf',
    ':dir()',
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
          For one right-to-left section on a left-to-right page, or the other way round, write <Code>dir</Code> and{' '}
          <Code>lang</Code> on the element that holds it, as the <A to="docs/components/direction/">Direction</A> page
          shows. The paths here are the default ones, from a file in <Code>app/actions/</Code>, and{' '}
          <Code>InvoiceToolbar</Code> stands for your own content:
        </P>
        <Snippet title={snippets.scope.file} code={snippets.scope.code} label="the scoped direction" />
        <List>
          <li>
            <Code>dir</Code> is <Code>"ltr"</Code> or <Code>"rtl"</Code>. The server writes it, so the section reads in
            its direction before any script runs, and it adds no wrapper you didn't write.
          </li>
          <li>
            An element inside another sets its own direction for its part, such as <Code>{'dir="ltr" lang="en"'}</Code>{' '}
            for an English quote on an Arabic page.
          </li>
          <li>
            The section's own content takes its locale as a prop, such as <Code>{'locale="ar"'}</Code>, to pick its
            words.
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
          <Code>mirrorInRtl</Code> from the shared styles, as Carousel's arrows do. Breadcrumb's separators,
          Pagination's arrows and Dropdown Menu's submenu chevrons draw theirs with <Code>indicator()</Code>, which
          turns them for you. <Code>mirrorInRtl</Code> comes with the shared styles, and the chevron with the icons. A
          component that uses them installs them for you; to use them on their own, set your app up for shadcn's CLI as
          the <A to="docs/installation/#shadcn">Installation</A> guide shows, or copy the files by hand as its manual
          steps say, and add them:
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
          Nothing reads the direction while a component renders, on the server or in the browser. A component that picks
          its words takes the locale from its caller, who writes the <Code>dir</Code> and <Code>lang</Code> beside it:
        </P>
        <Snippet title={snippets.read.file} code={snippets.read.code} label="the locale reader" />
        <P>
          Its styles follow the direction without reading it: use logical properties, as above, or a{' '}
          <Code>:dir(rtl)</Code> selector, as <Code>mirrorInRtl</Code> does.
        </P>
        <P>
          In the browser, such as in an event handler that maps arrow keys to onward and back,{' '}
          <Code>directionOf(element)</Code> returns the direction an element takes from its own <Code>dir</Code> or the
          nearest one above it. Add it with the <Code>direction</Code> item, which brings the shared styles it comes
          from:
        </P>
        <Snippet title={snippets.install.file} code={snippets.install.code} label="the Direction install command" />
      </Section>
      <Section {...sections.overlays}>
        <P>
          Menus, and popups and dialogs without a <Code>Portal</Code>, stay where you render them in the document. A
          popover, tooltip, hover card, select, combobox or navigation menu panel inside its <Code>Portal</Code> moves
          once its script runs: to the end of the page, or of the dialog, popover, form or element marked with{' '}
          <Code>data-portal-container</Code> around its trigger. It keeps the trigger's direction and language. A dialog
          inside <Code>dialog.Portal</Code>, modal or not, moves the same way and keeps those of the place you render it
          in. A popup or dialog opened, focused or edited before the script ran stays in place. So each takes the
          direction of the section you render it in. Nothing else is needed. RemixCN's tests check these in
          right-to-left text:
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
