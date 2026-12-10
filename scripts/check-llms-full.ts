// Keeps 64 KiB free under llms-full.txt's 4 MiB limit in a pull request's site (#1071): the static CI job runs it on
// the site its site lane just built, so a change that leaves less room fails the required CI check, while a site
// build and a release still stop only at the limit itself.
// Usage: node scripts/check-llms-full.ts <site folder>
//   It reads the folder's llms-full.txt as UTF-8 bytes and fails when it's missing, isn't valid UTF-8, passes the
//   limit or leaves less than the margin, naming the bytes to free. In GitHub Actions, it writes the job's summary and
//   an error annotation too.
import { appendFileSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import { catalogFiles, llmsFullRoom, type LlmsFullRoom } from '../apps/docs/app/catalog.ts'

const file = catalogFiles.llmsFull

function plural(count: number, word: string) {
  return `${count} ${word}${count === 1 ? '' : 's'}`
}

/** What the check says about llms-full.txt's room: a pass, or a failure that names the bytes to free. */
export function judgeRoom(room: LlmsFullRoom): { ok: boolean; message: string } {
  let { bytes, limit, margin, remaining, allowed, toFree } = room
  let left =
    remaining < 0
      ? `${plural(-remaining, 'byte')} over its limit of ${limit} bytes`
      : `${plural(remaining, 'byte')} left under its limit of ${limit} bytes`
  if (toFree === 0) {
    return {
      ok: true,
      message: `${file} is ${bytes} bytes, ${left}, so it keeps the ${margin} bytes a change must leave free.`,
    }
  }
  return {
    ok: false,
    message: `${file} is ${bytes} bytes, ${left}. A change must leave ${margin} bytes free, so ${file} may hold at most ${allowed} bytes: free ${plural(toFree, 'byte')}, such as by shortening the pages' Markdown twins.`,
  }
}

/** Reads the site folder's llms-full.txt and judges its room, or says why it can't. */
export function checkSite(folder: string): { ok: boolean; message: string } {
  let path = join(folder, file)
  let content: Uint8Array
  try {
    content = readFileSync(path)
  } catch (error) {
    let code = (error as NodeJS.ErrnoException).code ?? 'an unknown error'
    return {
      ok: false,
      message: `${path} can't be read (${code}): the site build must write ${file} before this check.`,
    }
  }
  try {
    new TextDecoder('utf-8', { fatal: true }).decode(content)
  } catch {
    return { ok: false, message: `${path} isn't valid UTF-8.` }
  }
  return judgeRoom(llmsFullRoom(content.byteLength))
}

if (import.meta.main) {
  let [folder, ...rest] = process.argv.slice(2)
  if (!folder || rest.length > 0) {
    console.error('Usage: node scripts/check-llms-full.ts <site folder>')
    process.exit(2)
  }
  let { ok, message } = checkSite(folder)
  let env = process.env
  if (env.GITHUB_STEP_SUMMARY) appendFileSync(env.GITHUB_STEP_SUMMARY, `### ${file}\n\n${ok ? '✓' : '✗'} ${message}\n`)
  if (ok) {
    console.log(`✓ ${message}`)
  } else {
    console.error(`✗ ${message}`)
    if (env.GITHUB_ACTIONS === 'true') {
      console.log(
        `::error title=${file} room::${message.replaceAll('%', '%25').replaceAll('\r', '%0D').replaceAll('\n', '%0A')}`,
      )
    }
    process.exitCode = 1
  }
}
