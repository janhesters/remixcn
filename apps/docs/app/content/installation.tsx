import {
  browserEntrySnippet,
  buttonSnippet,
  componentsJson,
  itemUrl,
  json,
  packageImports,
  registryUrl,
  relativeImportExample,
  remixcnCommands,
  rewriteOption,
  shadcnCommands,
  shadcnComponentsJson,
  themeHrefSnippet,
  themeLinkSnippet,
  themePath,
} from '../install.ts'
import type { DocsPage } from '../page.ts'
import { CommandTabs } from '../public/install-tabs.tsx'
import { installedSources } from '../reference.ts'
import { A, Callout, Code, FileSource, InstallMethods, List, P, Section, Snippet, TaskCards } from '../ui.tsx'

const sections = {
  shadcn: { id: 'shadcn', title: 'Add components with the shadcn CLI' },
  url: { id: 'url', title: 'Add by URL' },
  setup: { id: 'set-up', title: 'Set up with the RemixCN CLI or by hand' },
  theme: { id: 'theme', title: 'Link the theme and render Button' },
  entries: { id: 'client-entries', title: 'Start the browser runtime' },
  registry: { id: 'components-json', title: 'components.json and the registry' },
  trouble: { id: 'troubleshooting', title: 'When something goes wrong' },
}

// Every component imports the theme, and the theme the license texts.
const baseFiles = installedSources(['theme'])

function CommandSetup() {
  return () => (
    <>
      <P>
        RemixCN's own CLI sets the app up for you and rewrites the copied imports to relative paths, so you don't change{' '}
        <Code>tsconfig.json</Code>.
      </P>
      <CommandTabs
        id="set-up-command-tabs"
        title="Setup commands"
        label="the setup commands"
        commands={remixcnCommands(['init', 'add button'])}
      />
      <List ordered>
        <li>
          <Code>init</Code> writes <Code>components.json</Code>, maps the <Code>#remixcn/</Code> import aliases in{' '}
          <Code>package.json</Code>, and installs the theme stylesheet with the license texts.
        </li>
        <li>
          <Code>add</Code> copies a component and every file it imports into your app, and rewrites its{' '}
          <Code>#remixcn/</Code> imports to relative paths. Each component page lists the files it installs under
          Manual. Import them by relative paths in your own code too, such as{' '}
          <Code>../ui/public/components/ui/button.tsx</Code> from <Code>app/actions/</Code>.
        </li>
        <li>
          The files are yours. Change them like any other file of your app: no package updates them behind your back.
        </li>
      </List>
      <P>
        Each command runs the same <Code>remixcn</Code> executable from npm, without adding it to your app. The default
        aliases point into <Code>app/ui/public/</Code>, because Remix's asset server serves files under a{' '}
        <Code>public/</Code> directory to the browser, and client entries run there. The <A to="docs/cli/">CLI page</A>{' '}
        lists every command.
      </P>
    </>
  )
}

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
          its code. It shows every file the component imports, the theme and the license texts too.
        </li>
        <li>
          The files import each other by relative paths already, as <Code>remixcn add</Code> writes them. In{' '}
          <Code>{relativeImportExample.file}</Code>, the registry's <Code>{relativeImportExample.from}</Code> is{' '}
          <Code>{relativeImportExample.to}</Code>. If you put a file somewhere else, update the imports that reach it.
        </li>
        <li>Link the theme and start the browser runtime, as the next sections show.</li>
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
    'Add RemixCN components to a Remix 3 app with the shadcn CLI, the RemixCN CLI or by hand, link the theme, and start the browser runtime.',
  seo: { title: 'Install shadcn components in a Remix 3 app' },
  keywords: [
    'install',
    'shadcn',
    'npx shadcn add',
    'url',
    'setup',
    'init',
    'add',
    'manual',
    'copy',
    'components.json',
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
        A Remix 3 app, such as one from <Code>npx remix new</Code>, and Node 24.3 or later to run the CLI. RemixCN is
        built and tested with <Code>remix@3.3.0</Code>, and installs into earlier Remix 3 releases too. Nothing else:
        the components import only <Code>remix/component</Code> and each other, so <Code>remix</Code> stays your only
        runtime dependency.
      </Callout>
      <P>Choose the setup that matches how you add components.</P>
      <TaskCards
        label="Setups"
        columns={3}
        cards={[
          {
            title: 'shadcn CLI',
            description: "Add RemixCN items with shadcn's own CLI, by name or by URL.",
            to: 'docs/installation/#shadcn',
          },
          {
            title: 'RemixCN CLI',
            description: 'Set your app up, and copy components with relative imports.',
            to: 'docs/installation/#cli',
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
          RemixCN serves its items in shadcn's registry format at <Code>{registryUrl}</Code>, so shadcn's own CLI copies
          a component and every file it imports into your app. Set up three files once:
        </P>
        <P>
          <strong>1. components.json</strong> in your app's root. shadcn's CLI needs its <Code>style</Code> and{' '}
          <Code>tailwind</Code> settings even without Tailwind; RemixCN items set no Tailwind config or CSS variables,
          so the empty values change nothing. The aliases say where files land, and <Code>registries</Code> maps{' '}
          <Code>@remixcn</Code> to the URL template.
        </P>
        <Snippet title="components.json" code={json(shadcnComponentsJson)} label="components.json for shadcn" />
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
        <P>Then add components:</P>
        <Snippet title="Terminal" code={shadcnCommands.namespaced} label="the shadcn add command" />
        <List>
          <li>
            The files are copied as they are: imports, client entries and styles stay what the registry serves. shadcn's
            CLI leaves out the comments at the top of each TypeScript file, its license header among them. The license
            texts install beside the files, in <Code>app/ui/public/lib/remixcn/</Code>; keep them.
          </li>
          <li>
            Nothing is added to your dependencies. The components import only <Code>remix/component</Code> and each
            other.
          </li>
        </List>
        <Callout label="Note">
          Use this <Code>components.json</Code> or the one <Code>remixcn init</Code> writes, not both: shadcn's CLI
          refuses the <Code>version</Code> and <Code>css</Code> fields RemixCN's adds, and <Code>remixcn</Code> needs
          them.
        </Callout>
      </Section>
      <Section {...sections.url}>
        <P>
          Every item also installs from its URL, such as <Code>{itemUrl('button')}</Code>. Each component page links its
          own.
        </P>
        <Snippet title="Terminal" code={shadcnCommands.url} label="the shadcn add command with a URL" />
        <P>
          The URL form needs the same <Code>components.json</Code>, aliases and <Code>tsconfig.json</Code> change as
          above, but no <Code>registries</Code> entry: each item names the items it depends on by their URLs, so
          shadcn's CLI finds them all without one.
        </P>
      </Section>
      <Section {...sections.setup}>
        <P>
          Instead of shadcn's CLI, set your app up with the RemixCN CLI, or copy the files by hand. Either way, each
          file lands at the same path.
        </P>
        <InstallMethods
          id="set-up-method"
          label="Setup method"
          methods={[
            { value: 'command', title: 'Command', panel: 'cli', content: <CommandSetup /> },
            { value: 'manual', title: 'Manual', panel: 'manual', content: <ManualSetup /> },
          ]}
        />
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
          Then render a component from your own code. With the shadcn CLI, import it through its alias; after{' '}
          <Code>remixcn add</Code>, import it by its relative path, such as{' '}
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
      <Section {...sections.registry}>
        <P>
          <Code>remixcn init</Code> writes this <Code>components.json</Code> into a new app. It follows shadcn's format
          without its Tailwind and React settings, and <Code>registries</Code> names where <Code>@remixcn</Code> items
          come from: <Code>{registryUrl}</Code>. Set it to another URL template to install from a copy of the registry
          that serves the same items; <Code>remixcn</Code> then loads every <Code>@remixcn</Code> item from there,
          dependencies too.
        </P>
        <Snippet title="components.json" code={json(componentsJson)} label="components.json" />
        <P>
          <Code>init</Code> also maps the <Code>#remixcn/</Code> aliases in <Code>package.json</Code>, so{' '}
          <Code>remixcn add</Code> and the MCP server find your directories. Each points into a <Code>public/</Code>{' '}
          directory, which Remix's asset server serves to the browser:
        </P>
        <Snippet title="package.json" code={json({ imports: packageImports })} label="the import aliases" />
        <P>
          Every component page links its registry payload. <Code>remixcn add @remixcn/button</Code>, a payload's URL and
          a local file all install the same item. shadcn's MCP server reads <Code>registries</Code> too, so an AI client
          finds RemixCN's items; the <A to="docs/mcp/">MCP page</A> has the setup.
        </P>
      </Section>
      <Section {...sections.trouble}>
        <List>
          <li>
            <strong>shadcn says "Invalid configuration found".</strong> <Code>components.json</Code> lacks one of its
            settings, or holds a field it doesn't know, such as the <Code>version</Code> that <Code>remixcn init</Code>{' '}
            writes. Use the shadcn <Code>components.json</Code> above.
          </li>
          <li>
            <strong>TypeScript reports TS2877.</strong> <Code>tsconfig.json</Code> still sets{' '}
            <Code>{rewriteOption}</Code>, so it refuses the extension on a <Code>#remixcn/</Code> import. Delete the
            option, or import by relative paths, as <Code>remixcn add</Code> writes them.
          </li>
          <li>
            <strong>Another Remix version.</strong> <Code>init</Code> and <Code>add</Code> refuse an app whose{' '}
            <Code>package.json</Code> lists no <Code>remix</Code>, or whose installed <Code>remix</Code>, or the version{' '}
            <Code>package.json</Code> names when none is installed, has another major version. They write nothing:{' '}
            <Code>RemixCN supports Remix 3 apps, but package.json resolves remix to 2.17.0.</Code> RemixCN has no React
            or Remix 2 version.
          </li>
          <li>
            <strong>Unstyled components.</strong> The theme isn't linked, or loads after another stylesheet. Link it
            first in <Code>{'<head>'}</Code>. A deleted theme comes back with the next <Code>remixcn add</Code>, since
            every component depends on it.
          </li>
          <li>
            <strong>Nothing reacts.</strong> The browser entry never calls <Code>run()</Code>, or the component isn't
            inside a <Code>clientEntry(...)</Code>. The server's HTML still works: forms submit, links navigate, and a
            select or combobox stays a native select. Check the browser console for a module the asset server didn't
            serve: its <Code>allowFiles</Code> must cover <Code>app/**/public/**</Code>.
          </li>
          <li>
            <strong>A file you changed.</strong> <Code>add</Code> never replaces a file you edited. It lists the files
            and writes nothing; in a terminal it asks first. Pass <Code>--overwrite</Code> to replace them, or{' '}
            <Code>--dry-run</Code> to see what would change.
          </li>
        </List>
      </Section>
    </>
  ),
}
