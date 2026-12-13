// The shared mixins guide (#1178): the behavior mixins in registry/lib that
// the widgets build on, each with the item that installs it, the element it
// runs on and what it does, in one short reference to fit llms-full.txt.
import { itemUrl, shadcnAddCommand } from '../install.ts'
import type { DocsPage } from '../page.ts'
import { A, Code, List, P, ReferenceTable, Section, Snippet } from '../ui.tsx'
import type { GuideSnippet } from './rtl.tsx'

const sections = {
  installation: { id: 'installation', title: 'Installation' },
  usage: { id: 'usage', title: 'Usage' },
  reference: { id: 'reference', title: 'Reference' },
}

/** A documented export: its name and call, the registry item and file that ship it, the element it runs on, and what it does. */
export interface MixinRow {
  name: string
  call: string
  item: string
  file: string
  kind: 'mixin' | 'function' | 'component'
  /** The element type a mixin attaches to, as its source declares it. */
  element?: 'HTMLElement' | 'HTMLInputElement'
  host: string
  does: string
}

/** The reference's rows, in the order the widgets meet them. mixins.test.ts checks each against its source and item. */
export const mixinRows: MixinRow[] = [
  {
    name: 'dismissableLayer',
    call: 'dismissableLayer({ open, onDismiss })',
    item: 'layer',
    file: 'registry/lib/layer.ts',
    kind: 'mixin',
    element: 'HTMLElement',
    host: 'A popup',
    does: 'Calls onDismiss on Escape, for the topmost layer only, or a press outside.',
  },
  {
    name: 'focusScope',
    call: 'focusScope({ open })',
    item: 'focus-scope',
    file: 'registry/lib/focus-scope.ts',
    kind: 'mixin',
    element: 'HTMLElement',
    host: 'A popup',
    does: 'Moves focus in when it opens and back when it closes; trapFocus keeps Tab inside.',
  },
  {
    name: 'modal',
    call: 'modal({ open })',
    item: 'modal',
    file: 'registry/lib/modal.ts',
    kind: 'mixin',
    element: 'HTMLElement',
    host: 'A modal popup',
    does: 'Stops page scrolling and, unless the host is a <dialog>, makes the rest of the page inert.',
  },
  {
    name: 'rovingFocus',
    call: "rovingFocus({ items: 'button' })",
    item: 'composite',
    file: 'registry/lib/composite.ts',
    kind: 'mixin',
    element: 'HTMLElement',
    host: 'A group, such as a toolbar',
    does: 'One tab stop; arrows, Home and End move focus between the items, and with typeahead: true, letters.',
  },
  {
    name: 'activeDescendant',
    call: 'activeDescendant({ items: () => options })',
    item: 'composite',
    file: 'registry/lib/composite.ts',
    kind: 'mixin',
    element: 'HTMLElement',
    host: 'A focused owner, such as a combobox input',
    does: 'Keeps focus on the host and highlights items through aria-activedescendant; a selector finds them only inside it.',
  },
  {
    name: 'createTypeahead',
    call: 'createTypeahead()',
    item: 'composite',
    file: 'registry/lib/composite.ts',
    kind: 'function',
    host: 'Your key handler',
    does: 'Collects typed letters into a query that resets after half a second, for a widget that matches items itself.',
  },
  {
    name: 'anchorPosition',
    call: 'anchorPosition({ open, anchor })',
    item: 'anchor-position',
    file: 'registry/lib/anchor-position.ts',
    kind: 'mixin',
    element: 'HTMLElement',
    host: 'A popup',
    does: 'Places it on a side of an element or point, flipping and shifting to stay in view.',
  },
  {
    name: 'hoverIntent',
    call: 'hoverIntent({ open, onOpenChange, popup })',
    item: 'hover-intent',
    file: 'registry/lib/hover-intent.ts',
    kind: 'mixin',
    element: 'HTMLElement',
    host: 'A trigger',
    does: 'Asks to open on hover, after an optional delay, or keyboard focus; popup keeps it open across the gap.',
  },
  {
    name: 'topLayer',
    call: 'topLayer({ open })',
    item: 'top-layer',
    file: 'registry/lib/top-layer.ts',
    kind: 'mixin',
    element: 'HTMLElement',
    host: 'An element with popover',
    does: 'Shows it in the top layer while open, and keeps it, inert, until its exit animation ends.',
  },
  {
    name: 'uncheckedEntry',
    call: "uncheckedEntry('off')",
    item: 'unchecked-value',
    file: 'registry/lib/unchecked-value.ts',
    kind: 'mixin',
    element: 'HTMLInputElement',
    host: 'A checkbox',
    does: 'Submits the value under its name while it is unchecked, named and enabled.',
  },
  {
    name: 'PopupPortal',
    call: '<PopupPortal target={…}>',
    item: 'portal',
    file: 'registry/lib/portal.tsx',
    kind: 'component',
    host: 'None: a component, as it moves a node',
    does: 'Renders a popup in the closest dialog, popover or form around its trigger, or in the body.',
  },
]

/**
 * The code the guide shows, in the files it names in an app with the default
 * aliases. test/cli.test.ts runs its command in a fresh Remix 3 app, writes
 * the file, and typechecks and renders it.
 */
export const snippets = {
  install: { file: 'Terminal', code: shadcnAddCommand(['composite', 'unchecked-value']) },
  usage: {
    file: 'app/ui/public/components/digest-settings.tsx',
    code: `import { clientEntry } from 'remix/component'
import { rovingFocus } from '../lib/composite.ts'
import { uncheckedEntry } from '../lib/unchecked-value.ts'

export const DigestSettings = clientEntry(import.meta.url, function DigestSettings() {
  return () => (
    <form method="post">
      <div role="toolbar" aria-label="Digest" mix={rovingFocus({ items: 'button' })}>
        <button name="digest" value="daily">Daily</button>
        <button name="digest" value="weekly">Weekly</button>
      </div>
      <label>
        <input type="checkbox" name="reminders" value="on" mix={uncheckedEntry('off')} />
        Reminders
      </label>
    </form>
  )
})`,
  },
} satisfies Record<string, GuideSnippet>

export const page: DocsPage = {
  path: 'docs/utils/mixins/',
  title: 'Mixins',
  summary: 'The behavior mixins RemixCN widgets share, for your own elements: dismissal, focus, keys and placement.',
  seo: { title: 'Shared behavior mixins for Remix 3 UI' },
  keywords: [
    'mixin',
    'mix',
    'createMixin',
    'registry/lib',
    'popover',
    'keyboard navigation',
    ...mixinRows.map((row) => row.name),
  ],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Section {...sections.installation}>
        <P>
          Each component installs the mixins it uses. For your own elements, add their items. They need only{' '}
          <Code>remix</Code>:
        </P>
        <Snippet title={snippets.install.file} code={snippets.install.code} label="the add command" />
      </Section>
      <Section {...sections.usage}>
        <P>
          Pass them to <Code>mix</Code> on elements you render in a client entry, where they stack:
        </P>
        <Snippet title={snippets.usage.file} code={snippets.usage.code} label="two mixins on a form" />
        <List>
          <li>They run only in the browser, so the server's HTML must work without them.</li>
          <li>
            A popup's mixins take <Code>open</Code> and undo their changes once it's false or the element leaves.
          </li>
        </List>
      </Section>
      <Section {...sections.reference}>
        <ReferenceTable
          label="The shared mixins"
          columns={['Export', 'Item', 'Host', 'What it does']}
          rows={mixinRows.map((row) => [
            <Code>{row.call}</Code>,
            <A href={itemUrl(row.item)} document>
              {row.item}
            </A>,
            row.host,
            row.does,
          ])}
        />
      </Section>
    </>
  ),
}
