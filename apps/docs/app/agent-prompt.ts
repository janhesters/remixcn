// The prompt the home page's Copy prompt for your agent button copies (#433):
// plain text a reader pastes into a coding assistant, with the supported way
// to add RemixCN components and, as an option, the MCP server. Its commands,
// paths and URLs come from the sources the installation and MCP guides read,
// so the prompt and the guides say the same. remixcn isn't on npm yet, so the
// prompt also gives the Registry examples' way to run it from a clone, and an
// app set up for shadcn's CLI gets the name or URL form its components.json
// supports. test/cli.test.ts runs its remixcn commands in a clean app, both
// ways, test/shadcn.test.e2e.ts its shadcn commands, and
// test/site-home.test.e2e.ts opens its links.
import { installCommand, registryUrl, remixcnCommands, shadcnCommands, themePath } from './install.ts'
import { cloneUrl, sourceExecutable } from './registry-example.ts'
import { canonicalUrl } from './site.ts'
import { mcpServerCommand } from './tools.ts'

/** The commands the prompt gives, each as the guides show it. */
export const agentPromptCommands = {
  init: remixcnCommands(['init']).find((command) => command.id === 'npm')!.code,
  add: installCommand(['button']),
  shadcn: {
    namespaced: shadcnCommands.namespaced.replace(/\/button$/, '/<name>'),
    url: shadcnCommands.url.replace(/\/button\.json$/, '/<name>.json'),
  },
  mcp: mcpServerCommand,
  clone: `git clone ${cloneUrl}`,
  fromSource: `node /path/to/remixcn/${sourceExecutable} init --cwd /path/to/app`,
}

/** The public pages and files the prompt links, each on its own line. */
export const agentPromptLinks = [
  { label: 'Installation', url: canonicalUrl('docs/installation/') },
  { label: 'MCP server and client setup', url: canonicalUrl('docs/mcp/#set-up-a-client') },
  { label: 'Registry', url: canonicalUrl('docs/registry/') },
  { label: 'Registry index, every item by name', url: new URL('registry.json', registryUrl).href },
  { label: 'Components', url: canonicalUrl('docs/components/') },
]

/** The prompt, as the button copies it. */
export const agentPrompt = `Add RemixCN components to this Remix 3 app. RemixCN ports shadcn/ui to Remix 3: each component is source copied into the app, and it needs nothing but remix.

1. Check that package.json lists remix 3. RemixCN has no React or Remix 2 version.
2. Look for components.json in the app's root.
   - None: run \`${agentPromptCommands.init}\` once. It writes components.json, maps the #remixcn/ import aliases in package.json and installs the theme.
   - One with "version" and "css" fields: the app is set up. Don't run init again.
   - One with "style" and "tailwind" fields: it's set up for shadcn's CLI. Keep it, and add items with shadcn's CLI instead of step 3: \`${agentPromptCommands.shadcn.namespaced}\` when its "registries" map "@remixcn", otherwise \`${agentPromptCommands.shadcn.url}\`.
3. Add components with \`${installCommand(['<name>'])}\`, such as \`${agentPromptCommands.add}\`. Add --dry-run first to see what it writes. It never replaces a file I changed; ask me before you pass --overwrite.
4. Link the theme stylesheet first in <head>, and start the browser runtime, as the installation guide shows. The stylesheet is the path in the "css" field of the app's RemixCN components.json, the one init writes. When components.json has no "css" field, as shadcn's doesn't, use the default, ${themePath}.

The remixcn package isn't on npm yet. If npx can't find it, run the same command from a clone with Node 24.3 or later: \`${agentPromptCommands.clone}\` outside the app, then \`node /path/to/remixcn/${sourceExecutable}\` with the same arguments and --cwd pointing at the app, such as \`${agentPromptCommands.fromSource}\`. The clone needs no install.

Optional: \`${agentPromptCommands.mcp}\` (or \`mcp\` run from the clone) is an MCP server that finds RemixCN items and the command that adds them. It runs in the app's root with the components.json that init writes; an app set up for shadcn's CLI uses shadcn's MCP server instead. Set one up only if I ask, with my client's config from the MCP guide.

${agentPromptLinks.map(({ label, url }) => `${label}: ${url}`).join('\n')}`
