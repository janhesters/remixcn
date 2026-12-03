# Releasing RemixCN

A release has two parts:

- **The site and registry** at https://remixcn.com/: the docs, the registry under `r/`, and the `components.json` schema. GitHub Pages serves them. The Pages workflow deploys them only when Jan starts it, for the reviewed commit he names.
- **The npm package** `remixcn`: the `remixcn` command line and its MCP server. Jan publishes the tarball the release build made and checked.

Agents prepare and check both. Jan alone buys domains, changes DNS, changes GitHub Pages or environment settings, starts or approves a deployment, and publishes to npm (#39, C-981, R-1202). A merge into main deploys nothing.

## 1. Build and check the artifacts

From a clean checkout of the reviewed commit on main:

```sh
git switch --detach <reviewed commit>
bun install --frozen-lockfile
bun run release
```

`bun run release` (`scripts/release.ts`) refuses a working tree with changes. It writes `dist/release/`:

| File | Holds |
| --- | --- |
| `remixcn-<version>.tgz` | The npm package, exactly as Jan publishes it |
| `site/` | The site with its registry, built as the Pages workflow builds it |
| `site.SHA256SUMS` | The SHA-256 of every file in `site/`, in `sha256sum`'s format |
| `SHA256SUMS` | The SHA-256 of the tarball and of `site.SHA256SUMS` |
| `manifest.json` | The source commit and tree, the versions, the checksums, the catalog's coverage, the notices, and the smoke results |

It stops at the first failure and says why. It checks that:

- the catalog conformance gate passes for every entry and pattern, as `bun run conformance` does, with the evidence in [conformance.md](conformance.md);
- the tarball holds only `package.json`, `README.md`, `LICENSE`, `THIRD_PARTY_NOTICES.md`, `components.schema.json` and one compiled module per source module of `packages/cli/src`: no tests, source maps, TypeScript sources or other files;
- the tarball's `package.json` is the workspace's without `"private": true`, the build script and development dependencies, with no runtime dependency, Node `>=24.3.0`, the MIT license, the approved phrase, keywords, homepage and repository;
- the site holds its home page, nested routes such as `docs/components/button/`, `404.html`, `.nojekyll`, `sitemap.xml`, `llms.txt`, the registry and the schema, and no test, TypeScript, source map, hidden file, environment file or key;
- every canonical link, sitemap entry, registry homepage and dependency URL, the schema's `$id`, and the executable's default registry and schema start at https://remixcn.com/;
- no file in `dist/release/` looks like a credential, as `bun run check:secrets` checks;
- in a new folder outside the repository, `npm install --offline` of the tarball adds `remixcn` and nothing else, and the installed `remixcn` prints its version, runs `init` and `add button dialog` in a copy of the Remix 3.3.0 consumer fixture from the site served locally, rewrites every `#remixcn/` import, installs the license texts, and answers MCP's `initialize`, `tools/list` and a registry search.

The site build doesn't publish the site: the Pages workflow builds it again from the same commit, and its run summary shows the checksums to compare. CI's checks on the commit cover the type, server, browser and end-to-end tests; `bun run release` doesn't run them again.

To look at the package by hand:

```sh
cd dist/release
sha256sum -c SHA256SUMS
tar -tzf remixcn-*.tgz
npm publish --dry-run remixcn-*.tgz
```

`npm publish --dry-run` shows what npm would upload, and uploads nothing.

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
3. The job then checks that the commit is on main, builds the site and registry from it, and lists the checksums in the run's summary. It uploads the site with its `.nojekyll`, checks that the upload holds exactly the files it listed, and deploys. Any failed check stops the job before the deployment.
4. After the run, compare the summary's SHA-256 of `r/registry.json` with `grep ' r/registry.json$' dist/release/site.SHA256SUMS` from the release build of that commit. The registry build writes the same bytes from the same source, so they match. The SHA-256 of the whole list may differ between machines, since some page files aren't byte for byte the same across builds, so don't compare that one.
5. Run the smoke checks below.

A run for a commit that isn't on main, or a SHA that isn't 40 lowercase hexadecimal characters, stops before it builds anything.

## 5. Smoke checks after each deployment

- https://remixcn.com/ and https://remixcn.com/docs/components/button/ load over HTTPS, and http://remixcn.com/ redirects to https://remixcn.com/.
- https://remixcn.com/r/registry.json returns JSON whose `homepage` is `https://remixcn.com/`.
- https://remixcn.com/r/button.json returns JSON whose `meta.homepage` is `https://remixcn.com/`. An item keeps its homepage under `meta`, the index at the top.
- https://remixcn.com/schema/components.json returns the schema with `$id` `https://remixcn.com/schema/components.json`.
- In a fresh Remix 3.3.0 app with the Installation guide's `components.json`: `npx shadcn@latest add @remixcn/button`.
- After the npm release: `npx remixcn@<version> init`, then `npx remixcn@<version> add button`, in a fresh Remix 3.3.0 app.

## 6. Publish to npm

Deploy the site first: the executable installs from https://remixcn.com/r/ by default. Then, with Jan's own npm account and two-factor authentication, without a token:

1. `npm whoami`: sign in with `npm login` if it names nobody.
2. `npm view remixcn`: before the first release, npm answers 404, so the name is free.
3. In `dist/release/` of the reviewed commit: `sha256sum -c SHA256SUMS`.
4. `npm publish remixcn-<version>.tgz --access public`, and enter the one-time password npm asks for.
5. `npm view remixcn@<version> dist.integrity` matches `npm.integrity` in `manifest.json`.
6. `npx remixcn@<version> --version` prints the version, then run the smoke checks above.

The repository's `packages/cli/package.json` keeps `"private": true`, so nobody publishes the workspace by accident. The tarball's own `package.json` drops it.

## Updates and versions

- `remixcn` follows semver. While it's `0.x`, a minor version may change commands or options, and a patch only fixes them. `bun run release` refuses `0.0.0`.
- A new version comes in a reviewed PR that sets `version` in `packages/cli/package.json`. After it merges, build the release from main's commit and publish that tarball. A published version number can never be used again.
- The site and registry change with each deployment, apart from the npm version. Users keep the source they copied: an update reaches their app only when they run `remixcn add <name> --overwrite` or shadcn's `add` again.
- Each registry item names the Remix version it's written for in `meta.remix`, now `3.3.0`. The installer refuses another major version.

## Rollback and withdrawal

- **Site:** run the Pages workflow again with an earlier reviewed commit on main, such as the one that served before, as in step 4. The checksum and upload checks are the workflow's own steps, so they run for a commit from before this release too; only the commit's own `build:site` and `build:registry` run from its checkout. Or revert the commit on main and deploy the revert. To take the site down, unpublish it under Settings → Pages. Keep `remixcn.com` verified for the account, so nobody else can claim it while it points nowhere.
- **npm**, per [npm's unpublish policy](https://docs.npmjs.com/policies/unpublish/):
  - `npm deprecate remixcn@<version> "<reason>"` always works, and leaves the version installable with a warning.
  - Unpublishing within 72 hours of publishing works when no other package in the public registry depends on it.
  - After 72 hours, it works only when no package depends on it, it had fewer than 300 downloads over the last week, and it has a single owner or maintainer.
  - A published version number can never be used again. After unpublishing every version, no new version can be published for 24 hours.
- **Users:** a rollback changes nothing in apps that installed components already. They keep the source they copied.
