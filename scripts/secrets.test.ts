import { spawnSync } from 'node:child_process'
import {
  appendFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  readlinkSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { crc32 } from 'node:zlib'
import { fileURLToPath, pathToFileURL } from 'node:url'

import { Uint8ArrayReader, Uint8ArrayWriter, ZipWriter } from '@zip.js/zip.js'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { createSecretScanner, exactUtf8, findSecrets, isSecretFile, showPath } from './secrets.ts'
import type { SecretFinding } from './secrets.ts'
import { readTrace, traceChunkBytes, traceLimits } from './trace-scan.ts'
import type { TraceLimits } from './trace-scan.ts'

const root = fileURLToPath(new URL('..', import.meta.url))

// The examples are assembled at runtime, so this file holds no credential-shaped text itself.
const examples = {
  'a private key': ['-----BEGIN OPENSSH ', 'PRIVATE KEY-----'].join(''),
  'a GitHub token': `ghp_${'a1B2'.repeat(9)}`,
  'an npm token': `npm_${'Z9y8'.repeat(9)}`,
  'an npm registry auth token': `//registry.npmjs.org/:_auth${'Token'}=${'f'.repeat(32)}`,
  'an AWS access key': `AKIA${'ABCDEFGH23456789'}`,
  'a Slack token': `xoxb-${'1234567890'}-abcdefghij`,
  'a Stripe live key': `sk_live_${'4eC39HqLyjWDarjtT1zdp7dc'}`,
  'a Google API key': `AIza${'SyA-1234567890abcdefghijklmnopqrstu'}`,
  'an Anthropic API key': `sk-ant-${'api03-'}${'x'.repeat(40)}`,
}

describe('findSecrets', () => {
  it('finds each kind of credential and names its line', () => {
    for (let [kind, secret] of Object.entries(examples)) {
      assert.deepEqual(findSecrets(`first line\nconst value = '${secret}'\n`), [{ kind, line: 2 }], kind)
    }
  })

  it('accepts invented fixture data and token placeholders', () => {
    let text = [
      'Customer: Fixture Co., invoice INV-0001, total 200.00',
      '//registry.npmjs.org/:_authToken=${NPM_TOKEN}',
      'GITHUB_TOKEN: ${{ github.token }}',
      'ghp_short',
      'sk-ant-',
    ].join('\n')

    assert.deepEqual(findSecrets(text), [])
  })
})

/** Scans text in the pieces given, as a chunked read does. */
function scanPieces(pieces: string[]) {
  let scanner = createSecretScanner()
  let findings = pieces.flatMap((piece) => scanner.write(piece))
  return [...findings, ...scanner.end()]
}

/** Findings in the order `findSecrets` gives them: by line, then by rule. */
function inLineOrder(findings: SecretFinding[]) {
  let rule = (kind: string) => Object.keys(examples).indexOf(kind)
  return findings.toSorted((a, b) => a.line - b.line || rule(a.kind) - rule(b.kind))
}

/** A repeatable sequence of numbers in [0, 1), so a generated case fails the same way every run. */
function numbers(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1_103_515_245) + 12_345) & 0x7fff_ffff
    return seed / 2_147_483_648
  }
}

describe('createSecretScanner', () => {
  /** Lines whose matches depend on what comes before, after or between their parts. */
  const edges = [
    ...Object.values(examples).map((secret) => `before ${secret} after`),
    `${examples['an npm token']}0`,
    `${examples['an npm token']}_`,
    `${examples['an AWS access key']}9`,
    `x${examples['a GitHub token']}`,
    `é${examples['a GitHub token']}`,
    ...[' \t =\r ${NPM_TOKEN}', ' = $', ' = $$', ' = ${NPM_TOKEN}', `\u00a0=${' '.repeat(100)}x`].map(
      (setting) => `//registry.npmjs.org/:_auth${'Token'}${setting}`,
    ),
    ...[`${'A B '.repeat(40)}PRIVATE PRIVATE`, `${'LONGWORD'.repeat(10)} PRIVATE`, `${'LONGWORD'.repeat(10)}PRIVATE`]
      .concat(['RSA  PRIVATE', 'PRIVATE KEY----x-----BEGIN PRIVATE'])
      .map((header) => `-----BEGIN ${header} ${'KEY'}-----`),
  ]

  it('finds what findSecrets finds, wherever a read splits the line', () => {
    for (let line of edges) {
      let text = `first line\n${line}\nlast line`
      for (let at = 0; at <= text.length; at += 1) {
        let pieces = [text.slice(0, at), text.slice(at)]
        assert.deepEqual(inLineOrder(scanPieces(pieces)), findSecrets(text), `${JSON.stringify(line)} split at ${at}`)
      }
    }
  })

  it('keeps each rule across random splits of generated text', () => {
    let random = numbers(771)
    let parts = [
      ...Object.values(examples),
      '-----BEGIN ',
      'PRIVATE',
      ' KEY',
      '-----',
      'RSA ',
      'ghp_',
      'github_pat_',
      'npm_',
      ':_auth',
      ':_authToken',
      '=',
      ' ',
      '\t',
      '\r',
      '\u00a0',
      '$',
      '{',
      'AKIA',
      'xoxb-',
      'sk_live_',
      'AIza',
      'sk-ant-',
      'a1B2c3D4',
      'ABCDEFGH23456789',
      '_',
      '-',
      'x',
      '\n',
      '\0',
      '\u00e9',
    ]
    let pick = () => parts[Math.floor(random() * parts.length)]!
    for (let round = 0; round < 3000; round += 1) {
      let text = Array.from({ length: 1 + Math.floor(random() * 30) }, () =>
        pick().repeat(random() < 0.2 ? 1 + Math.floor(random() * 30) : 1),
      ).join('')
      let pieces: string[] = []
      for (let at = 0; at < text.length;) {
        let size = 1 + Math.floor(random() * (random() < 0.5 ? 4 : 100))
        pieces.push(text.slice(at, at + size))
        at += size
      }
      assert.deepEqual(inLineOrder(scanPieces(pieces)), findSecrets(text), JSON.stringify(text))
    }
  })

  it('finds a credential at the end of a very long line, and nothing in a long clean one', () => {
    let clean = 'abc DEF 123 {"k":"v"} \u00e9\0 '.repeat(160_000)
    let chunks = (text: string) => text.match(/[^]{1,65536}/g)!

    assert.deepEqual(scanPieces(chunks(clean)), [])
    for (let [kind, secret] of Object.entries(examples)) {
      assert.deepEqual(scanPieces(chunks(`ok\n${clean}${secret}\n`)), [{ kind, line: 2 }], kind)
    }
  })

  it('holds the same few characters however long a line grows, and each repeated match once', () => {
    let held = (length: number) => {
      let lines = [
        `-----BEGIN ${'AB '.repeat(length / 3)}`,
        `-----BEGIN ${'A'.repeat(length)}`,
        `:_authToken${' '.repeat(length)}=${'\t'.repeat(length)}`,
        `ghp_${'a'.repeat(length)}`,
        'x'.repeat(length),
      ]
      let scanner = createSecretScanner()
      let most = 0
      for (let line of lines) {
        for (let at = 0; at < line.length; at += 65_536) {
          scanner.write(line.slice(at, at + 65_536))
          most = Math.max(most, scanner.held())
        }
      }
      return most
    }
    let repeated = createSecretScanner()
    let findings = [
      ...repeated.write(`${examples['a GitHub token']} `.repeat(100_000)),
      ...repeated.write(examples['a GitHub token']),
      ...repeated.end(),
    ]

    assert.equal(held(16 * 1024 * 1024), held(1024 * 1024))
    assert.ok(held(1024 * 1024) <= 1024, `holds ${held(1024 * 1024)} characters`)
    assert.deepEqual(findings, [{ kind: 'a GitHub token', line: 1 }])
  })
})

describe('isSecretFile', () => {
  it('flags environment files, private keys and certificates', () => {
    for (let file of ['.env', 'apps/docs/.env.local', 'id_ed25519', 'certs/site.pem', 'signing.p12']) {
      assert.ok(isSecretFile(file), file)
    }
  })

  it('accepts example environment files and ordinary source', () => {
    for (let file of ['.env.example', 'registry/ui/key.tsx', 'docs/environment.md']) {
      assert.ok(!isSecretFile(file), file)
    }
  })
})

describe('showPath', () => {
  it('keeps Unicode names and escapes what a log could hide or garble', () => {
    assert.equal(showPath(Buffer.from('docs/Ünïcode 名前.md')), 'docs/Ünïcode 名前.md')
    assert.equal(showPath(Buffer.from('a\\b\tc\u202ed\u0085.txt')), 'a\\\\b\\u{9}c\\u{202e}d\\u{85}.txt')
    assert.equal(showPath(Buffer.from([0x63, 0xe9, 0xc3, 0xa9, 0xed, 0xa0, 0x80])), 'c\\xe9é\\xed\\xa0\\x80')
  })

  it('names a control character and a raw byte apart', () => {
    assert.notEqual(showPath(Buffer.from([0xc2, 0x85])), showPath(Buffer.from([0x85])))
  })
})

describe('exactUtf8', () => {
  it('keeps every character of UTF-8 bytes, a leading byte order mark too', () => {
    for (let name of ['\ufeffnotes.txt', 'docs/Ünïcode 名前.md', '\u0085.txt']) {
      assert.equal(exactUtf8(Buffer.from(name)), name, name)
    }
  })

  it('refuses bytes no UTF-8 text names exactly', () => {
    assert.equal(exactUtf8(Buffer.from([0x63, 0x61, 0x66, 0xe9])), undefined)
    assert.equal(exactUtf8(Buffer.from([0xed, 0xa0, 0x80])), undefined)
  })
})

describe('check:secrets', () => {
  function checkSecrets(args: string[], cwd = root, env: NodeJS.ProcessEnv = process.env) {
    return spawnSync(process.execPath, [join(root, 'scripts/check-secrets.ts'), ...args], {
      cwd,
      env,
      encoding: 'utf8',
    })
  }

  /**
   * A new repository in a temporary folder. Its git commands and its scan run
   * without the caller's Git variables, such as a hook's GIT_DIR, so both read
   * this repository and no other.
   */
  function gitRepository(t: { after(cleanup: () => void): void }, callerEnv: NodeJS.ProcessEnv = process.env) {
    let directory = mkdtempSync(join(tmpdir(), 'remixcn-secrets-git-'))
    t.after(() => rmSync(directory, { recursive: true, force: true }))
    let env = Object.fromEntries(Object.entries(callerEnv).filter(([key]) => !key.startsWith('GIT_')))
    let git = (...args: string[]) => {
      let result = spawnSync('git', args, { cwd: directory, env, encoding: 'utf8' })
      assert.equal(result.status, 0, result.stderr)
    }
    git('init', '--quiet')
    let scan = () => checkSecrets([], directory, env)
    return { directory, git, scan }
  }

  function bytePath(directory: string, ...name: number[][]) {
    return Buffer.concat([Buffer.from(`${directory}/`), ...name.map((part) => Buffer.from(part))])
  }

  const latin1Name = [...Buffer.from('caf'), 0xe9, ...Buffer.from('.txt')]

  it('passes the files git tracks or would add', { timeout: 30_000 }, () => {
    let result = checkSecrets([])

    assert.equal(result.status, 0, result.stderr)
    assert.match(result.stdout, /^✓ \d+ repository files hold no credentials$/m)
  })

  it("scans its own repository when the caller's Git variables name another one", (t) => {
    let other = gitRepository(t)
    writeFileSync(join(other.directory, 'other.txt'), `ok\n${examples['a GitHub token']}\n`)
    other.git('add', 'other.txt')
    let callerEnv = { ...process.env, GIT_DIR: join(other.directory, '.git'), GIT_WORK_TREE: other.directory }
    let { directory, git, scan } = gitRepository(t, callerEnv)
    writeFileSync(join(directory, 'own.txt'), 'invented data\n')
    git('add', 'own.txt')

    let result = scan()

    assert.equal(result.status, 0, result.stderr)
    assert.match(result.stdout, /^✓ 1 repository files hold no credentials$/m)
  })

  it(
    'scans a tracked or untracked file whose name is outside UTF-8',
    { skip: process.platform === 'linux' ? false : 'only Linux keeps any filename bytes' },
    (t) => {
      let { directory, git, scan } = gitRepository(t)
      writeFileSync(join(directory, 'tracked.txt'), 'invented data\n')
      writeFileSync(join(directory, 'Ünïcode 名前.txt'), 'invented data\n')
      writeFileSync(bytePath(directory, latin1Name), 'invented data\n')
      git('add', 'tracked.txt')

      let result = scan()

      assert.equal(result.status, 0, result.stderr)
      assert.match(result.stdout, /^✓ 3 repository files hold no credentials$/m)
    },
  )

  it(
    'reads a credential in a file whose name is outside UTF-8, and escapes the name',
    { skip: process.platform === 'linux' ? false : 'only Linux keeps any filename bytes' },
    (t) => {
      let { directory, scan } = gitRepository(t)
      writeFileSync(bytePath(directory, latin1Name), `ok\n${examples['a GitHub token']}\n`)

      let result = scan()

      assert.equal(result.status, 1)
      assert.match(result.stderr, /caf\\xe9\.txt:2: looks like a GitHub token/)
      assert.ok(!result.stderr.includes(examples['a GitHub token']))
    },
  )

  it('fails each listed path missing from disk, and names each one apart', (t) => {
    let { directory, git, scan } = gitRepository(t)
    let missing: Array<[number[], string]> = [
      [[...Buffer.from('\u0085.txt')], '\\u{85}.txt'],
      [[...Buffer.from('gone⁠.txt')], 'gone\\u{2060}.txt'],
    ]
    if (process.platform === 'linux') {
      missing.push(
        [[0x85, ...Buffer.from('.txt')], '\\x85.txt'],
        [[...Buffer.from('gone'), 0x01, 0xfe, ...Buffer.from('.txt')], 'gone\\u{1}\\xfe.txt'],
      )
    }
    writeFileSync(join(directory, 'kept.txt'), 'invented data\n')
    for (let [name] of missing) writeFileSync(bytePath(directory, name), 'invented data\n')
    git('add', '--all')
    for (let [name] of missing) rmSync(bytePath(directory, name))

    let result = scan()

    assert.equal(result.status, 1)
    let lines = result.stderr.split('\n')
    for (let [, shown] of missing) assert.ok(lines.includes(`✗ ${shown}: is listed, but missing from disk`), shown)
    assert.match(result.stderr, /git restore/)
    assert.match(result.stderr, /git rm/)
    assert.doesNotMatch(result.stderr, /[^\P{Cc}\n]|�/u)
    assert.doesNotMatch(result.stdout, /hold no credentials/)
  })

  it('fails a folder that holds a credential, without printing it', (t) => {
    let directory = mkdtempSync(join(tmpdir(), 'remixcn-secrets-'))
    t.after(() => rmSync(directory, { recursive: true, force: true }))
    mkdirSync(join(directory, 'logs'))
    writeFileSync(join(directory, 'logs/e2e.log'), `ok\nAuthorization: token ${examples['a GitHub token']}\n`)
    writeFileSync(join(directory, 'screenshot.png'), Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x00, 0x01]))

    let result = checkSecrets([directory])

    assert.equal(result.status, 1)
    assert.match(result.stderr, /logs\/e2e\.log:2: looks like a GitHub token/)
    assert.doesNotMatch(result.stderr, /screenshot\.png/)
    assert.ok(!result.stderr.includes(examples['a GitHub token']))
  })

  it('fails a folder that holds a link, so an upload that follows it never publishes what it names', (t) => {
    let outside = mkdtempSync(join(tmpdir(), 'remixcn-outside-'))
    let directory = mkdtempSync(join(tmpdir(), 'remixcn-secrets-'))
    t.after(() => {
      rmSync(directory, { recursive: true, force: true })
      rmSync(outside, { recursive: true, force: true })
    })
    writeFileSync(join(outside, 'placeholder.txt'), 'invented data outside the folder\n')
    writeFileSync(join(directory, 'e2e.log'), 'ok\n')
    symlinkSync(join(outside, 'placeholder.txt'), join(directory, 'linked.txt'))
    mkdirSync(join(directory, 'traces'))
    symlinkSync(outside, join(directory, 'traces/linked-folder'))

    let result = checkSecrets([directory])

    assert.equal(result.status, 1)
    assert.match(result.stderr, /linked\.txt: is a link, not a regular file/)
    assert.match(result.stderr, /traces\/linked-folder: is a link, not a regular file/)
    assert.doesNotMatch(result.stdout, /hold no credentials/)
  })

  it('refuses a linked folder without listing or reading what it holds', (t) => {
    let outside = mkdtempSync(join(tmpdir(), 'remixcn-outside-'))
    let directory = mkdtempSync(join(tmpdir(), 'remixcn-secrets-'))
    t.after(() => {
      rmSync(directory, { recursive: true, force: true })
      rmSync(outside, { recursive: true, force: true })
    })
    mkdirSync(join(outside, 'nested'))
    writeFileSync(join(outside, 'nested/outside.log'), `token ${examples['a GitHub token']}\n`)
    writeFileSync(join(directory, 'e2e.log'), 'ok\n')
    symlinkSync(outside, join(directory, 'linked-folder'))

    let result = checkSecrets([directory])

    assert.equal(result.status, 1)
    assert.match(result.stderr, /linked-folder: is a link, not a regular file/)
    assert.doesNotMatch(result.stderr + result.stdout, /nested|outside\.log|GitHub token/)
  })

  it('fails a folder that is itself a link', (t) => {
    let outside = mkdtempSync(join(tmpdir(), 'remixcn-outside-'))
    let parent = mkdtempSync(join(tmpdir(), 'remixcn-secrets-'))
    t.after(() => {
      rmSync(parent, { recursive: true, force: true })
      rmSync(outside, { recursive: true, force: true })
    })
    writeFileSync(join(outside, 'e2e.log'), 'ok\n')
    symlinkSync(outside, join(parent, '.diagnostics'))

    let result = checkSecrets([join(parent, '.diagnostics')])

    assert.equal(result.status, 1)
    assert.match(result.stderr, /\.diagnostics: is a link, not a folder/)
  })

  it('reads binary files and logs with NUL bytes too', (t) => {
    let directory = mkdtempSync(join(tmpdir(), 'remixcn-secrets-'))
    t.after(() => rmSync(directory, { recursive: true, force: true }))
    let token = examples['an npm token']
    writeFileSync(join(directory, 'browser.log'), `\0Authorization: ${examples['a GitHub token']}\n`)
    writeFileSync(
      join(directory, 'trace.zip'),
      Buffer.concat([Buffer.from([0x50, 0x4b, 0x00, 0xff, 0x0a]), Buffer.from(token)]),
    )

    let result = checkSecrets([directory])

    assert.equal(result.status, 1)
    assert.match(result.stderr, /browser\.log:1: looks like a GitHub token/)
    assert.match(result.stderr, /trace\.zip:2: looks like an npm token/)
  })
})

/**
 * A time whose DOS date and time hold no newline byte, read in any time zone:
 * each entry's header stores them before its name, so the scan's line numbers
 * in an archive stay the same from run to run.
 */
const zipEntryTime = new Date(2026, 0, 2, 3, 4, 6)

/**
 * A ZIP archive made at runtime, as Playwright writes a trace: each entry
 * deflated, or stored where `level` says 0, and stamped with `zipEntryTime`.
 */
async function zipOf(
  entries: Array<[string, string | Uint8Array, { level?: number; extraField?: Map<number, Uint8Array> }?]>,
) {
  let writer = new ZipWriter(new Uint8ArrayWriter(), { useWebWorkers: false, lastModDate: zipEntryTime })
  for (let [name, content, options] of entries) {
    let bytes = typeof content === 'string' ? Buffer.from(content) : content
    await writer.add(name, new Uint8ArrayReader(bytes), { level: 6, ...options })
  }
  return Buffer.from(await writer.close())
}

/**
 * Marks a ZIP's first entry as a folder in its central directory record, as a
 * Unix writer does in the record's external attributes, and leaves its data.
 */
function markFirstEntryAsFolder(zip: Buffer) {
  let record = zip.indexOf(Buffer.from([0x50, 0x4b, 0x01, 0x02]))
  zip.writeUInt16LE(0o040755, record + 40)
  return zip
}

/** The Unicode path field that gives an entry stored as `stored` the name `shown`. */
function unicodePath(stored: string, shown: string) {
  let data = Buffer.alloc(5)
  data.writeUInt8(1, 0)
  data.writeUInt32LE(crc32(Buffer.from(stored)), 1)
  return new Map([[0x7075, Buffer.concat([data, Buffer.from(shown)])]])
}

/** A record of Playwright's network log, with an invented header value. */
function networkRecord(authorization: string) {
  return JSON.stringify({
    type: 'resource-snapshot',
    snapshot: {
      request: {
        method: 'GET',
        url: 'http://localhost/invoices',
        headers: [{ name: 'Authorization', value: authorization }],
      },
    },
  })
}

/** Every file under a folder, as sorted relative paths with slashes. */
function filesIn(directory: string) {
  return readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name).slice(directory.length + 1))
    .toSorted()
}

/** A ZIP of one stored entry whose archive takes exactly `bytes` bytes. */
async function zipOfSize(bytes: number) {
  let overhead = (await zipOf([['trace.trace', new Uint8Array(1), { level: 0 }]])).length - 1
  let zip = await zipOf([['trace.trace', new Uint8Array(bytes - overhead), { level: 0 }]])
  assert.equal(zip.length, bytes)
  return zip
}

/** Lines of a Playwright trace's record file, `bytes` long, whose last line ends without a newline. */
function traceRecords(bytes: number) {
  return Buffer.alloc(bytes, '{"type":"log","message":"waiting"}\n')
}

/** The paths of the files this process holds open, as Linux lists them. */
function openFiles() {
  return readdirSync('/proc/self/fd').flatMap((descriptor) => {
    try {
      return [readlinkSync(`/proc/self/fd/${descriptor}`)]
    } catch {
      return []
    }
  })
}

describe('readTrace', () => {
  function traceFile(t: { after(cleanup: () => void): void }, content: Buffer) {
    let directory = mkdtempSync(join(tmpdir(), 'remixcn-trace-'))
    t.after(() => rmSync(directory, { recursive: true, force: true }))
    let path = join(directory, 'trace.zip')
    writeFileSync(path, content)
    return path
  }

  it('holds the bytes it read up to the archive limit, and none one byte past it', { timeout: 60_000 }, (t) => {
    let content = traceRecords(traceLimits.archiveBytes)
    let path = traceFile(t, content)

    let atLimit = readTrace(path)
    appendFileSync(path, '\n')
    let pastLimit = readTrace(path)

    assert.ok('bytes' in atLimit && atLimit.bytes.equals(content), 'it holds the bytes it scanned')
    assert.equal(atLimit.finding, undefined)
    assert.deepEqual(pastLimit, { unchecked: 'it is larger than 64 MiB' })
  })

  it('finds a raw credential past the archive limit, and holds no bytes', { timeout: 60_000 }, (t) => {
    let records = traceRecords(traceLimits.archiveBytes + 1)
    let lines = records.toString('latin1').split('\n').length
    let path = traceFile(t, Buffer.concat([records, Buffer.from(` ${examples['a GitHub token']}\n{}\n`)]))

    assert.deepEqual(readTrace(path), {
      finding: { kind: 'a GitHub token', line: lines },
      unchecked: 'it is larger than 64 MiB',
    })
  })

  it('finds a credential that crosses a read boundary', (t) => {
    for (let [kind, secret] of Object.entries(examples)) {
      let content = Buffer.from(`${'x'.repeat(traceChunkBytes - 5)} ${secret}\n{}\n`)
      let path = traceFile(t, content)

      for (let chunkBytes of [traceChunkBytes, 7]) {
        let read = readTrace(path, { chunkBytes })
        assert.deepEqual(read.finding, { kind, line: 1 }, `${kind} in chunks of ${chunkBytes}`)
        assert.ok('bytes' in read && read.bytes.equals(content))
      }
    }
  })

  it(
    'reads its options before it opens the file, so an option that fails leaves no file open',
    { skip: process.platform === 'linux' ? false : "only Linux lists a process's open files in /proc/self/fd" },
    (t) => {
      let path = realpathSync(traceFile(t, traceRecords(1024)))
      let failing = {
        get limits(): TraceLimits {
          throw new Error('an invented option failure')
        },
      }

      assert.throws(() => readTrace(path, failing), /an invented option failure/)
      assert.ok(!openFiles().includes(path), 'no descriptor of this process still names the trace')
    },
  )

  it(
    'holds every byte of a file that grows past the size it had when it opened',
    { skip: process.platform === 'linux' ? false : 'only Linux has files whose size reads as 0' },
    () => {
      let read = readTrace('/proc/version', { chunkBytes: 7 })

      assert.ok('bytes' in read && read.bytes.length > 0 && read.bytes.equals(readFileSync('/proc/version')))
    },
  )
})

describe('check:secrets --stage', () => {
  function stageSecrets(diagnostics: string, stage: string, nodeOptions: string[] = []) {
    return spawnSync(
      process.execPath,
      [...nodeOptions, join(root, 'scripts/check-secrets.ts'), '--stage', stage, diagnostics],
      { cwd: root, env: { ...process.env, GITHUB_ACTIONS: 'true' }, encoding: 'utf8' },
    )
  }

  /**
   * A module to preload into the check that fails the second read of every
   * file it opens under a `traces` folder, as a disk error would.
   */
  function failingSecondRead(directory: string) {
    let path = join(directory, 'failing-second-read.mjs')
    writeFileSync(
      path,
      `import fs from 'node:fs'
import { syncBuiltinESMExports } from 'node:module'
const traces = new Map()
const { openSync, readSync } = fs
fs.openSync = (path, ...rest) => {
  const file = openSync(path, ...rest)
  if (String(path).includes('/traces/')) traces.set(file, 0)
  return file
}
fs.readSync = (file, ...rest) => {
  if (traces.has(file)) {
    traces.set(file, traces.get(file) + 1)
    if (traces.get(file) === 2) throw Object.assign(new Error('EIO: i/o error, read'), { code: 'EIO' })
  }
  return readSync(file, ...rest)
}
syncBuiltinESMExports()
`,
    )
    return ['--import', pathToFileURL(path).href]
  }

  /**
   * A module to preload into the check that fails its listing of the folder
   * named `folder`, or of any folder, with the error given, as a folder deep in
   * the tree that can't be read would.
   */
  function failingListing(directory: string, failure: { message: string; code?: string }, folder?: string) {
    let path = join(directory, 'failing-listing.mjs')
    writeFileSync(
      path,
      `import fs from 'node:fs'
import { basename } from 'node:path'
import { syncBuiltinESMExports } from 'node:module'
const { readdirSync } = fs
const folder = ${JSON.stringify(folder ?? null)}
fs.readdirSync = (path, options) => {
  if (options?.withFileTypes && (folder === null || basename(String(path)) === folder)) throw Object.assign(new Error(${JSON.stringify(failure.message)}), ${JSON.stringify(failure.code === undefined ? {} : { code: failure.code })})
  return readdirSync(path, options)
}
syncBuiltinESMExports()
`,
    )
    return ['--import', pathToFileURL(path).href]
  }

  /**
   * A module to preload into the check that closes the file it opened at
   * `failing`, then fails the close, as a disk or network file system may.
   */
  function failingClose(directory: string, failing: string) {
    let path = join(directory, 'failing-close.mjs')
    writeFileSync(
      path,
      `import fs from 'node:fs'
import { syncBuiltinESMExports } from 'node:module'
const failing = new Set()
const { openSync, closeSync } = fs
fs.openSync = (path, ...rest) => {
  const file = openSync(path, ...rest)
  if (String(path) === ${JSON.stringify(failing)}) failing.add(file)
  return file
}
fs.closeSync = (file) => {
  closeSync(file)
  if (failing.delete(file)) throw Object.assign(new Error('EIO: i/o error, close'), { code: 'EIO' })
}
syncBuiltinESMExports()
`,
    )
    return ['--import', pathToFileURL(path).href]
  }

  /** A diagnostics folder and a staging path beside it, which the check makes. */
  function folders(t: { after(cleanup: () => void): void }) {
    let parent = mkdtempSync(join(tmpdir(), 'remixcn-stage-'))
    t.after(() => rmSync(parent, { recursive: true, force: true }))
    let diagnostics = join(parent, '.diagnostics')
    mkdirSync(join(diagnostics, 'traces'), { recursive: true })
    return { diagnostics, stage: join(parent, 'upload') }
  }

  it('stages each clean file from the bytes it checked, at its own path', async (t) => {
    let { diagnostics, stage } = folders(t)
    let trace = await zipOf([
      ['trace.trace', '{"type":"before","callId":"call@1"}\n'],
      ['trace.network', `${networkRecord('Bearer invented')}\n`],
      ['resources/page.html', '<p>Invoice INV-0001</p>'],
    ])
    writeFileSync(join(diagnostics, 'e2e.log'), 'ok\n')
    writeFileSync(join(diagnostics, '.hidden.log'), 'ok\n')
    writeFileSync(join(diagnostics, 'traces/clean.zip'), trace)

    let result = stageSecrets(diagnostics, stage)

    assert.equal(result.status, 0, result.stderr)
    assert.match(result.stdout, /✓ 3 files in .*\.diagnostics hold no credentials, staged in /)
    assert.deepEqual(filesIn(stage), ['.hidden.log', 'e2e.log', 'traces/clean.zip'])
    assert.ok(readFileSync(join(stage, 'traces/clean.zip')).equals(trace))
  })

  it('blocks the upload for a credential in a deflated trace record, without printing it or the record', async (t) => {
    let { diagnostics, stage } = folders(t)
    let token = examples['a GitHub token']
    let record = networkRecord(`token ${token}`)
    let trace = await zipOf([['trace.network', `${networkRecord('Bearer invented')}\n${record}\n`]])
    assert.ok(!trace.includes(token), 'the record is deflated, so only its entry shows the token')
    writeFileSync(join(diagnostics, 'e2e.log'), 'ok\n')
    writeFileSync(join(diagnostics, 'traces/page.zip'), trace)

    let result = stageSecrets(diagnostics, stage)

    assert.equal(result.status, 1)
    assert.match(result.stderr, /traces\/page\.zip: trace\.network:2: looks like a GitHub token/)
    for (let output of [result.stdout, result.stderr]) {
      assert.ok(!output.includes(token))
      assert.ok(!output.includes('/invoices'))
    }
    assert.ok(!existsSync(stage), 'nothing is staged')
  })

  it('blocks the upload for an entry named as a key file', async (t) => {
    let { diagnostics, stage } = folders(t)
    writeFileSync(join(diagnostics, 'traces/page.zip'), await zipOf([['resources/id_ed25519', 'invented data\n']]))

    let result = stageSecrets(diagnostics, stage)

    assert.equal(result.status, 1)
    assert.match(
      result.stderr,
      /traces\/page\.zip: resources\/id_ed25519: environment, key and certificate files must not be committed or uploaded/,
    )
    assert.ok(!existsSync(stage))
  })

  it("keeps a credential it found before an entry it can't check", async (t) => {
    let { diagnostics, stage } = folders(t)
    let token = examples['an npm token']
    let trace = await zipOf([
      ['trace.trace', `${token}\n`],
      ['trace.network', 'stored record '.repeat(20), { level: 0 }],
    ])
    trace[trace.indexOf('stored record') + 3] ^= 0xff
    writeFileSync(join(diagnostics, 'traces/page.zip'), trace)

    let result = stageSecrets(diagnostics, stage)

    assert.equal(result.status, 1)
    assert.match(result.stderr, /traces\/page\.zip: trace\.trace:1: looks like an npm token/)
    assert.match(result.stderr, /traces\/page\.zip: can't be checked, since it is damaged or isn't a ZIP archive/)
    assert.ok(!result.stderr.includes(token))
    assert.ok(!existsSync(stage))
  })

  it('leaves out a damaged trace or one past a limit, warns, and stages what it checked', async (t) => {
    let { diagnostics, stage } = folders(t)
    let clean = await zipOf([['trace.trace', '{"type":"before"}\n']])
    let bomb = await zipOf([['trace.trace', new Uint8Array(traceLimits.contentBytes + 1), { level: 9 }]])
    writeFileSync(join(diagnostics, 'e2e.log'), 'ok\n')
    writeFileSync(join(diagnostics, 'traces/clean.zip'), clean)
    writeFileSync(join(diagnostics, 'traces/cut.zip'), clean.subarray(0, clean.length - 10))
    writeFileSync(join(diagnostics, 'traces/bomb.zip'), bomb)

    let result = stageSecrets(diagnostics, stage)

    assert.equal(result.status, 0, result.stderr)
    assert.match(
      result.stderr,
      /^! .*traces\/cut\.zip: can't be checked, since it is damaged or isn't a ZIP archive, so it stays out of the upload$/m,
    )
    assert.match(
      result.stderr,
      /^! .*traces\/bomb\.zip: can't be checked, since it unpacks to more than 256 MiB, so it stays out of the upload$/m,
    )
    assert.match(result.stdout, /^::warning::.*traces\/cut\.zip: can't be checked/m)
    assert.match(result.stdout, /✓ 2 files in .* hold no credentials/)
    assert.deepEqual(filesIn(stage), ['e2e.log', 'traces/clean.zip'])
  })

  it(
    'leaves out a trace past the archive limit that holds no credential, and stages the rest as it read them',
    { timeout: 120_000 },
    async (t) => {
      let { diagnostics, stage } = folders(t)
      let clean = await zipOf([['trace.trace', '{"type":"before"}\n']])
      let atLimit = await zipOfSize(traceLimits.archiveBytes)
      writeFileSync(join(diagnostics, 'e2e.log'), 'ok\n')
      writeFileSync(join(diagnostics, 'traces/clean.zip'), clean)
      writeFileSync(join(diagnostics, 'traces/at-limit.zip'), atLimit)
      writeFileSync(join(diagnostics, 'traces/past-limit.zip'), Buffer.concat([atLimit, Buffer.from('\n')]))

      let result = stageSecrets(diagnostics, stage)

      assert.equal(result.status, 0, result.stderr)
      assert.match(
        result.stderr,
        /^! .*traces\/past-limit\.zip: can't be checked, since it is larger than 64 MiB, so it stays out of the upload$/m,
      )
      assert.match(result.stdout, /^::warning::.*traces\/past-limit\.zip: can't be checked/m)
      assert.match(result.stdout, /✓ 3 files in .* hold no credentials/)
      assert.deepEqual(filesIn(stage), ['e2e.log', 'traces/at-limit.zip', 'traces/clean.zip'])
      assert.ok(readFileSync(join(stage, 'traces/at-limit.zip')).equals(atLimit))
      assert.ok(readFileSync(join(stage, 'traces/clean.zip')).equals(clean))
    },
  )

  it('blocks the upload for a raw credential past the archive limit, without printing it', { timeout: 60_000 }, (t) => {
    let { diagnostics, stage } = folders(t)
    let token = examples['a GitHub token']
    writeFileSync(join(diagnostics, 'e2e.log'), 'ok\n')
    writeFileSync(
      join(diagnostics, 'traces/large.zip'),
      Buffer.concat([traceRecords(traceLimits.archiveBytes + 1), Buffer.from(`\nAuthorization: token ${token}\n`)]),
    )

    let result = stageSecrets(diagnostics, stage)

    assert.equal(result.status, 1)
    assert.match(result.stderr, /traces\/large\.zip:\d+: looks like a GitHub token/)
    assert.match(result.stderr, /traces\/large\.zip: can't be checked, since it is larger than 64 MiB/)
    for (let output of [result.stdout, result.stderr]) assert.ok(!output.includes(token))
    assert.ok(!existsSync(stage), 'nothing is staged')
  })

  it('keeps a raw credential it found before a later read of the trace failed', (t) => {
    let { diagnostics, stage } = folders(t)
    let token = examples['a GitHub token']
    writeFileSync(join(diagnostics, 'e2e.log'), 'ok\n')
    writeFileSync(
      join(diagnostics, 'traces/page.zip'),
      Buffer.concat([Buffer.from(`Authorization: token ${token}\n`), traceRecords(4 * traceChunkBytes)]),
    )

    let result = stageSecrets(diagnostics, stage, failingSecondRead(dirname(diagnostics)))

    assert.equal(result.status, 1, result.stderr)
    assert.match(result.stderr, /traces\/page\.zip:1: looks like a GitHub token/)
    assert.match(result.stderr, /traces\/page\.zip: can't be checked, since it can't be read/)
    for (let output of [result.stdout, result.stderr]) assert.ok(!output.includes(token))
    assert.ok(!existsSync(stage), 'nothing is staged')
  })

  it('keeps a raw credential it found in a trace whose close failed, and stages nothing', (t) => {
    let { diagnostics, stage } = folders(t)
    let token = examples['a GitHub token']
    let page = join(diagnostics, 'traces/page.zip')
    writeFileSync(join(diagnostics, 'e2e.log'), 'ok\n')
    writeFileSync(
      page,
      Buffer.concat([traceRecords(2 * traceChunkBytes), Buffer.from(`\nAuthorization: token ${token}\n`)]),
    )

    let result = stageSecrets(diagnostics, stage, failingClose(dirname(diagnostics), page))

    assert.equal(result.status, 1, result.stderr)
    assert.match(result.stderr, /traces\/page\.zip:\d+: looks like a GitHub token/)
    assert.match(result.stderr, /traces\/page\.zip: can't be checked, since it can't be read/)
    for (let output of [result.stdout, result.stderr]) assert.ok(!output.includes(token))
    assert.ok(!existsSync(stage), 'nothing is staged')
  })

  it('leaves out a clean trace whose close failed, warns, and stages the rest', async (t) => {
    let { diagnostics, stage } = folders(t)
    let clean = await zipOf([['trace.trace', '{"type":"before"}\n']])
    let closing = join(diagnostics, 'traces/closing.zip')
    writeFileSync(join(diagnostics, 'e2e.log'), 'ok\n')
    writeFileSync(join(diagnostics, 'traces/clean.zip'), clean)
    writeFileSync(closing, clean)

    let result = stageSecrets(diagnostics, stage, failingClose(dirname(diagnostics), closing))

    assert.equal(result.status, 0, result.stderr)
    assert.match(
      result.stderr,
      /^! .*traces\/closing\.zip: can't be checked, since it can't be read, so it stays out of the upload$/m,
    )
    assert.match(result.stdout, /^::warning::.*traces\/closing\.zip: can't be checked/m)
    assert.match(result.stdout, /✓ 2 files in .* hold no credentials/)
    assert.deepEqual(filesIn(stage), ['e2e.log', 'traces/clean.zip'])
  })

  it('blocks the whole upload for a credential in a plain log', async (t) => {
    let { diagnostics, stage } = folders(t)
    writeFileSync(join(diagnostics, 'a.log'), 'ok\n')
    writeFileSync(join(diagnostics, 'traces/clean.zip'), await zipOf([['trace.trace', '{}\n']]))
    writeFileSync(join(diagnostics, 'z.log'), `Authorization: ${examples['a GitHub token']}\n`)

    let result = stageSecrets(diagnostics, stage)

    assert.equal(result.status, 1)
    assert.match(result.stderr, /z\.log:1: looks like a GitHub token/)
    assert.ok(!existsSync(stage), 'the files staged before it are gone')
  })

  it('stages only into a new folder outside the one it checks', (t) => {
    let { diagnostics, stage } = folders(t)
    writeFileSync(join(diagnostics, 'e2e.log'), 'ok\n')
    mkdirSync(stage)
    writeFileSync(join(stage, 'stale.log'), 'from an earlier run\n')

    let existing = stageSecrets(diagnostics, stage)
    let inside = stageSecrets(diagnostics, join(diagnostics, 'upload'))

    assert.equal(existing.status, 1)
    assert.match(existing.stderr, /can't be made as a new folder \(EEXIST\)/)
    assert.deepEqual(filesIn(stage), ['stale.log'])
    assert.equal(inside.status, 1)
    assert.match(inside.stderr, /the staging folder must be outside/)
    assert.ok(!existsSync(join(diagnostics, 'upload')))
  })

  it('checks every file in the traces tree as a ZIP, whatever its folder or file is named', async (t) => {
    let { diagnostics, stage } = folders(t)
    let token = examples['a GitHub token']
    let trace = await zipOf([['trace.network', `${networkRecord(`token ${token}`)}\n`]])
    mkdirSync(join(diagnostics, 'traces/line\nbreak'))
    writeFileSync(join(diagnostics, 'traces/line\nbreak/page.zip'), trace)
    writeFileSync(join(diagnostics, 'traces/page.trace'), trace)
    writeFileSync(join(diagnostics, 'traces/notes.txt'), 'not an archive\n')

    let result = stageSecrets(diagnostics, stage)

    assert.equal(result.status, 1)
    assert.match(result.stderr, /traces\/line\\u\{a\}break\/page\.zip: trace\.network:1: looks like a GitHub token/)
    assert.match(result.stderr, /traces\/page\.trace: trace\.network:1: looks like a GitHub token/)
    assert.match(result.stderr, /traces\/notes\.txt: can't be checked, since it is damaged or isn't a ZIP archive/)
    assert.ok(!result.stderr.includes(token))
    assert.ok(!existsSync(stage))
  })

  it('reads an entry marked as a folder, so its mark hides none of its bytes', async (t) => {
    let { diagnostics, stage } = folders(t)
    let token = examples['an npm token']
    let hidden = markFirstEntryAsFolder(await zipOf([['trace.network', `${token}\n`]]))
    let folder = await zipOf([
      ['resources/', new Uint8Array(), { level: 0 }],
      ['trace.trace', '{}\n'],
    ])
    writeFileSync(join(diagnostics, 'traces/hidden.zip'), hidden)
    writeFileSync(join(diagnostics, 'traces/folder.zip'), folder)

    let result = stageSecrets(diagnostics, stage)

    assert.equal(result.status, 1)
    assert.match(result.stderr, /traces\/hidden\.zip: trace\.network:1: looks like an npm token/)
    assert.doesNotMatch(result.stderr, /folder\.zip/)
  })

  it('applies the filename rules to the name a Unicode path field gives an entry', async (t) => {
    let { diagnostics, stage } = folders(t)
    let trace = await zipOf([
      ['resources/page.txt', 'invented data\n', { extraField: unicodePath('resources/page.txt', 'resources/id_rsa') }],
    ])
    writeFileSync(join(diagnostics, 'traces/page.zip'), trace)

    let result = stageSecrets(diagnostics, stage)

    assert.equal(result.status, 1)
    assert.match(
      result.stderr,
      /traces\/page\.zip: resources\/page\.txt: environment, key and certificate files must not be committed or uploaded/,
    )
  })

  it('names a file or entry whose name looks like a credential by its place, and escapes control characters', async (t) => {
    let { diagnostics, stage } = folders(t)
    let token = examples['a GitHub token']
    let entryNamed = await zipOf([[`resources/${token}.pem`, 'invented data\n']])
    writeFileSync(join(diagnostics, 'traces/named.zip'), entryNamed)
    writeFileSync(join(diagnostics, 'traces/\u001b[2Kcut.zip'), entryNamed.subarray(0, 30))
    writeFileSync(join(diagnostics, `${token}.log`), `${examples['an npm token']}\n`)

    let result = stageSecrets(diagnostics, stage)

    assert.equal(result.status, 1)
    assert.match(result.stderr, /traces\/named\.zip:1: looks like a GitHub token/)
    assert.match(result.stderr, /traces\/named\.zip: entry 1, whose name looks like a GitHub token: environment, key/)
    assert.match(result.stderr, /file \d+ in .*, whose name looks like a GitHub token:1: looks like an npm token/)
    assert.match(result.stderr, /traces\/\\u\{1b\}\[2Kcut\.zip: can't be checked/)
    assert.ok(!result.stderr.includes('\u001b'))
    assert.ok(!result.stderr.includes(token))
    assert.ok(!result.stdout.includes(token))
  })

  it('refuses a link or a pipe whose name looks like a credential by its place, and escapes control characters', (t) => {
    let { diagnostics, stage } = folders(t)
    let token = examples['a GitHub token']
    writeFileSync(join(diagnostics, 'clean.log'), 'invented data\n')
    symlinkSync(join(diagnostics, 'clean.log'), join(diagnostics, `traces/${token}.zip`))
    symlinkSync(join(diagnostics, 'clean.log'), join(diagnostics, 'traces/\u001b[2Klinked.zip'))
    let pipe = spawnSync('mkfifo', [join(diagnostics, `${token}.pipe`)])
    assert.equal(pipe.status, 0)

    let result = stageSecrets(diagnostics, stage)

    assert.equal(result.status, 1)
    assert.match(result.stderr, /entry \d+ in .*, whose name looks like a GitHub token: is a link, not a regular file/)
    assert.match(result.stderr, /entry \d+ in .*, whose name looks like a GitHub token: is not a regular file/)
    assert.match(result.stderr, /traces\/\\u\{1b\}\[2Klinked\.zip: is a link, not a regular file/)
    assert.ok(!result.stderr.includes('\u001b'))
    assert.ok(!result.stderr.includes(token))
    assert.ok(!result.stdout.includes(token))
    assert.equal(existsSync(stage), false)
  })

  it('fails on a missing folder to check, naming only the folder and its error code, and stages nothing', (t) => {
    let { diagnostics, stage } = folders(t)
    rmSync(diagnostics, { recursive: true })

    let result = stageSecrets(diagnostics, stage)

    assert.equal(result.status, 1)
    assert.equal(
      result.stderr,
      "✗ .diagnostics: can't be opened or listed (ENOENT), so nothing is staged or uploaded\n",
    )
    assert.ok(!result.stderr.includes(dirname(diagnostics)))
    assert.equal(result.stdout, '')
    assert.equal(existsSync(stage), false)
  })

  it('fails on a folder in the traces tree it cannot list, without the error text, its path or a stack', (t) => {
    let { diagnostics, stage } = folders(t)
    mkdirSync(join(diagnostics, 'traces/page'))
    writeFileSync(join(diagnostics, 'e2e.log'), 'invented data\n')
    let nested = '/home/ada/acme-runner/work/widgets/.diagnostics/traces/page'
    let preload = failingListing(
      dirname(diagnostics),
      { message: `EACCES: permission denied, scandir '${nested}'`, code: 'EACCES' },
      'page',
    )

    let result = stageSecrets(diagnostics, stage, preload)

    assert.equal(result.status, 1)
    assert.equal(
      result.stderr,
      "✗ .diagnostics: can't be opened or listed (EACCES), so nothing is staged or uploaded\n",
    )
    for (let leak of [nested, '/home/ada', 'permission denied', 'scandir', dirname(diagnostics), '    at ']) {
      assert.ok(!result.stderr.includes(leak), `the log holds ${JSON.stringify(leak)}`)
      assert.ok(!result.stdout.includes(leak), `the output holds ${JSON.stringify(leak)}`)
    }
    assert.equal(existsSync(stage), false)
  })

  it('reads a listing error with an unfamiliar code as an unknown error, without the code or its path, and stages nothing', (t) => {
    let { diagnostics, stage } = folders(t)
    writeFileSync(join(diagnostics, 'e2e.log'), 'invented data\n')
    let code = 'EWIDGETJAM'
    let nested = '/srv/acme-builds/widgets-7f3a/.diagnostics/traces'
    let preload = failingListing(dirname(diagnostics), {
      message: `${code}: widget jammed, scandir '${nested}'`,
      code,
    })

    let result = stageSecrets(diagnostics, stage, preload)

    assert.equal(result.status, 1)
    assert.equal(
      result.stderr,
      "✗ .diagnostics: can't be opened or listed (an unknown error), so nothing is staged or uploaded\n",
    )
    for (let leak of [code, nested, '/srv/acme-builds', 'widget jammed', dirname(diagnostics)]) {
      assert.ok(!result.stderr.includes(leak), `the log holds ${JSON.stringify(leak)}`)
      assert.ok(!result.stdout.includes(leak), `the output holds ${JSON.stringify(leak)}`)
    }
    assert.equal(existsSync(stage), false)
  })

  it('names a failed folder escaped, or by a fixed label when its name looks like a credential, and an unknown error by a fallback', (t) => {
    let { diagnostics, stage } = folders(t)
    let token = examples['a GitHub token']
    let named = join(dirname(diagnostics), token)
    let escaped = join(dirname(diagnostics), '\u001b[2Kdiagnostics')
    mkdirSync(named)
    let preload = failingListing(dirname(diagnostics), {
      message: `ESOMETHING: odd failure, scandir '${named}/traces'`,
    })

    let redacted = stageSecrets(named, stage, preload)
    let missing = stageSecrets(escaped, stage)

    assert.equal(redacted.status, 1)
    assert.equal(
      redacted.stderr,
      "✗ the folder to check, whose name looks like a GitHub token: can't be opened or listed (an unknown error), so nothing is staged or uploaded\n",
    )
    assert.equal(missing.status, 1)
    assert.equal(
      missing.stderr,
      "✗ \\u{1b}[2Kdiagnostics: can't be opened or listed (ENOENT), so nothing is staged or uploaded\n",
    )
    for (let output of [redacted.stderr, missing.stderr]) {
      assert.ok(!output.includes(token))
      assert.ok(!output.includes('\u001b'))
      assert.ok(!output.includes('odd failure'))
      assert.ok(!output.includes(dirname(diagnostics)))
    }
    assert.equal(existsSync(stage), false)
  })
})
