// The remixcn command line: parses arguments, runs a command, and prints its
// result as text or, with --json, as one JSON document on stdout. Every
// failure ends with the exit code its kind documents (errors.ts). remixcn mcp
// instead serves MCP on stdin and stdout until its input ends.
import { existsSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import type { ParseArgsConfig } from 'node:util'

import { add } from './add.ts'
import type { Context, FileResult } from './add.ts'
import { apply } from './apply.ts'
import { buildRegistryFolder } from './build.ts'
import { registriesAt, search, view } from './discover.ts'
import { CliError, exitCodes } from './errors.ts'
import { homepage } from './homepage.ts'
import { init, nextSteps, presetFontsStep, presetLinkStep } from './init.ts'
import { legacyVersion, modernVersion, serveMcp } from './mcp.ts'
import { remixcnServer } from './mcp-tools.ts'
import { createByteFetcher, createFetcher } from './network.ts'
import type { FetchJson } from './network.ts'
import { mergePreset, parseOnly, presetStyleSheetFile, readPresetInput } from './preset-install.ts'
import { presetCommands, resolvePreset } from './preset-theme.ts'
import { majorVersion, readProject, remixVersion, supportedRemix } from './project.ts'
import type { FileSystem } from './transaction.ts'

export interface CliEnvironment {
  stdout: (text: string) => void
  stderr: (text: string) => void
  /** What remixcn mcp reads. Defaults to process.stdin. */
  stdin?: AsyncIterable<Uint8Array | string>
  version: string
  /** The directory remixcn runs in. Defaults to process.cwd(). */
  cwd?: string
  fetch?: typeof globalThis.fetch
  confirm?: (question: string) => Promise<boolean>
  fs?: FileSystem
}

const docs = homepage

export const usage = `Usage: remixcn <command> [options]

shadcn components for Remix V3. remixcn copies component source from a
registry into your Remix 3 app, where you own it.

Commands:
  init [items...]          Set up components.json and the theme in a Remix 3 app
  add [items...]           Add items and everything they depend on
  apply [preset]           Bring a set-up app to a preset, whole or in part
  preset <code>            Show a preset's choices, commands and stylesheet
  list [registries...]     List the items of registries
  search [registries...]   Search the items of registries
  view <items...>          Show items as the registry serves them
  build [registry]         Build registry.json into one JSON file per item
  mcp                      Serve RemixCN's tools to AI clients over MCP (stdio)
  version                  Show the version
  help [command]           Show help for a command

Items: a name (button), @namespace/name, an https:// URL, or a path to an
item's JSON file. Plain http:// works only for localhost.

Options:
  -c, --cwd <dir>  The app's directory (default: the current directory)
  --json           Print the result or the error as JSON on stdout
  -h, --help       Show help
  -v, --version    Show the version

Exit codes:
  0 success           4 network       7 conflict
  1 internal error    5 registry      8 write failed
  2 usage             6 unsafe path   9 not available yet
  3 project

Docs: ${docs}
`

export const commandHelp: Record<string, string> = {
  init: `Usage: remixcn init [items...] [options]

Prepares an existing Remix 3 app: writes components.json, maps the default
#remixcn aliases in package.json imports, and installs @remixcn/theme with the
license texts, plus any items you name. It installs no npm package, keeps
every other setting, and changes no existing file without --overwrite.

With --preset, it sets the app up in a preset from Create, such as b0: it
keeps the preset in components.json, installs from the preset's style
family, and writes preset.css, the preset's tokens and fonts, beside the
theme. Later adds install from the same style.

Options:
  -c, --cwd <dir>     The app's directory
  --preset <code>     Set the app up in this preset
  -y, --yes           Don't ask before overwriting; fail on a conflict instead
  -o, --overwrite     Replace files and settings that differ
  --dry-run           Show every change without writing
  --json              Print the result as JSON

Examples:
  remixcn init
  remixcn init --preset b0
`,
  apply: `Usage: remixcn apply [preset] [options]

Brings an app remixcn set up to a preset from Create, such as b0. It keeps
the preset in components.json and writes preset.css, the preset's tokens and
fonts, beside the theme, with the font files and their licenses. The whole
preset also puts the preset's icon library where icons.tsx goes, so the
components and later adds draw it; replacing a file that differs needs
--overwrite or your yes. --only theme or --only font changes only those
settings and keeps the icons. It checks the preset and every file before it
writes any, and a failure undoes the whole change. Running it again changes
nothing.

Options:
  -c, --cwd <dir>       The app's directory
  --preset <code>       The preset, as an option instead of an argument
  --only <parts>        Only theme, font, or theme,font
  -y, --yes             Don't ask before overwriting; fail on a conflict instead
  -o, --overwrite       Replace files that differ from the preset's
  --dry-run             Show every change without writing
  --json                Print the result as JSON

Examples:
  remixcn apply --preset b0
  remixcn apply --preset b0 --only theme
  remixcn apply --preset b0 --only font
`,
  preset: `Usage: remixcn preset <code> [options]

Shows what a preset from Create installs: each choice, the commands that
install it, and preset.css, its stylesheet. It reads no app and writes
nothing.

Options:
  --only <parts>  Show the stylesheet of only theme, font, or theme,font
  --json          Print the preset as JSON
`,
  add: `Usage: remixcn add [items...] [options]

Adds items and everything they depend on: the source, the shared helpers, the
theme tokens and the license texts. It checks every file before it writes
any, and a failure undoes the whole change. Running it again changes nothing.

Options:
  -c, --cwd <dir>   The app's directory
  -a, --all         Add every item of the @remixcn registry
  -p, --path <dir>  Put the named items' component files in <dir>
  -y, --yes         Don't ask before overwriting; fail on a conflict instead
  -o, --overwrite   Replace files that differ from the registry
  --dry-run         Show every change without writing
  --json            Print the result as JSON
`,
  list: `Usage: remixcn list [registries...] [options]

Lists the items of the registries: namespaces such as @remixcn, registry.json
URLs or paths. Without one, it lists every registry in components.json and
@remixcn.

Options:
  -c, --cwd <dir>       The app's directory
  -t, --type <types>    Only these types, such as ui or ui,lib
  -l, --limit <number>  Show at most this many items (default: 100)
  -o, --offset <number> Skip this many items (default: 0)
  --json                Print the items as JSON
`,
  search: `Usage: remixcn search [registries...] --query <text> [options]

Searches the names, titles and descriptions of the registries' items.

Options:
  -c, --cwd <dir>       The app's directory
  -q, --query <text>    The words to look for
  -t, --type <types>    Only these types, such as ui or ui,lib
  -l, --limit <number>  Show at most this many items (default: 100)
  -o, --offset <number> Skip this many items (default: 0)
  --json                Print the items as JSON
`,
  view: `Usage: remixcn view <items...> [options]

Prints the items as JSON, as the registry serves them, after checking that
remixcn can install them. It writes nothing.

Options:
  -c, --cwd <dir>  The app's directory
`,
  build: `Usage: remixcn build [registry] [options]

Builds a RemixCN registry: checks registry.json and registry/catalog.json
next to it, then writes registry.json and one <name>.json per item. A failed
build writes nothing. The build replaces the whole output folder: every JSON
file in it, and the preset files under presets/ that a build writes. It stops
with CONFLICT when the folder holds anything else.

Options:
  -c, --cwd <dir>      The directory to work in
  -o, --output <dir>   Where to write (default: dist/r)
  --url <url>          Where the output is served, which each item's
                       dependency URLs start with (default: r/ under the
                       registry's homepage)
  --json               Print the result as JSON
`,
  mcp: `Usage: remixcn mcp [options]

Serves RemixCN's MCP tools to an AI client on stdin and stdout, as MCP
${modernVersion} and ${legacyVersion} define them. The tools list, search and
view the items of the registries in components.json and @remixcn, find
examples, build the remixcn add command, and give an audit checklist. They
change no file, run no command and open no port. Diagnostics go to stderr.

Options:
  -c, --cwd <dir>  The app's directory (default: the current directory)

Add the server to your AI client in the app's root. remixcn changes no
client config itself.

  Claude Code, in .mcp.json:
    { "mcpServers": { "remixcn": { "command": "npx", "args": ["-y", "remixcn", "mcp"] } } }

  Cursor, in .cursor/mcp.json:
    { "mcpServers": { "remixcn": { "command": "npx", "args": ["-y", "remixcn", "mcp"] } } }

  VS Code, in .vscode/mcp.json:
    { "servers": { "remixcn": { "command": "npx", "args": ["-y", "remixcn", "mcp"] } } }

  Codex, in ~/.codex/config.toml:
    [mcp_servers.remixcn]
    command = "npx"
    args = ["-y", "remixcn", "mcp"]
`,
}

const common = {
  cwd: { type: 'string', short: 'c' },
  json: { type: 'boolean' },
  help: { type: 'boolean', short: 'h' },
} as const

const write = {
  yes: { type: 'boolean', short: 'y' },
  overwrite: { type: 'boolean', short: 'o' },
  'dry-run': { type: 'boolean' },
} as const

const listing = {
  query: { type: 'string', short: 'q' },
  type: { type: 'string', short: 't' },
  limit: { type: 'string', short: 'l' },
  offset: { type: 'string', short: 'o' },
} as const

const presetOptions = { preset: { type: 'string' }, only: { type: 'string' } } as const

const commandOptions: Record<string, ParseArgsConfig['options']> = {
  init: { ...common, ...write, preset: presetOptions.preset },
  apply: { ...common, ...write, ...presetOptions },
  preset: { json: common.json, help: common.help, only: presetOptions.only },
  add: { ...common, ...write, all: { type: 'boolean', short: 'a' }, path: { type: 'string', short: 'p' } },
  list: { ...common, ...listing },
  search: { ...common, ...listing },
  view: { ...common },
  build: { ...common, output: { type: 'string', short: 'o' }, url: { type: 'string' } },
  mcp: { cwd: common.cwd, help: common.help },
  version: { ...common },
  help: { ...common },
}

const aliases: Record<string, string> = { '--version': 'version', '-v': 'version', '--help': 'help', '-h': 'help' }

function parse(command: string, args: string[]) {
  try {
    return parseArgs({ args, options: commandOptions[command], allowPositionals: true, strict: true })
  } catch (error) {
    throw new CliError('USAGE', `${(error as Error).message}. Run remixcn help ${command}.`)
  }
}

function count(value: string | undefined, fallback: number, flag: string) {
  if (value === undefined) return fallback
  if (!/^\d+$/.test(value)) throw new CliError('USAGE', `${flag} needs a whole number, not "${value}"`)
  return Number(value)
}

function plural(count: number, word: string) {
  return `${count} ${word}${count === 1 ? '' : 's'}`
}

/** Describes what an install did, or would do with --dry-run. */
function describeFiles(files: FileResult[], dryRun: boolean): string {
  let groups: Array<[label: string, matches: (file: FileResult) => boolean]> = [
    [dryRun ? 'Would create' : 'Created', (file) => file.action === 'create'],
    [dryRun ? 'Would update' : 'Updated', (file) => file.action === 'update' && !file.overwrite],
    [dryRun ? 'Would overwrite' : 'Overwrote', (file) => file.action === 'update' && !!file.overwrite],
  ]

  let lines = groups.flatMap(([label, matches]) => {
    let matching = files.filter(matches)
    if (matching.length === 0) return []
    return [
      `${dryRun ? '•' : '✓'} ${label} ${plural(matching.length, 'file')}:`,
      ...matching.map((file) => `    ${file.path}`),
    ]
  })

  let unchanged = files.filter((file) => file.action === 'unchanged').length
  if (lines.length === 0) return `✓ Nothing to change: ${plural(unchanged, 'file')} already up to date.\n`
  if (unchanged > 0) lines.push(`  ${plural(unchanged, 'file')} already up to date`)
  if (dryRun) lines.unshift('Dry run: nothing was written.')
  return `${lines.join('\n')}\n`
}

function printError(error: CliError, json: boolean, environment: CliEnvironment) {
  if (json) {
    let body = { error: { code: error.code, exitCode: error.exitCode, message: error.message, details: error.details } }
    environment.stdout(`${JSON.stringify(body, null, 2)}\n`)
    return
  }
  let details = error.details.map((detail) => `  - ${detail}\n`).join('')
  environment.stderr(`remixcn: ${error.message}\n${details}`)
}

function context(environment: CliEnvironment, json: boolean): Context {
  let options = { fetch: environment.fetch, userAgent: `remixcn/${environment.version}` }
  let fetchJson: FetchJson = createFetcher(options)
  // A script that reads JSON can't answer a question, so --json never asks.
  return {
    cwd: environment.cwd ?? process.cwd(),
    fetchJson,
    fetchBytes: createByteFetcher(options),
    confirm: json ? undefined : environment.confirm,
    fs: environment.fs,
  }
}

async function runCommand(
  command: string,
  args: string[],
  environment: CliEnvironment,
  print: (text: string, json: unknown) => void,
) {
  let { values, positionals } = parse(command, args)
  let options = values as Record<string, string | boolean | undefined>
  let cwd = resolve(environment.cwd ?? process.cwd(), (options.cwd as string | undefined) ?? '.')
  let commandContext = context(environment, !!options.json)

  if (options.help) return print(commandHelp[command] ?? usage, { help: commandHelp[command] ?? usage })

  switch (command) {
    case 'version':
      return print(`${environment.version}\n`, { version: environment.version })

    case 'help': {
      let [topic] = positionals
      if (topic !== undefined && !(topic in commandHelp))
        throw new CliError('USAGE', `No help for "${topic}". Run remixcn help.`)
      let text = topic === undefined ? usage : commandHelp[topic]
      return print(text, { help: text })
    }

    case 'mcp': {
      if (positionals.length > 0) throw new CliError('USAGE', 'remixcn mcp takes no arguments. Run remixcn help mcp.')
      if (!existsSync(cwd) || !statSync(cwd).isDirectory()) {
        throw new CliError('PROJECT', `${cwd} is not a directory. Pass the app's directory with --cwd.`)
      }
      environment.stderr(
        `remixcn mcp: serving RemixCN's tools for ${cwd} on stdio (MCP ${modernVersion} and ${legacyVersion})\n`,
      )
      await serveMcp({
        input: environment.stdin ?? process.stdin,
        server: remixcnServer({ cwd, version: environment.version, fetch: environment.fetch, websiteUrl: docs }),
        write: environment.stdout,
        log: environment.stderr,
      })
      return
    }

    case 'init': {
      let result = await init(
        {
          root: cwd,
          items: positionals,
          yes: !!options.yes,
          overwrite: !!options.overwrite,
          dryRun: !!options['dry-run'],
          preset: options.preset as string | undefined,
        },
        commandContext,
      )
      let steps = nextSteps(result.theme, result.preset?.stylesheet)
      let text = describeFiles(result.files, result.dryRun)
      text += result.warnings.map((warning) => `⚠ ${warning}\n`).join('')
      if (!result.dryRun) text += `\nNext steps:\n${steps.map((step, index) => `  ${index + 1}. ${step}\n`).join('')}`
      return print(text, { ...result, nextSteps: steps })
    }

    case 'apply': {
      let preset = presetArgument(options.preset as string | undefined, positionals, 'apply')
      let only = options.only === undefined ? undefined : parseOnly(options.only as string)
      let result = await apply(
        {
          root: cwd,
          preset,
          only,
          yes: !!options.yes,
          overwrite: !!options.overwrite,
          dryRun: !!options['dry-run'],
        },
        commandContext,
      )
      let text = describeFiles(result.files, result.dryRun)
      text += `${result.dryRun ? '•' : '✓'} Preset ${result.preset.code} (${result.preset.parts.join(', ')})\n`
      let created = (path: string) => result.files.some((file) => file.path.endsWith(path) && file.action === 'create')
      let fonts = result.preset.parts.includes('font')
      if (!result.dryRun && created(result.stylesheet))
        text += `\nNext step:\n  ${presetLinkStep(result.stylesheet, fonts)}\n`
      else if (!result.dryRun && created('remixcn/presets/fonts.css')) text += `\nNext step:\n  ${presetFontsStep}\n`
      return print(text, result)
    }

    case 'preset': {
      let code = presetArgument(undefined, positionals, 'preset')
      let only = options.only === undefined ? undefined : parseOnly(options.only as string)
      let read = readPresetInput(code)
      let preset = mergePreset(undefined, read.config, only)
      let resolved = resolvePreset(read.config)
      let commands = presetCommands(read.code)
      let stylesheet = presetStyleSheetFile(preset)
      let choices = Object.entries(read.config).map(([field, value]) => `  ${field}: ${value}`)
      let text = [
        `Preset ${read.code}`,
        ...choices,
        ...read.adjustments.map(
          (adjustment) => `  ⚠ ${adjustment.field}: ${adjustment.from} → ${adjustment.to}. ${adjustment.reason}`,
        ),
        '',
        'Commands:',
        `  remixcn ${commands.init}`,
        ...Object.values(commands.apply).map((command) => `  remixcn ${command}`),
        '',
        `preset.css:`,
        stylesheet,
      ].join('\n')
      return print(text, {
        code: read.code,
        config: read.config,
        adjustments: read.adjustments,
        tokenAdjustments: resolved.adjustments,
        commands,
        stylesheet,
      })
    }

    case 'add': {
      let result = await add(
        {
          root: cwd,
          items: positionals,
          all: !!options.all,
          path: options.path as string | undefined,
          yes: !!options.yes,
          overwrite: !!options.overwrite,
          dryRun: !!options['dry-run'],
        },
        commandContext,
      )
      let text = describeFiles(result.files, result.dryRun)
      if (result.docs.length > 0) text += `\n${result.docs.join('\n')}\n`
      return print(text, result)
    }

    case 'list':
    case 'search': {
      let result = await search(
        {
          registries: positionals,
          query: options.query as string | undefined,
          types: (options.type as string | undefined)
            ?.split(',')
            .map((type) => type.trim())
            .filter(Boolean),
          limit: count(options.limit as string | undefined, 100, '--limit'),
          offset: count(options.offset as string | undefined, 0, '--offset'),
        },
        { registries: registriesAt(cwd), cwd: commandContext.cwd, fetchJson: commandContext.fetchJson },
      )
      let lines = result.items.map(
        (item) => `${item.addCommandArgument} (${item.type})${item.description ? ` - ${item.description}` : ''}`,
      )
      let { total, offset, hasMore } = result.pagination
      if (total === 0) lines.push(options.query ? `No items match "${options.query}".` : 'No items.')
      if (hasMore)
        lines.push(
          `\nShowing ${offset + 1}-${offset + result.items.length} of ${total}. Pass --offset ${offset + result.items.length} for more.`,
        )
      return print(`${lines.join('\n')}\n`, result)
    }

    case 'view': {
      let payloads = await view(positionals, {
        registries: registriesAt(cwd),
        cwd: commandContext.cwd,
        fetchJson: commandContext.fetchJson,
      })
      let text = `${JSON.stringify(payloads, null, 2)}\n`
      return print(text, payloads)
    }

    case 'build': {
      if (positionals.length > 1)
        throw new CliError('USAGE', 'remixcn build takes one registry.json path. Run remixcn help build.')
      let registryFile = resolve(cwd, positionals[0] ?? 'registry.json')
      if (!registryFile.endsWith('registry.json'))
        throw new CliError('USAGE', `${positionals[0]} is not a registry.json file`)
      let root = resolve(registryFile, '..')
      let out = resolve(cwd, (options.output as string | undefined) ?? join('dist', 'r'))
      let names = buildRegistryFolder({ root, out, remix: buildRemix(root), url: options.url as string | undefined })
      return print(
        `✓ Built ${plural(names.length, 'item')}: ${names.join(', ')}\n✓ ${out} holds registry.json and one <name>.json per item\n`,
        {
          items: names,
          output: out,
        },
      )
    }
  }
}

/** The preset of apply or preset: an argument, or --preset, but not both. */
function presetArgument(option: string | undefined, positionals: string[], command: string): string {
  let given = [...(option === undefined ? [] : [option]), ...positionals]
  if (given.length !== 1) {
    throw new CliError(
      'USAGE',
      `remixcn ${command} takes one preset code, such as remixcn ${command} ${command === 'apply' ? '--preset ' : ''}b0. Run remixcn help ${command}.`,
    )
  }
  return given[0]
}

/** The Remix version a registry's items are written for: its package.json's, or the one remixcn supports. */
function buildRemix(root: string) {
  try {
    let version = remixVersion(readProject(root))
    if (version !== undefined && majorVersion(version) !== undefined) return version.replace(/^[\^~=v]+/, '')
  } catch {
    // A registry folder without package.json is written for the Remix remixcn supports.
  }
  return supportedRemix
}

/** Runs remixcn with `argv` and returns its exit code. */
export async function run(argv: readonly string[], environment: CliEnvironment): Promise<number> {
  let [first, ...rest] = argv
  let command = first === undefined ? 'help' : (aliases[first] ?? first)
  let json = argv.includes('--json')

  let print = (text: string, value: unknown) => environment.stdout(json ? `${JSON.stringify(value, null, 2)}\n` : text)

  try {
    if (!(command in commandOptions)) {
      if (json) throw new CliError('USAGE', `Unknown command "${first}". Run remixcn help.`)
      environment.stderr(`remixcn: unknown command "${first}"\n\n${usage}`)
      return exitCodes.USAGE
    }
    await runCommand(command, rest, environment, print)
    return 0
  } catch (error) {
    let failure =
      error instanceof CliError
        ? error
        : new CliError(
            'INTERNAL',
            `remixcn hit a bug: ${(error as Error)?.stack ?? String(error)}\nPlease report it at https://github.com/janhesters/remixcn/issues`,
          )
    printError(failure, json, environment)
    return failure.exitCode
  }
}
