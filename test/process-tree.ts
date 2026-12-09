// Reads and stops the processes a test fixture started, with their children, which a stop of the
// fixture's own process leaves running: test/cleanup-fixture.ts stops a runner and its browser, and
// test/run-node.ts a workspace script and the compiler it waits on (#259, #338).
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { setTimeout as delay } from 'node:timers/promises'

/** How long listing the processes may take, so a stop that can't list them fails rather than hangs. */
const psLimitMs = 5_000

/** Each process under `pid`, with its process group, read before any of them stops, since a stopped parent leaves its children to init. */
export function processTree(pid: number) {
  let table = execFileSync('ps', ['-A', '-o', 'pid=,ppid=,pgid='], { encoding: 'utf8', timeout: psLimitMs })
    .trim()
    .split('\n')
    .map((line) => line.trim().split(/\s+/).map(Number))
  let tree = new Map<number, number>()
  let parents = [pid]
  while (parents.length > 0) {
    let parent = parents.pop()!
    for (let [child, ppid, pgid] of table) {
      if (child === parent) tree.set(child, pgid)
      if (ppid === parent && !tree.has(child)) parents.push(child)
    }
  }
  let own = table.find(([child]) => child === process.pid)?.[2]
  return { pids: [...tree.keys()], groups: [...new Set(tree.values())].filter((group) => group !== own) }
}

/** Sends `signal` to each process, or with `group`, to each process group, skipping one that's gone. */
export function signalAll(ids: number[], signal: NodeJS.Signals, { group = false } = {}) {
  for (let id of ids) {
    try {
      process.kill(group ? -id : id, signal)
    } catch {}
  }
}

/** Whether `pid` still runs. A zombie, which only waits for its parent to read its status, doesn't. */
export function alive(pid: number) {
  try {
    process.kill(pid, 0)
  } catch {
    return false
  }
  try {
    return readFileSync(`/proc/${pid}/stat`, 'utf8').split(') ').at(-1)![0] !== 'Z'
  } catch {
    return !existsSync('/proc/self')
  }
}

/** Whether every one of `pids` exited within `ms`. */
export async function exited(pids: number[], ms: number) {
  for (let until = Date.now() + ms; pids.some(alive) && Date.now() < until;) await delay(100)
  return !pids.some(alive)
}
