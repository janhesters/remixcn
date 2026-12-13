// The registry build with every check the pinned development tools add to the
// one `remixcn build` runs: it reads the manifest registry/manifest.json and
// registry/items/ assemble (#1275), TypeScript reads the imports, and shadcn's
// schema checks each item file, the manifest and every file written. `bun run
// build:registry` and the site build both build the registry with it, so the
// registry the site ships is the checked one, and the Pages workflow deploys
// it without a second build for a commit that has this module (#943).
import { readFileSync } from 'node:fs'

import { registryItemSchema, registrySchema } from 'shadcn/schema'

import { buildRegistryFolder } from '../packages/cli/src/build.ts'
import { readRegistryManifest } from './registry-manifest.ts'
import { readScriptImports } from './typescript.ts'

/** Lists the schema problems of `value`, as shadcn's own CLI would find them. */
function schemaProblems(schema: typeof registrySchema | typeof registryItemSchema, value: unknown) {
  let result = schema.safeParse(value)
  if (result.success) return []

  return result.error.issues.map(
    (issue) =>
      `does not match shadcn's ${schema === registrySchema ? 'registry' : 'registry-item'} schema at ${issue.path.join('.') || 'the root'}: ${issue.message}`,
  )
}

function checkSchema(file: string, schema: typeof registrySchema | typeof registryItemSchema, value: unknown) {
  return schemaProblems(schema, value).map((problem) => `${file} ${problem}`)
}

export interface CheckedRegistryOptions {
  /** The workspace whose registry/ it builds: its items in registry/items/, or a root registry.json. */
  root: string
  /** The folder it writes, which it replaces only when every check passed. */
  out: string
  /** Where the folder is served, by default r/ under the registry's homepage. */
  url?: string
}

/**
 * Checks the registry and writes `out`, as `buildRegistryFolder()` does, with
 * the workspace's pinned remix version, TypeScript's reading of the imports,
 * and shadcn's schema on its input and output. Returns the item names, or
 * throws a CliError with every problem and writes nothing.
 */
export function buildCheckedRegistry({ root, out, url }: CheckedRegistryOptions): string[] {
  let workspace = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  return buildRegistryFolder({
    root,
    out,
    remix: workspace.devDependencies.remix,
    url,
    readScriptImports: (directory, files) =>
      readScriptImports(
        directory,
        [...files.keys()].filter((path) => /\.tsx?$/.test(path)),
      ),
    readInput: (directory) =>
      readRegistryManifest(directory, {
        checkHeader: (header) => schemaProblems(registrySchema, { ...header, items: [] }),
        checkItem: (item) => schemaProblems(registryItemSchema, item),
      }),
    checkInput: (registry, label) => checkSchema(label, registrySchema, registry),
    checkOutput: (output) =>
      [...output].flatMap(([name, text]) =>
        checkSchema(name, name === 'registry.json' ? registrySchema : registryItemSchema, JSON.parse(text)),
      ),
  })
}
