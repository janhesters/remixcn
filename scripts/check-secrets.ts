// Checks files for credentials before they reach the public repository or a CI artifact.
// Usage: node scripts/check-secrets.ts            (the files git tracks or would add)
//        node scripts/check-secrets.ts <dir> ...  (every file in each folder, such as CI diagnostics)
import { execFileSync } from 'node:child_process'
import { existsSync, lstatSync, readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'

import { findSecrets, isSecretFile } from './secrets.ts'

/**
 * Lists a folder's regular files, and refuses every entry the check can't read
 * as one: a link, which an upload follows to what it names, also outside the
 * folder, and anything else that isn't a file or a folder.
 */
function readFolder(directory: string): { files: string[]; refused: string[] } {
  let name = relative(process.cwd(), directory) || directory
  let root = lstatSync(directory)
  if (root.isSymbolicLink()) return { files: [], refused: [`${name}: is a link, not a folder`] }
  if (!root.isDirectory()) return { files: [], refused: [`${name}: is not a folder`] }

  let files: string[] = []
  let refused: string[] = []
  for (let entry of readdirSync(directory, { recursive: true, withFileTypes: true })) {
    let path = join(entry.parentPath, entry.name)
    if (entry.isFile()) files.push(path)
    else if (entry.isSymbolicLink()) refused.push(`${relative(process.cwd(), path)}: is a link, not a regular file`)
    else if (!entry.isDirectory()) refused.push(`${relative(process.cwd(), path)}: is not a regular file`)
  }
  return { files, refused }
}

let directories = process.argv.slice(2)
let folders = directories.map(readFolder)
let refused = folders.flatMap((folder) => folder.refused)
let files =
  directories.length > 0
    ? folders.flatMap((folder) => folder.files)
    : execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], {
        encoding: 'utf8',
        maxBuffer: 256 * 1024 * 1024,
      })
        .split('\0')
        .filter((file) => file !== '' && existsSync(file))

let credentials = files.flatMap((file) => {
  let name = directories.length > 0 ? relative(process.cwd(), file) : file
  if (isSecretFile(file)) return [`${name}: environment, key and certificate files must not be committed or uploaded`]

  // Every file is read, binary or not. Latin-1 keeps each byte as one
  // character, so NUL bytes and invalid UTF-8 can't hide a token.
  let content = readFileSync(file, 'latin1')

  return findSecrets(content).map(({ kind, line }) => `${name}:${line}: looks like ${kind}`)
})

if (refused.length > 0 || credentials.length > 0) {
  for (let problem of [...refused, ...credentials]) process.stderr.write(`✗ ${problem}\n`)
  if (refused.length > 0) {
    process.stderr.write('\nA folder to upload holds only files and folders, so nothing in it leads past this check.\n')
  }
  if (credentials.length > 0) {
    process.stderr.write('\nRemove the credential and use invented data. Revoke it if it was real.\n')
  }
  process.exitCode = 1
} else {
  let scope = directories.length > 0 ? `files in ${directories.join(', ')}` : 'repository files'
  process.stdout.write(`✓ ${files.length} ${scope} hold no credentials\n`)
}
