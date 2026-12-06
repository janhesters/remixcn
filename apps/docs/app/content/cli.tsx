import type { RemixNode } from 'remix/component'

import { exitCodes } from '../../../../packages/cli/src/errors.ts'
import { presetCommands } from '../../../../packages/cli/src/preset-theme.ts'
import { remixcnCommands, shadcnCommands, shadcnDiscoveryCommands } from '../install.ts'
import type { DocsPage } from '../page.ts'
import { CommandTabs } from '../public/install-tabs.tsx'
import { cliCommands, cliUsage, exitCodeTable, networkLimits } from '../tools.ts'
import { A, Code, H3, Label, List, NeedsRelease, P, ReferenceTable, Rule, Section, Snippet } from '../ui.tsx'

const sections = {
  shadcn: { id: 'shadcn', title: "Use shadcn's CLI today" },
  start: { id: 'get-started', title: 'Get started' },
  commands: {
    id: 'commands',
    title: 'Commands',
    subsections: cliCommands.map(({ name }) => ({ id: `command-${name}`, title: name })),
  },
  items: { id: 'items', title: 'Naming items' },
  overwrite: { id: 'safe-overwrite', title: 'Safe overwrite' },
  network: { id: 'network', title: 'Network' },
  exitCodes: { id: 'exit-codes', title: 'Exit codes and errors' },
  troubleshooting: { id: 'troubleshooting', title: 'Troubleshooting' },
}

/** The steps a new app takes, which test/cli.test.ts runs against the packed executable. */
export const quickStart = ['npx remixcn init', 'npx remixcn add button card dialog', 'npx remixcn add --all']

/** The discovery commands this guide shows, which test/cli.test.ts runs too. */
export const discoveryCommands = [
  'npx remixcn list',
  'npx remixcn list --type lib --limit 5',
  'npx remixcn search --query dialog',
  'npx remixcn view button',
]

/** The ways to preview or force a change this guide shows: each command, what it does, and how its copy button names it. */
const overwriteGuide = [
  {
    command: 'npx remixcn add button --dry-run',
    use: 'See what adding Button would write, and write nothing:',
    label: 'the preview command',
  },
  {
    command: 'npx remixcn add button --overwrite',
    use: "Replace the files you changed with the registry's:",
    label: 'the overwrite command',
  },
  {
    command: 'npx remixcn add button --yes --json',
    use: 'Never ask, and print the result or the error as JSON, as a script reads it:',
    label: 'the JSON command',
  },
]

/** The ways to preview or force a change this guide shows. */
export const overwriteCommands = overwriteGuide.map(({ command }) => command)

/** The commands that install the default preset, as Create's Get Code shows them for any preset. */
const presetExample = presetCommands('b0')

/** The `remixcn` lines of the shown commands that start with `npx remixcn <name>`, such as `list --type lib`. */
const linesOf = (commands: string[], name: string) =>
  commands
    .filter((command) => command === `npx remixcn ${name}` || command.startsWith(`npx remixcn ${name} `))
    .map((command) => command.slice('npx remixcn '.length))

/** What each command is for, the command to run, and further forms, after shadcn's CLI guide. */
const commandGuide: Record<
  string,
  { use: RemixNode; lines: string[]; more?: Array<{ say: RemixNode; lines: string[] }> }
> = {
  init: {
    use: (
      <>
        Use <Code>init</Code> to set up an existing Remix 3 app: it writes <Code>components.json</Code>, maps the{' '}
        <Code>#remixcn/</Code> aliases in <Code>package.json</Code>, and installs the theme with the license texts.
      </>
    ),
    lines: linesOf(quickStart, 'init'),
  },
  add: {
    use: (
      <>
        Use <Code>add</Code> to copy items into your app, with everything they depend on.
      </>
    ),
    lines: ['add [items...]'],
    more: [{ say: 'You can add several items at once, or every item:', lines: linesOf(quickStart, 'add') }],
  },
  apply: {
    use: (
      <>
        Use <Code>apply</Code> to bring an app <Code>init</Code> set up to a preset from Create. It saves the preset in{' '}
        <Code>components.json</Code> and writes its tokens and fonts to <Code>preset.css</Code>. With fonts, it copies
        the font files, their licenses and the <Code>fonts.css</Code> that loads them. When the preset changes the icon
        library and your app has <Code>icons.tsx</Code>, it replaces that file with the new library's; without one, the
        next <Code>add</Code> that needs icons installs it. Your component files stay as they are. It asks, or needs{' '}
        <Code>--overwrite</Code>, before it replaces <Code>icons.tsx</Code>, a <Code>fonts.css</Code> that loads other
        faces, or a <Code>preset.css</Code> you edited.
      </>
    ),
    lines: [presetExample.apply.full],
    more: [
      {
        say: 'Take only the theme or only the fonts, and keep the icons and every other setting:',
        lines: [presetExample.apply.theme, presetExample.apply.font],
      },
      { say: 'Set up a new app in the preset instead:', lines: [presetExample.init] },
    ],
  },
  preset: {
    use: (
      <>
        Use <Code>preset</Code> to see what a preset installs: its choices, the commands above, and its{' '}
        <Code>preset.css</Code>. It writes nothing.
      </>
    ),
    lines: ['preset b0'],
  },
  list: {
    use: (
      <>
        Use <Code>list</Code> to list the items of registries.
      </>
    ),
    lines: linesOf(discoveryCommands, 'list').slice(0, 1),
    more: [
      { say: 'Filter them by type, and limit how many it lists:', lines: linesOf(discoveryCommands, 'list').slice(1) },
    ],
  },
  search: {
    use: (
      <>
        Use <Code>search</Code> to find items by their names, titles and descriptions.
      </>
    ),
    lines: linesOf(discoveryCommands, 'search'),
  },
  view: {
    use: (
      <>
        Use <Code>view</Code> to read items as the registry serves them, before you add them. It writes nothing.
      </>
    ),
    lines: linesOf(discoveryCommands, 'view'),
  },
  build: {
    use: (
      <>
        Use <Code>build</Code> to turn a <Code>registry.json</Code> into the JSON files a static host serves.{' '}
        <A to="docs/registry/#build-a-registry">The registry guide</A> describes what it checks.
      </>
    ),
    lines: ['build registry.json --output dist/r'],
  },
  mcp: {
    use: (
      <>
        Use <Code>mcp</Code> to serve RemixCN's tools to an AI client. <A to="docs/mcp/">The MCP guide</A> sets it up.
      </>
    ),
    lines: ['mcp'],
  },
}

const conflict = JSON.stringify(
  {
    error: {
      code: 'CONFLICT',
      exitCode: exitCodes.CONFLICT,
      message:
        '1 file(s) already exist with other content, so nothing was written. Pass --overwrite to replace them, or --dry-run to see every change.',
      details: ['app/ui/public/components/ui/button.tsx'],
    },
  },
  null,
  2,
)

const troubles: Array<[code: keyof typeof exitCodes, says: string, fix: string]> = [
  [
    'PROJECT',
    'No components.json in <dir>. Run remixcn init first.',
    'Run init in the app, or pass the app with --cwd.',
  ],
  [
    'PROJECT',
    'RemixCN supports Remix 3 apps, but package.json resolves remix to 2.x.',
    'Install remix 3 in the app. RemixCN is tested with remix 3.3.0.',
  ],
  [
    'PROJECT',
    "The app's TypeScript doesn't compile Remix JSX",
    'Set "jsx": "react-jsx" and "jsxImportSource": "remix/component" in tsconfig.json, as remix new does.',
  ],
  [
    'PROJECT',
    "components.json has aliases remixcn can't resolve to a directory",
    'Map each alias in package.json imports or tsconfig.json paths, or let init map the defaults.',
  ],
  [
    'NETWORK',
    `Could not reach <host>, or <url> did not answer within ${networkLimits.seconds} s`,
    'Check your connection and the registry URL in components.json, then try again.',
  ],
  [
    'REGISTRY',
    'Nothing at <url> (404). Check the item name and the registry URL.',
    'Check the item name, and the registry URL with its {name} placeholder.',
  ],
  [
    'REGISTRY',
    `<url> is larger than ${networkLimits.megabytes * 1024 * 1024} bytes, the most remixcn reads for one registry file`,
    'Split the item, or serve smaller files. A plain http:// URL to another host is refused the same way: use HTTPS.',
  ],
  [
    'REGISTRY',
    'Unknown registry @acme. Add it under registries in components.json.',
    'Add the namespace to the registries map, with a {name} URL.',
  ],
  [
    'REGISTRY',
    '<item> is not an item remixcn can install',
    'The item asks for an npm package, Tailwind or CSS variables, or imports something only React apps have. Use an item made for RemixCN.',
  ],
  [
    'CONFLICT',
    'N file(s) already exist with other content, so nothing was written.',
    'Read the changes with --dry-run, then keep your files or pass --overwrite.',
  ],
]

export const page: DocsPage = {
  path: 'docs/cli/',
  title: 'CLI',
  summary:
    "remixcn sets up a Remix 3 app and copies components into it, with everything they depend on. It needs its npm release; until then, shadcn's CLI installs the same items. Every command, option and error.",
  seo: { title: 'remixcn CLI: add shadcn components to Remix 3' },
  keywords: [
    'command line',
    'npx',
    'init',
    'add',
    'list',
    'search',
    'view',
    'build',
    'remixcn',
    'exit codes',
    'overwrite',
    'dry run',
    'shadcn',
    'npm',
  ],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Section {...sections.shadcn}>
        <P>
          The <Code>remixcn</Code> package isn't on npm yet. shadcn's published CLI reads the same registry, so it adds,
          finds and shows RemixCN items today. It runs with <Code>npx</Code>, so you install nothing. It needs a Remix 3
          app on Node 24.3 or later, set up once as <A to="docs/installation/#shadcn">Installation</A> shows: shadcn's{' '}
          <Code>components.json</Code> with <Code>@remixcn</Code> under <Code>registries</Code>, the{' '}
          <Code>#remixcn/</Code> import aliases in <Code>package.json</Code>, and <Code>tsconfig.json</Code> without{' '}
          <Code>rewriteRelativeImportExtensions</Code>.
        </P>
        <P>
          Add an item by its name. The name needs <Code>@remixcn</Code> under <Code>registries</Code>, the{' '}
          <A to="docs/installation/#shadcn">registry mapping</A> that tells shadcn's CLI where its items live:
        </P>
        <Snippet title="Terminal" code={shadcnCommands.namespaced} label="the shadcn add command by name" />
        <P>
          Or add it by its URL, which works without that <Code>registries</Code> entry. It still needs the rest of the
          same setup, as <A to="docs/installation/#url">Add by URL</A> explains: shadcn's <Code>components.json</Code>,
          the import aliases and the <Code>tsconfig.json</Code> change.
        </P>
        <Snippet title="Terminal" code={shadcnCommands.url} label="the shadcn add command by URL" />
        <P>Find items by their names and descriptions:</P>
        <Snippet title="Terminal" code={shadcnDiscoveryCommands.search} label="the shadcn search command" />
        <P>Read one as the registry serves it, before you add it:</P>
        <Snippet title="Terminal" code={shadcnDiscoveryCommands.view} label="the shadcn view command" />
        <P>
          Then <A to="docs/installation/#theme">link the theme and render Button</A>. shadcn's CLI keeps the{' '}
          <Code>#remixcn/</Code> imports, which <Code>remixcn add</Code> rewrites to relative paths, and leaves out each
          file's license header, which <Code>remixcn add</Code> keeps. The rest of this page documents{' '}
          <Code>remixcn</Code>.
        </P>
      </Section>
      <Section {...sections.start}>
        <NeedsRelease>
          Until then, use <A to="docs/cli/#shadcn">shadcn's CLI</A>, or run remixcn from a clone of its repository, as
          the <A to="docs/registry/examples/#build">Registry examples</A> do.
        </NeedsRelease>
        <P>
          <Code>remixcn</Code> needs Node 24.3 or later and runs with your package manager's runner, such as{' '}
          <Code>npx</Code>. It installs no npm package into your app: the components need only <Code>remix</Code>, which
          the app already has.
        </P>
        <CommandTabs
          id="cli-start-command-tabs"
          title="Setup commands"
          label="the setup commands"
          commands={remixcnCommands(quickStart.map((command) => command.slice('npx remixcn '.length)))}
        />
        <P>
          <A to="docs/installation/">Installation</A> walks through the setup, and what to link in your app once{' '}
          <Code>init</Code> has run.
        </P>
      </Section>
      <Section {...sections.commands}>
        <NeedsRelease>
          Each command below runs once it's published. Until then, use <A to="docs/cli/#shadcn">shadcn's CLI</A>.
        </NeedsRelease>
        <P>
          This is what <Code>remixcn --help</Code> prints. <Code>remixcn help &lt;command&gt;</Code> prints each
          command's options, as below.
        </P>
        <Snippet title="remixcn --help" code={cliUsage} label="the help text" />
        {cliCommands.map(({ name, help }) => {
          let guide = commandGuide[name]!
          return (
            <>
              <Rule />
              <H3 id={`command-${name}`}>{name}</H3>
              <NeedsRelease>
                Until then, use <A to="docs/cli/#shadcn">shadcn's CLI</A>.
              </NeedsRelease>
              <P>{guide.use}</P>
              <CommandTabs
                id={`command-${name}-tabs`}
                title={`The ${name} command`}
                label={`the ${name} command`}
                commands={remixcnCommands(guide.lines)}
              />
              {(guide.more ?? []).map((more, index) => (
                <>
                  <P>{more.say}</P>
                  <CommandTabs
                    id={`command-${name}-more-${index}`}
                    title={`More ${name} commands`}
                    label={`the ${name} commands`}
                    commands={remixcnCommands(more.lines)}
                  />
                </>
              ))}
              <Label>Options</Label>
              <Snippet title={`remixcn help ${name}`} code={help} label={`the help of ${name}`} />
            </>
          )
        })}
      </Section>
      <Section {...sections.items}>
        <P>Every command that takes items reads them in these forms:</P>
        <List>
          <li>
            a name in the RemixCN registry: <Code>button</Code>
          </li>
          <li>
            <Code>@namespace/name</Code> for a registry in <Code>components.json</Code>: <Code>@remixcn/button</Code> or{' '}
            <Code>@acme/button</Code>
          </li>
          <li>
            an item URL: <Code>https://registry.example.com/r/button.json</Code>
          </li>
          <li>
            a path to an item's JSON file: <Code>./button.json</Code>
          </li>
        </List>
        <P>
          <Code>list</Code> and <Code>search</Code> take registries instead: a namespace such as <Code>@remixcn</Code>,
          a <Code>registry.json</Code> URL or a path. Without one, they read every registry in{' '}
          <Code>components.json</Code>, and <Code>@remixcn</Code>.
        </P>
      </Section>
      <Section {...sections.overwrite}>
        <P>
          <Code>init</Code> and <Code>add</Code> plan every file before they write one, and write them as one change.
        </P>
        <List>
          <li>A file that matches the registry stays as it is, so running a command again changes nothing.</li>
          <li>
            A file you changed is a conflict. In a terminal, remixcn lists the files and asks once. Otherwise, or when
            you say no, it writes nothing and exits with code {exitCodes.CONFLICT}.
          </li>
          <li>
            <Code>--overwrite</Code> replaces the files that differ. <Code>--yes</Code> never asks, so a conflict fails.{' '}
            <Code>--json</Code> never asks either.
          </li>
          <li>
            <Code>--dry-run</Code> lists what would be created, updated or overwritten, and writes nothing.
          </li>
          <li>
            Each file is staged beside its target and swapped in. If one write fails, remixcn undoes the others and
            exits with code {exitCodes.WRITE}.
          </li>
          <li>
            A file may replace only a regular file, and only through directories whose real path stays in the app. A
            link that leads out of the app stops the command with code {exitCodes.UNSAFE_PATH}.
          </li>
          <li>
            <Code>init</Code> keeps every field of an existing <Code>components.json</Code>, and changes a value you set
            only with <Code>--overwrite</Code>.
          </li>
        </List>
        <NeedsRelease>
          These commands run once it's published. shadcn's CLI has <Code>--dry-run</Code> and <Code>--overwrite</Code>{' '}
          too.
        </NeedsRelease>
        {overwriteGuide.map(({ command, use, label }) => (
          <>
            <P>{use}</P>
            <Snippet title="Terminal" code={command} label={label} />
          </>
        ))}
      </Section>
      <Section {...sections.network}>
        <List>
          <li>
            Registries load over HTTPS. Plain <Code>http://</Code> works only for <Code>localhost</Code>,{' '}
            <Code>127.0.0.1</Code> and <Code>[::1]</Code>.
          </li>
          <li>
            Each request has a {networkLimits.seconds}-second limit, a {networkLimits.megabytes} MB limit, and at most{' '}
            {networkLimits.redirects} redirects, none from another host to your machine.
          </li>
          <li>
            A timeout, an unreachable host, too many redirects or a server error exits with code {exitCodes.NETWORK}. A
            missing item, a file over the size limit or a URL the rules refuse exits with code {exitCodes.REGISTRY}.
          </li>
          <li>It sends no credentials and no telemetry, and runs nothing it downloads.</li>
        </List>
      </Section>
      <Section {...sections.exitCodes}>
        <ReferenceTable
          label="Exit codes"
          columns={['Code', 'Name', 'Meaning']}
          rows={exitCodeTable.map(([code, name, meaning]) => [String(code), name ? <Code>{name}</Code> : '', meaning])}
        />
        <P>
          An error prints its message and each problem on stderr. With <Code>--json</Code>, it prints this on stdout
          instead:
        </P>
        <Snippet title="remixcn add button --yes --json" code={conflict} label="a JSON error" language="json" />
      </Section>
      <Section {...sections.troubleshooting}>
        <NeedsRelease>
          These are <Code>remixcn</Code>'s messages. Until then, use <A to="docs/cli/#shadcn">shadcn's CLI</A>.
        </NeedsRelease>
        <ReferenceTable
          label="Common errors"
          columns={['Code', 'remixcn says', 'What to do']}
          rows={troubles.map(([code, says, fix]) => [<Code>{code}</Code>, says, fix])}
        />
      </Section>
    </>
  ),
}
