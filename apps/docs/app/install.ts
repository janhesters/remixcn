// The setup the installation guide shows: shadcn's CLI with the @remixcn
// registry, and the commands every page shows, copies, indexes and exports,
// from one formatter. test/shadcn.test.e2e.ts follows these steps with shadcn's
// CLI, and test/cli.test.ts copies files by hand with the same values.
import { readFileSync } from 'node:fs'

import { defaultDirectories } from '../../../packages/cli/src/init.ts'
import { defaultAliases, defaultNamespace, defaultRegistryUrl } from '../../../packages/cli/src/project.ts'
import { addItems, runPackage, writeFileCommand } from './public/shell-commands.ts'

/** Where the theme stylesheet lands with the default aliases. */
export const themePath = `${defaultDirectories.lib}/theme.css`

/** The registry URL template `@remixcn` resolves through. */
export const registryUrl = defaultRegistryUrl

/** An item's payload URL on the registry, such as https://remixcn.com/r/button.json. */
export const itemUrl = (name: string) => registryUrl.replaceAll('{name}', name)

/** The folder the registry serves its items from, such as https://remixcn.com/r/. */
export const registryBase = new URL('.', itemUrl('index')).href

/** The namespace RemixCN items take in shadcn's CLI, such as `@remixcn/button`. */
export const namespace = defaultNamespace

/** The one line of components.json that maps the @remixcn namespace to the registry, for a setup that names it by hand. */
export const registriesEntry = `"registries": { "${defaultNamespace}": "${defaultRegistryUrl}" }`

/** The @remixcn line inside a components.json `registries` object that already maps other namespaces. */
export const registryMappingLine = `"${defaultNamespace}": "${defaultRegistryUrl}"`

/**
 * The components.json the standard install writes. shadcn's CLI needs its own
 * settings, Tailwind too, and refuses fields it doesn't know. RemixCN items
 * set no Tailwind config or CSS variables, so the empty Tailwind settings
 * change nothing. It names no registries: shadcn's registry directory lists
 * @remixcn, so the CLI finds it and saves the mapping on the first add.
 */
export const shadcnSetupComponentsJson = {
  $schema: 'https://ui.shadcn.com/schema.json',
  style: 'new-york',
  rsc: false,
  tsx: true,
  tailwind: { config: '', css: '', baseColor: 'neutral', cssVariables: true },
  aliases: {
    components: defaultAliases.components,
    utils: `${defaultAliases.lib}/utils`,
    ui: defaultAliases.ui,
    lib: defaultAliases.lib,
  },
}

/**
 * The same components.json with @remixcn mapped by hand, for the flows that
 * name the registry themselves: the MCP server, a copy of the registry, and
 * an app whose CLI can't reach shadcn's registry directory.
 */
export const shadcnComponentsJson = {
  ...shadcnSetupComponentsJson,
  registries: { [defaultNamespace]: defaultRegistryUrl },
}

/** The runner the guides start shadcn's CLI with. */
export const shadcnRunner = 'npx'

/** The package of shadcn's published CLI a runner starts, which the Create editor's commands start too. */
export const shadcnPackage = 'shadcn@latest'

/** How every command starts shadcn's published CLI. */
export const shadcnRun = runPackage(shadcnRunner, shadcnPackage)

/**
 * The shadcn release RemixCN's tests run every documented command with: the
 * workspace's pinned development dependency, which test/shadcn.test.e2e.ts
 * checks it runs.
 */
export const testedShadcnVersion: string = JSON.parse(
  readFileSync(new URL('../../../package.json', import.meta.url), 'utf8'),
).devDependencies.shadcn

/** How a reader starts the tested shadcn release instead of the newest one. */
export const testedShadcnRun = runPackage(shadcnRunner, `shadcn@${testedShadcnVersion}`)

/** An item's address in the @remixcn namespace, such as `@remixcn/button`. */
export const itemAddress = (name: string) => `${defaultNamespace}/${name}`

/**
 * The shadcn command that adds registry items by their names in the @remixcn
 * registry, each one namespaced, such as `npx shadcn@latest add @remixcn/select @remixcn/field`.
 */
export const shadcnAddCommand = (names: string[]) => addItems(shadcnRunner, shadcnPackage, names.map(itemAddress))

/** The shadcn command that adds registry items by their payload URLs, such as `npx shadcn@latest add https://remixcn.com/r/button.json`. */
export const shadcnUrlCommand = (names: string[]) => addItems(shadcnRunner, shadcnPackage, names.map(itemUrl))

/** The shadcn commands that add Button: by its name in the @remixcn registry, or by its payload URL. */
export const shadcnCommands = {
  namespaced: shadcnAddCommand(['button']),
  url: shadcnUrlCommand(['button']),
}

/** The shadcn commands that find and read RemixCN items by the @remixcn namespace. */
export const shadcnDiscoveryCommands = {
  list: runPackage(shadcnRunner, shadcnPackage, 'list', defaultNamespace),
  search: runPackage(shadcnRunner, shadcnPackage, 'search', defaultNamespace, '--query', 'dialog'),
  view: runPackage(shadcnRunner, shadcnPackage, 'view', itemAddress('button')),
}

/** The tsconfig.json option a `remix new` app sets, which reports the #remixcn/ imports shadcn's CLI keeps. */
export const rewriteOption = 'rewriteRelativeImportExtensions'

/** The package.json `imports` that map the `#remixcn/` aliases to browser-reachable directories. */
export const packageImports: Record<string, string> = Object.fromEntries(
  Object.entries(defaultAliases).map(([name, alias]) => [
    `${alias}/*`,
    `./${defaultDirectories[name as keyof typeof defaultDirectories]}/*`,
  ]),
)

export const json = (value: unknown) => JSON.stringify(value, null, 2)

/** Resolving the theme's URL once, in app/assets.ts. */
export const themeHrefSnippet = `// app/assets.ts
export const assetServer = createAssetServer({
  basePath: '/assets',
  rootDir: process.cwd(),
  allowFiles: ['app/**/public/**'],
  allowPackages: ['remix'],
})

export const themeHref = await assetServer.getHref('${themePath}')`

/** Linking the theme first in the document's head. */
export const themeLinkSnippet = `<head>
  <meta charSet="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <link rel="stylesheet" href={themeHref} />
  {/* your other stylesheets, then the import map and the entry script */}
</head>`

/** Starting the browser runtime once, so client entries hydrate. */
export const browserEntrySnippet = `// app/actions/public/entry.ts
import { run } from 'remix/component'

let app = run({
  async loadModule(moduleUrl, exportName) {
    let mod = await import(moduleUrl)
    return mod[exportName]
  },
})

await app.ready()`

/** Rendering Button from your own code, through the alias shadcn's CLI keeps. */
export const buttonSnippet = `// app/actions/invoice-actions.tsx
import { button } from '#remixcn/ui/button.tsx'

export function InvoiceActions() {
  return () => (
    <form method="post" action="/invoices">
      <button type="submit" mix={button()}>
        Save invoice
      </button>
      <button type="reset" mix={button({ variant: 'outline' })}>
        Reset
      </button>
    </form>
  )
}`

/** How a copied file's alias import becomes relative: Toggle Group's import of the shared styles. */
export const relativeImportExample = {
  file: `${defaultDirectories.ui}/toggle-group.tsx`,
  from: "'#remixcn/lib/toggle-group-mixins.ts'",
  to: "'../../lib/toggle-group-mixins.ts'",
}

/** The command that takes `rewriteRelativeImportExtensions` out of a `remix new` app's tsconfig.json. */
export const rewriteOptionCommand = `node -e "const fs = require('fs'); const c = JSON.parse(fs.readFileSync('tsconfig.json', 'utf8')); delete c.compilerOptions.${rewriteOption}; fs.writeFileSync('tsconfig.json', JSON.stringify(c, null, 2) + '\\n')"`

/**
 * The shell commands that set up a new `remix new` app's root for shadcn's
 * CLI, as the installation guide's first three steps do by hand:
 * components.json, the #remixcn/ imports in package.json, and tsconfig.json.
 */
export const setupCommands = [
  writeFileCommand('components.json', json(shadcnComponentsJson)),
  `npm pkg set ${Object.entries(packageImports)
    .map(([alias, path]) => `'imports.${alias}=${path}'`)
    .join(' ')}`,
  rewriteOptionCommand,
]
