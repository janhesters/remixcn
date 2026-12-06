import { spawnSync } from 'node:child_process'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { crc32 } from 'node:zlib'
import { fileURLToPath } from 'node:url'

import { Uint8ArrayReader, Uint8ArrayWriter, ZipWriter } from '@zip.js/zip.js'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { exactUtf8, findSecrets, isSecretFile, showPath } from './secrets.ts'
import { traceLimits } from './trace-scan.ts'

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

describe('check:secrets --stage', () => {
  function stageSecrets(diagnostics: string, stage: string) {
    return spawnSync(process.execPath, [join(root, 'scripts/check-secrets.ts'), '--stage', stage, diagnostics], {
      cwd: root,
      env: { ...process.env, GITHUB_ACTIONS: 'true' },
      encoding: 'utf8',
    })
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
})
