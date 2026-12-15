# Sources

The links an agent used for a reply. Sources is an AI Elements pattern: a recipe built on Trace, with one row that says how many sources there are, such as "Used 3 sources", and opens into a link for each one.

- Source: `registry/examples/sources.tsx`, which exposes `sources` and the URL helpers from `registry/lib/sources-mixins.ts`. Needs `registry/ui/collapsible.tsx` and `button.tsx`, and `registry/lib/trace-mixins.tsx`, `icons.tsx` and `styles.ts`.
- Install it with `npx shadcn@latest add @remixcn/sources`. Run the examples with `bun run references-examples`.
- Upstream: shadcn/ui's [Sources docs](https://ui.shadcn.com/docs/ai-elements/base/sources), their [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/sources.mdx) and [demo](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/sources-demo.tsx).

## Usage

```tsx
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import {
  ArrowUpRightIcon,
  GlobeIcon,
  sourceHref,
  sourceTitle,
  sources,
  uniqueSources,
  usedSourcesTitle,
} from '#remixcn/components/sources.tsx'
import type { SourceItem } from '#remixcn/components/sources.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { collapsible } from '#remixcn/ui/collapsible.tsx'

const hidden = css(visuallyHidden)

// Pass it the AI SDK's parts: message.parts.filter((part) => part.type === 'source-url')
export const UsedSources = clientEntry(import.meta.url, function UsedSources(handle: Handle<{ parts: SourceItem[] }>) {
  return () => {
    let cited = uniqueSources(handle.props.parts)

    return (
      <collapsible.Context>
        <div>
          <button mix={[sources.trigger({ count: cited.length }), collapsible.trigger()]}>
            <GlobeIcon />
            {usedSourcesTitle(cited.length)}
          </button>
          <ul mix={[sources.content(), collapsible.panel()]}>
            {cited.map((source) => {
              // undefined for anything but an absolute http or https URL, which then never becomes a link.
              let href = sourceHref(source.url)

              return (
                <li key={source.url}>
                  {href ? (
                    <a href={href} target="_blank" rel="noreferrer" mix={sources.source()}>
                      {sourceTitle(source)}
                      <span mix={hidden}> (opens in a new tab)</span>
                      <ArrowUpRightIcon />
                    </a>
                  ) : (
                    <span mix={sources.source()}>{sourceTitle(source)}</span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </collapsible.Context>
    )
  }
})
```

A model may supply any URL, so pass each one through `sourceHref()`: it gives `undefined` for anything but an absolute http or https URL, and the source shows as text then.

## Roles

| Export | What it is |
| --- | --- |
| `sources.trigger({ count })` | The row, on your `<button>` beside `collapsible.trigger()`: Trace's trigger with its chevron, and room for an icon before your text. It hides while `count` is 0 |
| `sources.content()` | The list, on your `<ul>` beside `collapsible.panel()`, with an `<li>` for each source: Trace's detail, with a line down its start edge. An empty list hides |
| `sources.source()` | One source, on your `<a>`, or on a `<span>` for a URL that mustn't be a link. An icon after the text mirrors in right-to-left text |
| `SourceItem` | `{ url, title? }`, the shape of a `source-url` part |
| `sourceHref`, `sourceHost`, `sourceTitle`, `uniqueSources`, `usedSourcesTitle` | A safe link destination, the host without `www.`, the name a source shows, the sources without repeats, and "Used 3 sources" |
| `GlobeIcon`, `ArrowUpRightIcon` | The icons of the row and its links, drawn for RemixCN |
| `SourcesExample` | One reply's sources, open. A client entry with `sources` and `defaultOpen` |
| `SourcesDemo` | A reply played from a script: the text, then one source at a time, with Replay. A client entry with `interval` |

The row's open state is Collapsible's: pass `defaultOpen`, or `open` with `onCollapsibleChange()`, to `collapsible.Context`.

## Behavior

- **Safe links.** A source's URL comes from the model or a page it read. `sourceHref()` gives a destination only for an absolute `http:` or `https:` URL; show any other, such as `javascript:` or `data:`, as plain text. Titles and URLs always render as text, never as markup.
- **New tab.** The examples' links open a new tab with `rel="noreferrer"`, and say "(opens in a new tab)" in hidden text. The arrow after it is decorative.
- **Repeats.** The agent can cite a page more than once, so `uniqueSources()` keeps the first source of each URL, as shadcn's AI SDK section does.
- **No sources yet.** With a count of 0 the button hides, and so does the empty list. The row can stay rendered while a reply streams, and a row the reader opened stays open on the next reply.
- **Events.** Each open and close is Collapsible's `CollapsibleChangeEvent`, which bubbles: listen with `onCollapsibleChange()` on an element around the row, and cancel it to keep the row as it is.
- **Without JavaScript.** The server renders the row in its first state, with working links when it starts open. A closed row's links stay in the page, hidden. The trigger is a native button that does nothing until your entry runs.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `TraceCollapsible` | `collapsible.Context` | Holds the open state and renders nothing |
| `TraceCollapsibleTrigger` around a `TraceLine` | `sources.trigger()` beside `collapsible.trigger()` | On your button, which holds the icon and text |
| `TraceCollapsibleContent` around a `Trace` | `sources.content()` beside `collapsible.panel()` | One `<ul>` with `role="list"`, which Safari drops from a list without markers |
| A link that wraps a `TraceLine` | `sources.source()` | On your `<a>`; `sourceHref()` refuses URLs that aren't http or https |
| `message.parts` filtered and deduped | `uniqueSources` | |
| `title ?? new URL(url).hostname` | `sourceTitle` | Also drops `www.`, and never throws on a URL that doesn't parse |
| lucide's `GlobeIcon`, `ArrowUpRightIcon` | Icons drawn for RemixCN | |
| `useChat` with a scripted transport, Message and Bubble | `SourcesDemo` with timers | Fewer components to install; the Replay button stays so focus never drops |

## Accessibility checks

Automated in Chromium, Firefox and WebKit, in `test/references.test.e2e.ts`: the row is a native button named by its count, Enter and Space open and close it, and Tab reaches each link, named with "(opens in a new tab)"; the demo keeps focus on Replay and an opened row open; only http and https URLs are links; hydration keeps the server's HTML; without JavaScript, an open row's links work and a closed row's stay in the page; the icons mirror in right-to-left text; axe's WCAG 2.2 A and AA rules pass in both themes; the page reflows at 320px with text at 200%. `registry/lib/sources-mixins.test.browser.tsx` mounts the roles on a plain button and list: hydration, opening and closing, a canceled change, a count of 0, and long words that wrap.
