# Releasing RemixCN

A release is **the site and registry** at https://remixcn.com/: the docs, the registry under `r/`, and the `components.json` schema. GitHub Pages serves them. The Pages workflow deploys them only when Jan starts it, for the reviewed commit he names. Readers install components with shadcn's CLI from that registry, as the Installation guide shows.

**npm publication is not planned.** The `remixcn` package in `packages/cli` stays `"private": true` and unpublished: no step below publishes it, and the site names none of its commands. Its code, its packaging scripts and `bun run release`'s tarball stay in the repository, and nothing in the site's deploy path needs them.

Agents prepare and check the site. Jan alone buys domains, changes DNS, changes GitHub Pages or environment settings, and starts or approves a deployment (#39, C-981, R-1202). A merge into main deploys nothing.

## 1. Check the commit

The Pages workflow builds the site and the registry from the commit itself, so a deployment needs no artifact from your machine. CI's checks on the commit cover the type, server, browser and end-to-end tests, and the site and registry builds. To look at the site the workflow would deploy, from a clean checkout of the reviewed commit on main:

```sh
git switch --detach <reviewed commit>
bun install --frozen-lockfile
bun run build:site
bun run preview:site
```

`bun run preview:site` serves `dist/site` at http://localhost:4441/ as GitHub Pages would.

`bun run release` (`scripts/release.ts`) still builds and checks a whole release folder in `dist/release/`, with the conformance gate and its generated report, `conformance.md`, the site and its checksums, and the unpublished package's tarball. The deploy steps below don't need it.

## 2. The domain, DNS, GitHub Pages and HTTPS

Jan set these up under #170 (R-1202). On 3 December 2026:

- `remixcn.com` resolves to GitHub Pages' four addresses, `185.199.108.153` to `185.199.111.153`, and `www.remixcn.com` is a CNAME to `janhesters.github.io`.
- Settings → Pages builds with GitHub Actions, names `remixcn.com` as the custom domain, and enforces HTTPS. http://remixcn.com/ redirects to https://remixcn.com/.
- The `github-pages` environment lets only selected branches deploy, and has no required reviewer.

Nothing here needs doing again. Should the domain ever move, Jan would buy it, add the four `A` records above (and the `AAAA` records `2606:50c0:8000::153` to `2606:50c0:8003::153`) and a `www` CNAME to `janhesters.github.io`, verify the domain under his GitHub account's Pages settings, enter it under Settings → Pages, and turn on Enforce HTTPS once GitHub has issued the certificate. The address lives in one place in the code: `packages/cli/src/homepage.ts`.

## 3. Jan's one-time settings for manual deployments

The Pages workflow runs only by hand, for one commit. So that each deployment also waits for Jan's approval:

1. Settings → Environments → `github-pages` → Required reviewers: add Jan, and save.
2. On the same page, under Deployment branches and tags, keep `main` as the only branch.

Without required reviewers, starting the workflow is the approval.

## 4. Deploy a reviewed commit

1. Actions → Pages → Run workflow. Use the workflow from `main`, and enter the reviewed commit's full 40-character SHA as `commit`.
2. With required reviewers on, the job waits before it does anything, since the `github-pages` environment covers the whole job. Open the run, check that its `commit` input is the reviewed commit, and approve it under Review deployments. Nothing is checked out or built before that.
3. The job then checks that the commit is on main, builds the site and registry from it, and lists the checksums in the run's summary. It uploads the site with its `.nojekyll`, checks that the upload holds exactly the files it listed, waits until GitHub's artifact service lists that upload, and deploys. Any failed check stops the job before the deployment. The wait's log line, *Wait until the deploy action can find the upload*, says how many lookups and seconds the upload took to show. The last step, `actions/deploy-pages`, asks GitHub Pages to create a deployment from the upload, then asks for its status every few seconds until Pages reports it live or failed.
4. After the run, compare the summary's SHA-256 of `r/registry.json` with your own build of that commit: `bun run build:registry`, then `sha256sum dist/r/registry.json`. The registry build writes the same bytes from the same source, so they match. Don't compare the SHA-256 of the whole list: it changes with every build, also on one machine with the same Node and Bun. Remix's server renderer names each page's hydration markers and element IDs with random values (`crypto.randomUUID()` in `@remix-run/component`), so every HTML page differs between two builds, while the registry, the schema, the Markdown files, the search index and the assets stay byte for byte the same.
5. Run the smoke checks below.

A run for a commit that isn't on main, or a SHA that isn't 40 lowercase hexadecimal characters, stops before it builds anything.

### When a run fails

First find out whether the run got as far as creating a Pages deployment. Open the failed run and its *Build and deploy the site* job.

**It failed before the deploy action created a deployment** when one of these holds:

- A step before the last one failed or was canceled, such as the commit's form, the check that it's on main, a build, the checksums, the upload, the check of the upload's files, or the wait until the deploy action can find the upload.
- The last step, `actions/deploy-pages`, failed, but its log has no line *Creating Pages deployment with payload*. It then stopped while it looked up the upload, with *No artifacts named "github-pages" were found*, *Multiple artifacts named "github-pages"* or *Fetching artifact metadata failed*, or while it got its sign-in token, with *Ensure GITHUB_TOKEN has permission "id-token: write"*.

Such a run deployed nothing, and the site still serves the earlier deployment. Start a fresh run for the same reviewed commit: Actions → Pages → **Run workflow**, from `main`, with the same full SHA as `commit`, and approve it as in step 2.

**It failed after the deploy action created a deployment, or it's unclear** when the last step's log shows *Creating Pages deployment with payload*, or the run timed out or was canceled while the last step ran. The deploy action can create the deployment and then fail while it asks for its status, such as after too many errors in a row or when it runs out of time, and Pages may finish that deployment anyway. It also fails when the request that creates the deployment fails, and then can't say whether Pages created one. So the failed run alone doesn't say which release is serving. Before you start another run:

1. Find the deployment's ID in the last step's log. The payload under *Creating Pages deployment with payload* names `pages_build_version`: the workflow's revision on `main` when the run started, which the Actions list shows as the run's commit, not the `commit` you entered. Pages knows the deployment by that version, so the line *Created deployment for …, ID: …* shows the same SHA as its ID, as in [run 48207253320](https://github.com/janhesters/remixcn/actions/runs/48207253320). When that line is missing, because the request that creates the deployment failed or the job stopped first, take `pages_build_version` from the payload as the ID. Also note the log's last status lines, such as *Current status: …*, *Deployment failed, try again later.*, *Too many errors, aborting!*, *Timeout reached, aborting!* or *Canceled deployment with ID …*.
2. Ask GitHub Pages for that deployment's status. Put the ID from step 1 between the single quotes of the first line, then run both lines; the second passes the whole API path as one quoted argument:

   ```sh
   deployment_id='paste the ID from step 1 here'
   gh api "repos/janhesters/remixcn/pages/deployments/${deployment_id}" --jq .status
   ```

   It needs read access to the Pages site, and a request without it gets *Not Found* too. Only these answers settle anything:
   - `succeed`: Pages published that deployment.
   - `deployment_failed`, `deployment_content_failed` or `deployment_cancelled`: Pages didn't publish it.
   - `deployment_in_progress`, `syncing_files`, `finished_file_sync`, `updating_pages`, `purging_cdn` or `deployment_attempt_error`: the deployment is still running. Ask again in a minute.

   Any other answer leaves the outcome unknown: *Not Found*, an empty status, `deployment_lost`, or a value not listed here. Pages has answered *Not Found* to a request without access and an empty status for a deployment that had succeeded, so neither proves that a deployment never started. The run's entry under Deployments → `github-pages` doesn't settle it either: it follows the job, so a failed job shows a failed deployment even when Pages published the upload.

   Since Pages answers by version, an earlier Pages run that started from the same revision of `main` shares the ID, and the answer may describe that run's deployment instead. Check the Actions list: when such a run exists, the status says nothing about the failed run.
3. Check which release is serving. This downloads the live `r/registry.json` to a temporary file, prints its SHA-256 only when the download succeeded, and removes the file either way. A failed or cut-off download prints no checksum and ends with a nonzero status:

   ```sh
   (
     set -o pipefail
     registry_file=$(mktemp) || exit 1
     trap 'rm -f -- "$registry_file"' EXIT
     curl -fsS -o "$registry_file" https://remixcn.com/r/registry.json || exit 1
     sha256sum < "$registry_file" | cut -d ' ' -f 1
   )
   ```

   Compare that checksum with the SHA-256 of `r/registry.json` in the failed run's summary and in the summary of the last run that deployed. Pages lets caches keep a file for up to 10 minutes (`cache-control: max-age=600`), so check again 10 minutes after the deployment's last status before you trust a match with the earlier release. When both commits build the same `r/registry.json`, look instead for a change the reviewed commit makes on the site, such as its entry on https://remixcn.com/docs/changelog/.

What the site serves shows only that moment, so the status decides whether the first deployment can still publish. Then:

- When the status is `succeed` and the site serves the reviewed commit, the release is live. Don't start another run: compare the checksum as in step 4, and run the smoke checks below.
- Start a fresh run for the same reviewed commit, as for a failure before the deployment, only when all of these hold: the status is `deployment_failed`, `deployment_content_failed` or `deployment_cancelled`; no earlier Pages run shares the failed run's revision of `main`; and the site still serves the earlier release once the 10 minutes of caching have passed.
- In every other case the first deployment's outcome is unknown, such as *Not Found*, an empty status, `deployment_lost`, a status that's still running, a status that may belong to an earlier run, or a status and a site that disagree. Start no run while it stays unknown: a second deployment could race the first. Check https://www.githubstatus.com/ for a Pages incident, and ask again once it has passed. When it's still unknown after that, ask GitHub Support about the deployment, with the failed run's link, before you start another run.

Don't use **Re-run jobs** or **Re-run failed jobs** on a Pages run. A rerun stays in the same workflow run and uploads a second artifact named `github-pages` to it, beside the first attempt's, and the deploy action refuses a run with two (#836, [run 48140033429](https://github.com/janhesters/remixcn/actions/runs/48140033429)). A fresh run starts with no artifacts.

Why the wait is there: `actions/deploy-pages` looks the upload up once, through GitHub's artifact service, and stops when it finds none. Right after the upload finalized, that service can still list nothing for a while, so twice on 8 December 2026 the lookup found no artifact less than half a second after the upload, and a fresh run of the same commit deployed. The job now looks first, at once and then with growing pauses for about a minute, and calls the deploy action once the upload is listed. When it still isn't listed after that minute, when the run lists two artifacts of the name, another ID than the upload's, or the lookup fails, the wait stops the job with a message that names this recovery. The wait is the workflow's own step, taken from the workflow's revision on `main`, so it also runs when you deploy an earlier commit.

## 5. Smoke checks after each deployment

- https://remixcn.com/ and https://remixcn.com/docs/components/button/ load over HTTPS, and http://remixcn.com/ redirects to https://remixcn.com/.
- https://remixcn.com/r/registry.json returns JSON whose `homepage` is `https://remixcn.com/`.
- https://remixcn.com/r/button.json returns JSON whose `meta.homepage` is `https://remixcn.com/`. An item keeps its homepage under `meta`, the index at the top.
- https://remixcn.com/schema/components.json returns the schema with `$id` `https://remixcn.com/schema/components.json`.
- https://remixcn.com/docs/installation/, https://remixcn.com/docs/mcp/, https://remixcn.com/create/, the home page's Copy prompt for your agent, https://remixcn.com/llms.txt and https://remixcn.com/llms-full.txt show the shadcn commands, and no `remixcn` package command.
- In a fresh Remix 3.5.0 app with the Installation guide's `components.json`, package.json imports and tsconfig.json change: `npx shadcn@latest add @remixcn/button`, and `npx shadcn@latest add https://remixcn.com/r/dialog.json`.

## Updates and versions

- The site and registry change with each deployment. Users keep the source they copied: an update reaches their app only when they run shadcn's `add` again, which asks before it replaces a file they changed.
- Each registry item names the Remix version it's written for in `meta.remix`, now `3.5.0`.

## Rollback

- **Site:** run the Pages workflow again with an earlier reviewed commit on main, such as the one that served before, as in step 4. The checksum and upload checks and the wait for the upload are the workflow's own steps, so they run for a commit from before this release too; only the commit's own `build:site`, and for a commit whose site build doesn't check the registry its `build:registry`, run from its checkout. This rollback leaves the workflow on `main` as it is, so a deployment still starts only by hand. To take the site down, unpublish it under Settings → Pages. Keep `remixcn.com` verified for the account, so nobody else can claim it while it points nowhere.
- **Revert:** revert a commit on main and deploy the revert only when every file the commit changed belongs to the site or the registry. A revert undoes the whole commit on main, not just the site. Reverting a commit that also changed a workflow, a dependency pin or the CLI would undo those too. Run workflow always uses the workflow from `main`, so a revert of a workflow change changes every later deployment. Reverting `4de33ede`, which made Pages start only by hand, would bring back its trigger on every push to main, and the revert's own push would deploy without anyone running the workflow. Reverting `878743f1` would also take the workspace's Remix and Bun pins and the CLI's supported Remix version back. Before you revert, look at every file the commit changed. Put its full SHA between the single quotes, then run the three lines:

  ```sh
  commit='paste the full SHA here'
  git diff --no-renames --stat "${commit}^" "$commit"
  git diff --no-renames --name-only "${commit}^" "$commit" | grep -Ev '^(apps/docs/.+/|apps/docs/[^/]+\.tsx?$|registry/|registry\.json$|sources/entries/|sources/blocks/|docs/images/)'
  ```

  The second line lists every file the commit changed. The third prints each one outside the site's and the registry's own folders: `apps/docs/` without its `package.json`, `registry/`, `registry.json`, the entries' and blocks' credit rows in `sources/entries/` and `sources/blocks/` and the screenshots in `docs/images/`. So it prints `.github/`, `package.json`, `bun.lock`, `apps/docs/package.json`, `packages/`, `scripts/` and every file under `test/`, the site's end-to-end tests too. Revert only when the third line prints nothing and every file in the second line is a site or registry change you mean to undo. When the third line prints any file, don't revert. Use the manual rollback above with the earlier reviewed commit, and fix the change on main in a reviewed pull request.
- **Users:** a rollback changes nothing in apps that installed components already. They keep the source they copied.
