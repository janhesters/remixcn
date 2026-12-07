// The prompt the home page's Copy prompt for your agent button copies (#433):
// plain text a reader pastes into a coding assistant, with the supported way
// to add RemixCN components, shadcn's CLI with the @remixcn registry, and, as
// an option, shadcn's MCP server. Its commands, paths and URLs come from the
// sources the installation and MCP guides read, so the prompt and the guides
// say the same. test/shadcn.test.e2e.ts runs its commands in a clean app, and
// test/site-home.test.e2e.ts opens its links.
import { registryMappingLine, registryUrl, shadcnAddCommand, shadcnUrlCommand, themePath } from './install.ts'
import { canonicalUrl } from './site.ts'
import { mcpServerCommand } from './tools.ts'

/** The commands the prompt gives, from the formatters every page's commands come from. */
export const agentPromptCommands = {
  namespaced: shadcnAddCommand(['<name>']),
  add: shadcnAddCommand(['button']),
  several: shadcnAddCommand(['card', 'dialog']),
  url: shadcnUrlCommand(['<name>']),
  mcp: mcpServerCommand,
}

/** The installation guide's section that maps @remixcn by hand, for a CLI that doesn't know the registry. */
export const mapRegistryUrl = canonicalUrl('docs/installation/#map-registry')

/** The public pages and files the prompt links, each on its own line. */
export const agentPromptLinks = [
  { label: 'Installation', url: canonicalUrl('docs/installation/') },
  { label: 'Map @remixcn by hand', url: mapRegistryUrl },
  { label: 'MCP server and client setup', url: canonicalUrl('docs/mcp/#set-up-a-client') },
  { label: 'Registry', url: canonicalUrl('docs/registry/') },
  { label: 'Registry index, every item by name', url: new URL('registry.json', registryUrl).href },
  { label: 'Components', url: canonicalUrl('docs/components/') },
]

/** The prompt, as the button copies it. */
export const agentPrompt = `Add RemixCN components to this Remix 3 app with shadcn's CLI. RemixCN ports shadcn/ui to Remix 3: each component is source copied into the app, and it needs nothing but remix.

1. Check that package.json lists remix 3. RemixCN has no React or Remix 2 version.
2. Set up the app's root once, as the installation guide shows: a components.json with shadcn's settings and RemixCN's aliases, the #remixcn/ import aliases in package.json, and tsconfig.json without rewriteRelativeImportExtensions. If components.json exists, keep it, with its other settings and any "registries" entries it has, and give it these settings and aliases.
3. Add components by name with \`${agentPromptCommands.namespaced}\`, such as \`${agentPromptCommands.add}\`. Namespace each item when you add several, such as \`${agentPromptCommands.several}\`. You don't map "@remixcn" yourself: shadcn's CLI finds it in its registry directory and, once a named install succeeds, saves ${registryMappingLine} under "registries" in components.json. If it says the "@remixcn" registry is unknown, map it by hand beside any entries "registries" has, as ${mapRegistryUrl} shows, and run the command again. Or add items by URL with \`${agentPromptCommands.url}\`, which needs the same one-time setup but no mapping. Add --dry-run first to see what it writes. shadcn's CLI asks before it replaces a file I changed; ask me before you answer yes or pass --overwrite.
4. Link the theme stylesheet, ${themePath}, first in <head>, and start the browser runtime, as the installation guide shows.

Optional: \`${agentPromptCommands.mcp}\` is shadcn's MCP server. It reads the "@remixcn" mapping a named install saved in components.json, finds RemixCN items and returns the command that adds them. Set it up only if I ask, with my client's config from the MCP guide.

${agentPromptLinks.map(({ label, url }) => `${label}: ${url}`).join('\n')}`
