// The rules of a release build (#39): what the npm tarball and the site may
// hold, the package.json the tarball ships, and the manifest that records the
// release's source, checksums, coverage and notices. scripts/release.ts runs
// the build and checks it with these.
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

import { isSecretFile } from './secrets.ts'

const checkSecrets = fileURLToPath(new URL('check-secrets.ts', import.meta.url))

export interface PackageManifest {
  name: string
  version: string
  private?: boolean
  scripts?: Record<string, string>
  devDependencies?: Record<string, string>
  [key: string]: unknown
}

/**
 * The package.json the tarball ships: the workspace's, without `private`,
 * which keeps the workspace from an accidental `npm publish`, and without the
 * build script and development dependencies, which an installed package never
 * runs. So the verified tarball is exactly what Jan publishes.
 */
export function releasePackageJson(pkg: PackageManifest): PackageManifest {
  let { private: _private, scripts: _scripts, devDependencies: _devDependencies, ...published } = pkg
  return published
}

/** Problems with a version Jan would publish: it must be a plain semver release above 0.0.0. */
export function checkReleaseVersion(version: string): string[] {
  if (!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[0-9A-Za-z.-]+)?$/.test(version)) {
    return [`version ${JSON.stringify(version)} isn't a semver version, such as 0.1.0`]
  }
  if (version === '0.0.0') return ['version 0.0.0 is the unreleased placeholder: set the version to release']
  return []
}

/**
 * Checks the staged package's files, the ones npm packs, with the credential
 * check. The check reads a .tgz only as its compressed bytes, so a scan of the
 * release folder alone never sees what the tarball unpacks to (#437).
 */
export function checkPackageCredentials(staging: string): string[] {
  let result = spawnSync(process.execPath, [checkSecrets, staging], { encoding: 'utf8' })
  if (result.status === 0) return []
  let problems = result.stderr
    .split('\n')
    .filter((line) => line.startsWith('✗ '))
    .map((line) => `the package's files: ${line.slice(2)}`)
  return problems.length > 0 ? problems : [`the credential check of the package's files exited with ${result.status}`]
}

/** What the tarball holds: package.json, README.md, the license texts, the schema, and one compiled module per source module. */
export function expectedPackedFiles(modules: string[]): string[] {
  return [
    'LICENSE',
    'README.md',
    'THIRD_PARTY_NOTICES.md',
    'components.schema.json',
    'package.json',
    ...modules.map((module) => `dist/${module.replace(/\.ts$/, '.js')}`),
  ].sort()
}

/** Compares the tarball's files with the ones it should hold, both ways. */
export function checkPackedFiles(files: string[], modules: string[]): string[] {
  let expected = expectedPackedFiles(modules)
  return [
    ...expected.filter((file) => !files.includes(file)).map((file) => `the tarball misses ${file}`),
    ...files
      .filter((file) => !expected.includes(file))
      .map((file) => `the tarball holds ${file}, which it shouldn't ship`),
  ]
}

/** Files every site build has: the home page, a nested route, the not-found page, the registry, the schema and the crawler files. */
export const requiredSiteFiles = [
  '.nojekyll',
  '404.html',
  'index.html',
  'docs/components/button/index.html',
  'llms.txt',
  'r/registry.json',
  'r/button.json',
  'r/licenses.json',
  'schema/components.json',
  'sitemap.xml',
]

/**
 * Checks a site build's file list: the files it needs, and nothing a release
 * mustn't publish: tests, TypeScript a static host would serve with the wrong
 * type, source maps, dotfiles other than .nojekyll, environment files and keys.
 */
export function checkSiteFiles(files: string[]): string[] {
  let problems = requiredSiteFiles.filter((file) => !files.includes(file)).map((file) => `the site misses ${file}`)
  for (let file of files) {
    let name = file.slice(file.lastIndexOf('/') + 1)
    if (/\.test\./.test(name)) problems.push(`the site holds a test, ${file}`)
    else if (/\.(?:m|c)?tsx?$/.test(name)) problems.push(`the site holds TypeScript, ${file}`)
    else if (name.endsWith('.map')) problems.push(`the site holds a source map, ${file}`)
    else if (isSecretFile(file)) problems.push(`the site holds an environment, key or certificate file, ${file}`)
    else if (file.split('/').some((part) => part.startsWith('.')) && file !== '.nojekyll') {
      problems.push(`the site holds a hidden file, ${file}`)
    }
  }
  return problems
}

/** What the site and the executable name as their addresses, which must all start at the homepage. */
export interface ReleaseUrls {
  homepage: string
  packageHomepage: string
  registryHomepage: string
  catalogHomepage: string
  defaultRegistryUrl: string
  schemaUrl: string
  schemaId: string
  sitemapUrls: string[]
  canonicalUrls: string[]
}

/** Checks that the site, the registry, the schema and the executable's defaults agree on one origin and path. */
export function checkReleaseUrls(urls: ReleaseUrls): string[] {
  let { homepage } = urls
  let problems: string[] = []
  for (let [name, value] of [
    ['packages/cli/package.json homepage', urls.packageHomepage],
    ['registry.json homepage', urls.registryHomepage],
    ['registry/catalog.json homepage', urls.catalogHomepage],
  ] as const) {
    if (value !== homepage) problems.push(`${name} is ${value}, not ${homepage}`)
  }
  if (urls.defaultRegistryUrl !== `${homepage}r/{name}.json`) {
    problems.push(`the executable's default registry is ${urls.defaultRegistryUrl}, not ${homepage}r/{name}.json`)
  }
  if (urls.schemaUrl !== `${homepage}schema/components.json`) {
    problems.push(`the executable's schema URL is ${urls.schemaUrl}, not ${homepage}schema/components.json`)
  }
  if (urls.schemaId !== urls.schemaUrl) problems.push(`the schema's $id is ${urls.schemaId}, not ${urls.schemaUrl}`)
  if (urls.sitemapUrls.length === 0) problems.push('the sitemap lists no page')
  if (urls.canonicalUrls.length === 0) problems.push('the site has no canonical link')
  for (let url of [...urls.sitemapUrls, ...urls.canonicalUrls]) {
    if (!url.startsWith(homepage)) problems.push(`${url} isn't under ${homepage}`)
  }
  return problems
}

/** Reads every `<loc>` of a sitemap. */
export function readSitemapUrls(sitemap: string): string[] {
  return [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]!)
}

/** Reads a page's canonical link. */
export function readCanonicalUrl(html: string): string | undefined {
  return /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1]
}

/** Counts items by their registry type, such as registry:ui, in a stable key order. */
export function countByType(items: Array<{ type: string }>): Record<string, number> {
  let counts: Record<string, number> = {}
  for (let { type } of items) counts[type] = (counts[type] ?? 0) + 1
  return Object.fromEntries(Object.entries(counts).sort(([a], [b]) => a.localeCompare(b)))
}
