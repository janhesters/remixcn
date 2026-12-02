import { execFileSync } from 'node:child_process'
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
