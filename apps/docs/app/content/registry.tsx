import { registryIndexUrl } from '../catalog.ts'
import { namespace, registriesEntry, registryUrl } from '../install.ts'
import type { DocsPage } from '../page.ts'
import { exampleItem } from '../tools.ts'
import { A, Callout, Code, H3, List, P, ReferenceTable, Section, Snippet, TaskCards } from '../ui.tsx'

const sections = {
  where: { id: 'where-it-lives', title: 'Where it lives' },
  config: { id: 'configuration', title: 'Configuration' },
  format: { id: 'item-format', title: 'Item format' },
  build: { id: 'build-a-registry', title: 'Build a registry' },
  shadcn: { id: 'with-shadcn', title: "With shadcn's tools" },
  limits: { id: 'what-a-registry-cant-do', title: "What a registry can't do" },
}

const itemUrl = registryUrl

const buildExample = 'node "$REMIXCN" build registry.json --output dist/r'

const ownRegistry = `{
  "registries": {
    "@remixcn": "${itemUrl}",
    "@acme": "https://registry.example.com/r/{name}.json"
  }
}`

const itemTypes: Array<[type: string, use: string, example: string]> = [
  ['registry:ui', 'A component from registry/ui.', 'button, dialog'],
  ['registry:component', 'A recipe or an AI Elements pattern from registry/examples.', 'data-table, form'],
  ['registry:lib', 'A TypeScript helper from registry/lib.', 'composite, civil-date'],
  ['registry:style', 'The CSS helper with the theme tokens.', 'theme'],
  ['registry:block', 'A whole layout from registry/blocks, with all its files.', 'login-01, sidebar-07'],
  ['registry:file', 'The license texts every item reaches.', 'licenses'],
]

const targets: Array<[target: string, lands: string]> = [
  ['@ui/<file>', 'The ui directory, aliases.ui in components.json.'],
  ['@lib/<file>', 'The lib directory, aliases.lib.'],
  ['@components/<file>', 'The components directory, aliases.components.'],
  ['@components/blocks/<block>/<file>', "A folder of the block's own in the components directory."],
  ['@lib/remixcn/<file>', 'LICENSE and THIRD_PARTY_NOTICES.md, beside the helpers.'],
]

export const page: DocsPage = {
  path: 'docs/registry/',
  title: 'Registry',
  summary:
    "RemixCN serves its components as a registry in shadcn's format: an index and one JSON file per item, which @remixcn resolves to.",
  seo: { title: 'The Remix 3 shadcn registry' },
  keywords: ['registry.json', 'shadcn', 'components.json', '@remixcn', 'namespace', 'schema', 'build', 'registries'],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <P>
        RemixCN serves its components as a registry in shadcn's format, so shadcn's CLI installs them, and shadcn's MCP
        server finds them and gives the command that adds them. The registry build of RemixCN's repository builds a
        registry of your own the same way, for the components, helpers and recipes you share between your Remix 3 apps.
      </P>
      <Callout label="Note">
        A RemixCN registry serves source for Remix 3 apps. Its items add no npm package, Tailwind config or CSS
        variables, and each one names the Remix version it was tested with.
      </Callout>
      <P>Start with the part you need:</P>
      <TaskCards
        label="Registry guides"
        cards={[
          {
            title: 'Where it lives',
            description: 'The index and item URLs the site serves.',
            to: 'docs/registry/#where-it-lives',
          },
          {
            title: 'Namespaces',
            description: 'Map @remixcn and your own registries in components.json.',
            to: 'docs/registry/#configuration',
          },
          {
            title: 'Item format',
            description: 'The fields, types, targets and dependencies of an item.',
            to: 'docs/registry/#item-format',
          },
          {
            title: 'Build a registry',
            description: 'Check registry.json and write the files a static host serves.',
            to: 'docs/registry/#build-a-registry',
          },
          {
            title: 'Examples',
            description: 'A whole registry, from its files to a component that renders in an app.',
            to: 'docs/registry/examples/',
          },
          {
            title: 'FAQ',
            description: "Schemas, URLs, targets, license files and the errors shadcn's CLI gives.",
            to: 'docs/registry/faq/',
          },
        ]}
      />
      <Section {...sections.where}>
        <P>The site serves the registry as static files:</P>
        <List>
          <li>
            The index, every item with its files' paths, types and targets, but not their contents:{' '}
            <A href={registryIndexUrl}>{registryIndexUrl}</A>
          </li>
          <li>
            Each item with its files' contents: <Code>{itemUrl}</Code>, such as{' '}
            <A href={itemUrl.replace('{name}', 'button')}>{itemUrl.replace('{name}', 'button')}</A>
          </li>
        </List>
        <P>
          <Code>@remixcn/button</Code> names that file. shadcn's CLI reads it, with every item it depends on. It finds{' '}
          <Code>{namespace}</Code> in shadcn's registry directory, and the first add by name saves the mapping in your{' '}
          <Code>components.json</Code>. shadcn's MCP server needs that mapping first.
        </P>
      </Section>
      <Section {...sections.config}>
        <P>
          shadcn's CLI and MCP server read <Code>registries</Code> in the app's <Code>components.json</Code>. The map
          turns a namespace into a URL: <Code>{'{name}'}</Code> becomes the item's name. RemixCN's entry is one line:
        </P>
        <Snippet title="components.json" code={registriesEntry} label="the registries entry" />
        <P>
          Add your own registry beside it in the same object, and address its items as <Code>@acme/name</Code>:
        </P>
        <Snippet title="components.json" code={ownRegistry} label="two registries" />
        <List>
          <li>
            A namespace starts with <Code>@</Code> and holds lowercase letters, digits and dashes. Each appears once.
          </li>
          <li>
            A URL is a template string with <Code>{'{name}'}</Code>, and may keep a query string, such as{' '}
            <Code>{'https://registry.example.com/r/{name}.json?version=1'}</Code>.
          </li>
          <li>
            shadcn's CLI finds <Code>{namespace}</Code> without an entry, through shadcn's registry directory. When it
            can't reach the directory, <A to="docs/installation/#map-registry">map it by hand</A>. A namespace the
            directory doesn't list, such as <Code>@acme</Code>, needs its entry here, or add its items by their URLs.
          </li>
        </List>
        <P>
          The rest of <Code>components.json</Code>, its settings and aliases, is the one{' '}
          <A to="docs/installation/#shadcn">Installation</A> shows.
        </P>
      </Section>
      <Section {...sections.format}>
        <P>
          Items follow the registry and registry-item schemas of shadcn 4.23.0. This is Kbd as{' '}
          <Code>registry.json</Code> lists it:
        </P>
        <Snippet title="registry.json, one item" code={exampleItem()} label="a registry item" />
        <P>
          The build writes <Code>r/kbd.json</Code> from it: the same fields, each file's <Code>content</Code>, and a{' '}
          <Code>meta</Code> with the Remix version it was tested with, the license, and the upstream file it adapts.
        </P>
        <H3 id="item-types">Item types</H3>
        <ReferenceTable
          label="Item types"
          columns={['Type', 'Holds', 'Such as']}
          rows={itemTypes.map(([type, use, example]) => [<Code>{type}</Code>, use, example])}
        />
        <P>
          A TypeScript file has its item's type, except in a block, whose files are <Code>registry:component</Code>. CSS
          and the license texts are <Code>registry:file</Code>, so shadcn's CLI copies them byte for byte.
        </P>
        <H3 id="targets">Targets</H3>
        <ReferenceTable
          label="Targets"
          columns={['Target', 'Lands in']}
          rows={targets.map(([target, lands]) => [<Code>{target}</Code>, lands])}
        />
        <H3 id="dependencies">Dependencies</H3>
        <List>
          <li>
            <Code>registryDependencies</Code> lists each item a file imports from, as <Code>@remixcn/name</Code>. A bare
            name would mean shadcn/ui's React item.
          </li>
          <li>
            Every item except <Code>@remixcn/licenses</Code> itself reaches <Code>@remixcn/licenses</Code> through its
            dependencies. Every component, recipe, pattern and block reaches <Code>@remixcn/theme</Code> too. Some
            helpers do not depend on <Code>@remixcn/theme</Code>.
          </li>
          <li>
            Items list no <Code>dependencies</Code> or <Code>devDependencies</Code>: your app already has{' '}
            <Code>remix</Code>, and nothing else is needed.
          </li>
          <li>
            Source imports only <Code>remix/component</Code> and the <Code>#remixcn/ui/</Code>,{' '}
            <Code>#remixcn/lib/</Code> and <Code>#remixcn/components/</Code> aliases. shadcn's CLI keeps each alias as
            it is, and the <Code>package.json</Code> imports of the <A to="docs/installation/#shadcn">shadcn setup</A>{' '}
            resolve it.
          </li>
        </List>
        <H3 id="remix-versions">Remix versions</H3>
        <P>
          Each item's <Code>meta</Code> names the Remix version RemixCN tests it with, now 3.5.0. shadcn's CLI doesn't
          compare it with your app's version.
        </P>
        <P>
          Remix 3.4.0 added <Code>Portal</Code>, which renders part of a component somewhere else in the same document
          while it keeps the context of the parts around it. Popover, Hover Card, Tooltip, Select, Combobox and
          Navigation Menu each have a <Code>Portal</Code> part, such as <Code>popover.Portal</Code>, to put their popup
          in, and <Code>dialog.Portal</Code> is for a dialog that isn't modal. They use the <Code>@remixcn/portal</Code>{' '}
          helper. Dropdown Menu, Context Menu and Menubar menus and modal dialogs need none: they stay where you render
          them and show in the browser's top layer.
        </P>
        <List>
          <li>
            A portal renders only in the browser, inside a client entry. On the server, and until your client entry
            runs, a popup renders where you put it, so a tooltip still describes its trigger and a popover still opens
            without JavaScript. Once the entry runs, a popup inside its <Code>Portal</Code> moves to the end of the
            page, or of the dialog, popover or form around its trigger, or of an element you mark with{' '}
            <Code>data-portal-container</Code>.
          </li>
          <li>
            Where the popup lands decides what the DOM decides: which listeners hear its events, which form owns its
            fields, and the styles and tokens it inherits. A date picker in a form still submits and resets with it. A
            listener on a wrapper around the trigger, such as one that handles the links inside it, hears the popup only
            once you mark the wrapper with <Code>data-portal-container</Code>. A token you set on a wrapper reaches the
            popup only from the page's root, a marked wrapper or the popup's own rule. The popup keeps the text
            direction, language and <Code>data-theme</Code> of its trigger.
          </li>
          <li>
            Tab doesn't follow where a popup lands. A popup that lets Tab through, such as a popover that isn't modal,
            keeps its place in the Tab order where you declared it. The menus differ. In Navigation Menu, Tab moves from
            a button into its open panel and through the panel's links, and Shift+Tab from the first link goes back to
            the button. Tab from the last link closes the panel and moves on to whatever can take focus after its
            button, such as the next button or link. Dropdown Menu, Context Menu and Menubar close on Tab or Shift+Tab
            instead, with every submenu, and move focus on from where the menu gives it back: the trigger, the element
            focused when a context menu opened, or the menubar's button, so Tab leaves the menubar.
          </li>
          <li>
            A popover or dialog the browser opened, focused or took input in before your entry ran stays where it is,
            with what it holds, and a dialog it opened stays open. Sidebar marks its wrapper with{' '}
            <Code>data-portal-container</Code>, so its narrow sheet keeps the wrapper's widths.
          </li>
          <li>
            Without <Code>Portal</Code>, as in an app whose lockfile holds a <Code>remix/component</Code> from before
            Remix 3.4.0, popups render where you put them, as before.
          </li>
        </List>
      </Section>
      <Section {...sections.build}>
        <P>
          The registry build turns a <Code>registry.json</Code> in this format, with the{' '}
          <Code>registry/catalog.json</Code> beside it, into the folder a static host serves. It's a tool of RemixCN's
          repository: run it from a clone, as <A to="docs/registry/examples/#build">Registry examples</A> shows, with
          the clone's path in <Code>REMIXCN</Code>:
        </P>
        <Snippet title="Terminal" code={buildExample} label="the build command" />
        <P>It checks everything before it writes, and a failed build leaves the last output as it was. It fails on:</P>
        <List>
          <li>invalid JSON, an item without a title or description, or a type RemixCN doesn't ship;</li>
          <li>a field outside the format above, such as tailwind, cssVars, envVars or meta, which the build writes;</li>
          <li>npm dependencies, a name or target used twice, or a dependency cycle;</li>
          <li>
            a missing file, a path or target that leaves its directory, or a source file outside registry/ui,
            registry/lib, registry/examples and registry/blocks;
          </li>
          <li>an item whose title or file differs from its entry in registry/catalog.json;</li>
          <li>an import from an item the importer doesn't list, an npm or Node import, and a Tailwind directive.</li>
        </List>
        <P>
          The same source gives the same bytes: items, dependencies and keys keep a fixed order, with LF newlines. Give
          the build an output folder of its own: it replaces the whole folder, so every JSON file in it goes, also one
          it didn't write. It refuses a folder that holds anything else, such as an HTML page or a folder other than the
          build's own <Code>presets</Code>.
        </P>
        <P>
          <A to="docs/registry/examples/">Registry examples</A> walks through a whole registry, from its files to a
          component that renders in an app, with shadcn's CLI. The <A to="docs/registry/faq/">Registry FAQ</A> answers
          questions about schemas, URLs, targets and license files, and shows the errors shadcn's CLI gives.
        </P>
      </Section>
      <Section {...sections.shadcn}>
        <H3 id="what-works">What works</H3>
        <P>
          The format and its discovery are shadcn's. RemixCN's tests check them with shadcn 4.23.0, against a build
          served like this one:
        </P>
        <List>
          <li>shadcn's schema and validator accept the index and every item.</li>
          <li>
            shadcn's MCP server reads the same <Code>registries</Code> map, so it lists, searches and shows{' '}
            <Code>@remixcn</Code> items.
          </li>
          <li>
            shadcn's <Code>add</Code> installs them with the <Code>components.json</Code> Installation shows, whose{' '}
            <Code>style</Code>, <Code>tailwind</Code> and <Code>aliases.utils</Code> fields its schema requires, though
            a Remix app needs no Tailwind.
          </li>
        </List>
        <H3 id="what-doesnt">What shadcn's installer doesn't do for Remix</H3>
        <P>shadcn's installer is made for React and Tailwind apps. Two of its steps work differently in a Remix app:</P>
        <List>
          <li>
            <strong>Imports.</strong> shadcn keeps the <Code>#remixcn/…ts</Code> imports. A <Code>remix new</Code> app
            sets <Code>rewriteRelativeImportExtensions</Code>, and TypeScript then rejects them (TS2877), so the
            Installation setup deletes that option, and the <Code>package.json</Code> imports resolve the aliases.
          </li>
          <li>
            <strong>License header.</strong> shadcn drops the comment at the top of each TypeScript file, which holds
            the license header. The license texts arrive beside the files, and a file you copy by hand keeps its header.
          </li>
        </List>
        <P>
          RemixCN supports none of shadcn's React and Tailwind transforms, such as its icon library, class prefix and
          server component steps. RemixCN source uses no React icons, no Tailwind classes and no server components, so
          they find nothing to change.
        </P>
        <P>
          <A to="docs/registry/examples/#install-with-shadcn">The walkthrough</A> installs a registry of your own with
          shadcn's CLI, and <A to="docs/registry/faq/#resolution-errors">the FAQ</A> shows the errors it gives.
        </P>
      </Section>
      <Section {...sections.limits}>
        <P>
          A RemixCN registry ships source and nothing else. The registry build refuses an item that would change your
          app in any other way:
        </P>
        <List>
          <li>no npm package, Tailwind config, CSS variables or environment variables;</li>
          <li>no script to run, and no file outside the ui, lib and components directories;</li>
          <li>
            no <Code>meta</Code> of its own: the build writes it, with the Remix version the item was tested with.
          </li>
        </List>
      </Section>
    </>
  ),
}
