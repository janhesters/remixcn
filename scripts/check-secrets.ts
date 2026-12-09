// Checks files for credentials before they reach the public repository or a CI artifact.
// Usage: node scripts/check-secrets.ts                        (the files git tracks or would add)
//        node scripts/check-secrets.ts <dir> ...              (every file in each folder, such as CI diagnostics)
//        node scripts/check-secrets.ts --stage <new> <dir>    (also copies the files it passed into a new folder, for CI to upload)
import { execFileSync } from 'node:child_process'
import { type Dirent, lstatSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from 'node:path'

import { exactUtf8, findSecrets, isSecretFile, showName, showPath, splitGitPaths } from './secrets.ts'
import { readTrace, scanTrace } from './trace-scan.ts'

/** How long the check reads traces in all, so a CI job keeps time to upload what passed. */
const traceSeconds = 90

/**
 * Lists a folder's regular files, and refuses every entry the check can't read
 * as one: a link, which an upload follows to what it names, also outside the
 * folder, and anything else that isn't a file or a folder. A folder it can't
 * open or list, also one inside it, ends the check before anything is staged.
 */
function readFolder(directory: string): { files: string[]; refused: string[] } {
  let name = folderName(directory)
  let listed: Dirent[]
  try {
    let root = lstatSync(directory)
    if (root.isSymbolicLink()) return { files: [], refused: [`${name}: is a link, not a folder`] }
    if (!root.isDirectory()) return { files: [], refused: [`${name}: is not a folder`] }
    listed = listTree(directory)
  } catch (error) {
    let upload = stage === undefined ? '' : ', so nothing is staged or uploaded'
    fail(`${inputName(directory)}: can't be opened or listed (${errorCode(error)})${upload}`)
  }

  let files: string[] = []
  let refused: string[] = []
  let entries = 0
  for (let entry of listed) {
    entries += 1
    let path = join(entry.parentPath, entry.name)
    let show = () => showName(Buffer.from(relative(process.cwd(), path)), `entry ${entries} in ${name}`)
    if (entry.isFile()) files.push(path)
    else if (entry.isSymbolicLink()) refused.push(`${show()}: is a link, not a regular file`)
    else if (!entry.isDirectory()) refused.push(`${show()}: is not a regular file`)
  }
  return { files, refused }
}

/**
 * Every entry under a folder, each folder's own entries before those of the
 * folders inside it. It descends only into an entry the listing names as a
 * folder, never through a link, which Node's recursive listing follows.
 */
function listTree(directory: string): Dirent[] {
  let listed: Dirent[] = []
  let folders = [directory]
  for (let next = 0; next < folders.length; next += 1) {
    for (let entry of readdirSync(folders[next]!, { withFileTypes: true })) {
      listed.push(entry)
      if (entry.isDirectory()) folders.push(join(entry.parentPath, entry.name))
    }
  }
  return listed
}

/**
 * How a folder that failed reads in the log: only its own name, escaped, or a
 * fixed label when it has none or its name looks like a credential, so the
 * runner's private parent folders never show.
 */
function inputName(directory: string): string {
  let place = 'the folder to check'
  let name = basename(directory)
  return name === '' || name === '.' || name === '..' ? place : showName(Buffer.from(name), place)
}

/** The file system errors a failure may name; any other reads as a fixed fallback, never the exception's own text. */
const knownCodes = new Set([
  'EACCES',
  'EBADF',
  'EBUSY',
  'EIO',
  'ELOOP',
  'EMFILE',
  'ENAMETOOLONG',
  'ENFILE',
  'ENOENT',
  'ENOMEM',
  'ENOTDIR',
  'EPERM',
  'ESTALE',
])

function errorCode(error: unknown): string {
  let code = (error as NodeJS.ErrnoException | undefined)?.code
  return typeof code === 'string' && knownCodes.has(code) ? code : 'an unknown error'
}

/** How a folder to check reads in the log: escaped, or by its place when its name looks like a credential. */
function folderName(directory: string, place = 'the folder to check'): string {
  return showName(Buffer.from(relative(process.cwd(), directory) || directory), place)
}

/**
 * A file to check: how its name reads in the log, the name its filename rules
 * read, and the path that opens it. The log's name is made only for a problem
 * the check reports, so a clean scan of many files formats none.
 */
type Listed = { show: () => string; rules: string; path: string | Buffer | undefined; inFolder?: string }

/**
 * A Playwright trace: any file in the diagnostics' `traces/` tree, whatever its
 * name, is read as a ZIP archive whose entries are checked too, so a name can't
 * take a file past that check. One that isn't a ZIP stays out of the upload.
 */
function isTrace(inFolder: string | undefined): boolean {
  return inFolder !== undefined && inFolder.split(sep)[0] === 'traces'
}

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

type Problem = { kind: 'credential' | 'missing' | 'unreadable' | 'unstaged'; message: string }

const fileRule = 'environment, key and certificate files must not be committed or uploaded'

/** A file's problems, and the bytes the check read, which are the bytes it stages. */
type Checked = { problems: Problem[]; bytes?: Buffer }

function check(file: Listed): Checked {
  if (isSecretFile(file.rules)) {
    return { problems: [{ kind: 'credential', message: `${file.show()}: ${fileRule}` }] }
  }
  if (file.path === undefined) {
    return {
      problems: [
        { kind: 'unreadable', message: `${file.show()}: git names it with bytes this system can't open as a path` },
      ],
    }
  }

  let bytes: Buffer
  try {
    bytes = readFileSync(file.path)
  } catch (error) {
    let code = (error as NodeJS.ErrnoException).code ?? 'an unknown error'
    if (code === 'ENOENT' || code === 'ENOTDIR') {
      return { problems: [{ kind: 'missing', message: `${file.show()}: is listed, but missing from disk` }] }
    }
    return { problems: [{ kind: 'unreadable', message: `${file.show()}: can't be read (${code})` }] }
  }

  // Every file is read, binary or not. Latin-1 keeps each byte as one
  // character, so NUL bytes and invalid UTF-8 can't hide a token.
  let problems = findSecrets(bytes.toString('latin1')).map(({ kind, line }): Problem => ({
    kind: 'credential',
    message: `${file.show()}:${line}: looks like ${kind}`,
  }))
  return { problems, bytes }
}

/**
 * Checks a trace as a file, read in chunks, then each of its entries. A trace
 * the check can't read or finish comes back with the reason, and without bytes
 * to stage; a credential it found before then still counts. The bytes it
 * stages are the ones both checks read.
 */
async function checkTrace(file: Listed, signal: AbortSignal): Promise<Checked & { unchecked?: string }> {
  if (isSecretFile(file.rules)) {
    return { problems: [{ kind: 'credential', message: `${file.show()}: ${fileRule}` }] }
  }
  if (file.path === undefined) return { problems: [], unchecked: "it can't be read" }

  let read: ReturnType<typeof readTrace>
  try {
    read = readTrace(file.path)
  } catch (error) {
    let code = (error as NodeJS.ErrnoException).code
    if (code === 'ENOENT' || code === 'ENOTDIR') {
      return { problems: [{ kind: 'missing', message: `${file.show()}: is listed, but missing from disk` }] }
    }
    return { problems: [], unchecked: "it can't be read" }
  }
  let problems: Problem[] = read.finding
    ? [{ kind: 'credential', message: `${file.show()}:${read.finding.line}: looks like ${read.finding.kind}` }]
    : []
  if ('unchecked' in read) return { problems, unchecked: read.unchecked }

  let { findings, unchecked } = await scanTrace(read.bytes, { signal })
  problems.push(
    ...findings.map(({ entry, kind, line }): Problem => ({
      kind: 'credential',
      message: `${file.show()}: ${entry}${line === undefined ? `: ${fileRule}` : `:${line}: looks like ${kind}`}`,
    })),
  )
  return unchecked ? { problems, unchecked } : { problems, bytes: read.bytes }
}

/** Says a trace stays out, in the log and, in GitHub Actions, as a warning on the run. */
function warn(message: string) {
  process.stderr.write(`! ${message}\n`)
  if (process.env.GITHUB_ACTIONS === 'true') {
    let escaped = message.replaceAll('%', '%25').replaceAll('\r', '%0D').replaceAll('\n', '%0A')
    process.stdout.write(`::warning::${escaped}\n`)
  }
}

function fail(message: string): never {
  process.stderr.write(`✗ ${message}\n`)
  process.exit(1)
}

let args = process.argv.slice(2)
let stage: string | undefined
if (args[0] === '--stage') {
  stage = args[1]
  args = args.slice(2)
  if (stage === undefined || args.length !== 1) fail('--stage takes a new folder and the one folder to check')
}
let directories = args
if (stage !== undefined) {
  let inside = relative(resolve(directories[0]!), resolve(stage))
  if (inside !== '..' && !inside.startsWith(`..${sep}`) && !isAbsolute(inside))
    fail(
      `${folderName(stage, 'the staging folder')}: the staging folder must be outside ${folderName(directories[0]!)}`,
    )
}

let folders = directories.map((directory) => ({ directory, ...readFolder(directory) }))
if (stage !== undefined) {
  try {
    mkdirSync(stage)
  } catch (error) {
    let code = (error as NodeJS.ErrnoException).code ?? 'an unknown error'
    fail(
      `${folderName(stage, 'the staging folder')}: can't be made as a new folder (${code}), so nothing earlier can join the upload`,
    )
  }
}

let refused = folders.flatMap((folder) => folder.refused)
let files: Listed[] =
  directories.length > 0
    ? folders.flatMap(({ directory, files }) =>
        files.map((file, index) => ({
          show: () =>
            showName(Buffer.from(relative(process.cwd(), file)), `file ${index + 1} in ${folderName(directory)}`),
          rules: file,
          path: file,
          inFolder: relative(directory, file),
        })),
      )
    : splitGitPaths(
        execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], {
          maxBuffer: 256 * 1024 * 1024,
        }),
      ).map(gitFile)

let problems: Problem[] = []
let omitted = 0
let traceTime = AbortSignal.timeout(traceSeconds * 1000)
for (let file of files) {
  let checked = isTrace(file.inFolder) ? await checkTrace(file, traceTime) : check(file)
  problems.push(...checked.problems)
  if ('unchecked' in checked && checked.unchecked) {
    omitted += 1
    warn(
      `${file.show()}: can't be checked, since ${checked.unchecked}${stage === undefined ? '' : ', so it stays out of the upload'}`,
    )
  }
  if (stage === undefined || !checked.bytes || checked.problems.length > 0) continue
  // The staged copy is the bytes the check read, never the file read again.
  let target = join(stage, file.inFolder!)
  try {
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, checked.bytes, { flag: 'wx' })
  } catch (error) {
    let code = (error as NodeJS.ErrnoException).code ?? 'an unknown error'
    problems.push({ kind: 'unstaged', message: `${file.show()}: can't be staged (${code})` })
  }
}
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
  if (stage !== undefined) {
    rmSync(stage, { recursive: true, force: true })
    process.stderr.write(`\nNothing is staged in ${folderName(stage, 'the staging folder')}, so nothing is uploaded.\n`)
  }
  process.exitCode = 1
} else {
  let scope =
    directories.length > 0
      ? `files in ${directories.map((directory) => folderName(directory)).join(', ')}`
      : 'repository files'
  let staged = stage === undefined ? '' : `, staged in ${folderName(stage, 'the staging folder')}`
  process.stdout.write(`✓ ${files.length - omitted} ${scope} hold no credentials${staged}\n`)
}
