/** A CI job's passing `Run the lane` steps, and why they only estimate it, beyond a small sample. */
export interface StepSamples {
  /** Each passing job's step in seconds, as GitHub reports it, one per job. */
  seconds: number[]
  estimate?: string
}

const newShards = 'the passing runs of the 2/3/3 split of #259 alone, until 20 of them measure it'

/**
 * The `Run the lane` step of each CI job, once for every passing job, in run
 * order: main's runs 47012869079, 47015873009 and 47016517288, from 6795157 to
 * bf38388, and the pull request runs 47012616204, 47014192062, 47014358431,
 * 47016291263, 47018008599, 47019509130, 47019852890, 47020255167, 47020497495 and
 * 47022062453 on that main (#259). A job that failed or ran out of time counts in
 * none. The server test lanes changed in #328, which shares one site build between
 * the Pages artifact's tests and the site build's, so their steps come from the 14
 * runs since it reached main, every test job of which passed: main's runs
 * 47048656346, 47052548874 and 47056247908, and the pull request runs
 * 47049068664, 47049149929, 47049420894, 47050470836, 47050704511, 47052139477,
 * 47052982056, 47054617482, 47059095443, 47064289834 and 47065075120. `jobLimits()` in `lanes.ts` gives each job limits from the 95th
 * percentile of its own steps. Refresh a job's steps from complete passing runs
 * when its work changes, such as when its shard gets other files.
 *
 * The e2e shards got other files in #259: two in Chromium and three each in
 * Firefox and WebKit. So their steps come from runs of those files alone: runs
 * 47028784844 at 275df26, where each of them passed on `defaultLimits`,
 * 47030308536 at ee8a359 and 47067565878 at f5eb0f4 of #259's pull request. Before
 * the last, main's #329 added `docs/component-parity/capture.test.e2e.ts`, which
 * takes 1 or 2 seconds in Firefox and WebKit and joins one of their shards, but 56
 * seconds in Chromium, where it moves 13 files between the shards. So Chromium's
 * shards take their steps from 47067565878 alone, where they passed on
 * `defaultLimits`. Add each later complete
 * passing run's steps until a shard has 20; until then Firefox's and WebKit's
 * shards get 50% headroom.
 */
export const laneSteps: Record<string, StepSamples> = {
  format: { seconds: [14, 13, 19, 14, 15, 14, 14, 15, 15, 15, 20, 14, 15] },
  lint: { seconds: [1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 0, 0, 0] },
  typecheck: { seconds: [3, 3, 4, 4, 4, 2, 4, 3, 2, 3, 3, 2, 3] },
  'test (Node 24.3.0)': { seconds: [174, 179, 176, 263, 177, 180, 178, 205, 194, 178, 179, 178, 181, 156] },
  'test (Node 26.13.0)': { seconds: [238, 172, 167, 165, 164, 240, 167, 231, 165, 168, 172, 157, 169, 185] },
  'browser (chromium)': { seconds: [133, 132, 131, 128, 135, 131, 132, 132, 131, 132, 131, 135, 131] },
  'browser (firefox)': { seconds: [140, 140, 143, 140, 148, 138, 147, 140, 141, 139, 140, 140, 139] },
  'browser (webkit)': { seconds: [136, 150, 135, 139, 134, 126, 136, 144, 145, 139, 144, 135, 135] },
  components: { seconds: [1, 2, 2, 1, 2, 1, 2, 2, 2, 1, 2, 1, 2] },
  secrets: { seconds: [0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1] },
  'build (Node 24.3.0)': { seconds: [1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0] },
  'build (Node 26.13.0)': { seconds: [0, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1] },
  registry: { seconds: [2, 1, 1, 1, 2, 2, 2, 2, 1, 2, 2, 1, 2] },
  site: { seconds: [57, 72, 57, 56, 56, 77, 72, 75, 56, 57, 46, 57, 56] },
  'e2e (chromium, shard 1/2)': { seconds: [215], estimate: newShards },
  'e2e (chromium, shard 2/2)': { seconds: [235], estimate: newShards },
  'e2e (firefox, shard 1/3)': { seconds: [342, 396, 288], estimate: newShards },
  'e2e (firefox, shard 2/3)': { seconds: [322, 308, 262], estimate: newShards },
  'e2e (firefox, shard 3/3)': { seconds: [243, 313, 237], estimate: newShards },
  'e2e (webkit, shard 1/3)': { seconds: [230, 344, 222], estimate: newShards },
  'e2e (webkit, shard 2/3)': { seconds: [310, 275, 238], estimate: newShards },
  'e2e (webkit, shard 3/3)': { seconds: [259, 322, 254], estimate: newShards },
}
