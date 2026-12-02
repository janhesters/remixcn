// Picks the cached Ubuntu packages CI hands to APT (#219). APT takes a package
// already in its archive folder by its file name and size alone, and GitHub
// doesn't sign its caches, so CI copies a cached package there only when its
// SHA-256 matches the one Ubuntu's signed index lists for the package, version
// and architecture its file name gives, the name APT itself would save it as.
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { lstatSync, readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

export interface ArchiveName {
  name: string
  version: string
  architecture: string
}

/**
 * Reads APT's own name for a downloaded package, `<name>_<version>_<arch>.deb`,
 * where the version writes its epoch's colon as `%3a`. Any other name is
 * refused, so a cached file can't pass for another package.
 */
export function parseArchiveName(file: string): ArchiveName | undefined {
  let match = /^([a-z0-9][a-z0-9+.-]*)_((?:[A-Za-z0-9.+~-]|%3a)+)_([a-z0-9-]+)\.deb$/.exec(file)
  if (!match) return undefined
  return { name: match[1]!, version: match[2]!.replaceAll('%3a', ':'), architecture: match[3]! }
}

function key({ name, version, architecture }: ArchiveName) {
  return `${name} ${version} ${architecture}`
}

/** The SHA-256 of each package, version and architecture in `apt-cache show` output. */
export function parseIndex(text: string): Map<string, Set<string>> {
  let index = new Map<string, Set<string>>()
  for (let stanza of text.split(/\n\s*\n/)) {
    let field = (label: string) => new RegExp(`^${label}: (.+)$`, 'm').exec(stanza)?.[1]?.trim()
    let [name, version, architecture, sha256] = [
      field('Package'),
      field('Version'),
      field('Architecture'),
      field('SHA256'),
    ]
    if (!name || !version || !architecture || !sha256) continue
    let entry = key({ name, version, architecture })
    index.set(entry, (index.get(entry) ?? new Set()).add(sha256.toLowerCase()))
  }
  return index
}

export interface CachedArchive {
  file: string
  sha256: string
}

/** Sorts cached packages into the ones the index vouches for and the ones it doesn't, with why. */
export function verifyArchives(archives: CachedArchive[], index: Map<string, Set<string>>) {
  let verified: string[] = []
  let refused: Array<{ file: string; reason: string }> = []
  for (let { file, sha256 } of archives) {
    let parsed = parseArchiveName(file)
    if (!parsed) refused.push({ file, reason: "isn't named as APT names a package" })
    else if (!index.has(key(parsed))) refused.push({ file, reason: "isn't in Ubuntu's index" })
    else if (!index.get(key(parsed))!.has(sha256)) refused.push({ file, reason: "doesn't match Ubuntu's index" })
    else verified.push(file)
  }
  return { verified, refused }
}

/**
 * Prints the path of each package in the folder that Ubuntu's index vouches
 * for, one per line, and says on stderr which ones it refused and why. It reads
 * the index APT's last update authenticated, so run `apt-get update` first.
 */
function main(folder: string) {
  // A link or anything else that isn't a plain file stays out, so the copy can't reach another file.
  let files = readdirSync(folder).filter((file) => file.endsWith('.deb') && lstatSync(join(folder, file)).isFile())
  let names = files.map(parseArchiveName).filter((name) => name !== undefined)
  let show = names.length
    ? spawnSync('apt-cache', ['show', ...names.map(({ name, version }) => `${name}=${version}`)], {
        encoding: 'utf8',
        maxBuffer: 64 * 1024 * 1024,
      }).stdout
    : ''
  let archives = files.map((file) => ({
    file,
    sha256: createHash('sha256')
      .update(readFileSync(join(folder, file)))
      .digest('hex'),
  }))
  let { verified, refused } = verifyArchives(archives, parseIndex(show ?? ''))
  for (let file of verified) process.stdout.write(`${resolve(folder, file)}\n`)
  for (let { file, reason } of refused) process.stderr.write(`Skipped ${file}: it ${reason}.\n`)
  process.stderr.write(`${verified.length} of ${files.length} cached packages match Ubuntu's signed index.\n`)
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  if (process.argv.length !== 3) {
    process.stderr.write('Usage: node scripts/apt-archives.ts <folder>\n')
    process.exitCode = 2
  } else main(process.argv[2]!)
}
