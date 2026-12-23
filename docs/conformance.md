# Catalog conformance

This report is the conformance gate of [#38](https://github.com/janhesters/remixcn/issues/38) for the standalone site and registry ([#127](https://github.com/janhesters/remixcn/issues/127)) and the release ([#39](https://github.com/janhesters/remixcn/issues/39)). It covers the 68 base entries of `registry/catalog.json` (64 components, the Data Table, Date Picker and Typography recipes, and the Form companion recipe) and its 21 AI Elements patterns. Every check runs on synthetic fixtures and local servers. None of them publishes, deploys or writes to production.

Automated checks find many accessibility problems, but they are no certification. This report claims only what its checks measure.

## Reproduce

```sh
bun install --frozen-lockfile
bun run conformance                                # prints the matrix; exits 1 on any gap
bun run conformance --write                        # writes the report with its matrix to dist/conformance/conformance.md; on a gap, nothing
bun run test scripts/conformance.test.ts           # the matrix: no gap, and the same report from the same input
bun run test test/catalog-install.test.ts          # each item alone and all together, with the packed CLI
bun run test:e2e test/catalog-install.test.e2e.tsx # every installed module and example in each browser
bun run check --diagnostics .diagnostics           # every lane; CI runs the same lanes in each browser
```

## What each requirement rests on

| Requirement | Evidence |
| --- | --- |
| Each entry is owned, ships, exports, has examples, a page, notes and notices | `scripts/conformance.ts` builds the matrix below from each entry's own files, and `scripts/conformance.test.ts` fails on any gap: an entry without exactly one owning ticket, a missing or mistyped payload, a payload that installs another file or misses an imported item, a missing license header, a module without exports, a page without examples or with another example file, notes that don't name the entry's files, a file without a `SOURCES.md` row, or a catalog helper the registry leaves out without a `Not shipped:` note. Highlighter and Use Highlighted Code are such helpers: they wrap Shiki and React, and Code Block's `tokens` prop replaces them. |
| Each item installs alone into a clean app | `test/catalog-install.test.ts` packs `packages/cli` with npm, builds the workspace registry with the packed executable, and runs `remixcn init` and `remixcn add <item>` for each registry item, blocks and icon libraries too, in its own copy of `test/fixtures/consumer-app`. Each app holds exactly the theme and the item's dependency closure, and its `package.json` gains no dependency. |
| The whole catalog installs together | The same test adds every item but the icon libraries' to one app. It holds the union of the closures, and each file has the same bytes as in every app that installs it alone, so no two of them share a target or rewrite each other's imports. Each icon library's item, `icons-<library>`, installs its own `icons.tsx` in place of the shared one, so it installs only alone. Its other files match too, apart from the license texts it adds. In each browser, `test/catalog-install.test.e2e.tsx` renders and hydrates the examples of the installed recipes and patterns on one page without a page or console error, and no two of its elements share an ID. Without JavaScript, each example's elements have the same computed styles there as on a page of their own. Opening Reasoning and checking a Data Table row there changes no other example's markup, form state or styles. |
| Only `remix` at runtime | Every installed TypeScript file imports only `remix/component` and other installed files. `test/cli.test.ts` checks the packed executable has no dependency and imports only Node built-ins and its own files. |
| Type-safe on the 3.5 baseline | Each app, and the combined one, type-checks with the consumer fixture's settings: strict, `noUncheckedIndexedAccess`, `NodeNext`, Remix 3.5.0. See [Defects found](#defects-found). |
| Server and browser imports | Each app imports every installed module in Node, and the combined app's modules export exactly what their registry source exports. Remix's asset server compiles every installed file of each app. `test/catalog-install.test.e2e.tsx` installs each item alone and every item but the icon libraries' together again, and in Chromium, Firefox and WebKit imports every installed module of each of those apps. |
| Docs and landing page | `test/site.test.e2e.ts`, `site-content`, `site-home`, `site-search`, `site-pages`, `site-ai-elements`, `site-previews` and `site-blocks` build the static site and drive it as GitHub Pages serves it; `site-content` holds the axe-core checks of the site's pages, and `site-home` the home page and its own; `apps/docs/build.test.ts` and `apps/docs/app/component-pages.test.ts` fail on a page whose examples or exports went stale. |
| Representative compositions | The batches' own end-to-end tests, in all three browsers: Chat (`chat`), Prompt Input (`composer`), Tool (`tool`), nested overlays (`dialog`, `menus`, `overlays`), form validation and reset (`form`, `field`, `controls`), dynamic selection (`select`, `combobox`, `command`), calendar (`calendar`), table (`table`), chart (`chart`), Drawer (`drawer`), and scrolling (`message-scroller`, `layout`, `carousel`, `terminal`). |
| Accessibility | axe-core's WCAG 2.2 A and AA rules (`test/accessibility.ts`) run in the end-to-end tests on synthetic examples and states. They run with more contrast asked for, since the default colors are shadcn's and some miss AA's ratios. `registry/lib/theme.test.ts` keeps the more-contrast tokens at 4.5:1 for text and 3:1 for focus rings and borders in both schemes, and the defaults equal to shadcn's. Tests also cover forced colors, reduced motion, right-to-left text and 320px windows, most also with text at 200%. Keyboard input runs in each batch's tests. |
| Registry, installer and MCP | `test/registry.test.ts` checks the build with shadcn's schema, validator, MCP server and CLI, the official discovery path. `scripts/build-registry.test.ts` checks the build writes the same bytes each time and fails safely. `packages/cli/src/*.test.ts` cover the installer's refusals, network limits and rollback, both MCP protocol versions and the seven tools, and `test/cli.test.ts` runs both MCP sessions on the packed executable. |
| Notices | `check:components` checks every registry file's license header, `test/workspace.test.ts` the license texts, and the matrix each file's and each block's `SOURCES.md` row, from the file that `bun run build:sources` assembles with `sources/entries/` and `sources/blocks/`. |

## Defects found

The first run found eight items that failed the consumer fixture's type check with `noUncheckedIndexedAccess` on: Calendar and its Civil Date helper, Chart, Command, Drawer, Questionnaire, Select and Slider. Each read an indexed value that may be `undefined` into a value that doesn't take it. The workspace's own type check doesn't use that setting, so it passed there. [Repair #201](https://github.com/janhesters/remixcn/issues/201) fixed them at their source ([PR #203](https://github.com/janhesters/remixcn/pull/203)), and every item alone and the whole catalog now type-check without an error. [The failure report](https://github.com/janhesters/remixcn/issues/38#issuecomment-7333985221) lists the errors.

The coexistence check then found that TypographyDemo's lead paragraph mixed `typography.lead` and `typography.p`, and both rules set its margin. Remix orders `css()` rules by the order they first render on a page. So on a page of its own the paragraph had a 24px top margin, but on a page that renders Typography's P example first it had none. [Repair #225](https://github.com/janhesters/remixcn/issues/225) gave the lead one rule ([PR #227](https://github.com/janhesters/remixcn/pull/227)), and every example now keeps its computed styles beside the others. Since #1233, `typography()` holds every style in one rule, so no two of its rules meet on an element. [The report](https://github.com/janhesters/remixcn/issues/38#issuecomment-7348707651) has the details.

No defect is open.

## Limitations

- No manual assistive-technology session is on record: this report holds no results from a screen reader, voice control or switch access, so it makes no claim about how the components work with them. Each component's notes in `docs/components/` list what its automated checks cover.
- axe-core and the contrast checks test the synthetic examples and states the tests render. Other content, colors or compositions in an app can fail where these pass.
- The cross-library claims are those of the notes: each component follows shadcn's Base UI variant and Base UI's behavior, and its notes list where it differs. No check compares the behavior with React's at run time.
- WebKit needs Ubuntu's libraries. On other systems, run Chromium and Firefox locally and rely on CI for WebKit.
- The end-to-end page with every example renders the examples that need no props; Data Table, Form and Prompt Input examples that need props run in their own end-to-end tests.

## Matrix

Installs counts every file `remixcn add <name>` installs, its dependencies' too. Exports names what the installed module exports: its parts, events, functions, values and re-exports. Examples names the exports of its example file that its page shows, in the page's order.

<!-- conformance-matrix:begin -->

This file tracks no matrix. `bun run conformance --write` builds it from the catalog, the registry's item files, the sources and the site, and writes the complete report, this text with the matrix here, to `dist/conformance/conformance.md`. `--out <folder>` picks another folder outside the workspace or one git ignores; it never replaces this file or another one git would see. `bun run release` writes the same report into its folder.

<!-- conformance-matrix:end -->
