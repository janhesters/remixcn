<div align="center">

# RemixCN

**shadcn/ui components for Remix V3.**
shadcn/ui for Remix: a Remix V3 component library of accessible Remix 3 UI components you copy and own, from a Remix 3 shadcn registry.

[Website](https://remixcn.com/) · [Docs](https://remixcn.com/docs/) · [Components](https://remixcn.com/docs/components/) · [Blocks](https://remixcn.com/blocks/)

<br />

<a href="https://remixcn.com/">
  <img alt="RemixCN's link preview: the title “RemixCN - shadcn components for Remix V3” in large white type on a dark background, over the line “shadcn/ui for Remix: a Remix V3 component library of accessible Remix 3 UI components you copy and own, from a Remix 3 shadcn registry.”, with the RemixCN mark in the corner." src="https://remixcn.com/og/home.png" width="800">
</a>

</div>

<br />

RemixCN is shadcn/ui for Remix: shadcn components for Remix V3, ported from shadcn/ui's catalog as accessible Remix 3 UI components. It's a Remix V3 component library that you install from a Remix 3 shadcn registry. As with shadcn/ui, you copy each component's source into your app and own it. Browse them all at [remixcn.com](https://remixcn.com/).

## Get started

In a Remix V3 app, add Button with shadcn's CLI:

```sh
npx shadcn@latest add @remixcn/button
```

The command works after a one-time Remix setup: shadcn's settings and RemixCN's aliases in `components.json`, the `#remixcn/` imports in `package.json`, and one change to `tsconfig.json`. You don't map the registry yourself: shadcn's registry directory lists `@remixcn`, and the CLI saves the mapping in `components.json`. The [Installation guide](https://remixcn.com/docs/installation/) shows each step, how to link the theme, and [how to map `@remixcn` by hand](https://remixcn.com/docs/installation/#map-registry) when the CLI doesn't know it.

To read a component's source before you add it, print its registry item, which holds each file's source. The command finds `@remixcn/dialog` as `add` does, also before your app has a mapping, and leaves your project's files alone. When `npx` downloads shadcn's CLI to run it, npm can save the package in its own cache, outside your project:

```sh
npx shadcn@latest view @remixcn/dialog
```

## Design principles

1. **You own the source.** Adding a component copies its files into your app. You change them like any other file, and no package update replaces them.
2. **Remix is the only dependency.** Installed components import only `remix/component` and each other, so `remix` stays your one npm runtime dependency. No React, Tailwind or headless UI kit.
3. **Accessible by default.** Components build on native elements, handle keyboard and focus, and support right-to-left text and forced colors. The colors are shadcn's, and a stronger set that meets WCAG 2.2 AA contrast shows to readers who ask their system for more contrast. The tests run axe-core in Chromium, Firefox and WebKit.
4. **Close to shadcn/ui.** Components follow shadcn/ui's Base UI variant, with Base UI as the reference for behavior. Names, parts and variants match where Remix allows; some APIs differ.
5. **Remix components, not React.** State lives in plain variables, and `handle.update()` renders again. Native controls keep their DOM events, which you handle with `on()`, and widgets dispatch typed ones with a mixin of their own, such as `onTabsChange()`, in place of React callback props. The [Remix components guide](https://remixcn.com/docs/remix-components/) explains the differences.

## What's inside

- [Components](https://remixcn.com/docs/components/): the shadcn/ui catalog, ported to Remix V3.
- [Blocks](https://remixcn.com/blocks/): whole layouts to copy, such as sidebars and login pages.
- [AI Elements](https://remixcn.com/docs/ai-elements/): patterns for AI apps, such as chat, reasoning and tool calls.
- [CLI](https://remixcn.com/docs/cli/): shadcn's CLI adds, finds and shows RemixCN items, with everything they need.
- [MCP server](https://remixcn.com/docs/mcp/): shadcn's MCP server lets AI coding tools search the registry and get add commands. Its `view_items_in_registries` tool returns an item's details, such as its type and file count, not its source; `npx shadcn@latest view @remixcn/dialog` prints that.
- [Registry](https://remixcn.com/docs/registry/): every item in shadcn's registry format, and how to build your own.

## Contributing

[AGENTS.md](AGENTS.md) describes the layout, the commands and the rules every change keeps. To set up and run every check:

```sh
bun install --frozen-lockfile
bun run check
```

## Credits

RemixCN adapts [shadcn/ui](https://github.com/shadcn-ui/ui), [Base UI](https://github.com/mui/base-ui) and [input-otp](https://github.com/guilhermerodz/input-otp), and builds on [Remix](https://github.com/remix-run/remix), all MIT licensed. [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) holds their licenses, and [SOURCES.md](SOURCES.md) says what comes from where.

## License

[MIT](LICENSE)
