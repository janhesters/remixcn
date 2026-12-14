# Context

How much of the model's context window the conversation has used: a small outline Button with the share used, such as "8% context", and a Hover Card with the tokens used of the limit, a Progress bar and the tokens of each kind. It's an AI Elements pattern, a recipe of RemixCN's Button, Hover Card and Progress, and installs as `@remixcn/context`.

- Source: `registry/examples/context.tsx`. Needs `registry/ui/button.tsx`, `registry/ui/hover-card.tsx`, `registry/ui/progress.tsx` and what they need.
- Examples: `ContextExample` and `ContextLimits` in the same file. Run them with `bun run composer-examples` (http://localhost:4523/), and `bun run capture:composer-examples` writes the screenshots in `docs/images/composer/`.
- Upstream: shadcn/ui's AI Elements [`context.mdx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/context.mdx), its [docs](https://ui.shadcn.com/docs/ai-elements/base/context), and the [`context-demo.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/context-demo.tsx) example.

## Usage

```tsx
import { Context } from '#remixcn/components/context.tsx'

<Context
  usedTokens={usage.input + usage.output}
  maxTokens={128_000}
  usage={{ input: usage.input, output: usage.output, reasoning: usage.reasoning }}
  modelId="gpt-5"
/>
```

You supply the numbers: the tokens used, such as the AI SDK's `totalUsage` on the agent's message, and the model's context window, which the AI SDK doesn't report. Context runs inside your client entry, as `ContextExample` does. The server renders the button with the share used; the card opens once the script runs.

To choose the parts yourself:

```tsx
<Context usedTokens={182_400} maxTokens={200_000} usage={usage}>
  <ContextTrigger />
  <ContextContent>
    <ContextContentHeader />
    <ContextContentBody>
      <ContextUsageRow kind="input" />
      <ContextUsageRow kind="cachedInput" />
    </ContextContentBody>
    <ContextContentFooter>Cost so far: $0.42</ContextContentFooter>
  </ContextContent>
</Context>
```

## Composition

```text
Context
├── ContextTrigger
└── ContextContent
    ├── ContextContentHeader
    ├── ContextContentBody
    │   └── ContextUsageRow
    └── ContextContentFooter
```

## API

### `Context`

`usedTokens` and `maxTokens` are required. `usage` gives the tokens of each kind (`input`, `output`, `reasoning`, `cachedInput`); a kind you leave out has no row. `modelId` follows the card's title. `format` formats a count, `formatTokens` by default. `labels` takes your own words: `title`, `trigger(percent)`, `progress` and the name of each kind. `defaultOpen` starts the card open. Without children it renders the button and the card with the header and a row for each kind you gave.

### `ContextTrigger`

An outline Button, size `sm`, with `hoverCard.trigger()`: `delay` 10 and `closeDelay` 100, as in shadcn. It shows "8% context", or "Context" without a positive limit, and sets `data-over-limit` once the tokens used pass the limit, also while the share still rounds to 100.

### `ContextContent`

A `<div>` with `hoverCard.content()` that stacks its parts, inside `hoverCard.Portal`. It takes the Hover Card's placement options as props.

### `ContextContentHeader`, `ContextContentBody`, `ContextUsageRow`, `ContextContentFooter`

The header shows the title, the model, "used / limit" (or "used / ?") and a Progress bar named "Context used", capped at 100 and left out without a limit. The body is a `<dl>`; each `ContextUsageRow` names its `kind` and renders nothing when the usage leaves that kind out. The footer is a line below a border for your own words.

### `formatTokens()` and `getContextPercent()`

`formatTokens` writes 980, 8.4k, 128k and 1.2M, the same on the server and in every browser. `getContextPercent` rounds the share to a whole percent, may pass 100, and is `null` without a positive limit.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `HoverCard` with `HoverCardTrigger` rendered as an outline `Button`, `delay={10}`, `closeDelay={100}` | `Context` and `ContextTrigger` | `hoverCard.trigger()` replaces `render` |
| `HoverCardContent` with the used tokens, the limit and a `progress()` bar with `aria-label="Context used"` | `ContextContent` and `ContextContentHeader` | The bar stops at 100; the text says how far past the limit |
| The AI SDK Elements parts named in the migration prompt: `ContextContentBody`, `ContextContentFooter` and the usage parts | `ContextContentBody`, `ContextUsageRow`, `ContextContentFooter` | One row part with a `kind` in place of a part per kind |
| `percent` computed by the caller | `getContextPercent()` | Unknown limits show "Context" and no bar |
| AI SDK metadata | Not ported | You pass the numbers |

## Accessibility checks

Automated, in Chromium and Firefox here, and WebKit in CI:

- The button's name says the share used; the card opens on hover and on keyboard focus, and Escape closes it with focus on the button. Hover Card's own tests cover touch.
- The bar is named "Context used" and its value stops at 100; past the limit the text says the tokens used of the limit.
- axe-core finds no WCAG 2.2 A or AA violation, in both themes, with the card open.
- The page fits 320px without scrolling sideways, also with text at 200%.

Not checked, so not claimed: screen readers, Safari itself and Windows forced colors. This isn't an accessibility certification.
