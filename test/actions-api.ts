import { execFile, execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'

type Cleanup = { after: (fn: () => void) => void }

/** The repository the CI scripts' tests run as, with invented names. */
export const repository = 'acme/widgets'

/**
 * A git repository whose HEAD merges a pull request's head into main, as
 * GitHub's test merge does: main first. `files` join main's commit, such as
 * the workflow a script reads from its checkout.
 */
export function mergeRepository(t: Cleanup, { files = {} }: { files?: Record<string, string> } = {}) {
  let directory = mkdtempSync(join(tmpdir(), 'remixcn-base-'))
  t.after(() => rmSync(directory, { recursive: true, force: true }))
  let env = {
    ...process.env,
    GIT_AUTHOR_NAME: 'Ada Example',
    GIT_AUTHOR_EMAIL: 'ada@example.com',
    GIT_COMMITTER_NAME: 'Ada Example',
    GIT_COMMITTER_EMAIL: 'ada@example.com',
    GIT_CONFIG_GLOBAL: '/dev/null',
    GIT_CONFIG_NOSYSTEM: '1',
  }
  let git = (...args: string[]) => execFileSync('git', args, { cwd: directory, env, encoding: 'utf8' }).trim()
  git('init', '--quiet', '--initial-branch', 'main')
  writeFileSync(join(directory, 'a.txt'), 'main\n')
  for (let [path, content] of Object.entries(files)) {
    mkdirSync(dirname(join(directory, path)), { recursive: true })
    writeFileSync(join(directory, path), content)
  }
  git('add', '.')
  git('commit', '--quiet', '-m', 'Main')
  let base = git('rev-parse', 'HEAD')
  git('checkout', '--quiet', '-b', 'feature')
  writeFileSync(join(directory, 'b.txt'), 'feature\n')
  git('add', '.')
  git('commit', '--quiet', '-m', 'Feature')
  let head = git('rev-parse', 'HEAD')
  git('checkout', '--quiet', 'main')
  git('merge', '--quiet', '--no-ff', '-m', 'Merge', 'feature')
  return { directory, base, head, tested: git('rev-parse', 'HEAD') }
}

/** Serves what `answer` gives for each request, as the Actions API would, and records the requests. */
export async function actionsApi(t: Cleanup, answer: (url: URL) => { status: number; body: unknown }) {
  let requests: { url: URL; authorization?: string }[] = []
  let server = createServer((request, response) => {
    let url = new URL(request.url!, 'http://localhost')
    requests.push({ url, authorization: request.headers.authorization })
    let { status, body } = answer(url)
    response.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(body))
  })
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  t.after(() => server.close())
  return { url: `http://127.0.0.1:${(server.address() as AddressInfo).port}`, requests }
}

/** Runs a CI script as the CI job does, with GitHub's variables for a pull request into main, unless `env` says otherwise. */
export function runScript(script: string, cwd: string, env: Record<string, string>, args: string[] = []) {
  return new Promise<{ status: number | null; stdout: string; summary: string }>((resolve) => {
    let summaryFile = join(cwd, '.summary.md')
    writeFileSync(summaryFile, '')
    execFile(
      process.execPath,
      [script, ...args],
      {
        cwd,
        timeout: 60_000,
        env: {
          PATH: process.env.PATH,
          GITHUB_EVENT_NAME: 'pull_request',
          GITHUB_BASE_REF: 'main',
          GITHUB_REPOSITORY: repository,
          GITHUB_WORKFLOW_REF: `${repository}/.github/workflows/ci.yml@refs/pull/7/merge`,
          GITHUB_TOKEN: 'token-1',
          GITHUB_STEP_SUMMARY: summaryFile,
          ...env,
        },
      },
      (error, stdout) =>
        resolve({
          status: error ? ((error as { code?: number }).code ?? null) : 0,
          stdout,
          summary: readFileSync(summaryFile, 'utf8'),
        }),
    )
  })
}
