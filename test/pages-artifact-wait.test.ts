// Runs the Pages workflow's artifact wait (#836) against scripted listings of
// the artifact service, followed by the pinned deploy action's one lookup, as
// the job runs them. Two manual runs failed when that lookup came less than
// half a second after the upload finalized and the listing was still empty,
// and a rerun of one failed on the second upload under the same name.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { type ListedArtifact, recovery, retryDelaysSeconds, run } from '../.github/actions/pages-artifact-wait/wait.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const name = 'github-pages'
const upload: ListedArtifact = { name, id: 16214406530 }
const token = 'eyJhbGciOiJIUzI1NiJ9.eyJzY3AiOiJBY3Rpb25zLlJlc3VsdHM6cnVuOmpvYiJ9.c2lnbmF0dXJl'

/** The artifact service: each lookup gets the next listing, and the last one stays, or throws an error it's given. */
function service(listings: (readonly ListedArtifact[] | Error)[]) {
  let lookups = 0
  return {
    get lookups() {
      return lookups
    },
    list: async () => {
      let listing = listings[Math.min(lookups++, listings.length - 1)]!
      if (listing instanceof Error) throw listing
      return { artifacts: listing }
    },
  }
}

/** actions/deploy-pages' getArtifactMetadata at 368f825: one listing, by name, exactly one match. */
async function deployLookup(listing: { list: () => Promise<{ artifacts: readonly ListedArtifact[] }> }) {
  let { artifacts } = await listing.list()
  let found = artifacts.filter((artifact) => artifact.name === name)
  if (found.length === 0) {
    throw new Error(`No artifacts named "${name}" were found for this workflow run.`)
  }
  if (found.length > 1) {
    throw new Error(`Multiple artifacts named "${name}" were unexpectedly found for this workflow run.`)
  }
  return found[0]!
}

/** The job after the upload check: the wait, then the deploy action only once the wait passed. */
async function job(listing: ReturnType<typeof service>, id = String(upload.id)) {
  let slept: number[] = []
  let log: string[] = []
  let failure = await run({
    input: (input) => (input === 'name' ? name : id),
    list: listing.list,
    sleep: async (seconds) => {
      slept.push(seconds)
    },
    info: (message) => log.push(message),
    secrets: [token],
  })
  let deployed = failure === undefined ? await deployLookup(listing) : undefined
  return { failure, deployed, slept, log, lookups: listing.lookups }
}

const sum = (seconds: readonly number[]) => seconds.reduce((total, next) => total + next, 0)

describe('the Pages artifact wait', () => {
  it('reproduces the failure: the deploy lookup right after the upload finds no artifact', async () => {
    let listing = service([[], [upload]])

    await assert.rejects(deployLookup(listing), /No artifacts named "github-pages" were found for this workflow run/)
  })

  it('waits through empty listings, then lets the deploy action find the one upload with one lookup', async () => {
    let listing = service([[], [], [], [upload]])
    let result = await job(listing)

    assert.equal(result.failure, undefined)
    assert.deepEqual(result.deployed, upload)
    assert.deepEqual(result.slept, [1, 2, 4])
    assert.equal(result.lookups, 5)
    assert.ok(result.log.at(-1)!.includes('after 4 lookups and 7 seconds of waiting'), result.log.join('\n'))
  })

  it('deploys at once when the upload is listed on the first lookup', async () => {
    let result = await job(service([[upload]]))

    assert.equal(result.failure, undefined)
    assert.deepEqual(result.deployed, upload)
    assert.deepEqual(result.slept, [])
    assert.equal(result.lookups, 2)
  })

  it('keeps waiting while only artifacts of other names are listed', async () => {
    let other = { name: 'diagnostics-e2e', id: 7 }
    let result = await job(service([[other], [other, { name: 'github-pages-preview', id: 8 }], [other, upload]]))

    assert.equal(result.failure, undefined)
    assert.deepEqual(result.deployed, upload)
    assert.deepEqual(result.slept, [1, 2])
  })

  it('covers the published delay of about 46 seconds within a budget of about a minute', () => {
    assert.ok(sum(retryDelaysSeconds) >= 46 && sum(retryDelaysSeconds) <= 60, String(retryDelaysSeconds))
  })

  it('stops within its budget and deploys nothing when the listing stays empty', async () => {
    let result = await job(service([[]]))

    assert.equal(result.deployed, undefined)
    assert.deepEqual(result.slept, retryDelaysSeconds)
    assert.equal(result.lookups, retryDelaysSeconds.length + 1)
    assert.ok(sum(result.slept) <= 60)
    assert.ok(
      result.failure?.startsWith(
        `The artifact service still lists no artifact named "github-pages" for this run after 8 lookups over 60 seconds, though the upload finalized it as ID ${upload.id}.`,
      ),
      result.failure,
    )
    assert.ok(result.failure?.endsWith(recovery), result.failure)
  })

  it('stops at once and deploys nothing when a rerun left two artifacts of the name', async () => {
    let rerun = [
      { name, id: 16204396730 },
      { name, id: 16204591839 },
    ]
    await assert.rejects(deployLookup(service([rerun])), /Multiple artifacts named "github-pages"/)

    let result = await job(service([rerun]), '16204591839')

    assert.equal(result.deployed, undefined)
    assert.deepEqual(result.slept, [])
    assert.equal(result.lookups, 1)
    assert.ok(
      result.failure?.includes('lists 2 artifacts named "github-pages" for this run (IDs 16204396730, 16204591839)'),
    )
    assert.ok(result.failure?.includes(`Don't use "Re-run jobs"`), result.failure)
  })

  it('stops at once and deploys nothing when the listed artifact is another upload', async () => {
    let result = await job(service([[{ name, id: 99 }]]))

    assert.equal(result.deployed, undefined)
    assert.equal(result.lookups, 1)
    assert.ok(
      result.failure?.includes(`lists "github-pages" as ID 99, not the upload's ID ${upload.id}`),
      result.failure,
    )
  })

  it('stops at once and deploys nothing when a lookup fails, without printing the token', async () => {
    let result = await job(
      service([new Error(`Failed request: (403) Forbidden for token ${token}\nand ${token.replace('c2ln', 'b3Ro')}`)]),
    )

    assert.equal(result.deployed, undefined)
    assert.deepEqual(result.slept, [])
    assert.equal(result.lookups, 1)
    assert.ok(
      result.failure?.startsWith(
        "Listing this run's artifacts failed: Failed request: (403) Forbidden for token *** and ***.",
      ),
      result.failure,
    )
    assert.ok(!result.failure?.includes('eyJ'), result.failure)
  })

  it('looks nothing up when the upload step gave no artifact ID', async () => {
    let listing = service([[upload]])
    let result = await job(listing, '')

    assert.equal(result.deployed, undefined)
    assert.equal(listing.lookups, 0)
    assert.ok(result.failure?.startsWith('The upload step gave no artifact ID ("")'), result.failure)
  })

  it('takes the inputs the Pages workflow passes it', () => {
    let action = readFileSync(join(root, '.github/actions/pages-artifact-wait/action.yml'), 'utf8')
    let workflow = readFileSync(join(root, '.github/workflows/pages.yml'), 'utf8')
    let step = workflow
      .split('      - name: Wait until the deploy action can find the upload\n')[1]!
      .split('      - ')[0]!

    let declared = [...action.matchAll(/^ {2}([\w-]+):\n {4}description:/gm)].map((match) => match[1])
    let passed = [...step.split('        with:\n')[1]!.matchAll(/^ {10}([\w-]+):/gm)].map((match) => match[1])
    assert.deepEqual(declared, ['name', 'artifact-id'])
    assert.deepEqual(passed, declared)
    assert.match(action, /^ {2}using: node24\n {2}main: index\.ts$/m)
  })
})
