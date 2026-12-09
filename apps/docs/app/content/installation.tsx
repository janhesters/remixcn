import {
  browserEntrySnippet,
  buttonSnippet,
  itemUrl,
  json,
  namespace,
  packageImports,
  registriesEntry,
  registryMappingLine,
  registryUrl,
  relativeImportExample,
  rewriteOption,
  shadcnAddCommand,
  shadcnCommands,
  shadcnDiscoveryCommands,
  shadcnPackage,
  shadcnSetupComponentsJson,
  testedShadcnRun,
  testedShadcnVersion,
  themeHrefSnippet,
  themeLinkSnippet,
  themePath,
} from '../install.ts'
import type { DocsPage } from '../page.ts'
import { installedSources } from '../reference.ts'
import { A, Callout, Code, FileSource, H3, List, P, Section, Snippet, TaskCards } from '../ui.tsx'

const sections = {
  shadcn: { id: 'shadcn', title: 'Add components with the shadcn CLI' },
  url: { id: 'url', title: 'Add by URL' },
  theme: { id: 'theme', title: 'Link the theme and render Button' },
  entries: { id: 'client-entries', title: 'Start the browser runtime' },
  manual: { id: 'manual', title: 'Copy the files by hand' },
  registry: { id: 'components-json', title: 'components.json and the registry' },
  trouble: {
    id: 'troubleshooting',
    title: 'When something goes wrong',
    subsections: [
      { id: 'map-registry', title: 'Map @remixcn by hand' },
      { id: 'common-errors', title: 'Common errors' },
    ],
  },
}

// Every component imports the theme, and the theme the license texts.
const baseFiles = installedSources(['theme'])

function ManualSetup() {
  return () => (
    <>
      <P>
        You don't need the CLI. Every component needs the theme stylesheet and the license texts, so copy them first,
        each to the path above it:
      </P>
      {baseFiles.map((file) => (
        <FileSource key={file.path} path={file.installsTo} code={file.code} />
      ))}
      <List ordered>
        <li>
          Open the component's page, choose Manual under its Installation, and copy each file it shows to the path above
          its code. It shows every file the component imports. Files marked Shared, such as the theme and the license
          texts above, come from another item and go to the same path for every component, so skip the ones you have.
        </li>
        <li>
          The files import each other by relative paths already. In <Code>{relativeImportExample.file}</Code>, the
          registry's <Code>{relativeImportExample.from}</Code> is <Code>{relativeImportExample.to}</Code>. If you put a
          file somewhere else, update the imports that reach it.
        </li>
        <li>
          <A to="docs/installation/#theme">Link the theme</A> and{' '}
          <A to="docs/installation/#client-entries">start the browser runtime</A>, as the sections above show.
        </li>
      </List>
      <P>
        Import the copied files by relative paths in your own code too. A <Code>remix new</Code> app's{' '}
        <Code>tsconfig.json</Code> sets <Code>rewriteRelativeImportExtensions</Code>, so TypeScript accepts a{' '}
        <Code>.ts</Code> or <Code>.tsx</Code> extension only on a relative import, and reports error TS2877 for{' '}
        <Code>#remixcn/ui/button.tsx</Code>. The usage snippets on these pages import through the aliases, as the
        registry source does.
      </P>
      <P>Each file starts with its license header. Keep it, and keep the license texts beside the files you copied.</P>
    </>
  )
}

export const page: DocsPage = {
  path: 'docs/installation/',
  title: 'Installation',
  summary:
    "Add RemixCN components to a Remix 3 app with shadcn's CLI or by hand, link the theme, and start the browser runtime.",
  seo: { title: 'Install shadcn components in a Remix 3 app' },
  keywords: [
    'install',
    'shadcn',
    'npx shadcn add',
    'url',
    'setup',
    'add',
    'manual',
    'copy',
    'components.json',
    'registries',
    'registry directory',
    'unknown registry',
    'namespace',
    'aliases',
    'imports',
    'theme.css',
    'clientEntry',
    'run',
    'registry',
    'overwrite',
    'tsconfig',
    'TS2877',
  ],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Callout id="what-you-need" label="What you need">
        A Remix 3 app, such as one from <Code>npx remix new</Code>, and Node 24.3 or later. RemixCN is built and tested
        with <Code>remix@3.4.0</Code>, and installs into earlier Remix 3 releases too. Nothing else: the components
        import only <Code>remix/component</Code> and each other, so <Code>remix</Code> stays your only runtime
        dependency.
      </Callout>
      <P>
        Add components with shadcn's published CLI: once your app has the setup below,{' '}
        <Code>{shadcnCommands.namespaced}</Code> copies Button into it. Or copy the files by hand, without a CLI.
      </P>
      <TaskCards
        label="Setups"
        cards={[
          {
            title: 'shadcn CLI',
            description: "Add RemixCN items with shadcn's own CLI, by name or by URL.",
            to: 'docs/installation/#shadcn',
          },
          {
            title: 'Manual',
            description: 'Copy each file by hand, without a CLI.',
            to: 'docs/installation/#manual',
          },
        ]}
      />
      <Section {...sections.shadcn}>
        <P>
          RemixCN serves its items in shadcn's registry format at <Code>{registryUrl}</Code>, so shadcn's published CLI
          copies a component and every file it imports into your app. It runs with <Code>npx</Code>, which can download
          shadcn into npm's cache, outside your app, and run it from there without adding it to your app's dependencies.
          Set up three files in the app's root once, then add components and link the theme.
        </P>
        <P>
          <strong>1. components.json</strong> in your app's root. It holds shadcn's settings and the aliases that say
          where files land. shadcn's CLI needs its <Code>style</Code> and <Code>tailwind</Code> settings even without
          Tailwind; RemixCN items set no Tailwind config or CSS variables, so the empty values change nothing. The whole
          file:
        </P>
        <Snippet title="components.json" code={json(shadcnSetupComponentsJson)} label="components.json for shadcn" />
        <P>
          It needs no <Code>registries</Code> entry: shadcn's registry directory lists <Code>{namespace}</Code>, so the
          CLI finds RemixCN's registry by itself. If your app has a <Code>components.json</Code> already, keep its other
          fields, its <Code>registries</Code> too, and give it these settings and aliases.
        </P>
        <P>
          <strong>2. The #remixcn/ aliases</strong> in <Code>package.json</Code>. The installed files import each other
          through them, and Node, TypeScript and Remix's asset server read them from here. Each points into a{' '}
          <Code>public/</Code> directory, which the asset server serves to the browser.
        </P>
        <Snippet title="package.json" code={json({ imports: packageImports })} label="the import aliases for shadcn" />
        <P>
          <strong>3. tsconfig.json.</strong> Delete <Code>{`"${rewriteOption}": true`}</Code>. A <Code>remix new</Code>{' '}
          app sets it, and TypeScript then reports error TS2877 for every <Code>#remixcn/</Code> import with a{' '}
          <Code>.ts</Code> or <Code>.tsx</Code> extension. The app type-checks with <Code>noEmit</Code>, so the option
          changes nothing else.
        </P>
        <P>
          <strong>4. Add Button</strong> by its name in the <Code>{namespace}</Code> namespace:
        </P>
        <Snippet title="Terminal" code={shadcnCommands.namespaced} label="the shadcn add command" />
        <List>
          <li>
            shadcn's CLI finds <Code>{namespace}</Code> in its registry directory and saves the mapping in{' '}
            <Code>components.json</Code>, as <Code>{registryMappingLine}</Code> under <Code>registries</Code>, so later
            commands read it from there. If it says it doesn't know the registry,{' '}
            <A to="docs/installation/#map-registry">map it by hand</A>.
          </li>
          <li>
            The files are copied as they are: imports, client entries and styles stay what the registry serves. shadcn's
            CLI leaves out the comments at the top of each TypeScript file, its license header among them. The license
            texts install beside the files, in <Code>app/ui/public/lib/remixcn/</Code>; keep them.
          </li>
          <li>
            Nothing is added to your dependencies. The components import only <Code>remix/component</Code> and each
            other.
          </li>
          <li>
            <Code>{shadcnPackage}</Code> runs shadcn's newest release. RemixCN's tests run these steps with shadcn{' '}
            {testedShadcnVersion}; to repeat them with that release, start it as <Code>{testedShadcnRun}</Code>, such as{' '}
            <Code>{`${testedShadcnRun} add ${namespace}/button`}</Code>.
          </li>
          <li>
            Add several items in one command, each with its namespace, such as{' '}
            <Code>{shadcnAddCommand(['card', 'dialog'])}</Code>. The <A to="docs/cli/">CLI page</A> shows how to find,
            view and preview items.
          </li>
        </List>
        <P>
          <strong>5. Link the theme and render Button,</strong> as <A to="docs/installation/#theme">the next steps</A>{' '}
          show, and <A to="docs/installation/#client-entries">start the browser runtime</A> for the parts that run in
          the browser.
        </P>
      </Section>
      <Section {...sections.url}>
        <P>
          Every item also installs from its URL, such as <Code>{itemUrl('button')}</Code>. Each component page shows its
          own.
        </P>
        <Snippet title="Terminal" code={shadcnCommands.url} label="the shadcn add command with a URL" />
        <P>
          The URL form doesn't use the <Code>{namespace}</Code> namespace: each item names the items it depends on by
          their URLs, so shadcn's CLI finds them all without the registry directory or a <Code>registries</Code> entry.
          It still needs the rest of the setup: the <Code>components.json</Code> settings and aliases of step 1, the{' '}
          <Code>package.json</Code> aliases of step 2, the <Code>tsconfig.json</Code> change of step 3, the theme link
          and the browser runtime. The name is shorter; the URL works when the CLI can't find <Code>{namespace}</Code>.
        </P>
      </Section>
      <Section {...sections.theme}>
        <P>
          <Code>{themePath}</Code> holds the color, type, space and motion tokens every component reads, and the cascade
          layers that let your styles win. Link it first in <Code>{'<head>'}</Code>, before any other stylesheet.
          Resolve its URL once with the asset server:
        </P>
        <Snippet title="app/assets.ts" code={themeHrefSnippet} label="the theme URL" />
        <Snippet title="app/actions/document.tsx" code={themeLinkSnippet} label="the theme link" />
        <P>
          Then render a component from your own code. Import it through its alias, as shadcn's CLI keeps the imports; a
          file you copied by hand imports by its relative path, such as{' '}
          <Code>../ui/public/components/ui/button.tsx</Code>:
        </P>
        <Snippet title="app/actions/invoice-actions.tsx" code={buttonSnippet} label="Button in your code" />
        <P>
          The <A to="docs/theming/">Theming</A> page shows how to change tokens, switch between light and dark, and
          override a component's styles.
        </P>
      </Section>
      <Section {...sections.entries}>
        <P>
          The server renders every component to HTML, and much of it works before any script runs: links, buttons,
          forms, native selects, and dialogs that open with invoker commands where the browser supports them.
          Interactive parts, such as a select's list or a menu's keys, run in the browser inside a component you mark
          with <Code>clientEntry(...)</Code>. Client entries hydrate once your browser entry calls <Code>run()</Code>:
        </P>
        <Snippet title="app/actions/public/entry.ts" code={browserEntrySnippet} label="the browser entry" />
        <P>
          Render the asset server's import map and the module script of this entry in your document, as Remix's
          Interactivity guide shows (<Code>node_modules/remix/guides/05-interactivity.md</Code>). For browsers that
          support one import map only, use its <Code>remix/multiple-import-maps-polyfill</Code> in{' '}
          <Code>loadModule</Code>. The <A to="docs/remix-components/">Remix components</A> page explains what may cross
          into a client entry.
        </P>
      </Section>
      <Section {...sections.manual}>
        <ManualSetup />
      </Section>
      <Section {...sections.registry}>
        <P>
          <Code>registries</Code> in <Code>components.json</Code> names where each namespace's items come from. You
          don't write <Code>{namespace}</Code> there yourself: shadcn's registry directory maps it to{' '}
          <Code>{registryUrl}</Code>, and the CLI saves that line the first time it adds an item by name. It puts each
          item's name in place of <Code>{'{name}'}</Code>, so <Code>{namespace}/button</Code> loads{' '}
          <Code>{itemUrl('button')}</Code>. Set it to another URL template to install from a copy of the registry that
          serves the same items; the entry in <Code>components.json</Code> comes before the directory's.
        </P>
        <P>
          The aliases in <Code>components.json</Code> say where each kind of file lands, and the{' '}
          <Code>package.json</Code> imports of step 2 make those paths resolve. Every component page links its registry
          payload under Credits. shadcn's MCP server reads <Code>registries</Code> too, so an AI client finds RemixCN's
          items; the <A to="docs/mcp/">MCP page</A> has the setup.
        </P>
      </Section>
      <Section {...sections.trouble}>
        <H3 id="map-registry">Map @remixcn by hand</H3>
        <P>
          shadcn's CLI finds <Code>{namespace}</Code> in its registry directory. When it says{' '}
          <Code>Unknown registry "{namespace}"</Code>, such as when it can't reach the directory, write the mapping into{' '}
          <Code>components.json</Code> yourself, under <Code>registries</Code>:
        </P>
        <Snippet title="components.json" code={registriesEntry} label="the registries entry" />
        <P>
          If your <Code>components.json</Code> has <Code>registries</Code> already, add only the{' '}
          <Code>{registryMappingLine}</Code> line inside that object, beside the namespaces it maps, with a comma
          between entries. Each namespace may appear once. Then run the command again, or{' '}
          <A to="docs/installation/#url">add the item by its URL</A>, which needs no mapping.
        </P>
        <H3 id="common-errors">Common errors</H3>
        <List>
          <li>
            <strong>shadcn asks to create components.json.</strong> The app's root has none yet. Answer no, then write
            the one step 1 shows, with the settings and aliases a Remix 3 app needs, and run the command again.
          </li>
          <li>
            <strong>shadcn says "Invalid configuration found".</strong> <Code>components.json</Code> lacks one of its
            settings, such as <Code>style</Code> or <Code>tailwind</Code>, or holds a field it doesn't know. Use the
            shadcn <Code>components.json</Code> above.
          </li>
          <li>
            <strong>shadcn says an item "was not found".</strong> The name has a typo, or the item isn't in the
            registry. <Code>{shadcnDiscoveryCommands.search}</Code> lists the items that match.
          </li>
          <li>
            <strong>TypeScript reports TS2877.</strong> <Code>tsconfig.json</Code> still sets{' '}
            <Code>{rewriteOption}</Code>, so it refuses the extension on a <Code>#remixcn/</Code> import. Delete the
            option, or import by relative paths.
          </li>
          <li>
            <strong>Unstyled components.</strong> The theme isn't linked, or loads after another stylesheet. Link it
            first in <Code>{'<head>'}</Code>. A deleted theme comes back when you run a component's shadcn command
            again, such as <Code>{shadcnCommands.namespaced}</Code>, since every component depends on it: it creates the
            missing file and skips the ones that match.
          </li>
          <li>
            <strong>Nothing reacts.</strong> The browser entry never calls <Code>run()</Code>, or the component isn't
            inside a <Code>clientEntry(...)</Code>. The server's HTML still works: forms submit, links navigate, and a
            select or combobox stays a native select. Check the browser console for a module the asset server didn't
            serve: its <Code>allowFiles</Code> must cover <Code>app/**/public/**</Code>.
          </li>
          <li>
            <strong>A file you changed.</strong> shadcn's CLI asks before it replaces a file whose content differs from
            the registry's, and keeps yours unless you answer yes. Pass <Code>--dry-run</Code> to see what a command
            would write first, or <Code>--overwrite</Code> to replace changed files without asking.
          </li>
        </List>
      </Section>
    </>
  ),
}
