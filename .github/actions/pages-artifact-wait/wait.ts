// Waits until the Actions Results artifact service lists the Pages upload of
// this run, before the deploy action looks it up (#836). The pinned
// actions/deploy-pages lists this run's artifacts once, keeps those with its
// artifact name, and stops on zero or several. Right after the upload
// finalized, that listing can still be empty for a while. This lists the same
// way, with the same client call, and retries only while the name has no
// match, so the deploy action's one lookup then finds exactly the upload.

/** An artifact as the client's `listArtifacts()` returns it. */
export interface ListedArtifact {
  name: string
  id: number
}

/** The client's `listArtifacts()` without options: this run's artifacts, from the Actions Results service. */
export type ListArtifacts = () => Promise<{ artifacts: readonly ListedArtifact[] }>

/** The seconds between lookups after the first one, which runs at once: 60 in all. */
export const retryDelaysSeconds: readonly number[] = [1, 2, 4, 8, 15, 15, 15]

export type WaitOutcome =
  | { status: 'found'; lookups: number; waitedSeconds: number }
  | { status: 'missing'; lookups: number; waitedSeconds: number }
  | { status: 'duplicate'; lookups: number; ids: number[] }
  | { status: 'mismatch'; lookups: number; id: number }
  | { status: 'error'; lookups: number; error: unknown }

export interface WaitOptions {
  list: ListArtifacts
  name: string
  id: number
  sleep: (seconds: number) => Promise<void>
  delays?: readonly number[]
}

/** Lists until the name has a match, then says whether it's exactly the upload. */
export async function waitForArtifact({
  list,
  name,
  id,
  sleep,
  delays = retryDelaysSeconds,
}: WaitOptions): Promise<WaitOutcome> {
  let waitedSeconds = 0
  for (let lookups = 1; ; lookups++) {
    let artifacts: readonly ListedArtifact[]
    try {
      ;({ artifacts } = await list())
    } catch (error) {
      return { status: 'error', lookups, error }
    }
    let matches = artifacts.filter((artifact) => artifact.name === name)
    if (matches.length > 1) return { status: 'duplicate', lookups, ids: matches.map((artifact) => artifact.id) }
    if (matches.length === 1) {
      return matches[0]!.id === id
        ? { status: 'found', lookups, waitedSeconds }
        : { status: 'mismatch', lookups, id: matches[0]!.id }
    }
    let delay = delays[lookups - 1]
    if (delay === undefined) return { status: 'missing', lookups, waitedSeconds }
    await sleep(delay)
    waitedSeconds += delay
  }
}

/** What a failed run's operator does: dispatch afresh, since a rerun adds a second upload under the same name. */
export const recovery =
  'Nothing was deployed. Start a fresh run for the same reviewed commit: Actions → Pages → Run workflow, from main, with the same commit. Don\'t use "Re-run jobs": a rerun uploads a second artifact under the same name to this run, and the deploy action refuses two.'

const jwtShaped = /\beyJ[\w-]*\.[\w-]*\.[\w-]*/g

/** An error's message on one line, without the runtime token or anything shaped like a token. */
export function describeError(error: unknown, secrets: readonly string[] = []): string {
  let message = error instanceof Error ? error.message : String(error)
  for (let secret of secrets) if (secret) message = message.split(secret).join('***')
  return message.replace(jwtShaped, '***').replace(/\s+/g, ' ').trim() || 'no message'
}

/** The log line of an outcome: what the lookup saw, and for a failure, how to recover. */
export function describeOutcome(outcome: WaitOutcome, name: string, id: number, secrets: readonly string[] = []) {
  let tries = (lookups: number) => `${lookups} lookup${lookups === 1 ? '' : 's'}`
  switch (outcome.status) {
    case 'found':
      return `The artifact service lists "${name}" as the upload's ID ${id} after ${tries(outcome.lookups)} and ${outcome.waitedSeconds} seconds of waiting, so the deploy action can find it.`
    case 'missing':
      return `The artifact service still lists no artifact named "${name}" for this run after ${tries(outcome.lookups)} over ${outcome.waitedSeconds} seconds, though the upload finalized it as ID ${id}. ${recovery}`
    case 'duplicate':
      return `The artifact service lists ${outcome.ids.length} artifacts named "${name}" for this run (IDs ${outcome.ids.join(', ')}), so the deploy action would refuse them. ${recovery}`
    case 'mismatch':
      return `The artifact service lists "${name}" as ID ${outcome.id}, not the upload's ID ${id}, so the deploy action would deploy another upload. ${recovery}`
    case 'error':
      return `Listing this run's artifacts failed: ${describeError(outcome.error, secrets)}. ${recovery}`
  }
}

/** The upload's ID from the step's input: a positive whole number, or undefined. */
export function parseArtifactId(input: string): number | undefined {
  if (!/^[1-9][0-9]*$/.test(input.trim())) return undefined
  let id = Number(input.trim())
  return Number.isSafeInteger(id) ? id : undefined
}

export interface RunOptions {
  input: (name: 'name' | 'artifact-id') => string
  list: ListArtifacts
  sleep: (seconds: number) => Promise<void>
  info: (message: string) => void
  secrets?: readonly string[]
  delays?: readonly number[]
}

/** The action: reads its inputs, waits, logs the outcome, and returns the failure that stops the job, if any. */
export async function run({ input, list, sleep, info, secrets = [], delays }: RunOptions): Promise<string | undefined> {
  let name = input('name').trim()
  let id = parseArtifactId(input('artifact-id'))
  if (!name) return 'The step names no artifact. Pass the name the upload used, such as github-pages.'
  if (id === undefined) {
    return `The upload step gave no artifact ID ("${input('artifact-id')}"), so nothing can be matched. ${recovery}`
  }

  info(`Waiting until the artifact service lists "${name}" as the upload's ID ${id}.`)
  let outcome = await waitForArtifact({
    list,
    name,
    id,
    delays,
    sleep: async (seconds) => {
      info(`No artifact named "${name}" is listed yet. Looking again in ${seconds} s.`)
      await sleep(seconds)
    },
  })
  let message = describeOutcome(outcome, name, id, secrets)
  if (outcome.status === 'found') {
    info(message)
    return undefined
  }
  return message
}
