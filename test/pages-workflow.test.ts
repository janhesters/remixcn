// Runs the Pages workflow's own shell steps on a small site, as the runner
// would (#39): the checksum step must list the same bytes as a release
// build's site.SHA256SUMS, and the upload check must refuse an archive that
// lost a file, as the upload action's default drops .nojekyll.
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { after, before, describe, it } from 'remix/test'

import { checksumList, sha256 } from '../scripts/site-checksums.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const workflow = readFileSync(join(root, '.github/workflows/pages.yml'), 'utf8')

/** The `run: |` script of the step the workflow names `name`, without its indentation. */
function stepScript(name: string): string {
  let lines = workflow.split('\n')
  let start = lines.indexOf(`      - name: ${name}`)
  assert.ok(start !== -1, `pages.yml has no step named ${name}`)
  let run = lines.indexOf('        run: |', start)
  let script: string[] = []
  for (let line of lines.slice(run + 1)) {
    if (line !== '' && !line.startsWith('          ')) break
    script.push(line.slice(10))
  }
  return script.join('\n')
}

/** Runs a step's script with bash as GitHub's runner does: errexit and pipefail. */
function runStep(name: string, cwd: string, env: Record<string, string>) {
  return spawnSync('bash', ['--noprofile', '--norc', '-eo', 'pipefail', '-c', stepScript(name)], {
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

  it("refuses an upload without hidden files, as the action's default makes it", () => {
    archive(site, join(runnerTemp, 'artifact.tar'), false)
    let result = runStep("Check that the upload holds exactly the site's files", scratch, { RUNNER_TEMP: runnerTemp })
    assert.equal(result.status, 1)
    assert.match(result.stdout, /^-\.nojekyll$/m)
    assert.match(result.stdout, /doesn't hold exactly the files of the checked site/)
  })
})
