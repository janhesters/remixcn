import { execFileSync, spawnSync } from 'node:child_process'
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { checkPagesWorkflow, checkWorkflow } from '../scripts/contracts.ts'
import { supportedNode } from '../scripts/lanes.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const workflowFiles = readdirSync(`${root}/.github/workflows`)
  .sort()
  .map((file) => `.github/workflows/${file}`)

function read(file: string) {
  return readFileSync(`${root}/${file}`, 'utf8')
}

/** One job of the CI workflow, from its key to the next job. */
function job(key: string) {
  let workflow = read('.github/workflows/ci.yml')
  let start = workflow.indexOf(`\n  ${key}:\n`)
  assert.ok(start >= 0, `job ${key}`)
  let rest = workflow.slice(start + 1)
  let end = rest.slice(1).search(/^ {2}\S/m)
  return end === -1 ? rest : rest.slice(0, end + 1)
}

/** Runs the CI job's script, as GitHub runs it in bash, with the results of the plan and the lane matrix. */
function gate(plan: string, lanes: string) {
  let script = /^ {8}run: \|\n((?: {10}.*\n)+)/m
    .exec(job('ci'))![1]!
    .split('\n')
    .map((line) => line.slice(10))
    .join('\n')
  return spawnSync('bash', ['-e', '-c', script], {
    env: { ...process.env, PLAN: plan, LANES: lanes },
    encoding: 'utf8',
  })
}

function lines(pattern: RegExp) {
  return workflowFiles.flatMap((file) => [...read(file).matchAll(pattern)].map((match) => match[1]))
}

describe('CI', () => {
  it('keeps CI within its contract, and the Pages deployment within its own (R-1202)', () => {
    assert.deepEqual(workflowFiles, ['.github/workflows/ci.yml', '.github/workflows/pages.yml'])
    assert.deepEqual(checkWorkflow(read('.github/workflows/ci.yml')), [])
    assert.deepEqual(checkPagesWorkflow(read('.github/workflows/pages.yml')), [])
  })

  it('runs on the Node versions the workspace supports', () => {
    let { engines } = JSON.parse(read('package.json'))

    assert.equal(engines.node, `>=${supportedNode.oldest}`)
    assert.deepEqual([...new Set(lines(/^\s*node-version:\s*(.+)$/gm))], [supportedNode.oldest, '${{ matrix.node }}'])
  })

  it('installs the pinned Bun from the frozen lockfile', () => {
    let { packageManager } = JSON.parse(read('package.json'))

    assert.match(packageManager, /^bun@\d+\.\d+\.\d+$/)
    assert.deepEqual([...new Set(lines(/^\s*bun-version-file:\s*(.+)$/gm))], ['package.json'])
    assert.equal(lines(/uses: (oven-sh\/setup-bun)@/g).length, lines(/bun-version-file: (package\.json)/g).length)
    assert.deepEqual([...new Set(lines(/^\s*- run: (bun install.*)$/gm))], ['bun install --frozen-lockfile'])
  })

  it("takes each lane job's limits from its matrix entry", () => {
    let lane = read('.github/workflows/ci.yml').split(/^ {2}lane:$/m)[1]

    assert.match(lane, /^ {4}timeout-minutes: \$\{\{ matrix\.jobMinutes \}\}$/m)
    assert.match(
      lane,
      /- name: Install the browser and its system libraries\n(?: {8}.+\n)*? {8}timeout-minutes: \$\{\{ matrix\.installMinutes \}\}\n(?: {8}.+\n)*? {8}run: node_modules\/\.bin\/playwright install --with-deps "\$PROJECT"$/m,
    )
    assert.match(
      lane,
      /- name: Run the lane\n {8}timeout-minutes: \$\{\{ matrix\.testMinutes \}\}\n {8}run: bun run check "\$LANE"/,
    )
  })

  it("passes check the deadline of a browser lane's project", () => {
    let lane = read('.github/workflows/ci.yml').split(/^ {2}lane:$/m)[1]

    assert.match(lane, /^ {6}DEADLINE: \$\{\{ matrix\.deadlineMinutes \}\}$/m)
    assert.match(
      lane,
      /- name: Run the lane\n(?: {8}.+\n)*? {8}run: bun run check .*\$\{DEADLINE:\+--deadline-minutes "\$DEADLINE"\}/,
    )
  })

  it("passes check a shard's place, and names each job's diagnostics with its shard", () => {
    let lane = job('lane')

    assert.match(lane, /^ {4}env:\n(?: {6}.+\n)* {6}SHARD: \$\{\{ matrix\.shard \}\}$/m)
    assert.match(lane, /- name: Run the lane\n(?: {8}.+\n)*? {8}run: bun run check .*\$\{SHARD:\+--shard "\$SHARD"\}/)
    assert.match(lane, /^ {10}name: diagnostics-\$\{\{ matrix\.artifact \}\}$/m)
    assert.match(lane, /^ {6}fail-fast: false$/m)
  })

  it('runs every lane job, the e2e shards too, in one matrix after the plan, and nothing else but the CI job', () => {
    let workflow = read('.github/workflows/ci.yml')

    assert.deepEqual(
      [...workflow.slice(workflow.indexOf('\njobs:\n')).matchAll(/^ {2}([\w-]+):$/gm)].map(([, key]) => key),
      ['plan', 'lane', 'ci'],
    )
    assert.match(job('lane'), /^ {8}include: \$\{\{ fromJSON\(needs\.plan\.outputs\.matrix\) \}\}$/m)
  })

  it('reports one check named CI that waits for the plan and the whole lane matrix, whatever they end with', () => {
    let ci = job('ci')

    assert.match(ci, /^ {4}name: CI$/m)
    assert.match(ci, /^ {4}needs: \[plan, lane\]$/m)
    assert.match(ci, /^ {4}if: \$\{\{ always\(\) \}\}$/m)
    assert.ok(ci.includes('PLAN: ${{ needs.plan.result }}\n'))
    assert.ok(ci.includes('LANES: ${{ needs.lane.result }}\n'))
  })

  it('passes CI only when the plan and every lane job succeeded', () => {
    assert.equal(gate('success', 'success').status, 0)
    let cases = [
      ['failure', 'skipped', 'a failed plan, which skips the lanes'],
      ['cancelled', 'skipped', 'a canceled plan'],
      ['skipped', 'skipped', 'a skipped plan'],
      ['success', 'failure', 'a failed lane job, such as one shard'],
      ['success', 'cancelled', 'a canceled lane job'],
      ['success', 'skipped', 'skipped lane jobs'],
      ['success', '', 'a missing result'],
    ]
    for (let [planResult, lanesResult, what] of cases) {
      let { status, stdout } = gate(planResult!, lanesResult!)
      assert.notEqual(status, 0, what)
      assert.ok(stdout.includes(`The plan ended with: ${planResult}. The lane jobs ended with: ${lanesResult}.`), what)
    }
  })

  it("skips Ubuntu's us-west-2 mirror before every browser install, keeping APT's other sources and signatures", () => {
    let lane = read('.github/workflows/ci.yml').split(/^ {2}lane:$/m)[1]
    let steps = lane.split(/^ {6}- /m)
    let mirror = steps.findIndex((step) => step.startsWith("name: Use Ubuntu's primary archive"))
    let install = steps.findIndex((step) => step.startsWith('name: Install the browser and its system libraries'))

    assert.ok(mirror > 0 && mirror < install, 'the mirror step runs before the install')
    assert.match(steps[install], /^ {8}if: matrix\.project$/m)
    assert.match(steps[mirror], /^ {8}if: matrix\.project$/m)
    assert.match(steps[mirror], /sudo sed -i -E "s#\$slow#https:\/\/archive\.ubuntu\.com\/ubuntu\/\\1#" "\$list"/)
    assert.doesNotMatch(lane, /allow-unauthenticated|AllowInsecureRepositories|trusted=yes/)
  })

  it("hands APT only cached Ubuntu packages that match its signed index, and keeps APT's own sandboxed folder", () => {
    let lane = read('.github/workflows/ci.yml').split(/^ {2}lane:$/m)[1]
    let steps = lane.split(/^ {6}- /m)
    let at = (name: string) => steps.findIndex((step) => step.startsWith(`name: ${name}`))
    let restore = at("Restore the browser's Ubuntu packages")
    let verify = at("Hand APT the cached packages that match Ubuntu's signed index")
    let install = at('Install the browser and its system libraries')
    let keep = at("Keep APT's downloads for the cache")

    assert.ok(
      at('Read the runner image') < restore && restore < verify && verify < install && install < keep,
      'the packages are checked before the install and kept after it',
    )
    assert.match(steps[restore], /^ {8}if: matrix\.project$/m)
    assert.match(steps[restore], /^ {10}path: ~\/\.cache\/apt-archives$/m)
    assert.match(
      steps[restore],
      /^ {10}key: apt-\$\{\{ steps\.image\.outputs\.version \}\}-playwright-\$\{\{ steps\.playwright\.outputs\.version \}\}-\$\{\{ matrix\.project \}\}$/m,
    )
    assert.match(steps[verify], /^ {8}if: matrix\.project && steps\.apt-cache\.outputs\.cache-hit == 'true'$/m)
    assert.match(steps[verify], /sudo apt-get update\n\s+node scripts\/apt-archives\.ts ~\/\.cache\/apt-archives > /)
    assert.match(steps[keep], /^ {8}if: matrix\.project && steps\.apt-cache\.outputs\.cache-hit != 'true'$/m)
    assert.doesNotMatch(lane, /Dir::Cache|APT::Sandbox|apt\.conf\.d/)
  })

  it("replaces only Ubuntu's us-west-2 mirror entry, and leaves a list without it as it was", () => {
    let step = read('.github/workflows/ci.yml').split(
      /^ {6}- name: Use Ubuntu's primary archive instead of the us-west-2 mirror\n/m,
    )[1]!
    let script = /^ {8}run: \|\n((?: {10}.*\n)+)/m
      .exec(step)![1]!
      .split('\n')
      .map((line) => line.slice(10))
      .join('\n')
    assert.match(script, /^list=\/etc\/apt\/apt-mirrors\.txt$/m)
    let local = script.replace(/^list=.*$/m, 'list="$1"').replaceAll('sudo ', '')

    function runOn(list: string) {
      let dir = mkdtempSync(join(tmpdir(), 'remixcn-mirrors-'))
      try {
        let file = join(dir, 'apt-mirrors.txt')
        writeFileSync(file, list)
        execFileSync('bash', ['-e', '-c', local, 'mirror-step', file], { stdio: 'pipe' })
        return readFileSync(file, 'utf8')
      } finally {
        rmSync(dir, { recursive: true, force: true })
      }
    }

    let others = 'http://azure.archive.ubuntu.com/ubuntu/\tpriority:2\nhttps://archive.ubuntu.com/ubuntu/\tpriority:3\n'
    assert.equal(
      runOn(`http://us-west-2.ec2.archive.ubuntu.com/ubuntu/\tpriority:1\n${others}`),
      `https://archive.ubuntu.com/ubuntu/\tpriority:1\n${others}`,
    )
    assert.equal(runOn(others), others)
  })

  it('uploads the diagnostics folder, whose name starts with a dot', () => {
    let lane = read('.github/workflows/ci.yml').split(/^ {2}lane:$/m)[1]
    let upload = lane.split(/^ {6}- /m).find((step) => step.startsWith('name: Upload the diagnostics')) ?? ''

    assert.match(upload, /^ {10}path: \.diagnostics$/m)
    assert.match(upload, /^ {10}include-hidden-files: true$/m)
  })

  it('keys each cache by the lockfile or the Playwright version it holds', () => {
    let keys = lines(/^\s*key:\s*(.+)$/gm)

    assert.ok(keys.length > 0)
    for (let key of keys) {
      assert.match(key, /hashFiles\('bun\.lock'\)|steps\.playwright\.outputs\.version/, key)
    }
  })
})
