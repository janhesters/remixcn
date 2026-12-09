// Runs the Pages workflow's own shell steps on a small site, as the runner
// would (#39), with the bash options GitHub gives each step's shell: the
// checksum step must list the same bytes as a release build's
// site.SHA256SUMS, and the upload check must refuse an archive that lost a
// file, as the upload action's default drops .nojekyll, both must stop when a
// command early in a pipeline fails (#437), the Bun step must stop before it
// adds a folder to the path that holds no Bun (#765), and the registry step
// must build the registry again only for a commit whose site build doesn't
// check it (#943).
import { spawnSync } from 'node:child_process'
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { delimiter, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { after, before, describe, it } from 'remix/test'

import { checksumList, sha256 } from '../scripts/site-checksums.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const workflow = readFileSync(join(root, '.github/workflows/pages.yml'), 'utf8')

/** The lines of the step the workflow names `name`, up to the next step. */
function stepLines(name: string): string[] {
  let lines = workflow.split('\n')
  let start = lines.indexOf(`      - name: ${name}`)
  assert.ok(start !== -1, `pages.yml has no step named ${name}`)
  let end = lines.findIndex((line, index) => index > start && /^ {6}- /.test(line))
  return lines.slice(start, end === -1 ? undefined : end)
}

/** The `run: |` script of the step the workflow names `name`, without its indentation. */
function stepScript(name: string): string {
  let lines = stepLines(name)
  let run = lines.indexOf('        run: |')
  let script: string[] = []
  for (let line of lines.slice(run + 1)) {
    if (line !== '' && !line.startsWith('          ')) break
    script.push(line.slice(10))
  }
  return script.join('\n')
}

/**
 * The bash options GitHub's Linux runner uses for the step's `shell`: errexit
 * and pipefail for `shell: bash`, and errexit alone when the step names none,
 * so a failure early in a pipeline goes unnoticed there.
 */
function stepShell(name: string): string[] {
  let shell = stepLines(name)
    .find((line) => line.startsWith('        shell: '))
    ?.slice('        shell: '.length)
  if (shell === undefined) return ['-e']
  assert.equal(shell, 'bash', `pages.yml runs ${name} with ${shell}`)
  return ['--noprofile', '--norc', '-eo', 'pipefail']
}

/** Runs a step's script with bash as GitHub's runner does for the step's shell. */
function runStep(name: string, cwd: string, env: Record<string, string>) {
  return spawnSync('bash', [...stepShell(name), '-c', stepScript(name)], {
    cwd,
    env: { ...process.env, ...env },
    encoding: 'utf8',
  })
}

/** Archives the site with the pinned upload-pages-artifact action's tar flags. */
function archive(site: string, tarball: string, includeHiddenFiles: boolean) {
  let hidden = includeHiddenFiles ? [] : ['--exclude=.[^/]*']
  let result = spawnSync(
    'tar',
    [
      '--dereference',
      '--hard-dereference',
      '--directory',
      site,
      '-cf',
      tarball,
      '--exclude=.git',
      '--exclude=.github',
      ...hidden,
      '.',
    ],
    { encoding: 'utf8' },
  )
  assert.equal(result.status, 0, result.stderr)
}

describe('the Pages workflow steps', () => {
  let scratch = ''
  let site = ''
  let runnerTemp = ''
  let summary = ''
  let commit = 'c'.repeat(40)
  let recorded: ReturnType<typeof runStep> | undefined

  before(() => {
    scratch = mkdtempSync(join(tmpdir(), 'remixcn-pages-workflow-'))
    site = join(scratch, 'site')
    runnerTemp = join(scratch, 'runner')
    summary = join(scratch, 'summary.md')
    mkdirSync(runnerTemp)
    for (let [file, content] of [
      ['.nojekyll', ''],
      ['index.html', '<h1>Home</h1>'],
      ['Z.txt', 'z'],
      ['docs/components/button/index.html', '<h1>Button</h1>'],
      ['r/registry.json', '{"homepage":"https://remixcn.com/"}'],
      ['schema/components.json', '{"$id":"https://remixcn.com/schema/components.json"}'],
    ] as const) {
      mkdirSync(join(site, file, '..'), { recursive: true })
      writeFileSync(join(site, file), content)
    }
    writeFileSync(summary, '')
    // The upload check compares with the file list this step writes, as the job runs them in order.
    recorded = runStep('Record the commit and checksums', site, {
      COMMIT: commit,
      RUNNER_TEMP: runnerTemp,
      GITHUB_STEP_SUMMARY: summary,
    })
  })

  after(() => {
    rmSync(scratch, { recursive: true, force: true })
  })

  it("lists the release build's checksums and summarizes them with the commit", () => {
    assert.equal(recorded?.status, 0, recorded?.stderr)

    let list = checksumList(site)
    assert.equal(readFileSync(join(runnerTemp, 'site.SHA256SUMS'), 'utf8'), list)
    let written = readFileSync(summary, 'utf8')
    assert.ok(written.includes(`Commit: \`${commit}\``), written)
    assert.ok(written.includes(`6 files. SHA-256 of the whole list`), written)
    assert.ok(written.includes(`\`${sha256(list)}\``), written)
    for (let file of ['r/registry.json', 'schema/components.json']) {
      assert.ok(written.includes(`| \`${file}\` | \`${sha256(readFileSync(join(site, file)))}\` |`), written)
    }
  })

  it('accepts an upload that holds every file of the site, .nojekyll too', () => {
    archive(site, join(runnerTemp, 'artifact.tar'), true)
    let result = runStep("Check that the upload holds exactly the site's files", scratch, { RUNNER_TEMP: runnerTemp })
    assert.equal(result.status, 0, result.stdout + result.stderr)
  })

  it('stops the checksum step when listing the site fails, before it summarizes a partial list', () => {
    let stubs = join(scratch, 'failing-find')
    let partial = join(scratch, 'partial-runner')
    let partialSummary = join(scratch, 'partial-summary.md')
    mkdirSync(stubs, { recursive: true })
    mkdirSync(partial, { recursive: true })
    writeFileSync(partialSummary, '')
    // A find that lists the site, then fails as it does on a folder it can't read.
    let find = spawnSync('sh', ['-c', 'command -v find'], { encoding: 'utf8' }).stdout.trim()
    writeFileSync(join(stubs, 'find'), `#!/bin/sh\n"${find}" "$@"\necho "find: './r': Permission denied" >&2\nexit 1\n`)
    chmodSync(join(stubs, 'find'), 0o755)

    let result = runStep('Record the commit and checksums', site, {
      PATH: `${stubs}${delimiter}${process.env.PATH ?? ''}`,
      COMMIT: commit,
      RUNNER_TEMP: partial,
      GITHUB_STEP_SUMMARY: partialSummary,
    })

    assert.equal(result.status, 1, result.stdout + result.stderr)
    assert.equal(readFileSync(partialSummary, 'utf8'), '')
  })

  it("stops the upload check when the archive can't be read, before it compares the lists", () => {
    let broken = join(scratch, 'broken-runner')
    mkdirSync(broken, { recursive: true })
    writeFileSync(join(broken, 'site-files'), readFileSync(join(runnerTemp, 'site-files')))
    writeFileSync(join(broken, 'artifact.tar'), 'not a tar archive')

    let result = runStep("Check that the upload holds exactly the site's files", scratch, { RUNNER_TEMP: broken })

    assert.notEqual(result.status, 0, result.stdout + result.stderr)
    assert.doesNotMatch(result.stdout, /doesn't hold exactly the files of the checked site/)
  })

  it("refuses an upload without hidden files, as the action's default makes it", () => {
    archive(site, join(runnerTemp, 'artifact.tar'), false)
    let result = runStep("Check that the upload holds exactly the site's files", scratch, { RUNNER_TEMP: runnerTemp })
    assert.equal(result.status, 1)
    assert.match(result.stdout, /^-\.nojekyll$/m)
    assert.match(result.stdout, /doesn't hold exactly the files of the checked site/)
  })
})

describe("the Pages workflow's Bun step", () => {
  let scratch = ''
  let checkout = ''
  let stubs = ''
  let pathFile = ''
  let calls = ''
  let installed = ''
  let earlierPath = '/opt/hostedtoolcache/node/24.3.0/x64/bin\n'

  before(() => {
    scratch = mkdtempSync(join(tmpdir(), 'remixcn-pages-bun-'))
    checkout = join(scratch, 'checkout')
    stubs = join(scratch, 'stubs')
    pathFile = join(scratch, 'github-path')
    calls = join(scratch, 'mise-calls')
    installed = join(scratch, 'installs', 'bun', '1.4.5')
    mkdirSync(checkout)
    mkdirSync(stubs)
    mkdirSync(join(installed, 'bin'), { recursive: true })
    writeFileSync(join(checkout, 'package.json'), JSON.stringify({ packageManager: 'bun@1.4.5' }))
    // A mise whose install succeeds without a download, and whose lookup answers as the test says.
    writeFileSync(
      join(stubs, 'mise'),
      [
        '#!/bin/sh',
        'echo "$*" >> "$MISE_CALLS"',
        'case "$1" in',
        '  install) exit 0 ;;',
        '  where) printf "%s" "$MISE_WHERE_OUTPUT"; [ -n "$MISE_WHERE_OUTPUT" ] && echo; exit "$MISE_WHERE_STATUS" ;;',
        'esac',
        'exit 2',
        '',
      ].join('\n'),
    )
    chmodSync(join(stubs, 'mise'), 0o755)
  })

  after(() => {
    rmSync(scratch, { recursive: true, force: true })
  })

  function install(where: { status: number; output: string }) {
    writeFileSync(pathFile, earlierPath)
    writeFileSync(calls, '')
    return runStep("Install the commit's Bun", checkout, {
      PATH: `${stubs}${delimiter}${process.env.PATH ?? ''}`,
      GITHUB_PATH: pathFile,
      MISE_CALLS: calls,
      MISE_WHERE_STATUS: String(where.status),
      MISE_WHERE_OUTPUT: where.output,
    })
  }

  function setBun(mode: number | undefined) {
    let bun = join(installed, 'bin', 'bun')
    rmSync(bun, { force: true })
    if (mode === undefined) return
    writeFileSync(bun, '#!/bin/sh\necho 1.4.5\n')
    chmodSync(bun, mode)
  }

  it("adds the bin folder of the package.json's Bun to the path once mise names it", () => {
    setBun(0o755)
    let result = install({ status: 0, output: installed })

    assert.equal(result.status, 0, result.stdout + result.stderr)
    assert.equal(readFileSync(calls, 'utf8'), 'install bun@1.4.5\nwhere bun@1.4.5\n')
    assert.equal(readFileSync(pathFile, 'utf8'), `${earlierPath}${installed}/bin\n`)
  })

  it('stops and leaves the path as it was when mise install succeeds but its lookup fails', () => {
    setBun(0o755)
    let result = install({ status: 1, output: '' })

    assert.equal(result.status, 1, result.stdout + result.stderr)
    assert.match(result.stdout, /::error::mise installed bun@1\.4\.5 but can't say where/)
    assert.equal(readFileSync(pathFile, 'utf8'), earlierPath)
  })

  it('stops and leaves the path as it was when the lookup names no folder', () => {
    setBun(0o755)
    let result = install({ status: 0, output: '' })

    assert.equal(result.status, 1, result.stdout + result.stderr)
    assert.match(result.stdout, /::error::mise names "" for bun@1\.4\.5, which holds no executable bin\/bun/)
    assert.equal(readFileSync(pathFile, 'utf8'), earlierPath)
  })

  for (let [missing, mode] of [
    ['no bin/bun', undefined],
    ['a bin/bun it may not run', 0o644],
  ] as const) {
    it(`stops and leaves the path as it was when the folder holds ${missing}`, () => {
      setBun(mode)
      let result = install({ status: 0, output: installed })

      assert.equal(result.status, 1, result.stdout + result.stderr)
      assert.ok(
        result.stdout.includes(`::error::mise names "${installed}" for bun@1.4.5, which holds no executable bin/bun`),
        result.stdout,
      )
      assert.equal(readFileSync(pathFile, 'utf8'), earlierPath)
    })
  }
})

describe("the Pages workflow's registry step", () => {
  let scratch = ''
  let stubs = ''
  let calls = ''

  before(() => {
    scratch = mkdtempSync(join(tmpdir(), 'remixcn-pages-registry-'))
    stubs = join(scratch, 'bin')
    calls = join(scratch, 'bun-calls')
    mkdirSync(stubs)
    writeFileSync(join(stubs, 'bun'), '#!/bin/sh\necho "$*" >> "$BUN_CALLS"\n')
    chmodSync(join(stubs, 'bun'), 0o755)
  })

  after(() => {
    rmSync(scratch, { recursive: true, force: true })
  })

  function check(commit: string) {
    rmSync(calls, { force: true })
    return runStep('Check the registry', commit, {
      PATH: `${stubs}${delimiter}${process.env.PATH ?? ''}`,
      BUN_CALLS: calls,
    })
  }

  it('deploys the registry the site build checked, without building it again', () => {
    assert.match(
      readFileSync(join(root, 'apps/docs/build.ts'), 'utf8'),
      /^import \{ buildCheckedRegistry \} from '\.\.\/\.\.\/scripts\/registry-checks\.ts'$/m,
    )
    let result = check(root)

    assert.equal(result.status, 0, result.stdout + result.stderr)
    assert.equal(existsSync(calls), false)
  })

  it('builds it again with its checks for an earlier commit, whose site build skipped them', () => {
    let earlier = join(scratch, 'earlier')
    mkdirSync(join(earlier, 'scripts'), { recursive: true })
    let result = check(earlier)

    assert.equal(result.status, 0, result.stdout + result.stderr)
    assert.equal(readFileSync(calls, 'utf8'), 'run build:registry -- --out dist/site/r\n')
  })
})
