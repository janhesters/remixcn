# RemixCN

shadcn components for Remix V3: accessible, dependency-free UI components, a shadcn-style registry, CLI and MCP server

RemixCN is shadcn/ui for Remix: a Remix V3 component library that ports the shadcn/ui catalog to accessible Remix 3 UI components. You copy each component's source into your app and own it, as with shadcn/ui, from a Remix 3 shadcn registry. The components need only `remix`, which your app already has: no React, Tailwind, or headless UI kit.

Site: https://remixcn.com/, with the [docs](https://remixcn.com/docs/), the [components](https://remixcn.com/docs/components/) and the [blocks](https://remixcn.com/blocks/)

## Status

The workspace, the component inventory, the styling foundation, the registry build, the `remixcn` command line, and its MCP server are ready. `registry/catalog.json` lists the 68 planned entries and the batch each one lands in. `registry/lib/` holds the theme stylesheet with its light and dark tokens, the shared style conventions, and the icons, and `bun run style-reference` shows them on a synthetic page. It also holds the shared behavior helpers for the overlay and selection components: focus, dismissal, modal, keyboard navigation, positioning, and hover intent. `bun run build:registry` turns `registry.json` into a registry in shadcn's format; so far it ships Attachment, Bubble, Button, Button Group, Carousel, Chart, Code Block, Marker, Message, Message Scroller, Resizable, Scroll Area, Slider, Dialog, Alert Dialog, Sheet, Drawer, Checkbox, Radio Group, Switch, Toggle, Toggle Group, Field, Input, Input Group, Input OTP, Label, Native Select, Textarea, Command, Questionnaire, Popover, Hover Card, Tooltip, Accordion, Collapsible, Tabs, Pagination, Sonner, Toast, Trace, Select, Combobox, Dropdown Menu, Context Menu, Menubar, Navigation Menu, Calendar, Sidebar, the display and feedback components, Table, the Typography, Date Picker, Data Table and Form recipes, the Task, Queue and Subagent patterns, the Sources, Inline Citation, File Tree, Chain of Thought, Reasoning, Plan, Terminal and Test Results patterns, the theme, the style conventions, the icons, the ARIA states helper, the civil dates helper, the dismissal, focus, modal, keyboard navigation, positioning, hover intent and mobile breakpoint helpers, and the license texts. Ported: Button, Button Group, Carousel, Code Block, Message Scroller, Resizable, Scroll Area and Slider, which `bun run button-examples`, `bun run carousel-examples`, `bun run code-block-examples`, `bun run message-scroller-examples`, `bun run layout` and `bun run slider-examples` show, Dialog, Alert Dialog and Sheet, which `bun run dialog-examples` shows, Drawer, which `bun run drawer-examples` shows, Checkbox, Radio Group, Switch, Toggle and Toggle Group, which `bun run controls` shows, Field, Input, Label, Native Select and Textarea, which `bun run field-examples` shows, the Form recipe, which `bun run form-examples` shows, Input Group and Input OTP, which `bun run input-group-examples` shows, Command, which `bun run command-examples` shows, Questionnaire, which `bun run questionnaire-examples` shows, Popover, Hover Card and Tooltip, which `bun run overlays` shows, Sidebar, which `bun run sidebar-examples` shows, Accordion, Collapsible, Tabs and Pagination, which `bun run disclosure-examples` shows, Sonner and Toast, which `bun run toast-examples` shows, Calendar and the Date Picker recipe, which `bun run calendar-examples` shows, Trace, which `bun run trace-examples` shows, the Task, Queue and Subagent AI Elements patterns, which `bun run agent-work-examples` shows, the Sources, Inline Citation and File Tree AI Elements patterns, which `bun run references-examples` shows, the Chain of Thought, Reasoning and Plan AI Elements patterns, which `bun run thinking-examples` shows, the Terminal and Test Results AI Elements patterns, which `bun run terminal-examples` shows, Select, which `bun run select-examples` shows, Chart, which `bun run chart-examples` shows, Combobox, which `bun run combobox-examples` shows, Table and the Data Table recipe, which `bun run table-examples` shows, Alert, Aspect Ratio, Avatar, Badge, Breadcrumb, Card, Direction, Empty, Item, Kbd, Progress, Separator, Skeleton, Spinner and Typography, which `bun run display-examples` shows, and Attachment, Bubble, Marker and Message, which `bun run conversation-examples` shows. `docs/components/` describes each of them. The site is taking shape too: the navigation, search, themes, a home page whose showcase runs on the page, and the Button page as the first component page, which `bun run docs` serves and `bun run build:site` builds as static files. The Blocks section shows the 16 Sidebar blocks, the 5 Login blocks, the 5 Signup blocks and the Dashboard block, whole layouts built from the components, each running in its preview with its source and add command; `bun run blocks-examples` serves them alone. The other component pages aren't ready yet. GitHub Pages serves the site and the registry at https://remixcn.com/; Jan deploys each reviewed commit by hand, as [docs/release.md](docs/release.md) describes. The `remixcn` package isn't on npm yet: `bun run release` builds and checks its tarball for Jan to publish.

## Command line

`remixcn` sets up a Remix 3 app and copies items into it, with everything they depend on:

```sh
npx remixcn init
npx remixcn add button
npx remixcn search --query dialog
```

It installs no npm package, never replaces a file you changed without `--overwrite`, and undoes a whole install when one write fails. `packages/cli/README.md` documents every command, option, and exit code.

## MCP server

`remixcn mcp` serves the registry to AI clients, such as Claude Code, Codex, Cursor, and VS Code, over MCP on stdio. It offers the seven tools of shadcn's MCP server, answered for Remix: list, search, and view items with their source, find examples, build the `remixcn add` command, and an audit checklist. The tools only read: they change no file, run no command, and open no port. `packages/cli/README.md` shows the config for each client.

## Registry

The registry is at https://remixcn.com/r/registry.json, and each item at `https://remixcn.com/r/<name>.json`, such as https://remixcn.com/r/button.json. It follows the registry and registry-item schemas of shadcn 4.23.0. Items install only source files: no npm packages, since your app already has Remix 3. The registry is built and tested with `remix@3.3.0`. Every item also installs RemixCN's license and the license texts of the projects it adapts.

Install items with shadcn's own CLI, by name or by URL:

```sh
npx shadcn@latest add @remixcn/button
npx shadcn@latest add https://remixcn.com/r/button.json
```

Each item names its dependencies by their URLs, so the URL form needs no `registries` entry. The Installation guide at https://remixcn.com/docs/installation/ shows the setup the tests use with shadcn 4.23.0, in fresh copies of a Remix 3.3.0 app, for both forms and for every item at once:

- In `components.json`, shadcn's own settings, `style`, `tailwind` with empty values, and `aliases.utils`, beside the aliases `ui` to `#remixcn/ui`, `lib` to `#remixcn/lib` and `components` to `#remixcn/components`, and `"@remixcn": "https://remixcn.com/r/{name}.json"` under `registries`. shadcn refuses the `version` and `css` fields that `remixcn init` writes, so an app uses one CLI's `components.json`.
- In `package.json`, map `#remixcn/ui/*`, `#remixcn/lib/*` and `#remixcn/components/*` under `imports` to directories under `app/**/public/`, so the browser can load them.
- In `tsconfig.json`, delete `rewriteRelativeImportExtensions`, which a `remix new` app sets. shadcn keeps the `#remixcn/...ts` imports, and TypeScript rejects them with that option (TS2877). `remixcn add` rewrites them to relative paths instead.

A block, such as `npx shadcn@latest add @remixcn/sidebar-07`, installs its files in `blocks/<name>/` under the components directory, so several blocks install side by side without replacing each other's files or your own. The tests install all 16 Sidebar blocks, 5 Login blocks, 5 Signup blocks and the Dashboard block together, by name and by URL, beside an app's own `app-sidebar.tsx`, `login-form.tsx` and `signup-form.tsx`, then type-check and render each one, and run the installed dashboard's chart, table and drawer. A Login block's `Page` takes your routes as props: with `action`, its form posts `email` and `password` there, also without JavaScript; without it, the form is a demo that sends nothing. A Signup block's `Page` takes them the same way: its form posts the fields it shows, such as `name`, `email`, `password` and `confirm-password`.

shadcn drops the comments at the top of each TypeScript file, RemixCN's license header among them. The license texts still arrive as files, since shadcn copies them unchanged.

To build a registry of your own, follow https://remixcn.com/docs/registry/examples/, a walkthrough the tests run with both installers. https://remixcn.com/docs/registry/faq/ answers questions about schemas, URLs, targets, license files and errors.

`bun run build:site` writes the whole site as GitHub Pages serves it at https://remixcn.com/, with the registry under `r/` and the `components.json` schema at `schema/components.json`, and `bun run preview:site` serves that folder at http://localhost:4441/. A project that names another URL for `@remixcn` under `registries` in `components.json`, such as a mirror or that preview, installs from it, the dependencies too. The tests install Button and Dialog from the preview that way with the packed `remixcn`, and list the registry over its MCP server.

`remixcn add` is the installer built for Remix apps. shadcn's MCP server reads the `registries` map that `remixcn init` writes too, so it lists, searches, and shows RemixCN items.

## Contributing

`AGENTS.md` describes the layout, the commands, and the contracts every change keeps.

```sh
bun install --frozen-lockfile
bun run check
```

`bun run check` runs every check that exists so far and says which are not built yet. CI runs the same checks for every pull request.

## Credits

RemixCN adapts shadcn/ui and Base UI and builds on Remix. `SOURCES.md` lists what comes from where, and `THIRD_PARTY_NOTICES.md` holds their licenses.

## License

MIT. See `LICENSE`.
