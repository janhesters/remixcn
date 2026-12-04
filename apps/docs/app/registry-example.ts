// The walkthrough the Registry examples page shows: the installable fixture
// registry, a Button that imports a helper, built with `remixcn build`, served
// from a local folder, and installed into a Remix 3 app with both installers.
// test/cli.test.ts follows these steps with the same values, in a clean folder
// and fresh copies of the consumer fixture, and registry-example.test.ts
// checks that the build refuses each mistake the Registry FAQ quotes.
import { readFileSync } from 'node:fs'

import { buildRegistry } from '../../../packages/cli/src/registry.ts'
import type { Catalog, CatalogItem, Registry } from '../../../packages/cli/src/registry.ts'
import { defaultDirectories } from '../../../packages/cli/src/init.ts'
import { supportedRemix } from '../../../packages/cli/src/project.ts'
import { allowsJsx, findCssImports, findScriptImports } from '../../../packages/cli/src/source.ts'
import { componentsJson, packageImports, shadcnComponentsJson } from './install.ts'
import { repository } from './site.ts'

const fixture = new URL('../../../test/fixtures/registries/installable/', import.meta.url)
const read = (path: string) => readFileSync(new URL(path, fixture), 'utf8')

/** Where the walkthrough serves its build. The tests pass their own free port. */
export const exampleOrigin = 'http://127.0.0.1:4100'

/** The folder URL the build is served at, which its dependency URLs start with. */
export const servedUrl = (origin = exampleOrigin) => `${origin}/r/`

/** The namespace the walkthrough's app maps to the served build. */
export const exampleNamespace = '@acme'

const pick = ({ name, title, kind, source, target }: CatalogItem): CatalogItem => ({
  name,
  title,
  kind,
  source,
  target,
})

const fixtureCatalog = JSON.parse(read('registry/catalog.json')) as Catalog

/** The catalog fields `remixcn build` reads: each item's title, kind, upstream source and file. */
export const exampleCatalog: Catalog = {
  namespace: fixtureCatalog.namespace,
  homepage: fixtureCatalog.homepage,
  entries: fixtureCatalog.entries.map(pick),
  helpers: fixtureCatalog.helpers.map(pick),
}

/** The source registry.json, as the author writes it. */
export const exampleRegistry = JSON.parse(read('registry.json')) as Registry

const json = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`

/** Every file of the registry's folder, by its path there, in the order the page shows them. */
export const sourceFiles: Array<{ path: string; content: string }> = [
  { path: 'registry.json', content: read('registry.json') },
  { path: 'registry/catalog.json', content: json(exampleCatalog) },
  ...[
    'registry/ui/button.tsx',
    'registry/lib/cx.ts',
    'registry/lib/theme.css',
    'LICENSE',
    'THIRD_PARTY_NOTICES.md',
  ].map((path) => ({ path, content: read(path) })),
]

/** The folder's layout, with the serve script beside the registry. */
export const sourceTree = `my-registry/
├── registry.json
├── registry/
│   ├── catalog.json
│   ├── ui/
│   │   └── button.tsx
│   └── lib/
│       ├── cx.ts
│       └── theme.css
├── LICENSE
├── THIRD_PARTY_NOTICES.md
└── serve.mjs`

/** A static server for the build, on Node's built-ins only, as GitHub Pages or any static host would serve it. */
export const serveScript = `import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'

const port = Number(process.env.PORT ?? 4100)

createServer(async (request, response) => {
  let name = /^\\/r\\/([a-z0-9-]+\\.json)$/.exec(new URL(request.url, 'http://localhost').pathname)?.[1]
  try {
    if (!name) throw new Error('Not found')
    let body = await readFile(new URL(\`dist/r/\${name}\`, import.meta.url))
    response.writeHead(200, { 'content-type': 'application/json' }).end(body)
  } catch {
    response.writeHead(404).end()
  }
}).listen(port, '127.0.0.1', () => console.log(\`Serving http://127.0.0.1:\${port}/r/\`))
`

/** The repository a reader clones to run remixcn from source. */
export const cloneUrl = `${repository}.git`

/** The executable's source file, from the clone's root. */
export const sourceExecutable = 'packages/cli/src/bin.ts'

/**
 * remixcn isn't on npm yet, so readers run it from a clone of the
 * repository. The executable uses only Node's built-ins, so the clone needs
 * no install, and Node runs its TypeScript as it is.
 */
export const cliSetup = `git clone ${cloneUrl}
export REMIXCN="$PWD/remixcn/${sourceExecutable}"`

/** How every walkthrough command starts remixcn. */
export const remixcnCommand = 'node "$REMIXCN"'

/** Builds the registry for the folder it's served from. */
export const buildCommand = (origin = exampleOrigin) =>
  `${remixcnCommand} build registry.json --output dist/r --url ${servedUrl(origin)}`

export const serveCommand = 'node serve.mjs'

/** The item names the build prints, in its order. */
export const builtItems = exampleRegistry.items.map((item) => item.name).sort()

/**
 * What the build writes: registry.json and one <name>.json per item, with
 * the Remix version remixcn supports, since the folder has no package.json.
 */
export function builtFiles(origin = exampleOrigin): Map<string, string> {
  let files = new Map(sourceFiles.map((file) => [file.path, file.content]))
  let imports = new Map(
    [...files]
      .filter(([path]) => /\.(tsx?|css)$/.test(path))
      .map(([path, content]) => [
        path,
        path.endsWith('.css') ? findCssImports(content) : findScriptImports(content, { jsx: allowsJsx(path) }),
      ]),
  )
  return buildRegistry(
    { registry: exampleRegistry, catalog: exampleCatalog, files, imports },
    { remix: supportedRemix, url: servedUrl(origin) },
  )
}

const appRegistries = (origin: string) => ({ [exampleNamespace]: `${servedUrl(origin)}{name}.json` })

/** The components.json of an app that installs with remixcn: RemixCN's, with the namespace added. */
export const remixcnConfig = (origin = exampleOrigin) => ({
  ...componentsJson,
  registries: { ...componentsJson.registries, ...appRegistries(origin) },
})

/** The components.json of an app that installs with shadcn's CLI: the Installation guide's, with the namespace added. */
export const shadcnConfig = (origin = exampleOrigin) => ({
  ...shadcnComponentsJson,
  registries: { ...shadcnComponentsJson.registries, ...appRegistries(origin) },
})

/** The #remixcn/ aliases both apps map in package.json. */
export const appImports = packageImports

/** The commands that install Button with its dependencies, by namespace and by URL. */
export const installCommands = (origin = exampleOrigin) => ({
  remixcn: {
    namespaced: `${remixcnCommand} add ${exampleNamespace}/button`,
    url: `${remixcnCommand} add ${servedUrl(origin)}button.json`,
  },
  shadcn: {
    namespaced: `npx shadcn@latest add ${exampleNamespace}/button`,
    url: `npx shadcn@latest add ${servedUrl(origin)}button.json`,
  },
})

const directories: Record<string, string> = {
  '@ui/': defaultDirectories.ui,
  '@lib/': defaultDirectories.lib,
  '@components/': defaultDirectories.components,
}

/** Where a target placeholder lands with the default aliases, such as app/ui/public/lib/cx.ts. */
export function installPath(target: string): string {
  let prefix = Object.keys(directories).find((key) => target.startsWith(key))
  if (!prefix) throw new Error(`No directory for ${target}`)
  return `${directories[prefix]}/${target.slice(prefix.length)}`
}

/** Each file Button brings, by item, with where it lands. */
export const installedFiles = [...exampleRegistry.items]
  .sort((left, right) => (left.name < right.name ? -1 : 1))
  .flatMap((item) =>
    (item.files ?? []).map((file) => ({ item: item.name, source: file.path, path: installPath(file.target!) })),
  )

export const typecheckCommand = 'npx tsc --noEmit'

/** A script that renders Button on the server, with the import each installer leaves. */
export const renderScript = (
  installer: 'remixcn' | 'shadcn',
) => `import { renderToString } from 'remix/component/server'

import { Button } from '${installer === 'remixcn' ? './ui/public/components/ui/button.tsx' : '#remixcn/ui/button.tsx'}'

console.log(await renderToString(<Button label="Save" variant="outline" />))
`

export const renderFile = 'app/render-button.tsx'
export const renderCommand = `node --import remix/node-tsx ${renderFile}`

/** The button the script prints after the style tag of its css(): the helper joined its class names. */
export const renderedButton = '<button type="button" class="button button-outline rmxc-…">Save</button>'

const workspace = JSON.parse(readFileSync(new URL('../../../package.json', import.meta.url), 'utf8')) as {
  devDependencies: Record<string, string>
  engines: { node: string }
}

/** The versions the walkthrough's test runs with. */
export const checkedWith = {
  remix: supportedRemix,
  shadcn: workspace.devDependencies.shadcn!,
  typescript: workspace.devDependencies.typescript!,
  node: workspace.engines.node.replace(/^>=/, ''),
}

/** A mistake in the example registry, what `remixcn build` prints for it, and the fix. */
export interface BuildMistake {
  mistake: string
  says: string
  fix: string
  /** Changes the example's files, by path, into the mistake. */
  edit: (files: Map<string, string>) => void
  /** The served URL the build gets instead of the walkthrough's. */
  url?: string
}

function editItem(name: string, change: (item: Registry['items'][number]) => void) {
  return (files: Map<string, string>) => {
    let registry = JSON.parse(files.get('registry.json')!) as Registry
    change(registry.items.find((item) => item.name === name)!)
    files.set('registry.json', json(registry))
  }
}

/** The build's common refusals, which registry-example.test.ts makes from the example. */
export const buildMistakes: BuildMistake[] = [
  {
    mistake: "A file imports a helper its item doesn't list.",
    says: 'registry.json: button: registry/ui/button.tsx imports #remixcn/lib/cx.ts from cx, so it must list @remixcn/cx in registryDependencies',
    fix: "Add the helper's item to registryDependencies.",
    edit: editItem('button', (item) => (item.registryDependencies = ['@remixcn/theme'])),
  },
  {
    mistake: 'A dependency without its namespace.',
    says: 'registry.json: button: depends on "cx", but registryDependencies name @remixcn items; a bare name installs shadcn/ui\'s React component',
    fix: 'Write @remixcn/cx.',
    edit: editItem('button', (item) => (item.registryDependencies = ['cx', '@remixcn/theme'])),
  },
  {
    mistake: 'An npm import in source.',
    says: 'registry.json: button: registry/ui/button.tsx: "clsx": browser-reachable source imports only remix/component and #remixcn/ui/, #remixcn/lib/ or #remixcn/components/ files',
    fix: 'Ship the code as a helper item and import it through #remixcn/lib/.',
    edit: (files) =>
      files.set(
        'registry/ui/button.tsx',
        files.get('registry/ui/button.tsx')!.replace("from '#remixcn/lib/cx.ts'", "from 'clsx'"),
      ),
  },
  {
    mistake: 'An npm package in dependencies.',
    says: 'registry.json: button: dependencies must stay empty: the app supplies remix and items add no npm packages (clsx)',
    fix: 'Remove it. The app supplies remix, and items add nothing else.',
    edit: editItem('button', (item) => (item.dependencies = ['clsx'])),
  },
  {
    mistake: "A target that doesn't match the file's folder.",
    says: 'registry.json: button: registry/ui/button.tsx installs to @ui/button.tsx',
    fix: 'Use the target the build names.',
    edit: editItem('button', (item) => (item.files![0]!.target = '@components/button.tsx')),
  },
  {
    mistake: 'An item without a catalog entry.',
    says: 'registry.json: cx: not in registry/catalog.json',
    fix: 'Add it to entries or helpers in registry/catalog.json, with its title, kind, source and target.',
    edit: (files) => {
      let catalog = JSON.parse(files.get('registry/catalog.json')!) as Catalog
      catalog.helpers = catalog.helpers.filter((helper) => helper.name !== 'cx')
      files.set('registry/catalog.json', json(catalog))
    },
  },
  {
    mistake: 'An item that reaches no license texts.',
    says: 'registry.json: cx: installs no license texts: list @remixcn/licenses in registryDependencies, directly or through a dependency',
    fix: 'List @remixcn/licenses, or an item that lists it.',
    edit: editItem('cx', (item) => delete item.registryDependencies),
  },
  {
    mistake: 'A served URL without its closing slash.',
    says: `The registry URL ${servedUrl().slice(0, -1)} must name the folder the build is served from, ending in a slash`,
    fix: 'End --url with a slash.',
    edit: () => {},
    url: servedUrl().slice(0, -1),
  },
]
