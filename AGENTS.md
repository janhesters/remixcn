# RemixCN contributor guide

RemixCN ports the shadcn/ui component catalog to Remix 3. Users copy each component's source into their app and own it. The components need only `remix`, which the app already has. This guide holds the contracts every change keeps. Read it before you change the workspace.

## Agent notes

[docs/agent-notes.md](docs/agent-notes.md) holds lessons from earlier work, such as test, browser and tooling traps. Read the matching note when your task touches the area.

When you learn something lasting about this repo, or find a note that's wrong,
list it under **Lessons** in your PR description. Your PM collects these into
the notes once a week for Jan's review; don't edit the notes in a feature PR.

## Commands

```sh
bun install --frozen-lockfile
bun run check              # every built lane, in order, then a summary of passed, failed and not built yet
bun run check test e2e     # only the named lanes; add --project chromium to pick one browser
bun run format             # rewrites code with Prettier
bun run check:format       # Prettier check only, the format lane
bun run lint               # oxlint correctness rules
bun run typecheck          # tsc --noEmit over the workspace and test/fixtures/consumer-app
bun run test               # server tests: remix test --type server
bun run test:browser       # component and helper tests in Chromium, Firefox and WebKit
bun run test:e2e           # end-to-end tests against local servers, in the same browsers
bun run check:components   # catalog and browser-reachable source contracts
bun run check:secrets      # no credentials in the files git tracks or would add
bun run check:build        # builds packages/cli, checks and runs the remixcn executable
bun run build              # builds packages/cli/dist only
bun run build:registry     # checks registry.json, then writes dist/r/registry.json and dist/r/<name>.json
bun run docs               # serves the site on demand at http://localhost:4440/ (PORT changes it)
bun run build:site         # writes the static site into dist/site, as GitHub Pages serves it
bun run preview:site       # serves dist/site at http://localhost:4441/, as GitHub Pages would (PORT changes it)
bun run capture:site       # builds the site, then rewrites the screenshots in docs/images/site/
node packages/cli/src/bin.ts --help  # runs the remixcn executable from source
bun run style-reference    # serves the style reference at http://localhost:4400/ (PORT changes it)
bun run capture:style-reference  # rewrites the screenshots in docs/images/style-reference/
bun run button-examples    # serves the Button and Button Group examples at http://localhost:4401/ (PORT changes it)
bun run capture:button-examples  # rewrites the screenshots in docs/images/button/
bun run layout             # serves the Resizable and Scroll Area examples at http://localhost:4402/ (PORT changes it)
bun run capture:layout     # rewrites the screenshots in docs/images/layout/
bun run code-block-examples  # serves the Code Block examples at http://localhost:4428/ (PORT changes it)
bun run capture:code-block-examples  # rewrites the screenshots in docs/images/code-block/
bun run slider-examples    # serves the Slider examples at http://localhost:4410/ (PORT changes it)
bun run capture:slider-examples  # rewrites the screenshots in docs/images/slider/
bun run display-examples   # serves the display and feedback examples at http://localhost:4407/ (PORT changes it)
bun run capture:display-examples  # rewrites the screenshots in docs/images/display/
bun run dialog-examples    # serves the Dialog, Alert Dialog and Sheet examples at http://localhost:4413/ (PORT changes it)
bun run capture:dialog-examples  # rewrites the screenshots in docs/images/dialog/
bun run message-scroller-examples  # serves the Message Scroller examples at http://localhost:4430/ (PORT changes it)
bun run capture:message-scroller-examples  # rewrites the screenshots in docs/images/message-scroller/
bun run controls           # serves the Checkbox, Radio Group, Switch, Toggle and Toggle Group examples at http://localhost:4403/ (PORT changes it)
bun run capture:controls   # rewrites the screenshots in docs/images/controls/
bun run carousel-examples  # serves the Carousel examples at http://localhost:4423/ (PORT changes it)
bun run capture:carousel-examples  # rewrites the screenshots in docs/images/carousel/
bun run conversation-examples  # serves the Attachment, Bubble, Marker and Message examples at http://localhost:4427/ (PORT changes it)
bun run capture:conversation-examples  # rewrites the screenshots in docs/images/conversation/
bun run field-examples     # serves the Field, Input, Label, Native Select and Textarea examples at http://localhost:4408/ (PORT changes it)
bun run capture:field-examples  # rewrites the screenshots in docs/images/field/
bun run form-examples      # serves the Form recipe with its server validation at http://localhost:4434/ (PORT changes it)
bun run capture:form-examples  # rewrites the screenshots in docs/images/form/
bun run drawer-examples    # serves the Drawer examples at http://localhost:4414/ (PORT changes it)
bun run capture:drawer-examples  # rewrites the screenshots in docs/images/drawer/
bun run command-examples   # serves the Command examples at http://localhost:4419/ (PORT changes it)
bun run capture:command-examples  # rewrites the screenshots in docs/images/command/
bun run questionnaire-examples  # serves the Questionnaire examples at http://localhost:4431/ (PORT changes it)
bun run capture:questionnaire-examples  # rewrites the screenshots in docs/images/questionnaire/
bun run input-group-examples  # serves the Input Group and Input OTP examples at http://localhost:4411/ (PORT changes it)
bun run capture:input-group-examples  # rewrites the screenshots in docs/images/input-group/
bun run overlays           # serves the Popover, Hover Card and Tooltip examples at http://localhost:4420/ (PORT changes it)
bun run capture:overlays   # rewrites the screenshots in docs/images/overlays/
bun run disclosure-examples  # serves the Accordion, Collapsible, Tabs and Pagination examples at http://localhost:4405/ (PORT changes it)
bun run capture:disclosure-examples  # rewrites the screenshots in docs/images/disclosure/
bun run toast-examples     # serves the Toast and Sonner examples at http://localhost:4425/ (PORT changes it)
bun run capture:toast-examples  # rewrites the screenshots in docs/images/toast/
bun run trace-examples     # serves the Trace examples at http://localhost:4429/ (PORT changes it)
bun run capture:trace-examples  # rewrites the screenshots in docs/images/trace/
bun run agent-work-examples  # serves the Task, Queue and Subagent examples at http://localhost:4519/ (PORT changes it)
bun run capture:agent-work-examples  # rewrites the screenshots in docs/images/agent-work/
bun run tool-examples      # serves the Tool, Confirmation and Stack Trace examples at http://localhost:4520/ (PORT changes it)
bun run capture:tool-examples  # rewrites the screenshots in docs/images/tool/
bun run references-examples  # serves the Sources, Inline Citation and File Tree examples at http://localhost:4522/ (PORT changes it)
bun run capture:references-examples  # rewrites the screenshots in docs/images/references/
bun run thinking-examples  # serves the Chain of Thought, Reasoning and Plan examples at http://localhost:4518/ (PORT changes it)
bun run capture:thinking-examples  # rewrites the screenshots in docs/images/thinking/
bun run turn-examples      # serves the AI Message, Checkpoint and Suggestion examples at http://localhost:4524/ (PORT changes it)
bun run capture:turn-examples  # rewrites the screenshots in docs/images/turn/
bun run composer-examples  # serves the Context, Model Selector and Prompt Input examples at http://localhost:4523/ (PORT changes it)
bun run capture:composer-examples  # rewrites the screenshots in docs/images/composer/
bun run terminal-examples  # serves the Terminal and Test Results examples at http://localhost:4433/ (PORT changes it)
bun run capture:terminal-examples  # rewrites the screenshots in docs/images/terminal/
bun run chat-examples      # serves the Chat examples at http://localhost:4525/ (PORT changes it)
bun run capture:chat-examples  # rewrites the screenshots in docs/images/chat/
bun run select-examples    # serves the Select examples at http://localhost:4417/ (PORT changes it)
bun run capture:select-examples  # rewrites the screenshots in docs/images/select/
bun run table-examples     # serves the Table examples and the Data Table recipe at http://localhost:4421/ (PORT changes it)
bun run capture:table-examples  # rewrites the screenshots in docs/images/table/
bun run dropdown-menu-examples  # serves the Dropdown Menu examples at http://localhost:4483/ (PORT changes it)
bun run capture:dropdown-menu-examples  # rewrites the screenshots in docs/images/dropdown-menu/
bun run menu-examples      # serves the Context Menu, Menubar and Navigation Menu examples at http://localhost:4404/ (PORT changes it)
bun run capture:menu-examples  # rewrites the screenshots in docs/images/menus/
bun run calendar-examples  # serves the Calendar and Date Picker examples at http://localhost:4424/ (PORT changes it)
bun run capture:calendar-examples  # rewrites the screenshots in docs/images/calendar/
bun run sidebar-examples   # serves the Sidebar examples at http://localhost:4426/ (PORT changes it)
bun run capture:sidebar-examples  # rewrites the screenshots in docs/images/sidebar/
bun run combobox-examples  # serves the Combobox examples at http://localhost:4418/ (PORT changes it)
bun run capture:combobox-examples  # rewrites the screenshots in docs/images/combobox/
bun run chart-examples     # serves the Chart examples at http://localhost:4422/ (PORT changes it)
bun run capture:chart-examples  # rewrites the screenshots in docs/images/chart/
```

The browser lanes need Playwright's browsers: `bunx playwright install chromium firefox webkit`. On Ubuntu and Debian, add `--with-deps` for their system libraries. WebKit needs Ubuntu's libraries, so elsewhere run `--project chromium` or `--project firefox`, and CI runs WebKit. `capture:style-reference` takes its screenshots in Chromium only. `test:browser` and `test:e2e` share `playwright.config.ts`, which `remix.json` names: its Chromium, Firefox and WebKit projects, its timeouts, and Playwright's default 1280 by 720 window. The patched runner keeps the running test frame in view at that size (see [The patched test runner](#the-patched-test-runner)). `test/browser-lane.test.ts` checks that both lanes keep that config and window.

Use Node 24.3.0 or later (`engines` in every `package.json`). CI runs the oldest supported version, 24.3.0, and the newest LTS release, both pinned in `supportedNode` in `scripts/lanes.ts`. Bun is pinned in the root `packageManager` field. `remix` stays pinned to `3.3.0`, and `bun.lock` stays committed. Development tools are pinned to exact versions in the root `devDependencies`.

## Read the installed docs

Read `.agents/skills/remix/SKILL.md` for the Remix mental model. It comes unchanged from the `remix new` template that remix 3.3.0 installs (`SOURCES.md` credits it). For exact APIs, the installed package is canonical. Prefer it over memory, online docs, and newer Remix versions:

- `node_modules/remix/INDEX.md` maps tasks and exports to guides and READMEs. Search it first, for example `grep -i 'clientEntry' node_modules/remix/INDEX.md`.
- `node_modules/remix/guides/` holds the workflow guides, such as `04-rendering-ui.md`, `05-interactivity.md`, and `13-testing.md`.
- `node_modules/remix/src/<package>/README.md` documents each export, for example `src/component/README.md`.
- `node_modules/remix/package.json` lists every export. Each `remix/<name>` re-exports a `@remix-run/<name>` package. Bun keeps those under `node_modules/.bun/`, so find a type with `grep -rn 'clientEntry' node_modules/.bun/@remix-run+component@*/node_modules/@remix-run/component/dist/*.d.ts`.

## Layout

| Path | Holds |
| --- | --- |
| `registry/catalog.json` | The component inventory and source map: every entry, its upstream links, its batch, and its target file |
| `registry.json` | The items that ship, in shadcn's registry format: each item's type, files, install targets and `@remixcn` dependencies |
| `registry/ui/<name>.tsx` | One component per file, the source users copy |
| `registry/lib/<name>.ts` | Helpers several components share. A helper may also be `.tsx`, such as `icons.tsx`, or `.css`, such as `theme.css` |
| `registry/examples/<name>.tsx` | The recipes: Data Table, Date Picker, Form, and Typography, and the AI Elements patterns that have shipped: Chain of Thought, Reasoning, Plan, Tool, Confirmation, Stack Trace, Sources, Inline Citation, and File Tree |
| `registry/examples/<name>-example.tsx` | A component's copyable examples, named by its entry's `exampleTarget` |
| `packages/cli/` | The `remixcn` npm package and executable. `src/bin.ts` is the entry and `src/cli.ts` parses the commands. The build emits `dist/bin.js`, which `bin` points to. `README.md` documents the commands and exit codes, `components.schema.json` is the `components.json` schema, and `LICENSE` is a copy of the root one. `remixcn mcp` serves the MCP protocol from `src/mcp.ts` and its tools from `src/mcp-tools.ts`. See [The installer](#the-installer) and [The MCP server](#the-mcp-server) |
| `apps/docs/` | The site (C-979, C-981). `app/` renders it: `site.ts` holds the name, phrase and URLs, `pages.ts` lists the pages from `app/content/`, `document.tsx` is the document and layout, `ui.tsx` the parts pages are written with, `component-page.tsx` builds each component page from `reference.ts` (the catalog and registry metadata), `api.ts` (the parts, props, events and exports read from the source) and a short content module, `install.ts` holds the setup the installation guide shows, built from the installer's defaults, and `router.tsx` serves it all through Remix's render middleware and asset server. `app/public/` holds what runs in the browser. `build.ts` writes the static site, `preview.ts` serves it as GitHub Pages does, `server.ts` serves it on demand, and `capture.ts` takes its screenshots. See [The site](#the-site) |
| `test/fixtures/` | Synthetic projects for tool tests: `consumer-app/` is a Remix 3.3.0 app to install into, which the end-to-end tests serve, with `app/assets.ts` and `app/document.tsx` as in `remix new`, and in a copy it mounts the copy's own `node_modules`, `registries/` hold small registries that keep or break the contracts (`installable/` is a component with a helper, tokens and license texts), `imports/` holds the import forms the checks must read, `lanes/` hold workspaces whose lanes must fail, and `lanes/no-proc.ts` hides `/proc` from check for its tests,`style-reference/` is the style reference page, `button/` serves the Button and Button Group examples with hydration and an `/echo` route that shows what a form sent, `layout/` serves the Resizable and Scroll Area examples with their client entries hydrated, `code-block/` serves the Code Block examples with hydration and an `/echo` route, `slider/` serves the Slider examples with hydration and an `/echo` route that shows what a form sent, `display/` serves the examples of the 15 display and feedback families, from Alert to Typography, the same way, `dialog/` serves the Dialog, Alert Dialog and Sheet examples with an `/echo` route and a `/starts-open` page, `drawer/` serves the Drawer examples the same way, `message-scroller/` serves the Message Scroller examples with their client entries hydrated, `controls/` serves the Checkbox, Radio Group, Switch, Toggle and Toggle Group examples with hydration and a `/submitted` route that lists what a form sent, `carousel/` serves the Carousel examples, `conversation/` serves the Attachment, Bubble, Marker and Message examples with an `/echo` route that lists the files a form sent, and one made-up file under `/files/`, `browser-runner/` holds browser test files, one of them failing on purpose, that `test/browser-runner.test.e2e.ts` runs through `remix test` with its own `remix.json`, `e2e-deadlines/` holds end-to-end test files that stall on purpose, which `test/e2e-deadlines.test.e2e.ts` runs the same way, `phases/` holds probed end-to-end test files that fail, block their page, or never finish a test, a cleanup or the runner's cleanup on purpose, which `test/phases.test.e2e.ts` runs the same way,and `field/` serves the Field, Input, Label, Native Select and Textarea examples with hydration, an `/invoices` route that validates the invoice form on the server, and `/echo`, `form/` serves the Form recipe with the server's side of it: `invoice.ts` checks a post with `remix/data-schema`, and `/invoices` renders a refused post with its values and errors or redirects a saved one to `/?created=<number>`, `command/` serves the Command examples with hydration and a command the page renders outside any client entry, `questionnaire/` serves the Questionnaire examples with hydration and an `/echo` route for the native form, `input-group/` serves the Input Group and Input OTP examples with hydration, its own client entries for the theme, right-to-left and override panels in `islands.tsx`, parts that no script runs, and `/echo`, `disclosure/` serves the Accordion, Collapsible, Tabs and Pagination examples, where `?page=N` picks the current page, `overlays/` serves the Popover, Hover Card and Tooltip examples, with one of each open from the start in `open.tsx`, `toast/` serves the Toast and Sonner examples with both Toasters, `trace/` serves the Trace examples, with a long content row of its own in `islands.tsx` and rows rendered outside any client entry, `agent-work/` serves the Task, Queue and Subagent patterns' examples, with Arabic data in right-to-left text and the patterns rendered outside any client entry, `thinking/` serves the Chain of Thought, Reasoning and Plan examples, with parts the page renders outside any client entry, `tool/` serves the Tool, Confirmation and Stack Trace patterns, with a Confirmation that lists every decision it sends and a long stack in `islands.tsx`, and rows and a question rendered outside any client entry, `references/` serves the Sources, Inline Citation and File Tree patterns' examples, with its own trees whose entries change or whose owner keeps them, sources and a citation whose URLs mustn't become links, a citation card that starts open, Arabic labels in right-to-left text in `islands.tsx`, and the patterns rendered outside any client entry, `turn/` serves the AI Message, Checkpoint and Suggestion examples, with its own narrow row of suggestions and a reply streamed one chunk per press in `islands.tsx`, parts rendered outside any client entry, and an `/echo` route for the suggestions that submit their form, `terminal/` serves the Terminal and Test Results examples, with rows rendered outside any client entry, `select/` serves the Select examples with hydration, a select the page renders outside any client entry, and `/echo`, `table/` serves the Table examples and the Data Table recipe with hydration, where `?page=N` starts the paged, controlled and server data tables on page N, and an `/echo` route for the table form, `dropdown-menu/` serves the Dropdown Menu theme picker with hydration, the fixture's own pickers in `open.tsx`: one open from the start in each theme, two side by side, one in a form that sends to `/echo`, two at the window's edges and one in right-to-left text, and a picker the page renders outside any client entry, `menus/` serves the Context Menu, Menubar and Navigation Menu examples with hydration, the fixture's own Dropdown Menu with the groups, shortcuts, submenus and link item the three menus share, right-to-left text, a dropdown and a navigation menu the page renders outside any client entry, and on `/open` a menu of each family open from the start in both themes and right-to-left text, `calendar/` serves the Calendar and Date Picker examples with one fixed today, a form that sends to `/echo`, and the fixture's own calendars in `islands.tsx`, `sidebar/` serves each Sidebar example on a page of its own, such as `/icons`, with a query string for the current page, a sidebar that starts collapsed, the theme and right-to-left text, and `/` shows them all in frames, `combobox/` serves the Combobox examples with hydration, a combobox the page renders outside any client entry, and `/echo`, `composer/` serves the Context, Model Selector and Prompt Input examples with hydration, their right-to-left versions in `islands.tsx`, patterns the page renders outside any client entry, and an `/echo` route that lists the text, files and choices a form sent, `chat/` serves the Chat examples with hydration: a demo that starts empty, a saved thread long enough to scroll, both themes, an Arabic thread in right-to-left text, and a chat the page renders outside any client entry, whose field posts to `/echo`, and `theme-keeper/` serves two pages that keep the user's theme with the theme keeper's head bootstrap, the theme control from its docs, and a link Remix's runtime opens in place, and `chart/` serves the Chart examples, with long translated labels and a chart whose data changes in `islands.tsx`, and a chart the page renders outside any client entry |
| `docs/components/` | Each component family's API, composition notes, source and behavior map, and accessibility checks |
| `docs/images/` | Screenshots of synthetic pages for UI reviews, such as `site/`, `style-reference/`, `button/`, `layout/`, `code-block/`, `slider/`, `display/`, `dialog/`, `message-scroller/`, `controls/`, `carousel/`, `conversation/`, `field/`, `form/`, `drawer/`, `command/`, `questionnaire/`, `input-group/`, `disclosure/`, `overlays/`, `toast/`, `trace/`, `agent-work/`, `thinking/`, `tool/`, `references/`, `turn/`, `terminal/`, `select/`, `table/`, `dropdown-menu/`, `menus/`, `calendar/`, `sidebar/`, `combobox/`, `composer/`, `chat/` and `chart/` |
| `scripts/` | The checks and the registry build. `lanes.ts` lists the check lanes and `check.ts` runs them. `contracts.ts` holds the rules of `check:components`, `check:build` and the CI workflow, `secrets.ts` those of `check:secrets`, `build-registry.ts` runs the registry build, `typescript.ts` reads imports through `tsc`, and `workspace.ts` lists the workspace packages and files. The registry's rules live in `packages/cli/src/registry.ts`, and the import and CSS rules in `packages/cli/src/source.ts`, because the executable applies them too |
| `test/` | Workspace-wide contract tests, the registry tests that serve a build with `static-server.ts`, shared test helpers, such as `accessibility.ts` for axe-core, `phases.ts` for named phase records and browser traces of end-to-end tests, `held-entry.ts` for holding a page's entry module until a test releases it, `html.ts` for reading server HTML in server tests, `paint.ts` for measuring painted colors in end-to-end tests, `validation.ts` for turning off the browser's own validation message in a test that clicks on after a refused submit, since WebKit renders few frames while it shows, `mcp-client.ts` for shadcn's MCP server, and `site.ts` for the site's static build and the pages opened on it, and `cli.test.ts`, which packs `packages/cli` and runs the packed executable |
| `patches/` | Bun patches for pinned development dependencies. See [The patched test runner](#the-patched-test-runner) |
| `.github/workflows/ci.yml` | CI for pull requests and main |
| `.github/workflows/pages.yml` | Deploys the site and the registry to GitHub Pages at https://remixcn.com/ from main (R-1202). See [The site](#the-site) |

Tests sit beside the code they test as `*.test.ts`. Browser tests use `*.test.browser.tsx` and end-to-end tests `*.test.e2e.ts`, as `remix test` expects; both run in Chromium, Firefox and WebKit. Browser component tests run without `theme.css`, so they set the tokens they measure on their container. `test/style-reference.test.e2e.ts` drives the style reference, `test/button.test.e2e.ts` the Button examples, `test/layout.test.e2e.ts` the Resizable and Scroll Area examples, with and without JavaScript, `test/code-block.test.e2e.ts` the Code Block examples, `test/slider.test.e2e.ts` the Slider examples, `test/display.test.e2e.ts` the display and feedback examples, `test/dialog.test.e2e.ts` the Dialog, Alert Dialog and Sheet examples, `test/drawer.test.e2e.ts` the Drawer examples, with real mouse and, in Chromium, touch input, `test/message-scroller.test.e2e.ts` the Message Scroller examples, `test/controls.test.e2e.ts` the controls examples, both with and without JavaScript, `test/carousel.test.e2e.ts` the Carousel examples, `test/conversation.test.e2e.ts` the Attachment, Bubble, Marker and Message examples, `test/browser-runner.test.e2e.ts` the browser runner itself, `test/e2e-deadlines.test.e2e.ts` the end-to-end runner's deadlines, `test/field.test.e2e.ts` the Field, Input, Label, Native Select and Textarea examples, with and without JavaScript, `test/form.test.e2e.ts` the Form recipe: a saved post, a field and a whole form the server refused and their recovery, with JavaScript, without it, and with edits made before hydration, `test/command.test.e2e.ts` the Command examples, with and without JavaScript, `test/questionnaire.test.e2e.ts` the Questionnaire examples, with and without JavaScript, `test/input-group.test.e2e.ts` the Input Group and Input OTP examples, with JavaScript, without it, and with a script that never loads, `test/disclosure.test.e2e.ts` the Accordion, Collapsible, Tabs and Pagination examples, `test/overlays.test.e2e.ts` the Popover, Hover Card and Tooltip examples, with real pointer, keyboard and touch input and without JavaScript, `test/toast.test.e2e.ts` the Toast and Sonner examples, `test/trace.test.e2e.ts` the Trace examples, with and without JavaScript, `test/agent-work.test.e2e.ts` the Task, Queue and Subagent examples, with keyboard input, their scripted runs, and without JavaScript, `test/thinking.test.e2e.ts` the Chain of Thought, Reasoning and Plan examples, with real keyboard and pointer input, streams the reader opens and closes, and without JavaScript, `test/tool.test.e2e.ts` the Tool, Confirmation and Stack Trace patterns, with real double clicks and keyboard input and without JavaScript, `test/references.test.e2e.ts` the Sources, Inline Citation and File Tree examples, with real pointer, keyboard and, in a touch context, tap input, entries that change, right-to-left text and without JavaScript, `test/turn.test.e2e.ts` the AI Message, Checkpoint and Suggestion examples, with a paused clock for streaming, real keyboard input and without JavaScript, `test/terminal.test.e2e.ts` the Terminal and Test Results examples, with real keyboard, wheel and, in Chromium, touch input while output streams, and without JavaScript, and `test/select.test.e2e.ts` the Select examples, with JavaScript, without it, with a script that never loads, and with a choice made before hydration. `test/table.test.e2e.ts` drives the Table examples and the Data Table recipe with real keyboard and pointer input, without JavaScript, where its page links still work, and with a script that never loads. `test/dropdown-menu.test.e2e.ts` drives the Dropdown Menu theme picker, with real pointer, touch and keyboard input, on a phone-sized window, and without JavaScript. `test/menus.test.e2e.ts` drives the Context Menu, Menubar and Navigation Menu examples and the Dropdown Menu parts they share, with real pointer, keyboard and, in Chromium, touch input, in right-to-left text, in forced colors, at 320px with text at 200%, without JavaScript, and with a script that loads late. The Toast pages pause Playwright's clock, so a page's own timers and animation frames stand still: wait from the test, not with `waitForFunction`, and let axe-core run on a page whose clock runs. `test/calendar.test.e2e.ts` drives the Calendar and Date Picker examples, with real pointer and keyboard input, browsers in other time zones, and without JavaScript. `test/sidebar.test.e2e.ts` drives the Sidebar examples on wide and narrow windows, while the window resizes, without JavaScript and with a script that never loads. `test/combobox.test.e2e.ts` drives the Combobox examples with JavaScript, without it, with a script that never loads, and with a choice made before hydration, with real typing and, in Chromium, an input method composition. `test/composer.test.e2e.ts` drives the Context, Model Selector and Prompt Input examples with real pointer, keyboard and typing, the browser's file picker, in Chromium an input method composition, without JavaScript, and with text and files added before hydration. `test/chat.test.e2e.ts` drives the Chat examples: a reply from pending to streaming to ready, a question anchored near the top, leaving and returning to the live edge while a reply streams, real typing and keyboard input, attached files, and without JavaScript. `test/chart.test.e2e.ts` drives the Chart examples, with real pointer, keyboard and touch input, without JavaScript and before the script loads. `test/held-entry.test.e2e.ts` drives the held entry module of `held-entry.ts`, and `test/phases.test.e2e.ts` the records of `phases.ts`. `test/input-group.test.e2e.ts` records each test's phases with `phases.ts`: its start and end or error with the assertion's output and its actual and expected values, the start and end or error of each browser operation it awaits, its page's navigations, errors and closing, whether its main thread still answers, with the operations still pending, and each cleanup, the runner's own too, by its number, name and the place that registered it, from its start to its end. The log starts with the revision, the Node version and the runner's command, and each page records its engine and version. A failed test names its last phase and the operations still pending, a test that never finishes leaves the operation or cleanup it waits on as its last record, and the lane's diagnostics folder keeps the records, with the Playwright trace of each context a failed test exercised in `traces/`. Playwright writes a trace only when the test's teardown stops it, so a test that never finishes keeps its phase records but no trace.`test/theme-keeper.test.e2e.ts` drives the theme keeper's pages: the first frame of a visit and a reload with a saved choice against the system's, an in-place update, a device change, two tabs, and without JavaScript. `test/site.test.e2e.ts`, `test/site-content.test.e2e.ts` and `test/site-search.test.e2e.ts` build the static site and drive it as GitHub Pages would serve it: the first its pages, keys, theme and navigation, the second its examples, component pages, accessibility and home page, the third its search, with its index, shortcuts and focus. `test/site.ts` holds the build and the helpers they share, and the split lets the e2e lane run them side by side, since one file runs its tests one after another, and `apps/docs/build.test.ts` checks the files of a build. The installer doesn't copy test files.

## Source-copy model

- A component is source in `registry/`, not a runtime package. The installer copies it into the user's app, and the user owns and edits it from then on.
- `remix` comes from the user's app. Registry source never adds a dependency of its own.
- Don't create a component runtime package or publish components to npm.
- Every component, recipe, and helper has an entry in `registry/catalog.json` whose `target` names its file. A component's examples are its entry's `exampleTarget`. `check:components` fails on a registry file without one.
- Once it ships, it also has an item in `registry.json`. See [The registry build](#the-registry-build).

## Aliases

Registry files reach each other only through three import aliases. The root `package.json` `imports` field maps them, so TypeScript, Node, and Remix's asset server resolve them:

- `#remixcn/ui/<name>.tsx` resolves to `registry/ui/<name>.tsx`.
- `#remixcn/lib/<name>.ts` resolves to `registry/lib/<name>.ts`.
- `#remixcn/components/<name>.tsx` resolves to `registry/examples/<name>.tsx`, so a recipe or pattern can compose another one, as Chat composes AI Message (#145). They install in the app's `components` directory, which `components.json` already names.

Write the extension, as `NodeNext` requires. Don't use relative imports inside `registry/`. The installer rewrites each alias to a relative path from the installed file to the user's ui, lib or components directory. All three must be browser-reachable. In a `remix new` app, that means under `app/**/public/`. Only `apps/docs/` uses relative imports between its own files.

The registry namespace is `@remixcn`, so users address an item as `@remixcn/<name>`.

## Browser-reachable source

Everything in `registry/ui`, `registry/lib`, and `registry/examples` runs in the user's browser once installed. So does every file under a `public/` directory in `apps/docs`. That source:

- imports only `remix/component` (and its JSX runtime) and the `#remixcn/` aliases;
- never imports React, Tailwind, Base UI, Radix, Floating UI, or `@remix-run/ui`, and never uses Tailwind directives in CSS;
- never uses Node built-ins or globals, and holds no secrets;
- exports each part by name and wraps only the parts that handle browser events in `clientEntry(...)`, with serializable props. A part that takes your mixins, such as Button, can't be an entry, since Remix serializes an entry's props to JSON. Neither can a part with live children, such as a panel group, a scroll area or a toggle group, since the server renders an entry's component children to static HTML. Such a part runs in the browser inside your client entry, and its server HTML must be safe without it.

`check:components` enforces the import rules. It reads imports with the pinned TypeScript compiler, so import text in strings, comments, and JSX doesn't count. `apps/docs/package.json` may list `remix` and nothing else under `dependencies`.

## Styling

Components style themselves with Remix's `css()` and read the theme's tokens. Three helpers in batch 1 hold the shared parts:

- `registry/lib/theme.css` is the one global stylesheet. It declares the cascade layer order, the tokens, and a small reset. The app links it first in `<head>`, before any other stylesheet. Every component lists `theme` in `dependsOn`.
- `registry/lib/styles.ts` holds style objects for `css()`: `focusRing()`, `invalidState`, `disabledState`, `visuallyHidden`, `transition()`, `shimmer()`, and `mirrorInRtl`, plus `mergeStyles()` to combine them.
- `registry/lib/icons.tsx` holds the `Icon` wrapper and the icons RemixCN draws itself.

### Layers and overrides

`theme.css` starts with `@layer base, rmx, app;`. Remix puts every `css()` rule in the `rmx` layer and adds its style tags at the end of `<head>`. From the weakest to the strongest:

1. `base`: the tokens and the reset in `theme.css`.
2. `rmx`: every `css()` rule, the component's own and a `css()` the caller passes with `mix`.
3. `app`: the app's own rules in `@layer app`. They beat every component, whatever their specificity.
4. Unlayered CSS beats all layers. Keep app CSS in `app` so this stays a choice.

Inside `rmx`, Remix gives every `css()` rule its own layer, `rmx.<class>`, ordered by where the rule first renders. Specificity counts only inside one rule, and the order of a `mix` array doesn't count. So:

- Compose a component's base styles and states into one `css()` call with `mergeStyles()`. Then `&[aria-invalid="true"]` beats the base border as usual.
- A caller's `css()` wins when it first renders after the component's own rule, as a style object made for that call site does. For a reliable override, the app writes a rule in `@layer app`, or sets a token.
- Button makes the rule of a variant and size the first time it renders them, so one rule made earlier for every variant loses to a variant that first renders later. A part that wraps Button and changes its styles, such as InputGroupButton, makes one rule per variant and size too, keyed by the button's `data-variant` and `data-size`, so each renders right after Button's.
- Don't style a child from a parent selector, such as `'& [data-slot=title]'` in the card's rule: the child's own rule may come later and win. Let the child's own `css()` react instead, to a data attribute on an ancestor (`':where([data-size="sm"]) &'`) or to a custom property the parent sets.

The style reference's Overrides section shows each case, and its browser test checks them.

### Tokens

- Colors keep shadcn's names in kebab case, such as `--background`, `--primary-foreground`, `--chart-1`, and `--sidebar-ring`. Each value is `light-dark(light, dark)`, so the system preference picks it, and `data-theme="light"` or `data-theme="dark"` on any element overrides it for everything inside. An app changes a color with the same form, for example `--primary: light-dark(oklch(…), oklch(…))`.
- Components read tokens and never set them, so a token set on an ancestor reaches every component inside.
- Type, space, radius, and shadow tokens follow Tailwind's theme names, so shadcn's classes translate one to one: `text-sm` is `var(--text-sm)` with `var(--text-sm--line-height)`, `p-4` is `calc(var(--spacing) * 4)`, `rounded-md` is `var(--radius-md)`, and `shadow-xs` is `var(--shadow-xs)`. Sizes are in rem, so text zoom scales them.
- Fonts are system stacks, `--font-sans` and `--font-mono`. Registry and docs CSS load no font: `check:components` rejects `@font-face`.
- Motion uses `--duration-fast`, `--duration-normal`, `--ease-out`, and `--ease-in-out`. Reduced motion sets both durations to `0s`, so animate only with them, through `transition()`.

`registry/lib/theme.test.ts` keeps text at 4.5:1 or more and focus rings and control borders at 3:1 or more in both schemes (WCAG 2.2 AA). The token values are shadcn's Neutral theme, darker or lighter where shadcn's values miss those ratios (`SOURCES.md` lists them).

### Conventions

- Focus: `theme.css` gives every focusable element a 2px outline in `--ring` on `:focus-visible`. Don't remove it without drawing another; use `focusRing()` when the ring belongs on a wrapper. Outlines stay visible in forced colors, and box shadows don't, so the ring is an outline.
- States: mark an invalid control with `aria-invalid="true"` and `invalidState`, and point `aria-describedby` at an error message with an icon and text. Before Remix 3.2, the server writes a boolean `aria-*` prop as an empty attribute, which ARIA reads as false, and the installer accepts those apps, so write the string, or pass the caller's props through `ariaStates()` from `registry/lib/aria.ts`, as Input does. Disable with the `disabled` attribute or `aria-disabled="true"` and `disabledState`, and say why in text where it helps. No state relies on color alone.
- Forced colors: native controls stay native. Don't set `forced-color-adjust: none`, and draw borders and focus with `border` and `outline`, which forced colors keeps.
- Native controls: checkboxes, radios, sliders, and progress bars take `--primary` as their accent where they are, so a `data-theme` panel or a `--primary` override reaches them.
- Reflow: size with rem and let layouts shrink below their content: a single grid column is `minmax(0, 1fr)`, a minimum width is `min(100%, …)`, and a long word such as an email address may break. Then a page fits 320px without scrolling sideways, also with text at 200%. The style reference's browser test checks both sizes.
- Direction: use logical properties, such as `paddingInline`, `marginInlineStart`, and `borderInlineStart`, and mirror an icon that points onward with `mirrorInRtl`.
- Groups: a control that may sit in a ButtonGroup merges `buttonGroupItem` from `styles.ts` into its own `css()`. It then joins its neighbors with a `data-slot`, and an input grows into the room the group has. The group never styles its parts.
- Fields: a control that may sit in a Field merges `fieldItem` from `styles.ts` into its own `css()`. It then fills a stacked field, and in a row shares the room evenly with the label's text, so the controls of several rows line up, and wraps to its own line before it gets narrower than 8rem. The field never styles its parts.
- Icons: draw them as inline SVG on a 24 by 24 grid with `Icon`, or add them to `icons.tsx`. Mark one that starts or ends a label with `data-icon="inline-start"` or `"inline-end"`, so a Button tightens the padding on that side. They take `currentColor` and `1em` from SVG attributes, which any CSS overrides, so a component sizes them in its own `css()`. Pass `label` only when no visible text says the same. Don't copy icons from an icon library or load one.

### The style reference

`test/fixtures/style-reference/` serves a synthetic page through Remix's renderer and asset server, as an app would: the color tokens, the type scale, the surfaces, the focus and form states, both themes side by side, the overrides, and right-to-left text. It is the style reference for later batches, not the public site. Run `bun run style-reference` to open it, and `bun run capture:style-reference` to capture the desktop and narrow pages in both themes, the focused invalid field in dark mode and in forced colors, and the narrow form states with text at 200%.

## Dependencies

- Components: none. `remix` comes from the user's app.
- CLI and MCP server: Node and Web built-ins only. `packages/cli/package.json` keeps `dependencies` empty and lists no peer or optional dependencies. `check:build` enforces it.
- Development only, pinned exactly in the root `devDependencies`: TypeScript, `@types/node`, and `remix` for typechecks and tests, Prettier and oxlint for formatting and lint, Playwright for the browser lanes and screenshots, `@axe-core/playwright` for accessibility checks, `shadcn` 4.23.0, the version at the pinned shadcn commit, whose schema, validator, MCP server and CLI check the registry, and `@modelcontextprotocol/client` 2.4.0, the MCP SDK version shadcn's server runs on, as the client that drives `remixcn mcp` in tests. A new tool joins them, pinned exactly, when a ticket needs it. `remix` brings `@remix-run/test` 1.2.0, which RemixCN patches (see [The patched test runner](#the-patched-test-runner)). Registry source and `packages/cli` never import them.

## Check lanes and CI

`scripts/lanes.ts` lists the check lanes. Each lane runs one root package script and can run alone, so a component author runs only what their change touches.

- A lane is built once its script exists. A test lane also needs a matching test file. Until then it reports `○ not built yet` with the reason, never `✓`.
- A built test lane that passes no tests fails, because an empty or fully skipped suite proves nothing.
- The registry lane runs `build:registry` (#4), and the site lane `build:site` (#34).
- `check.ts` gives each lane's processes a marker. On Linux, it stops any process that outlives its lane and fails the lane. On every system, a lane fails when its output stays open after it exits, because a process it started still holds it.
- On every system but Windows, each lane runs in a process group of its own and reads nothing from the terminal. A terminal's Ctrl+C reaches only check, which passes it on to the lane's group and exits.
- A lane with `deadlineMinutes` in `lanes.ts` fails once it runs that long, and `check.ts` stops its process group, and on Linux every marked process it started, also the ones that left the group. It waits at most 5 seconds for them to end and 2 more for the lane's output, and names any process it couldn't stop or couldn't list. The e2e lane has 15 minutes locally, so a test that waits on a promise no limit bounds fails the lane. `--deadline-minutes <n>` replaces a lane's deadline, or gives one to a lane without it; CI passes each browser project's own, so the lane fails and CI checks and uploads its diagnostics before the step's limit cancels it. `REMIXCN_LANE_DEADLINE_MS` shortens every deadline, for `scripts/check.test.ts` only.
- With `--diagnostics <dir>`, `check.ts` gives the lane `REMIXCN_DIAGNOSTICS`, that folder's absolute path, so tests can keep their own records there, such as the phase logs of `test/phases.ts`.

`.github/workflows/ci.yml` runs for every pull request and every push to main. A plan job lists the built lanes, and each runs as its own job: browser lanes once per Playwright project, and `test` and `build` on both supported Node versions. Each job has a 20-minute limit. `projectLimits` in `scripts/lanes.ts` gives each browser lane's project its own limits, which `measuredLimits()` derives from the slowest passing lane step on main (#196): check's deadline gets a quarter more, rounded up to whole minutes, the lane's step one minute more, so check can stop and report the lane first, the browser install 20 minutes, since Ubuntu's mirrors can take over 16 minutes to install WebKit's system libraries (#92), and the job five more for setup and diagnostics. So `browser` gets 3, 4, 20 and 29 minutes in Chromium and Firefox and 4, 5, 20 and 30 in WebKit, and `e2e` 11, 12, 20 and 37 in Chromium, 18, 19, 20 and 44 in Firefox and 14, 15, 20 and 40 in WebKit, as deadline, step, install and job. Every browser job first replaces Ubuntu's slow us-west-2 mirror entry with its primary archive (C-3549). `startFirst` on the e2e lane starts `test/site.test.e2e.ts` and `test/site-content.test.e2e.ts`, its longest files, before the others, which `laneArgs()` passes to `remix test` ahead of the lane's glob, so they don't start last and hold the lane past its deadline. Unbuilt lanes appear as notices and in the run summary. `test/ci.test.ts` and `checkWorkflow` keep the workflow within these limits:

- It triggers only on pull requests and pushes to main, and has only `contents: read` permission.
- It pins every action to a commit SHA and runs on `ubuntu-24.04`, a standard hosted runner that is free for public repositories.
- It reads no secrets and publishes or deploys nothing.
- Caches hold only downloads: Bun's packages keyed by `bun.lock`, and browsers keyed by the Playwright version. They have no fallback keys, so they can't hide a lockfile or source change.
- A failed job uploads its lane logs from `.diagnostics/`, with `include-hidden-files`, since the upload skips a folder whose name starts with a dot, only after `check:secrets` finds no credentials in them. It reads every file, binary or not, and fails on a link, a linked folder, or anything else that isn't a file or folder, since the upload follows a link to what it names, also outside the folder. GitHub keeps them for 7 days.

`.github/workflows/pages.yml` is the only workflow that deploys. `checkPagesWorkflow` keeps it to its own contract: it runs on pushes to main and by hand, in one job of the `github-pages` environment with `contents: read`, `pages: write` and `id-token: write`, within 10 minutes, in the `pages` concurrency group without canceling a deployment in progress, and with the runner, pins, caches and no secrets of the CI contract.

Browser and end-to-end tests use invented data and local servers. `t.serve` closes the server and browser after each test. `test/accessibility.ts` runs axe-core's WCAG 2.2 A and AA rules on a page.

### The patched test runner

`remix test` runs each browser test file in an iframe. Engines throttle animation frames in an iframe outside the window. Once it shows content, WebKit stops them and Firefox slows them to one a second. `@remix-run/test` 1.0.0, which `remix@3.0.0` brought, appended each iframe below the results of the files before it, so once the results filled the 1280 by 720 window, the next file's tests crawled, and the lane ended on the runner's 90-second progress timeout, without naming a test ([PR #58](https://github.com/janhesters/remixcn/pull/58#issuecomment-6511144690), #61). RemixCN patched it to scroll each iframe into the window. Since `@remix-run/test` 1.1.0 (`remix@3.2.0`), the runner puts the running file's iframe first in the page itself, so the patch no longer touches the browser runner (#116).

- `test/browser-runner.test.e2e.ts` keeps the stall from coming back. It runs fixture files through the installed runner, in the current engine at the default window: 60 finished suites, or a 300-line failure, each followed by a file that checks the results fill the window, its iframe shows in the window, and it renders a control that gets 30 animation frames within 5 seconds.

`patches/@remix-run%2Ftest@1.2.0.patch` changes `@remix-run/test` 1.2.0, the runner that `remix@3.3.0` brings and `bun.lock` pins. `patchedDependencies` in `package.json` and `bun.lock` name it, so `bun install --frozen-lockfile` applies it, locally and in CI. The workspace tests check that the patch names the runner version `bun.lock` pins.

The patch gives the end-to-end runner deadlines (#91). The runner has only a test's own `timeout`, and nothing bounds its cleanups, hooks or browser. Without the deadlines, a test that awaited something outside Playwright's action and navigation timeouts, or a cleanup that never finished, kept its file from reporting until GitHub canceled the job, and the log named no test. The deadlines count Node's real time, so a test that fakes timers or pauses a page's clock can't stop them:

- Each `beforeAll` and `beforeEach` hook and each test body gets 60 seconds, or its own positive `timeout`, such as `{ timeout: 120_000 }`.
- A test's cleanups, the ones `t.after()` and `t.serve()` register, and its `afterEach` hooks share 30 seconds. A suite's `afterAll` hooks get 30 seconds too. Once such a deadline passes, no further cleanup or hook of that batch starts, also when the stalled one resumes while the next test runs. Each batch checks its deadline on the runner's clock right before each step starts and when it settles, whether it resolved or threw, so a step that holds the event loop past it fails the batch as stalled, and an `afterAll` hook retires the worker, even when the deadline's timer fires late.
- A missed deadline fails the test with one line that names the phase, the file, the full test name and the deadline, such as `Stalled in t.after() callback 1: test/x.test.e2e.ts > suite > test gave no result within its 30000ms deadline`. A cleanup failure comes after the test's own failure. A stalled body aborts `t.signal`, and the cleanups still run.
- After each test's cleanups, whether they finished, stalled or threw, the runner closes what the test still holds within 5 seconds: the browser contexts it opened, and the servers it gave `t.serve()` that are still open, also one whose page a deadline kept from opening. First it undoes the `t.mock` mocks whose restores a stalled cleanup kept from running, each once, so the next test starts with the original methods. The runner itself restores `t.useFakeTimers()` timers before the first cleanup runs. A server whose close a cleanup started closes once: the release waits for that close, which ends once the test's contexts close and drop their requests. A `t.serve()` call that resumes after that closes its server and page and throws. Then the next test runs. When closing doesn't finish, the test fails with that phase and deadline, after its own failures, also when it passed until then. Then, as when an `afterAll` hook stalls, the file's other tests report as skipped, the worker sends its results, prints `Retired the test worker for <file>`, and exits, and Playwright kills the browser as it does. Closing the browser at the end of a file has 30 seconds too. When it doesn't finish, the file's test results stand and one file failure follows them, `Stalled in browser.close(): <file> gave no result within its 30000ms deadline`, so the lane fails, and the worker retires. A close that rejects does the same, with `Failed in browser.close(): <file> rejected with <reason>`.
- The patch changes the executor, the test context and the end-to-end worker in `dist/lib/`, which the runner runs, and their sources in `src/lib/` alike. `REMIXCN_E2E_RUN_DEADLINE_MS`, `REMIXCN_E2E_CLEANUP_DEADLINE_MS` and `REMIXCN_E2E_BROWSER_CLOSE_DEADLINE_MS` shorten the deadlines for the runner's own tests; the lanes and CI never set them. The browser close keeps its 30 seconds unless the last one is set, since a real browser on a busy CI machine can take over 5 seconds to close.
- `test/e2e-deadlines.test.e2e.ts` runs the fixtures in `test/fixtures/e2e-deadlines/` through the installed runner, in the current engine, with 15- and 5-second deadlines, which leave room for a loaded CI machine: a test that stalls in its body, one whose cleanup stalls, one whose server's close waits on a request its own browser context holds, as the Input Group check did in CI (#93), so the release frees it and the next test runs, one that stalls while `t.serve()` opens its page for a live server, one that passes but leaves a browser context that never closes, one that stalls in both and whose server never closes, one whose stalled cleanup resumes during the next test, one whose stalled cleanup sits ahead of a method mock and fake timers, which the next test must find restored, one whose stalled `afterAll` hook resumes after its deadline, one whose cleanup and hooks hold the event loop past a 1-second deadline, a few microtasks after they return or before they throw, one whose `afterAll` hook does so and throws, so the next suite doesn't run, one whose tests pass but whose browser never closes, and one whose browser's close rejects. Each run must exit 1 in time, name the phase, file, test and deadline, and leave no worker, browser or server running.

- To change the patch, run `bun patch @remix-run/test@1.2.0`, edit the files in the folder it prints, under `node_modules/.bun/`, then run `bun patch --commit` with that folder. Change each `src/` file, then compile the `dist/` file from it with the TypeScript compiler and the runner's own `tsconfig.json` options, which reproduces the shipped file exactly.
- A Remix update that brings another runner version fails the workspace tests until the patch follows. Then try the new runner without the patch first. Once `test/e2e-deadlines.test.e2e.ts` passes without it, the runner has deadlines of its own: delete the patch and its `patchedDependencies` entry. Otherwise recreate it for the new version. Keep `test/browser-runner.test.e2e.ts` passing in Chromium, Firefox and WebKit either way.

## The site

`apps/docs` is the public site (C-979, C-981): reference-first docs, rendered by Remix and served as static files from GitHub Pages at https://remixcn.com/ (R-1202). It uses only `remix` and the registry's own components: no React, docs framework, Markdown or MDX runtime, styling kit or hosted search.

- **Home.** `app/content/home.tsx` is the landing page (C-977): the approved phrase as its heading, the setup commands, the way into the component reference (C-979), a showcase, what RemixCN promises with precise claims, and the CLI and MCP server. A page with `landing: true` lays out its own heading and summary, without breadcrumbs or a table of contents. `app/public/showcase.tsx` is the showcase: one client entry built from Button, Card, Field, Input, Checkbox, Tabs and Toggle, with made-up data and local state. Its form checks its fields natively and never sends, and it binds no keyboard shortcut. The server renders it `inert`, like the examples, with a note that shows without scripting or once its script is two seconds late, and it lets go once it runs.
- **Pages.** Each page is a module in `app/content/` that exports a `DocsPage`: its path, title, summary, search keywords and sections. Its content is TSX written with the parts in `app/ui.tsx`. `<Section>` renders each section's heading, which the table of contents links to. Add a page to `pages` and to a group of `navigation` in `pages.ts`, or a component page to `componentPages` in `content/components.tsx`, which lists them alphabetically. The breadcrumbs come from `pages`, and the sidebar, the Menu and the search from `navigation`, which `pages.test.ts` keeps linking every page but home once.
- **Component pages.** Each component page is a module in `app/content/components/` that calls `componentPage()` with what the source can't say: a usage snippet, its keys, its accessibility, forms and no-JavaScript notes, and the props an example needs. Everything else comes from the source, so it can't go stale: the title from the catalog, the summary from the registry item, the files `remixcn add` installs, the API tables from each part's props, JSDoc, events and re-exports, and the examples from the example file's exports and their JSDoc. A missing example description, a required example prop without a value, or an export the reader can't place fails the build, and `component-pages.test.ts` checks that the documented exports are exactly the module's runtime exports. TypeScript 7 ships no stable compiler API, so `api.ts` reads Prettier-formatted source line by line, as `source.ts` does.
- **Guides.** Installation, Theming, Remix components and Browser support sit under Getting started. The installation guide's snippets come from `install.ts`, and `test/cli.test.ts` follows its CLI and manual-copy steps in clean apps.
- **Examples.** `<Example>` renders a component example from `registry/examples` in its own preview, with its source beside it. The source is that export's declaration, read from the file at build time by `source.ts`, shown and copied as text. Each example hydrates on its own. The guard in each preview catches its form submits and link clicks, says what they would have sent, and keeps the page where it is, since the examples' routes don't exist on a static site and Remix's runtime would replace the page in place. The server renders each example `inert`, so before the guard runs, without scripting, or when its script never loads, nothing in it can submit, follow a link or take focus, and a note says it runs with JavaScript. The guard lifts it once it listens, and again when an in-place navigation brings the server's attribute back.
- **Chrome.** One client entry, `app/public/chrome.tsx`, renders the header and the navigation after shadcn/ui's site (C-3558). The header stays at the top while the page scrolls: Home, Docs and Components, the search, GitHub and the theme button. From 64rem, the sidebar sits under it beside the page, without a background, and opens scrolled to the current page. Below 64rem, a Menu button opens a Popover that covers the window below the header and lists the header's links and the same groups; without scripting, the browser opens it natively. Below 48rem, the search button and the breadcrumbs hide, and Ctrl+K, ⌘K or `/` still opens the search; the table of contents shows only from 80rem. `navigation` in `pages.ts` is the one ordered list of groups the sidebar, the Menu and the search read. The page's content is the server's, beside it, since a client entry renders its component children as static HTML. The provider's wrapper takes no box (`display: contents` in `docs.css`), and the layout is one wrapping flex container, so the sticky header and sidebar stay in view the whole way down; a grid would hold each in its own area. `scroll-padding` on the root lands anchors and skip links below the header.
- **Theme.** The site uses the registry's theme keeper, `registry/lib/theme-keeper.ts`, with its storage key `remixcn-theme`. Its script in `<head>` applies the saved light or dark theme before the page paints, and its keeper holds `data-theme` on `<html>` after Remix's runtime opens a page in place, since its diff drops the attribute the server never renders. The header's button flips between light and dark from the scheme the page shows, so a first visit, or a saved System choice, flips from the device's. Without scripting, the system's theme shows and the button hides.
- **URLs.** `href()` in `site.ts` makes every page URL: under the homepage's path, now `/`, ending in a slash. Canonical and social tags use the homepage; every link stays local, so the preview works offline. Every title, description and social tag keeps the approved phrase.
- **Import maps.** Each page carries one import map for every module the site may hydrate: its own client entries and every example. A page Remix's runtime opens in place then needs no new mappings, also in browsers that support only one import map.
- **Search.** `app/public/search.tsx` is the search dialog, after shadcn/ui's command menu and Base UI's docs search (C-3558). Ctrl+K, ⌘K and `/` open it, except in a text field, an editable region, an input method composition, a dialog other than the Menu, and an example or the showcase, which keep their keys with `keepShortcutFromPage`. It finds pages by the titles and keywords of `searchEntries`, which the page carries, and sections by the article index, `search-index.json` under the base path, which it loads the first time it opens. `app/search-index.ts` builds that index from the HTML the router renders for each page `searchEntries` lists: the text under the page's title and under each heading with an id, without navigation, the title's links to the previous and next pages, code blocks, examples, buttons, hidden text, or a `<Section unsearched>`, such as a component page's credits. `app/public/search-match.ts` ranks an exact title, then titles that hold the search, then headings, then text, keeping ties in the navigation's order, and cuts each result's line around its marked match. Without the index, titles still match. Nothing typed leaves the page.
- **The static build.** `build.ts` fetches every page and the not-found page from the router, follows every asset they name, writes each page as `<path>/index.html` and the search's `search-index.json` as the router serves it, and adds `404.html` and `.nojekyll`. It gives compiled TypeScript a `.js` name and rewrites every reference, since a static host picks a file's type by its extension and browsers load modules only with a JavaScript type. The asset server mounts Bun's `node_modules/.bun` directly, so no URL passes a hidden directory. It replaces only an earlier site build.
- **The preview.** `preview.ts` serves a build the way GitHub Pages does: each segment decoded, a folder's `index.html`, a redirect for a folder without its slash, `404.html`, and the type from the extension alone. The end-to-end tests read the build through it, so a missing or misnamed module fails there.
- **Deployment.** The build writes files only. `.github/workflows/pages.yml` builds the site into `dist/site`, then the registry into `dist/site/r`, since the site build replaces its folder, and deploys that folder to GitHub Pages on every push to main. Merging into main deploys, so that merge is Jan's, and GitHub Pages settings and DNS stay his.

## Names and metadata (C-976)

- Project: RemixCN. Repository: `janhesters/remixcn`. npm package and executable: `remixcn`. Registry namespace: `@remixcn`. Private workspace packages use `@remixcn/<name>`.
- Keep the exact phrase "shadcn components for Remix V3" in `README.md`, in each package description, and as a package keyword.
- Other keywords include `shadcn`, `shadcn-ui`, `remix`, `remix-v3`, `registry`, `ui-components`, `accessibility`, and `design-system`.
- Homepage: https://janhesters.github.io/remixcn/.

`check:build` checks the metadata of the root package and every workspace package.

## The catalog

`registry/catalog.json` reconciles the 64 files in shadcn/ui's `apps/v4/registry/bases/base/ui` at the pinned commit with the 66 Base pages of the Components docs. It adds the Data Table, Date Picker, and Typography recipes, and Form, a companion recipe to shadcn's Forms guide that `reconciliation.companionRecipes` names: its `docs` link the guide, and it counts as no Components page. Sonner is a dependency-free entry compatible with Toast: it keeps Sonner's `Toaster` and `toast()` names on top of RemixCN's Toast.

Each entry has a `source` link at the pinned commit (a helper that ports Base UI or Remix behavior links their pinned file instead), a `docs` link, its `batch`, what it `dependsOn`, the `upstreamImports` the port replaces, and its `target`. A ported component adds its `exampleTarget`, and its `dependsOn` lists the entries and helpers its file imports. A dependency lands in the same batch or an earlier one. Batches 1 to 8 order the base work. The Blocks collection is listed under `outOfScope`, not as entries.

`patterns` lists the 21 AI Elements patterns (R-1154), apart from the base entries, so the 67 entries and their counts stay as they are. Each pattern links its page in `apps/v4/content/docs/ai-elements/base/` at the pinned shadcn commit as its `source`, that page's URL as its `docs`, and its demo in `apps/v4/examples/base/` as its `example`. It installs under its page's name, or `ai-<name>` when a base entry has that name, so Message installs as `ai-message` and the base `message` keeps its URL and install path. A pattern is a recipe of base entries: its `target` is `registry/examples/<name>.tsx`, and it ships as `registry:component`. A pattern that composes another one, as Chat does, imports it through `#remixcn/components/`. Patterns land in batches 9 to 16, each with the `ticket` that ports it, and no base entry shares those batches. `aiElements` names the pinned index of the pages, and the count must match it. Catalog, registry and site read the install IDs from this one list. A pattern ships only once its ticket adds its `registry.json` item with its source.

`handover` lists the base entries `registry.json` lacked when R-1154 moved RemixCN to the DealBill team, each with the ticket that owns its payload. `check:components` reads `registry.json`: every base entry without an item needs an owner there, and one that ships since names its delivering PR.

Change the catalog when a ticket changes an entry. `checkCatalog` in `scripts/contracts.ts` keeps it consistent.

## The registry build

`registry.json` lists the items that ship, in the registry format of shadcn 4.23.0. `bun run build:registry` checks it and writes `dist/r/registry.json`, the index, and `dist/r/<name>.json`, each item with its files' contents. The Pages workflow puts that folder into the site as `r/`, at https://remixcn.com/r/, so shadcn's CLI and MCP server reach an item as `@remixcn/<name>`.

Each item:

- matches its catalog entry: the same name and title, and its one `registry/` file is the entry's `target`. Only the `licenses` item ships no `registry/` file. It ships both `LICENSE` and `THIRD_PARTY_NOTICES.md`, and no other item ships either.
- has the type its schema meaning fits: `registry:ui` for a component, `registry:component` for a recipe, `registry:lib` for a TypeScript helper, `registry:style` for a CSS helper such as the theme tokens, and `registry:file` for `licenses`.
- types each file by where it comes from. TypeScript is `registry:ui`, `registry:component` or `registry:lib`. CSS and the license texts are `registry:file`, which shadcn's CLI copies byte for byte.
- installs each file through a target placeholder for the user's directories: `registry/ui/<file>` to `@ui/<file>`, `registry/lib/<file>` to `@lib/<file>`, `registry/examples/<file>` to `@components/<file>`, and `LICENSE` and `THIRD_PARTY_NOTICES.md` to `@lib/remixcn/`. So every `#remixcn/ui/`, `#remixcn/lib/` or `#remixcn/components/` import names an installed file, and the installer can rewrite it to a relative path.
- lists in `registryDependencies` each item it imports from, as `@remixcn/<name>`, and reaches `@remixcn/licenses` through them. A bare name would install shadcn/ui's React component. The build writes each one as the absolute URL of its payload under the folder's served URL, `--url`, which defaults to `r/` under the homepage, now https://remixcn.com/r/. So shadcn's CLI resolves the whole graph from one item's URL without a `registries` entry, and a local test passes its server's URL.
- lists no npm `dependencies` or `devDependencies`: the app supplies Remix 3, and a missing Remix or another major version is the installer's error. The build writes the workspace's pinned `remix` version, now `3.3.0`, into each item's `meta`. It also sets none of `tailwind`, `cssVars`, `css`, `envVars` or `meta`. The build writes `meta`: the Remix version, the license, the registry's homepage, https://remixcn.com/, and the catalog's upstream source.

The build checks everything before it writes. It fails, and leaves the previous output as it was, on invalid JSON, anything shadcn's schema rejects, a dependency cycle, a name or target used twice, a path or target that leaves its directory, a link, a test or any file outside `registry/ui`, `registry/lib`, `registry/examples` and the license texts, a missing file, a `licenses` item without one of its two texts, an import from an item the importer doesn't list, an npm or Node import, and a Tailwind directive. It never replaces an output folder that holds anything but JSON files. Items, dependencies and keys come in a fixed order, and newlines are LF, so the same source gives the same bytes.

`remixcn build` runs the same build: `packages/cli/src/build.ts` checks and writes the folder, with the contracts of `packages/cli/src/registry.ts`. `scripts/build-registry.ts` calls it and adds what only the pinned development tools can check: TypeScript reads the imports, and shadcn's schema checks registry.json and every output file. The executable reads imports without a compiler: `findScriptImports` in `packages/cli/src/source.ts` tells code from comments, strings, template text, regular expressions and JSX text, and keeps the code inside template and JSX expressions. Like TypeScript, it reads no JSX in a .ts file. Apart from the JSX runtime that tsc adds for every JSX file, it reads the same imports as tsc on every TypeScript file in the workspace.

`test/registry.test.ts` serves a fixture build under `/remixcn/r/` and checks it with shadcn's schema, validator, MCP server and CLI. It also installs a component into the consumer fixture, typechecks it, and compiles it with Remix's asset server. `test/pages-registry.test.ts` builds what the Pages workflow uploads, in its order, serves it at the root and checks every payload against `registry.json`: shadcn's schemas, counts, homepage, file contents, dependency URLs and license texts. `test/shadcn.test.e2e.ts` installs with shadcn's pinned CLI into fresh copies of the consumer fixture, set up with the values the Installation guide shows from `apps/docs/app/install.ts`: Button and Dialog by name and by URL, and every item of the index, whose apps type-check and render, Dialog opening and closing, and every component, recipe and pattern example, on pages of about 60, since WebKit's hydration time grows faster than a page, which together load all its modules and the theme. The README's Registry section describes what these tests prove, so keep them in step.

## Shared behavior helpers

Overlays, menus, and selection components build their behavior from the helpers in `registry/lib`, not from their own copies. Each exports plain functions for any DOM and a `createMixin` mixin for the `mix` prop. The mixins run only in the browser, take an `open` option, and undo their changes when the popup closes or unmounts.

| Helper | Gives |
| --- | --- |
| `layer.ts` | The layer stack: topmost Escape, outside presses, nested and parallel layers (`dismissableLayer`, `openLayer`) |
| `focus-scope.ts` | Initial and return focus, with a fallback when the trigger is gone or disabled, and an optional Tab trap for modal popups (`focusScope`, `createFocusScope`) |
| `modal.ts` | Scroll lock and inert surroundings for modal popups that aren't native dialogs (`modal`, `lockScroll`, `inertOthers`) |
| `composite.ts` | Roving focus or active descendant, with orientation, RTL, Home and End, typeahead, and disabled items. Roving focus also skips hidden and inert items and leaves nested groups their own items. Active descendant also takes key aliases, such as Ctrl+N, and a highlight its owner renders, stepping from the item the owner names as current before its render shows it. A typeahead buffer serves widgets that match items themselves, such as a closed select (`rovingFocus`, `activeDescendant`, `createTypeahead`). Roving focus keeps focus in the group when the focused item leaves, and with `resetOnLeave` the tab stop follows the selected item while focus is outside the group |
| `anchor-position.ts` | Placement next to an element or point: CSS anchor positioning, with a measured fallback (`anchorPosition`, `positionFloating`). Its inline styles come back when an owner rewrites either element's style attribute, and popups that share an anchor keep each other's anchor names |
| `hover-intent.ts` | Opening on hover and keyboard focus: delays, a safe path from the trigger to the popup, and no opening on touch (`hoverIntent`, `createHoverIntent`) |
| `use-mobile.ts` | Whether the viewport is narrower than the 48rem mobile breakpoint, now or as it changes, with the query CSS uses too (`isMobile`, `watchMobile`, `mobileQuery`) |

Prefer native `<dialog>` and `popover` features and add a helper for what they lack. Pick roving focus or active descendant per control, never both.

Popover, Hover Card and Tooltip show their content as a native `popover` in the top layer, kept in the document while closed. Never set `display` on such an element outside `&:popover-open`: any display beats the browser's rule that hides a closed popover. Animate them in with `@starting-style` and opacity only: a transform moves the box `anchor-position.ts` measures.

## Dates

Components that take dates use `registry/lib/civil-date.ts`. A day is a `CivilDate`, a `YYYY-MM-DD` string, and arithmetic counts days with integers in the Gregorian calendar.

- Never parse a date string with `Date`, and never read the host's clock or time zone while rendering. Take `today` and `locale` as props, so the server HTML and hydration agree, and fall back to `todayIn()` and `'en-US'` only when they're missing.
- Format with `formatCivilDate` and `formatCivilDateRange`. They format in UTC and the Gregorian calendar, and write plain spaces where Node's ICU and the browsers' disagree, such as around a range's dash.
- Typed dates are `YYYY-MM-DD` only, through `parseCivilDate`. A numeric date such as `03/04/2026` means different days in different countries, so it's refused, not guessed.
- A calendar grid moves focus by date, into months it hasn't rendered yet, which `composite.ts` can't do. `calendar.tsx` keeps its own date-keyed tab stop.

## The installer

`remixcn init` and `remixcn add` copy registry items into a Remix 3 app. `packages/cli/README.md` documents the commands, options and exit codes for users. These contracts keep them safe:

- **components.json.** It follows shadcn's convention without the Tailwind and React-style settings shadcn's schema requires: `$schema` names `components.schema.json`, `version` is `1`, `rsc` is `false`, `tsx` is `true`, `css` names the theme, and `aliases` and `registries` work as in shadcn. Init keeps every other field and its order, and changes a value the user set only with `--overwrite`. shadcn's MCP server reads only `registries`, so it discovers RemixCN items.
- **Aliases.** `aliases.ui`, `lib` and `components` resolve through `package.json` imports (`#remixcn/ui`) or `tsconfig.json` paths (`~/ui/...`), and each must stay inside the app. Init maps the `#remixcn/*` defaults to `app/ui/public/...` only when they don't resolve yet. Target `@ui/<file>` installs in the ui directory, and so on.
- **Items.** A name means `@remixcn/<name>`. Registry items name dependencies only as `@namespace/name` or URLs, never as bare names or local files. A dependency URL under https://remixcn.com/r/, as the published build writes them, loads through the `@remixcn` entry of `components.json`, so a mirror set there serves the dependencies too. The installer checks every payload first and refuses invalid JSON, cycles, two items with one name, npm `dependencies`, Tailwind, CSS-variable, env or other advanced fields, unsafe targets, imports no item provides, and an item whose `meta.remix` has another major version. Every file it copies must keep the rules of [Browser-reachable source](#browser-reachable-source) that the registry build checks: `checkSourceContent` refuses any import but `remix/component` and the `#remixcn/` aliases, and Tailwind directives in CSS.
- **Network.** HTTPS only, or plain HTTP to localhost for fixtures. Each request has a 15-second limit, a 5 MB limit, and at most 5 redirects, none from a remote host to the local machine. It sends no credentials or telemetry and runs nothing it downloads.
- **Writes.** The installer plans every file before it writes one. A file may replace only a regular file, through directories whose real path stays in the app. A changed file needs `--overwrite` or a yes in a terminal. `transaction.ts` stages each file beside its target and swaps them in, and undoes every step when one fails. `--dry-run` writes nothing. Running a command again changes nothing.
- **Imports.** Each `#remixcn/ui/`, `#remixcn/lib/` or `#remixcn/components/` string in installed TypeScript becomes a relative path to the installed file. CSS and the license texts install byte for byte, with their headers.

`packages/cli/src/*.test.ts` test each module and every command in-process against a fixture registry on localhost. `test/cli.test.ts` packs the package with npm, then runs the packed executable: init and add through both alias styles and every kind of address, a typecheck, a server render and the asset server, and its own MCP server and shadcn's on the result.

## The MCP server

`remixcn mcp` serves seven tools to AI clients on stdin and stdout. `packages/cli/README.md` documents them and the client configs. `src/mcp.ts` holds the protocol and `src/mcp-tools.ts` the tools. These contracts keep it safe:

- **Protocol.** Newline-delimited JSON-RPC 2.0 on Node built-ins, without an MCP SDK. A request whose `_meta` names `io.modelcontextprotocol/protocolVersion` speaks MCP 2026-07-28 and is served on its own, and `server/discover` describes the server. After `initialize`, a request without it speaks 2025-11-25, and `initialize` with any other version gets 2025-11-25 back. Another `_meta` version gets `-32022` with the supported versions, and a request without `_meta` before `initialize` gets `-32602`. The server declares only the `tools` capability: no resources, prompts, logging, sampling, subscriptions, HTTP or auth.
- **Messages.** Stdout carries only protocol messages, and diagnostics go to stderr. A line over 1 MB, invalid JSON, a batch, a bad id, a string id over 256 bytes, or the id of a request still running gets an error and leaves the next message as it was. Each call's arguments are checked against the schema its tool advertises before it runs, and a mismatch is an `isError` result. No response passes 1 MB, counted as the whole JSON-RPC message: a tool response that would becomes an `isError` result, and an error that echoes a long method, tool name or version goes out with those strings shortened. Because ids are short, both always fit. Requests run concurrently. `notifications/cancelled` aborts a call's network requests and drops its response, and the end of input aborts every call and ends the process.
- **Tools.** They keep the names, arguments, pagination, type filters and `isError` results of shadcn's MCP server at the pinned commit, and `mcp-tools.test.ts` compares them with shadcn's own server. They read only `components.json` and registries, through the installer's network rules, never a local file a client names, and they are annotated read-only.
- **Untrusted content.** Registry text is data. Titles, descriptions and paths show on one line, without control or direction characters, and so does each line of an error result, which may quote a rejected item's fields, and source sits in a fence longer than any run of backticks in it. The server's instructions tell the client not to follow instructions in registry content.
- **Commands.** `get_add_command_for_items` only returns text. Each item must be a name, `@namespace/name` or an item URL, without whitespace, quotes, backticks or backslashes, and no argument starts with `-`. Arguments with characters outside `[A-Za-z0-9._/:=-]` are single-quoted, which keeps them literal in POSIX shells and PowerShell.

`packages/cli/src/mcp.test.ts` tests the protocol in memory, `mcp-tools.test.ts` each tool against a synthetic registry, including hostile items and a shell that reads back the command's arguments, and `mcp-stdio.test.ts` the process with the pinned MCP client in both protocol versions.

## Accepted decisions

Jan decided these on his cards. Follow them, and ask the PM before changing one.

- C-976: the names, phrase, keywords, and homepage above.
- C-977: a neutral component showcase with system fonts, gray surfaces, clear focus, small radii, and light and dark themes.
- C-978: the first release ports the component catalog. The Blocks collection stays out. R-1154 supersedes its AI Elements part: the catalog lists every AI Elements pattern.
- C-979: the docs are component-reference-first.
- C-980: RemixCN is MIT licensed.
- C-981: the site is static, on GitHub Pages. R-1202 moved it to the root of https://remixcn.com/.
- R-1191: each component's reference is shadcn's Base UI variant, under `apps/v4/registry/bases/base` at the pinned commit, with the behavior and API of `@base-ui/react`, such as Menubar's per-menu `open`, `defaultOpen` and `onOpenChange`. Port from those sources and docs, and adapt to Remix where it needs to. Where a demonstrated edge case needs more, add the smallest fix and document it in the component's source and behavior map. List any Radix behavior that ships instead in the component's docs, for later review.

Every later UI PR, such as a component, the gallery, or the site, still needs screenshots and Jan's interface review.

## Credits and licenses

- `LICENSE` is Jan's MIT license. Never change it.
- `THIRD_PARTY_NOTICES.md` holds the full MIT texts of shadcn/ui, Base UI, and Remix. Add a source's license there before copying its code.
- `SOURCES.md` lists each adapted file, its upstream files and versions, and what changed. It also holds the credit text for the site and the header for installed source. Update it in the PR that adapts a file.
- Every registry file starts with that header, naming its catalog title, or `<title> examples` in a component's example file. CSS files write it as a block comment. `check:components` enforces it.

## Boundaries

- Take no production action without Jan's approval. Don't publish a package, deploy or turn on the site, change repository or GitHub Pages settings, or start a paid service. `packages/cli` stays `"private": true` until Jan releases it.
- This repository is public. Keep private app code, data, secrets, and screenshots of private apps out of it. Fixtures and examples use invented data.

## Builds

`packages/cli/dist/`, `dist/r/` and `dist/site/` are the only build outputs, and git ignores all three. `check:build` rebuilds the first, `build:registry` the second, and `build:site` the third. `bun run check --diagnostics .diagnostics` writes each lane's log to `.diagnostics/`, which git ignores too.
