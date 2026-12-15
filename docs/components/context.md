# Context

How much of the model's context window the conversation has used: a small outline Button with the share used, such as "8% context", and a Hover Card with the tokens used of the limit, a Progress bar and the tokens of each kind. It's an AI Elements pattern, built from RemixCN's Button, Hover Card and Progress, and installs as `@remixcn/context`.

- Source: `registry/examples/context.tsx`, which exposes `contextMeter` and the token helpers from `registry/lib/context-mixins.ts`. Needs `registry/ui/button.tsx`, `registry/ui/hover-card.tsx`, `registry/ui/progress.tsx` and what they need.
- Examples: `ContextExample` and `ContextLimits` in the same file. Run them with `bun run composer-examples` (http://localhost:4523/), and `bun run capture:composer-examples` writes the screenshots in `docs/images/composer/`.
- Upstream: shadcn/ui's AI Elements [`context.mdx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/context.mdx), its [docs](https://ui.shadcn.com/docs/ai-elements/base/context), and the [`context-demo.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/context-demo.tsx) example.

## Usage

```tsx
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { contextMeter, formatTokens, getContextPercent, isContextOverLimit } from '#remixcn/components/context.tsx'
import { hoverCard } from '#remixcn/ui/hover-card.tsx'
import { progress } from '#remixcn/ui/progress.tsx'

interface ContextUsedProps {
  input: number
  output: number
  /** The model's context window, or 0 when you don't know it. */
  limit: number
}

export const ContextUsed = clientEntry(import.meta.url, function ContextUsed(handle: Handle<ContextUsedProps>) {
  return () => {
    let { input, output, limit } = handle.props
    let used = input + output
    let percent = getContextPercent(used, limit)

    return (
      <hoverCard.Context>
        <button mix={contextMeter.trigger({ overLimit: isContextOverLimit(used, limit) })}>
          {percent === null ? 'Context' : `${percent}% context`}
        </button>
        <hoverCard.Portal>
          <div mix={contextMeter.content()}>
            <div mix={contextMeter.header()}>
              <span mix={contextMeter.title()}>Context</span>
              <span mix={contextMeter.used()}>
                {formatTokens(used)} / {percent === null ? '?' : formatTokens(limit)}
              </span>
            </div>
            {percent === null ? null : (
              <div aria-label="Context used" mix={progress({ value: Math.min(percent, 100) })}>
                <div mix={progress.indicator()} />
              </div>
            )}
            <dl mix={contextMeter.body()}>
              <div mix={contextMeter.row()}>
                <dt>Input</dt>
                <dd>{formatTokens(input)}</dd>
              </div>
              <div mix={contextMeter.row()}>
                <dt>Output</dt>
                <dd>{formatTokens(output)}</dd>
              </div>
            </dl>
          </div>
        </hoverCard.Portal>
      </hoverCard.Context>
    )
  }
})
```

You render every element and supply the numbers: the tokens used, such as the AI SDK's `totalUsage` on the agent's message, and the model's context window, which the AI SDK doesn't report. Render the parts in your client entry, as `ContextExample` does. Without a positive limit, `getContextPercent()` gives `null`: show "Context" on the button and leave out the bar. The server renders the button's text, so it reads before the script runs; the card opens once it runs.

## Composition

```text
hoverCard.Context
├── <button mix={contextMeter.trigger()}>
└── hoverCard.Portal
    └── <div mix={contextMeter.content()}>
        ├── <div mix={contextMeter.header()}>
        │   ├── <span mix={contextMeter.title()}> (with <span mix={contextMeter.model()}>)
        │   └── <span mix={contextMeter.used()}>
        ├── <div mix={progress(…)}> named "Context used"
        ├── <dl mix={contextMeter.body()}>
        │   └── <div mix={contextMeter.row()}> with <dt> and <dd>
        └── <div mix={contextMeter.footer()}>
```

## API

### `contextMeter.trigger(options?)`

An outline Button, size `sm`, with tabular numbers and `hoverCard.trigger()`: `delay` 10 and `closeDelay` 100, as in shadcn. `overLimit` sets `data-over-limit`; pass `isContextOverLimit(used, limit)`, which reads the counts, so it marks a conversation past its limit also while the share still rounds to 100. On a `<button>` it defaults to `type="button"`.

### `contextMeter.content(options?)`

`hoverCard.content()` with the Hover Card's placement options, and a column of its parts while it's open. Put it in `hoverCard.Portal`.

### `contextMeter.header()`, `title()`, `model()`, `used()`, `body()`, `row()`, `footer()`

The header is a line that wraps, with the title at the start and the tokens used of the limit at the end; the model and the count are muted, with tabular numbers. The body goes on a `<dl>`, and each row on a `<div>` that holds a muted `<dt>` and its `<dd>`. The footer is a line below a border for your own words. Name the Progress bar yourself, such as "Context used", and leave it out without a limit.

### `formatTokens()`, `getContextPercent()`, `isContextOverLimit()` and `contextUsageKinds`

`formatTokens` writes 980, 8.4k, 128k and 1.2M, the same on the server and in every browser. `getContextPercent` rounds the share to a whole percent, may pass 100, and is `null` without a positive limit. `contextUsageKinds` lists input, output, reasoning and cached input in the card's order.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `HoverCard` | `hoverCard.Context` | The same Hover Card |
| `HoverCardTrigger` rendered as an outline `Button`, `delay={10}`, `closeDelay={100}` | `contextMeter.trigger()` on your `<button>` | The mixins replace `render` |
| `HoverCardContent className="flex w-64 flex-col gap-3"` | `contextMeter.content()` | Hover Card's 16rem, stacked while open |
| The header row, the rows and their classes | `contextMeter.header()`, `title()`, `used()`, `body()`, `row()` | The rows sit in a `<dl>` |
| `<Progress value={percent} aria-label="Context used" />` | `progress()` and `progress.indicator()` | The bar stops at 100; the text says how far past the limit |
| The AI SDK Elements parts `ContextContentFooter` and the model | `contextMeter.footer()` and `contextMeter.model()` | |
| `percent` and `formatTokens` computed by the caller | `getContextPercent()`, `formatTokens()`, `isContextOverLimit()` | Unknown limits show "Context" and no bar |
| AI SDK metadata | Not ported | You pass the numbers |

## Accessibility checks

Automated, in Chromium and Firefox here, and WebKit in CI:

- The button's name says the share used; the card opens on hover and on keyboard focus, and Escape closes it with focus on the button. Hover Card's own tests cover touch.
- The bar is named "Context used" and its value stops at 100; past the limit the text says the tokens used of the limit.
- Without JavaScript, the button reads its share and the card stays hidden.
- axe-core finds no WCAG 2.2 A or AA violation, in both themes, with the card open.
- The page fits 320px without scrolling sideways, also with text at 200%.
- `registry/lib/context-mixins.test.browser.tsx` mounts the roles on plain elements: hydration, focus, Escape, the open card's layout and the over-limit mark.

Not checked, so not claimed: screen readers, Safari itself and Windows forced colors. This isn't an accessibility certification.
