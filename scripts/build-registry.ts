// Builds the shadcn-format registry the remixcn CLI, MCP clients and the site
// serve: <out>/registry.json, the index, and <out>/<name>.json for each item.
// It checks everything first, so a failed build writes nothing. It runs the
// build `remixcn build` runs, with the checks scripts/registry-checks.ts adds:
// TypeScript reads the imports, and shadcn's schema checks input and output.
// Usage: node scripts/build-registry.ts [workspace directory] [--out directory] [--url served URL]
// --url names where the folder is served, by default r/ under the registry's
// homepage; each item names its dependencies by their URLs under it.
import { join, relative, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { CliError } from '../packages/cli/src/errors.ts'
import { buildCheckedRegistry } from './registry-checks.ts'

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { out: { type: 'string' }, url: { type: 'string' } },
})
const root = resolve(positionals[0] ?? '.')
const out = resolve(values.out ?? join(root, 'dist/r'))

let names: string[]

try {
  names = buildCheckedRegistry({ root, out, url: values.url })
} catch (error) {
  if (!(error instanceof CliError)) throw error
  for (let problem of error.details) process.stderr.write(`✗ ${problem}\n`)
  process.stderr.write(`\n${error.message} AGENTS.md describes the registry contracts.\n`)
  process.exit(1)
}

let shown = relative(process.cwd(), out)
process.stdout.write(`✓ Built ${names.length} ${names.length === 1 ? 'item' : 'items'}: ${names.join(', ')}\n`)
process.stdout.write(`✓ ${shown.startsWith('..') ? out : shown} holds registry.json and one <name>.json per item\n`)
