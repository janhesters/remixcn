// Checks files for credentials before they reach the public repository or a CI artifact.
// Usage: node scripts/check-secrets.ts            (the files git tracks or would add)
//        node scripts/check-secrets.ts <dir> ...  (every file in each folder, such as CI diagnostics)
import { execFileSync } from 'node:child_process'
import { lstatSync, readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'

import { exactUtf8, findSecrets, isSecretFile, showPath, splitGitPaths } from './secrets.ts'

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

/**
 * A file to check: how its name reads in the log, the name its filename rules
 * read, and the path that opens it. The log's name is made only for a problem
 * the check reports, so a clean scan of many files formats none.
 */
type Listed = { show: () => string; rules: string; path: string | Buffer | undefined }

/**
 * Takes a path from git as the bytes it named. Most systems open those bytes
 * themselves; Windows takes only text, so it gets the path only when the bytes
 * are UTF-8 and the text names exactly them.
 */
function gitFile(bytes: Buffer): Listed {
  let path = process.platform === 'win32' ? exactUtf8(bytes) : bytes
  // Latin-1 keeps each byte as one character, so the filename rules see every byte git named.
  return { show: () => showPath(bytes), rules: bytes.toString('latin1'), path }
}

type Problem = { kind: 'credential' | 'missing' | 'unreadable'; message: string }

function check(file: Listed): Problem[] {
  if (isSecretFile(file.rules)) {
    return [
      {
        kind: 'credential',
        message: `${file.show()}: environment, key and certificate files must not be committed or uploaded`,
      },
    ]
  }
  if (file.path === undefined) {
    return [{ kind: 'unreadable', message: `${file.show()}: git names it with bytes this system can't open as a path` }]
  }

  // Every file is read, binary or not. Latin-1 keeps each byte as one
  // character, so NUL bytes and invalid UTF-8 can't hide a token.
  let content: string
  try {
    content = readFileSync(file.path, 'latin1')
  } catch (error) {
    let code = (error as NodeJS.ErrnoException).code ?? 'an unknown error'
    if (code === 'ENOENT' || code === 'ENOTDIR') {
      return [{ kind: 'missing', message: `${file.show()}: is listed, but missing from disk` }]
    }
    return [{ kind: 'unreadable', message: `${file.show()}: can't be read (${code})` }]
  }

  return findSecrets(content).map(({ kind, line }) => ({
    kind: 'credential',
    message: `${file.show()}:${line}: looks like ${kind}`,
  }))
}

let directories = process.argv.slice(2)
let folders = directories.map(readFolder)
let refused = folders.flatMap((folder) => folder.refused)
let files: Listed[] =
  directories.length > 0
    ? folders.flatMap((folder) =>
        folder.files.map((file) => ({ show: () => relative(process.cwd(), file), rules: file, path: file })),
      )
    : splitGitPaths(
        execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], {
          maxBuffer: 256 * 1024 * 1024,
        }),
      ).map(gitFile)

let problems = files.flatMap(check)
let has = (kind: Problem['kind']) => problems.some((problem) => problem.kind === kind)

if (refused.length > 0 || problems.length > 0) {
  for (let problem of [...refused, ...problems.map(({ message }) => message)]) process.stderr.write(`✗ ${problem}\n`)
  if (refused.length > 0) {
    process.stderr.write('\nA folder to upload holds only files and folders, so nothing in it leads past this check.\n')
  }
  if (has('missing')) {
    process.stderr.write(
      '\nThe check reads every file git lists. Restore a file you deleted by mistake with `git restore`, or stage a removal you meant with `git rm`.\n',
    )
  }
  if (has('unreadable')) {
    process.stderr.write(
      '\nThe check reads every file it lists. Make each one readable, or remove it, and run it again.\n',
    )
  }
  if (has('credential')) {
    process.stderr.write('\nRemove the credential and use invented data. Revoke it if it was real.\n')
  }
  process.exitCode = 1
} else {
  let scope = directories.length > 0 ? `files in ${directories.join(', ')}` : 'repository files'
  process.stdout.write(`✓ ${files.length} ${scope} hold no credentials\n`)
}
