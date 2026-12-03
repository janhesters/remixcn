/** A CI job's passing `Run the lane` steps, and why they only estimate it, beyond a small sample. */
export interface StepSamples {
  /** Each passing job's step in seconds, as GitHub reports it, one per job. */
  seconds: number[]
  estimate?: string
}

const newShards = 'the passing runs of the 2/3/3 split of #259 alone, until 20 of them measure it'
const siteShard = "the passing runs of #366's WebKit assignment alone, until 20 of them measure it"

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
 *
 * Chromium's shard 2/2 ran out of its six minutes from that one step (#366), so it
 * takes its steps from the 20 passing jobs that ran its current 30 files in the
 * same order, each with a passing suite summary: main's runs 47091001025 and
 * 47096898328, and the pull request runs 47067565878, 47078830662, 47088793802,
 * 47091312601, 47091536457, 47093000170, 47093490326, 47093839990, 47093924626,
 * 47094348258, 47095006963, 47095750522, 47095996287, 47096214594, 47098609487,
 * 47100031885, 47100979453 and 47102585475.
 *
 * WebKit's shards got other files in #366, which runs every file that shares the
 * site build in shard 1/3. So their steps come from runs of those files alone:
 * run 47099630460 of #370 at 5307de2, where each of them passed, and main's
 * runs 47114659652, 47118944654, 47123211941 and 47126071717, from a608d8f to
 * b91846a, which ran the same files in each shard. Shard 1/3 took up to 414
 * seconds there, past the 385 that one step allowed, and ran out of its seven
 * minutes on #214 (run 47127798753). #264 then added
 * `test/site-canvas.test.e2e.ts`, which shares the site build, to shard 1/3,
 * and moved three short files to the others. On main's run 47134252597 shard 1/3
 * ran out of its seven minutes with five of its 13 files left, which took about
 * three minutes side by side before. Until passing runs measure those files,
 * these steps stand for them.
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
  'e2e (chromium, shard 2/2)': {
    seconds: [235, 296, 307, 238, 297, 243, 237, 248, 249, 295, 290, 326, 251, 293, 242, 240, 252, 289, 251, 309],
  },
  'e2e (firefox, shard 1/3)': { seconds: [342, 396, 288], estimate: newShards },
  'e2e (firefox, shard 2/3)': { seconds: [322, 308, 262], estimate: newShards },
  'e2e (firefox, shard 3/3)': { seconds: [243, 313, 237], estimate: newShards },
  'e2e (webkit, shard 1/3)': { seconds: [257, 265, 410, 285, 414], estimate: siteShard },
  'e2e (webkit, shard 2/3)': { seconds: [229, 249, 236, 291, 191], estimate: siteShard },
  'e2e (webkit, shard 3/3)': { seconds: [271, 231, 343, 304, 359], estimate: siteShard },
}
