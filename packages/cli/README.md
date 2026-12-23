# remixcn

shadcn components for Remix V3. `remixcn` copies component source from a registry into your Remix 3 app. You own the code from then on, as with shadcn/ui. It needs Node 24.3 or later and installs no npm package: the components need only `remix`, which your app already has.

Site: https://remixcn.com/

> [!NOTE]
> This package isn't published to npm, and no publication is planned. To add RemixCN components to an app, use shadcn's CLI with the `@remixcn` registry, as https://remixcn.com/docs/installation/ shows. To run this executable, clone the repository and start its source with Node 24.3 or later; it needs no install. The examples below call it `remixcn`:
>
> ```sh
> git clone https://github.com/janhesters/remixcn.git
> alias remixcn="node $PWD/remixcn/packages/cli/src/bin.ts"
> ```

## Set up an app

Run `init` in the root of an existing Remix 3 app, such as one from `npx remix new`:

```sh
remixcn init
```

`init` checks that `package.json` lists Remix 3 and that `tsconfig.json` compiles JSX through `remix/component`. Then it:

- writes `components.json` and keeps any field already there;
- maps `#remixcn/ui/*`, `#remixcn/lib/*` and `#remixcn/components/*` under `imports` in `package.json`, unless your aliases already resolve;
- installs `@remixcn/theme`, the tokens stylesheet, with RemixCN's license and the license texts of the projects it adapts.

It prints the next steps: link the theme first in `<head>`, let the asset server serve `app/**/public/**`, and start the browser runtime with `run()` for interactive components.

## Add components

```sh
remixcn add button
remixcn add button card dialog
remixcn add --all
```

`add` installs each item with everything it depends on: helpers, theme tokens, and license texts. Each `#remixcn/ui/...`, `#remixcn/lib/...` or `#remixcn/components/...` import becomes a relative path to the installed file, so the app compiles with `rewriteRelativeImportExtensions` and Remix's asset server.

An item can be:

- a name in the RemixCN registry: `button`;
- `@namespace/name` for a registry in `components.json`: `@remixcn/button` or `@acme/button`;
- an item URL: `https://example.com/r/button.json`;
- a path to an item's JSON file: `./button.json`.

An item names its dependencies as `@namespace/name` or by URL. A dependency URL under `https://remixcn.com/r/` loads through the `@remixcn` entry of `components.json`, so a mirror you set there serves the dependencies too.

Registries load over HTTPS. Plain `http://` works only for `localhost`, `127.0.0.1`, and `[::1]`, for local fixtures.

| Option | Effect |
| --- | --- |
| `-c, --cwd <dir>` | The app's directory |
| `-a, --all` | Add every item of the `@remixcn` registry |
| `-p, --path <dir>` | Put the named items' component files in `<dir>` |
| `-o, --overwrite` | Replace files that differ from the registry |
| `-y, --yes` | Never ask. A conflict fails instead |
| `--dry-run` | Show every change and write nothing |
| `--json` | Print the result or the error as JSON |

## Use a preset from Create

Create, on the RemixCN site, previews a preset: a style, colors, fonts, icons, radius and menu, in one code such as `b0`. Its Get Code gives commands that need no clone. New Project starts Remix and shadcn's CLI with your package manager's runner, such as `npx shadcn@latest`. In Existing Project, the full preset starts shadcn's CLI with `npx` for the icons. Theme only writes its stylesheet with the shell alone, and Fonts only downloads the font files with `curl`, so neither needs a package runner.

The commands below are this executable's own, so they run from a clone, through the `remixcn` alias the note at the top sets up:

```sh
remixcn init --preset b0                 # set up a Remix 3 app in the preset
remixcn apply --preset b0                # bring an app remixcn set up to the whole preset
remixcn apply --preset b0 --only theme   # take only its colors, radius and menu
remixcn apply --preset b0 --only font    # take only its fonts
remixcn preset b0                        # show its choices, these commands and its stylesheet
```

- `components.json` keeps the preset as `"preset": { "code", "parts" }`, so a later `add` uses it too. Every style installs the same components; a registry URL may name `{style}`, which `remixcn` fills in with the preset's style.
- `preset.css`, beside the theme, holds the preset's tokens and fonts: the stylesheet the Create preview applies. Link it right after the theme. The colors are shadcn's for the preset, with stronger ones for readers who ask their system for more contrast. Its tokens sit in the theme's `base` layer, so they replace the theme's values, and your own tokens in `@layer app` still win.
- With fonts, `remixcn` copies each font's file and license into `remixcn/presets/fonts/` under the lib directory, and `preset.css` loads them through `remixcn/presets/fonts.css`. It downloads them from beside the `@remixcn` registry's JSON, so a mirror serves them too, and takes each only when it matches the file RemixCN publishes. Let Remix's asset server serve them with `files: { extensions: ['.woff2'] }` in `createAssetServer`. An inherited heading loads the body's file.
- The whole preset draws the preset's icon library: `@remixcn/icons-<library>` installs where `icons.tsx` goes, with the same exports and the library's license texts, so every component draws it, also in later adds. An `icons.tsx` you have is replaced only with `--overwrite` or your yes. An app without `icons.tsx`, such as one `init --preset` just set up, saves the choice, and the first `add` that needs icons installs that library's.
- `--only theme` changes only the theme's settings: the icons, the installed fonts and every other setting stay. `--only font` changes only the font settings and keeps the icons: it copies the chosen faces' files and rewrites `fonts.css` to load just those. A `fonts.css` that `remixcn` wrote for the saved preset is replaced as it is; one you edited needs `--overwrite` or your yes. A face the new selection keeps stays loaded. A face it drops stops loading, and its file stays on disk until you delete it.
- Without a preset, `init` keeps the system fonts and RemixCN's default icons, which are Lucide's.
- `remixcn` checks the preset and every file before it writes any, and a failure undoes the whole change. A dry run writes nothing, and the same command again changes nothing.

## Safe by default

- `add` checks every item before it writes a file. It refuses invalid JSON, dependency cycles, npm dependencies, Tailwind or CSS-variable config, targets outside the `@ui/`, `@lib/`, and `@components/` directories, and links that lead out of the app.
- Installed source may import only `remix/component` and other RemixCN files, and its CSS uses no Tailwind directives. `add` refuses an item whose files import an npm package, a Node built-in, or a relative file, as the registry build does.
- It writes all files as one change. If one write fails, it undoes the others.
- It never replaces a file you changed without `--overwrite`, or a yes when it asks in a terminal.
- Running the same command again changes nothing.
- It runs no registry script, sends no telemetry, and installs no npm package. Each request has a 15-second limit, a 5 MB limit, and at most 5 redirects.

## Discover items

```sh
remixcn list
remixcn search --query dialog
remixcn view button
```

`list` and `search` read every registry in `components.json` plus `@remixcn`, or the registries you name. They take `-q, --query`, `-t, --type` (such as `ui` or `ui,lib`), `-l, --limit`, `-o, --offset`, and `--json`. `view` prints the items as JSON, as the registry serves them.

## MCP server

`remixcn mcp` lets an AI client find RemixCN items and the command that installs them. It reads the registries in `components.json`, and `@remixcn`, and speaks MCP on stdin and stdout: version 2026-07-28, and 2025-11-25 for clients that start with `initialize`.

The server needs no setup to read: in an app without `components.json`, before `init`, it still lists, searches and shows `@remixcn` items. `init` prepares the app for installing them, so run it once before the `remixcn add` command a tool returns, which refuses an app without `components.json`. `add` keeps each file's license header; shadcn's CLI installs the license texts but leaves the header out.

Add it to your client in the app's root. `remixcn` changes no client config itself.

Claude Code, in `.mcp.json`, and Cursor, in `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "remixcn": { "command": "node", "args": ["/path/to/remixcn/packages/cli/src/bin.ts", "mcp"] }
  }
}
```

VS Code, in `.vscode/mcp.json`:

```json
{
  "servers": {
    "remixcn": { "command": "node", "args": ["/path/to/remixcn/packages/cli/src/bin.ts", "mcp"] }
  }
}
```

Codex, in `~/.codex/config.toml`:

```toml
[mcp_servers.remixcn]
command = "node"
args = ["/path/to/remixcn/packages/cli/src/bin.ts", "mcp"]
```

A client that starts the server outside the app passes the app's directory: `"args": ["/path/to/remixcn/packages/cli/src/bin.ts", "mcp", "--cwd", "/path/to/app"]`. `remixcn help mcp` prints configs that start the package with `npx`, which finds nothing, since the package isn't published.

The tools have the names and arguments of shadcn's MCP server:

| Tool | Returns |
| --- | --- |
| `get_project_registries` | The registries in `components.json` |
| `list_items_in_registries` | Items by registry and type, with `limit` and `offset`, and the add command for each |
| `search_items_in_registries` | Items whose name, title or description holds every word of `query` |
| `view_items_in_registries` | Each item's metadata and the full source of its files |
| `get_item_examples_from_registries` | Recipes, then components, that match `query`, with their full source |
| `get_add_command_for_items` | `npx remixcn add` with the items, quoted for the shell |
| `get_audit_checklist` | What to check once the components are in the app |

- The tools only read `components.json`, registry indexes and items, with the limits of `add`. They write no file, run no command and open no port. `get_add_command_for_items` returns the command, and the client decides whether to run it.
- That command uses `npx remixcn add …`, which can't work: the package isn't published to npm. Run the same arguments from a clone, as `remixcn add …` through the alias at the top.
- An item is a name, `@namespace/name` or an item URL; a registry is a namespace or a `registry.json` URL. The tools read no local file a client names.
- No item name can add a shell command: the server checks every item before it builds the command, and quotes each argument for POSIX shells and PowerShell.
- Registry text is data. Titles, descriptions and the errors that quote a registry show on one line, and source inside a code fence it can't close. The server tells the client not to follow instructions in it.
- A message to the server may be up to 1 MB, and so may each response, counted whole. A request's id is a whole number or a string of up to 256 bytes. The client can cancel a call, which stops its requests. The server stops when its input closes. Stdout carries only MCP messages, and diagnostics go to stderr.

## Build a registry

```sh
remixcn build [registry.json] --output dist/r --url https://example.com/r/
```

`build` checks a RemixCN-format `registry.json` and the `registry/catalog.json` next to it, then writes `registry.json` and one `<name>.json` per item. A failed build writes nothing.

Give the build an output folder of its own. It replaces the whole folder, so every JSON file already in it goes, also one the build didn't write. A folder that holds anything else, such as an HTML page or a subfolder other than the preset files a build writes, stops the build with `CONFLICT` and stays as it was.

Each item names its dependencies by the URLs of their payloads, so shadcn's CLI installs an item from its URL with everything it needs. `--url` says where the output is served, ending in a slash. It defaults to `r/` under the registry's `homepage`.

## components.json

```json
{
  "$schema": "https://remixcn.com/schema/components.json",
  "version": 1,
  "rsc": false,
  "tsx": true,
  "css": "app/ui/public/lib/theme.css",
  "aliases": {
    "ui": "#remixcn/ui",
    "lib": "#remixcn/lib",
    "components": "#remixcn/components"
  },
  "registries": {
    "@remixcn": "https://remixcn.com/r/{name}.json"
  }
}
```

An app set up with a preset also keeps `"preset": { "code": "b0", "parts": ["style", "theme", "font"] }`.

It follows shadcn's `components.json`, without the Tailwind and React-style settings shadcn's schema requires. `init` writes `version` and `css`, the path of the theme it installed, unless the file sets one already. `add` and `apply` need `"version": 1` and stop with `PROJECT` without it. No command reads `css`, so a `components.json` without it still works. `components.schema.json` in this package is the schema. The aliases resolve through `package.json` imports or `tsconfig.json` paths, such as `"ui": "~/ui/public/components/ui"` with `"paths": { "~/*": ["./app/*"] }`. Keep them under `app/**/public/` so the browser can load the files.

An app set up by an earlier `remixcn init` names the schema at `https://janhesters.github.io/remixcn/schema/components.json`. Running `init` again moves it to the URL above and keeps every other setting, your `registries` too. Files installed back then start with a header naming that address; `init` and `add` refresh a file whose only difference is that header, without asking. A `$schema` you chose yourself, and a file you edited, stay conflicts that only `--overwrite` changes.

shadcn's MCP server reads the `registries` map too, so `npx shadcn@latest mcp` also lists and searches RemixCN items. Its `view_items_in_registries` returns an item's details, such as its type and file count, not its source; `npx shadcn@latest view @remixcn/dialog` prints the source. shadcn's `add` installs RemixCN items too, with a `components.json` of its own: it needs its Tailwind settings, refuses `version` and `css`, and keeps the `#remixcn/` imports. The Installation guide at https://remixcn.com/docs/installation/ shows that setup.

## Exit codes

| Code | Name | Meaning |
| --- | --- | --- |
| 0 | | Success |
| 1 | `INTERNAL` | A bug in remixcn. Please report it |
| 2 | `USAGE` | Unknown command, option, or argument |
| 3 | `PROJECT` | Not a supported Remix 3 app, or `components.json` is missing or invalid |
| 4 | `NETWORK` | A registry is unreachable, too slow, or failing |
| 5 | `REGISTRY` | An item or registry is missing, invalid, cyclic, or needs what remixcn doesn't install |
| 6 | `UNSAFE_PATH` | A file would land outside the app, through a link, or twice |
| 7 | `CONFLICT` | Files or settings differ, and nothing was written. Pass `--overwrite` |
| 8 | `WRITE` | A write failed, and remixcn undid the change |
| 9 | `UNAVAILABLE` | Reserved for a command that arrives in a later release |

With `--json`, a failure prints `{ "error": { "code", "exitCode", "message", "details" } }` on stdout.

## License

MIT. See `LICENSE`. `THIRD_PARTY_NOTICES.md` holds the license texts of the projects RemixCN adapts, such as shadcn/ui, whose theme palettes the presets use. Installed items carry RemixCN's license and `THIRD_PARTY_NOTICES.md`.
