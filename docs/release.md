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
bun run build:registry -- --out dist/site/r
bun run preview:site
```

`bun run preview:site` serves `dist/site` at http://localhost:4441/ as GitHub Pages would.

`bun run release` (`scripts/release.ts`) still builds and checks a whole release folder in `dist/release/`, with the conformance gate, the site and its checksums, and the unpublished package's tarball. The deploy steps below don't need it.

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
3. The job then checks that the commit is on main, builds the site and registry from it, and lists the checksums in the run's summary. It uploads the site with its `.nojekyll`, checks that the upload holds exactly the files it listed, waits until GitHub's artifact service lists that upload, and deploys. Any failed check stops the job before the deployment. The wait's log line, *Wait until the deploy action can find the upload*, says how many lookups and seconds the upload took to show.
4. After the run, compare the summary's SHA-256 of `r/registry.json` with your own build of that commit: `bun run build:registry`, then `sha256sum dist/r/registry.json`. The registry build writes the same bytes from the same source, so they match. The SHA-256 of the whole list may differ between machines, since some page files aren't byte for byte the same across builds, so don't compare that one.
5. Run the smoke checks below.

A run for a commit that isn't on main, or a SHA that isn't 40 lowercase hexadecimal characters, stops before it builds anything.

### When a run fails

Start a fresh run for the same reviewed commit: Actions → Pages → **Run workflow**, from `main`, with the same full SHA as `commit`, and approve it as in step 2. A failed run deployed nothing, so the site still serves the earlier deployment until the fresh run deploys.

Don't use **Re-run jobs** or **Re-run failed jobs** on a Pages run. A rerun stays in the same workflow run and uploads a second artifact named `github-pages` to it, beside the first attempt's, and the deploy action refuses a run with two (#836, [run 48140033429](https://github.com/janhesters/remixcn/actions/runs/48140033429)). A fresh run starts with no artifacts.

Why the wait is there: `actions/deploy-pages` looks the upload up once, through GitHub's artifact service, and stops when it finds none. Right after the upload finalized, that service can still list nothing for a while, so twice on 8 December 2026 the lookup found no artifact less than half a second after the upload, and a fresh run of the same commit deployed. The job now looks first, at once and then with growing pauses for about a minute, and calls the deploy action once the upload is listed. When it still isn't listed after that minute, when the run lists two artifacts of the name, another ID than the upload's, or the lookup fails, the wait stops the job with a message that names this recovery. The wait is the workflow's own step, taken from the workflow's revision on `main`, so it also runs when you deploy an earlier commit.

## 5. Smoke checks after each deployment

- https://remixcn.com/ and https://remixcn.com/docs/components/button/ load over HTTPS, and http://remixcn.com/ redirects to https://remixcn.com/.
- https://remixcn.com/r/registry.json returns JSON whose `homepage` is `https://remixcn.com/`.
- https://remixcn.com/r/button.json returns JSON whose `meta.homepage` is `https://remixcn.com/`. An item keeps its homepage under `meta`, the index at the top.
- https://remixcn.com/schema/components.json returns the schema with `$id` `https://remixcn.com/schema/components.json`.
- https://remixcn.com/docs/installation/, https://remixcn.com/docs/mcp/, https://remixcn.com/create/, the home page's Copy prompt for your agent, https://remixcn.com/llms.txt and https://remixcn.com/llms-full.txt show the shadcn commands, and no `remixcn` package command.
- In a fresh Remix 3.4.0 app with the Installation guide's `components.json`, package.json imports and tsconfig.json change: `npx shadcn@latest add @remixcn/button`, and `npx shadcn@latest add https://remixcn.com/r/dialog.json`.

## Updates and versions

- The site and registry change with each deployment. Users keep the source they copied: an update reaches their app only when they run shadcn's `add` again, which asks before it replaces a file they changed.
- Each registry item names the Remix version it's written for in `meta.remix`, now `3.4.0`.

## Rollback

- **Site:** run the Pages workflow again with an earlier reviewed commit on main, such as the one that served before, as in step 4. The checksum and upload checks and the wait for the upload are the workflow's own steps, so they run for a commit from before this release too; only the commit's own `build:site` and `build:registry` run from its checkout. Or revert the commit on main and deploy the revert. To take the site down, unpublish it under Settings → Pages. Keep `remixcn.com` verified for the account, so nobody else can claim it while it points nowhere.
- **Users:** a rollback changes nothing in apps that installed components already. They keep the source they copied.
