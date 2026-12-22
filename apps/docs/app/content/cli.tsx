import {
  itemUrl,
  namespace,
  registriesEntry,
  shadcnAddCommand,
  shadcnCommands,
  shadcnDiscoveryCommands,
  shadcnPackage,
  shadcnRun,
  shadcnUrlCommand,
  testedShadcnRun,
  testedShadcnVersion,
} from '../install.ts'
import type { DocsPage } from '../page.ts'
import { A, Code, H3, List, P, ReferenceTable, Rule, Section, Snippet } from '../ui.tsx'

const sections = {
  start: { id: 'get-started', title: 'Get started' },
  commands: {
    id: 'commands',
    title: 'Commands',
    subsections: [
      { id: 'command-add', title: 'add' },
      { id: 'command-search', title: 'search' },
      { id: 'command-view', title: 'view' },
    ],
  },
  items: { id: 'items', title: 'Naming items' },
  overwrite: { id: 'safe-overwrite', title: 'Safe overwrite' },
  troubleshooting: { id: 'troubleshooting', title: 'Troubleshooting' },
}

/**
 * Every command this guide shows, which test/shadcn.test.e2e.ts runs with
 * shadcn's CLI against a registry build, in an app set up as Installation
 * shows: the add forms, discovery and the previews.
 */
export const guideCommands = {
  add: shadcnCommands.namespaced,
  addSeveral: shadcnAddCommand(['card', 'dialog']),
  addUrl: shadcnCommands.url,
  addUrls: shadcnUrlCommand(['card', 'dialog']),
  list: shadcnDiscoveryCommands.list,
  listLib: `${shadcnDiscoveryCommands.list} --type lib --limit 5`,
  search: shadcnDiscoveryCommands.search,
  searchJson: `${shadcnDiscoveryCommands.search} --json`,
  view: shadcnDiscoveryCommands.view,
  dryRun: `${shadcnCommands.namespaced} --dry-run`,
  diff: `${shadcnCommands.namespaced} --diff`,
  overwrite: `${shadcnCommands.namespaced} --overwrite`,
}

/** The options of `shadcn add` a RemixCN app uses, as the tested release's `add --help` lists them. */
const addOptions: Array<[option: string, does: string]> = [
  ['-y, --yes', 'Skips the confirmation prompts.'],
  ['-o, --overwrite', 'Replaces files whose content differs from the registry, without asking.'],
  ['-c, --cwd <cwd>', "The app's root. Defaults to the current directory."],
  ['-p, --path <path>', 'Puts the item somewhere else than its alias names.'],
  ['-s, --silent', 'Prints nothing.'],
  ['--dry-run', "Previews what it would create, overwrite or skip, and leaves your project's files alone."],
  ['--diff [path]', "Shows how your files differ from the registry's, and leaves your project's files alone."],
  ['--view [path]', "Shows the registry's file contents, and leaves your project's files alone."],
]

/** The options of `shadcn search`, which `list` shares. */
const searchOptions: Array<[option: string, does: string]> = [
  ['-q, --query <query>', 'Finds items whose names or descriptions hold the text.'],
  ['-t, --type <type>', 'Keeps one type of item, such as ui, lib, component or block. Separate several with commas.'],
  ['-l, --limit <number>', 'Lists at most this many items. Defaults to 100.'],
  ['-o, --offset <number>', 'Skips this many items first, for the next page.'],
  ['--json', 'Prints the result as JSON.'],
  ['-c, --cwd <cwd>', "The app's root, whose components.json may map more registries."],
]

/** What shadcn's CLI says when something goes wrong, and what to do, as the tested shadcn release prints it. */
const troubles: Array<[says: string, fix: string]> = [
  [
    `Unknown registry "${namespace}". Make sure it is defined under "registries" in your components.json or package.json file`,
    `The CLI found no ${namespace} in components.json or in shadcn's registry directory. Map it by hand, as the entry below the table shows, or add the item by its URL.`,
  ],
  [
    `The item at ${itemUrl('nope')} was not found. It may not exist at the registry.`,
    `Check the item's name with ${shadcnDiscoveryCommands.search}, and any ${namespace} URL under registries in components.json.`,
  ],
  [
    'Invalid configuration found in <app>/components.json.',
    "components.json lacks one of shadcn's settings, such as style or tailwind, or holds a field it doesn't know. Use the components.json Installation shows.",
  ],
  [
    'You need to create a components.json file to add components. Proceed?',
    "The app's root has no components.json. Answer no, write the one Installation shows, and run the command again.",
  ],
  [
    'The file <name> already exists. Would you like to overwrite?',
    "You changed the file, or it differs from the registry's. Answer no to keep yours, or yes to replace it.",
  ],
]

export const page: DocsPage = {
  path: 'docs/cli/',
  title: 'CLI',
  summary:
    "Add, find and view RemixCN items with shadcn's published CLI: every command a Remix 3 app uses, its options, and what its errors mean.",
  seo: { title: 'shadcn CLI: add RemixCN components to Remix 3' },
  keywords: [
    'command line',
    'npx',
    'shadcn',
    'add',
    'list',
    'search',
    'view',
    'registries',
    'registry directory',
    'namespace',
    'url',
    'overwrite',
    'dry run',
    'diff',
  ],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <P>
        RemixCN has no CLI of its own to install. shadcn's published CLI reads RemixCN's registry, so it adds, finds and
        shows RemixCN items. It runs with <Code>npx</Code>, which can run shadcn from npm's cache without adding it to
        your project's dependencies.
      </P>
      <Section {...sections.start}>
        <P>
          shadcn's CLI needs a Remix 3 app on Node 24.3 or later, set up once as{' '}
          <A to="docs/installation/#shadcn">Installation</A> shows: shadcn's settings and RemixCN's aliases in{' '}
          <Code>components.json</Code>, the <Code>#remixcn/</Code> import aliases in <Code>package.json</Code>, and{' '}
          <Code>tsconfig.json</Code> without <Code>rewriteRelativeImportExtensions</Code>. Then add an item by its name:
        </P>
        <Snippet title="Terminal" code={guideCommands.add} label="the add command" />
        <P>
          shadcn's CLI finds <Code>{namespace}</Code> in its registry directory and saves the mapping in{' '}
          <Code>components.json</Code>, so you don't write one. If it says it doesn't know the registry,{' '}
          <A to="docs/installation/#map-registry">map it by hand</A>.
        </P>
        <P>
          Then <A to="docs/installation/#theme">link the theme and render Button</A>. shadcn's CLI keeps the{' '}
          <Code>#remixcn/</Code> imports, and leaves out the comments at the top of each TypeScript file, its license
          header among them. The license texts install beside the files; keep them.
        </P>
      </Section>
      <Section {...sections.commands}>
        <P>
          Each command starts with <Code>{shadcnRun}</Code>. <Code>{shadcnRun} &lt;command&gt; --help</Code> prints its
          options. The <A to="docs/mcp/">MCP guide</A> covers <Code>mcp</Code>, which serves the same registry to an AI
          client.
        </P>
        <P>
          <Code>{shadcnPackage}</Code> runs shadcn's newest release. RemixCN's tests run every command on this page with
          shadcn {testedShadcnVersion}, and the options and errors below are that release's. To repeat a command with
          it, start it as <Code>{testedShadcnRun}</Code> instead, such as{' '}
          <Code>{`${testedShadcnRun} view ${namespace}/button`}</Code>.
        </P>
        <Rule />
        <H3 id="command-add">add</H3>
        <P>
          Use <Code>add</Code> to write items' files into your project, with every item they depend on, such as the
          theme and the shared helpers. Add <Code>--dry-run</Code> to preview them first.
        </P>
        <Snippet title="Terminal" code={guideCommands.add} label="the add command" />
        <P>Add several items at once, each with its namespace:</P>
        <Snippet title="Terminal" code={guideCommands.addSeveral} label="the add command for several items" />
        <P>
          Or add items by their URLs, which needs neither the registry directory nor a <Code>registries</Code> entry.
          The URL form still needs the rest of the setup, as <A to="docs/installation/#url">Add by URL</A> explains:
        </P>
        <Snippet title="Terminal" code={guideCommands.addUrls} label="the add command with URLs" />
        <ReferenceTable
          label="add options"
          columns={['Option', 'What it does']}
          rows={addOptions.map(([option, does]) => [<Code>{option}</Code>, does])}
        />
        <P>
          <Code>--all</Code> adds the items of shadcn's own registry, not RemixCN's, so a Remix 3 app doesn't use it.
        </P>
        <Rule />
        <H3 id="command-search">search</H3>
        <P>
          Use <Code>search</Code> to find items by their names and descriptions. <Code>list</Code> is the same command,
          so without <Code>--query</Code> it lists every item.
        </P>
        <Snippet title="Terminal" code={guideCommands.search} label="the search command" />
        <P>List one type of item, a page at a time:</P>
        <Snippet title="Terminal" code={guideCommands.listLib} label="the list command" />
        <ReferenceTable
          label="search options"
          columns={['Option', 'What it does']}
          rows={searchOptions.map(([option, does]) => [<Code>{option}</Code>, does])}
        />
        <Rule />
        <H3 id="command-view">view</H3>
        <P>
          Use <Code>view</Code> to print items as the registry serves them, with each file's content, before you add
          them. It leaves your project's files alone. When <Code>npx</Code> downloads shadcn's CLI to run it, npm can
          save the package in its own cache, outside your project.
        </P>
        <Snippet title="Terminal" code={guideCommands.view} label="the view command" />
      </Section>
      <Section {...sections.items}>
        <P>
          <Code>add</Code> and <Code>view</Code> take items in two forms, and one command may mix them:
        </P>
        <List>
          <li>
            a name in a namespace: <Code>{namespace}/button</Code>. shadcn's registry directory maps{' '}
            <Code>{namespace}</Code>, and so does <Code>components.json</Code> once the CLI saves it there. A bare name,
            such as <Code>button</Code>, means shadcn's own React component, which doesn't run in a Remix 3 app.
          </li>
          <li>
            an item URL: <Code>{itemUrl('button')}</Code>
          </li>
        </List>
        <P>
          <Code>search</Code> and <Code>list</Code> take registries instead: a namespace such as{' '}
          <Code>{namespace}</Code>, or a <Code>registry.json</Code> URL. Without one, they read every registry in{' '}
          <Code>components.json</Code>.
        </P>
      </Section>
      <Section {...sections.overwrite}>
        <List>
          <li>
            A file that matches the registry stays as it is, so running a command again changes nothing. A deleted file
            comes back.
          </li>
          <li>
            A file whose content differs, such as one you changed, makes shadcn's CLI ask before it replaces it. It
            keeps your file unless you answer yes.
          </li>
          <li>
            <Code>--overwrite</Code> replaces the files that differ without asking.
          </li>
        </List>
        <P>Preview what adding Button would write, and leave your project's files alone:</P>
        <Snippet title="Terminal" code={guideCommands.dryRun} label="the preview command" />
        <P>Compare your files with the registry's:</P>
        <Snippet title="Terminal" code={guideCommands.diff} label="the diff command" />
        <P>Replace the files you changed with the registry's:</P>
        <Snippet title="Terminal" code={guideCommands.overwrite} label="the overwrite command" />
      </Section>
      <Section {...sections.troubleshooting}>
        <ReferenceTable
          label="Common errors"
          columns={['shadcn says', 'What to do']}
          rows={troubles.map(([says, fix]) => [says, fix])}
        />
        <P>
          To map <Code>{namespace}</Code> by hand, add it under <Code>registries</Code> in <Code>components.json</Code>,
          beside the namespaces it maps already, as <A to="docs/installation/#map-registry">Installation</A> explains:
        </P>
        <Snippet title="components.json" code={registriesEntry} label="the registries entry" />
      </Section>
    </>
  ),
}
