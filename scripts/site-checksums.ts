// Lists the SHA-256 of every file in a site build, in the format and order the
// Pages workflow's own checksum step writes (#39), so a release build's
// site.SHA256SUMS compares with a deployed build of the same commit.
// test/pages-workflow.test.ts runs that step and checks both agree.
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

export function sha256(content: Uint8Array | string): string {
  return createHash('sha256').update(content).digest('hex')
}

/** Every file under `directory`, as a path with forward slashes, in byte order, as `LC_ALL=C sort` lists them. */
export function listFiles(directory: string): string[] {
  return readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(directory, join(entry.parentPath, entry.name)).split(sep).join('/'))
    .sort((a, b) => Buffer.compare(Buffer.from(a), Buffer.from(b)))
}

/** The checksum list in `sha256sum`'s format, one `<hash>  <path>` line per file, so `sha256sum -c` checks it. */
export function checksumList(directory: string): string {
  return listFiles(directory)
    .map((file) => `${sha256(readFileSync(join(directory, file)))}  ${file}\n`)
    .join('')
}
