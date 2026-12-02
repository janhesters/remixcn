import { exitCodes } from '../../../../packages/cli/src/errors.ts'
import type { DocsPage } from '../page.ts'
import { cliCommands, cliUsage, exitCodeTable, networkLimits } from '../tools.ts'
import { A, Code, H3, List, P, ReferenceTable, Section, Snippet } from '../ui.tsx'

const sections = {
  start: { id: 'get-started', title: 'Get started' },
  commands: { id: 'commands', title: 'Commands' },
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

/** The ways to preview or force a change this guide shows. */
export const overwriteCommands = [
  'npx remixcn add button --dry-run',
  'npx remixcn add button --overwrite',
  'npx remixcn add button --yes --json',
]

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
    'remixcn sets up a Remix 3 app and copies components into it, with everything they depend on. Every command, option and error.',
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
  ],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Section {...sections.start}>
        <P>
          <Code>remixcn</Code> needs Node 24.3 or later and runs with <Code>npx</Code>. It installs no npm package into
          your app: the components need only <Code>remix</Code>, which the app already has.
        </P>
        <Snippet title="Terminal" code={quickStart.join('\n')} label="the setup commands" />
        <P>
          <A to="docs/installation/">Installation</A> walks through the setup, and what to link in your app once{' '}
          <Code>init</Code> has run.
        </P>
      </Section>
      <Section {...sections.commands}>
        <P>
          This is what <Code>remixcn --help</Code> and <Code>remixcn help &lt;command&gt;</Code> print.
        </P>
        <Snippet title="remixcn --help" code={cliUsage} label="the help text" />
        {cliCommands.map(({ name, help }) => (
          <>
            <H3 id={`command-${name}`}>{name}</H3>
            <Snippet title={`remixcn help ${name}`} code={help} label={`the help of ${name}`} />
          </>
        ))}
        <P>List, search and view items with these commands:</P>
        <Snippet title="Terminal" code={discoveryCommands.join('\n')} label="the discovery commands" />
        <P>
          <A to="docs/registry/#build-a-registry">The registry guide</A> describes what <Code>build</Code> checks, and{' '}
          <A to="docs/mcp/">the MCP guide</A> sets up <Code>mcp</Code>.
        </P>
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
        <Snippet title="Terminal" code={overwriteCommands.join('\n')} label="preview and overwrite" />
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
        <ReferenceTable
          label="Common errors"
          columns={['Code', 'remixcn says', 'What to do']}
          rows={troubles.map(([code, says, fix]) => [<Code>{code}</Code>, says, fix])}
        />
      </Section>
    </>
  ),
}
