import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { exactUtf8, findSecrets, isSecretFile, showPath } from './secrets.ts'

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
