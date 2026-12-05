// The setup the installation guide shows, built from the installer's own
// defaults, so the guide says what `remixcn init` writes. test/cli.test.ts
// follows the manual steps with these same values, and test/shadcn.test.e2e.ts
// follows the shadcn CLI's steps.
import { defaultDirectories } from '../../../packages/cli/src/init.ts'
import {
  configSchemaUrl,
  configVersion,
  defaultAliases,
  defaultNamespace,
  defaultRegistryUrl,
} from '../../../packages/cli/src/project.ts'

/** Where the theme stylesheet lands with the default aliases. */
export const themePath = `${defaultDirectories.lib}/theme.css`

/** The registry URL template `@remixcn` resolves through. */
export const registryUrl = defaultRegistryUrl

/** An item's payload URL on the registry, such as https://remixcn.com/r/button.json. */
export const itemUrl = (name: string) => registryUrl.replaceAll('{name}', name)

/**
 * The components.json shadcn's CLI reads. It needs its own settings, Tailwind
 * too, and refuses fields it doesn't know, such as the `version` and `css` that
 * `remixcn init` writes. RemixCN items set no Tailwind config or CSS
 * variables, so the empty Tailwind settings change nothing.
 */
export const shadcnComponentsJson = {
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
  registries: { [defaultNamespace]: defaultRegistryUrl },
}

/** The shadcn command that adds registry items by their names in the @remixcn registry, such as `npx shadcn@latest add @remixcn/select @remixcn/field`. */
export const shadcnAddCommand = (names: string[]) =>
  `npx shadcn@latest add ${names.map((name) => `${defaultNamespace}/${name}`).join(' ')}`

/** The shadcn commands that add Button: by its name in the @remixcn registry, or by its payload URL. */
export const shadcnCommands = {
  namespaced: shadcnAddCommand(['button']),
  url: `npx shadcn@latest add ${itemUrl('button')}`,
}

/** The shadcn commands that find and read RemixCN items in an app whose components.json maps @remixcn. */
export const shadcnDiscoveryCommands = {
  search: 'npx shadcn@latest search @remixcn --query dialog',
  view: 'npx shadcn@latest view @remixcn/button',
}

/** The tsconfig.json option a `remix new` app sets, which reports the #remixcn/ imports shadcn's CLI keeps. */
export const rewriteOption = 'rewriteRelativeImportExtensions'

/** The components.json `remixcn init` writes into a new app. */
export const componentsJson = {
  $schema: configSchemaUrl,
  version: configVersion,
  rsc: false,
  tsx: true,
  css: themePath,
  aliases: defaultAliases,
  registries: { [defaultNamespace]: defaultRegistryUrl },
}

/** The package.json `imports` that map the `#remixcn/` aliases to browser-reachable directories. */
export const packageImports: Record<string, string> = Object.fromEntries(
  Object.entries(defaultAliases).map(([name, alias]) => [
    `${alias}/*`,
    `./${defaultDirectories[name as keyof typeof defaultDirectories]}/*`,
  ]),
)

/** The command that installs registry items, such as `npx remixcn add select field`. */
export const installCommand = (names: string[]) => `npx remixcn add ${names.join(' ')}`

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
import { Button } from '#remixcn/ui/button.tsx'

export function InvoiceActions() {
  return () => (
    <form method="post" action="/invoices">
      <Button type="submit">Save invoice</Button>
      <Button type="reset" variant="outline">
        Reset
      </Button>
    </form>
  )
}`

/** How a copied file's alias import becomes relative: Toggle Group's import of the shared styles. */
export const relativeImportExample = {
  file: `${defaultDirectories.ui}/toggle-group.tsx`,
  from: "'#remixcn/lib/styles.ts'",
  to: "'../../lib/styles.ts'",
}

/** The package managers the install commands come in, and how each runs a package's executable without adding it. */
export const packageRunners = [
  { id: 'npm', label: 'npm', run: 'npx' },
  { id: 'pnpm', label: 'pnpm', run: 'pnpm dlx' },
  { id: 'yarn', label: 'yarn', run: 'yarn dlx' },
  { id: 'bun', label: 'bun', run: 'bunx' },
] as const

/** One command, or a few, as a package manager runs them. */
export interface PackageCommand {
  id: string
  label: string
  code: string
}

/** The `remixcn` commands `lines` names, such as `add button`, as each package manager runs them, one per line. */
export function remixcnCommands(lines: string[]): PackageCommand[] {
  return packageRunners.map(({ id, label, run }) => ({
    id,
    label,
    code: lines.map((line) => `${run} remixcn ${line}`).join('\n'),
  }))
}
