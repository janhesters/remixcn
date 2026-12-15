# Sources

The links an agent used for a reply. Sources is an AI Elements pattern: a recipe built on Trace, with one row that says how many sources there are, such as "Used 3 sources", and opens into a link for each one.

- Source: `registry/examples/sources.tsx`, a recipe. Needs `registry/ui/trace.tsx` and `button.tsx`, and `registry/lib/icons.tsx` and `styles.ts`.
- Install it with `npx shadcn@latest add @remixcn/sources`. Run the examples with `bun run references-examples`.
- Upstream: shadcn/ui's [Sources docs](https://ui.shadcn.com/docs/ai-elements/base/sources), their [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/sources.mdx) and [demo](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/sources-demo.tsx).

## Usage

```tsx
// npx shadcn@latest add @remixcn/sources installs it in your components directory.
import { SourceList } from './sources.tsx'

// Inside your client entry, with the AI SDK's source-url parts:
<SourceList sources={message.parts.filter((part) => part.type === 'source-url')} />
```

Or compose the parts, as the AI SDK Elements wrapper does:

```tsx
<Sources defaultOpen>
  <SourcesTrigger count={sources.length} />
  <SourcesContent>
    {sources.map((source) => (
      <Source key={source.url} href={source.url} title={source.title} />
    ))}
  </SourcesContent>
</Sources>
```

## Parts

| Export | What it is | Props |
| --- | --- | --- |
| `SourceList` | The whole pattern from data: repeats of a URL show once, and no sources render nothing | `sources`, `title(count)`, and Collapsible's `open`, `defaultOpen` and `disabled` |
| `Sources` | A Trace with one collapsible row | Collapsible's props |
| `SourcesTrigger` | The row's native button: a globe and "Used 3 sources", or your children | `count` |
| `SourcesContent` | The list the row opens | `div` props and `collapsible.panel()`'s options, such as `hiddenUntilFound` |
| `Source` | One source: a native link that opens a new tab | `href`, `title` (the host name by default), `children` |
| `SourceItem` | `{ url, title? }`, the shape of a `source-url` part | |
| `sourceHref`, `sourceHost`, `sourceTitle`, `uniqueSources`, `usedSourcesTitle` | The plain functions behind the parts | |
| `SourcesExample` | One reply's sources, open. A client entry | `sources`, `defaultOpen` |
| `SourcesDemo` | A reply played from a script: the text, then one source at a time, with Replay. A client entry | `interval` |

## Behavior

- **Safe links.** A source's URL comes from the model or a page it read. Only an absolute `http:` or `https:` URL becomes a link; any other, such as `javascript:` or `data:`, shows as plain text. Titles and URLs always render as text, never as markup.
- **New tab.** Each link opens a new tab with `rel="noreferrer"`, and says "(opens in a new tab)" in hidden text. The arrow after it is decorative and mirrors in right-to-left text.
- **Repeats.** The agent can cite a page more than once, so `SourceList` keeps the first source of each URL, as shadcn's AI SDK section does.
- **Without JavaScript.** The server renders the row in its first state, with working links when it starts open. The trigger is a native button that does nothing until your entry runs.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Trace` with a `TraceCollapsible` | `Sources`, `SourcesTrigger`, `SourcesContent` | The names of the AI SDK Elements wrapper's parts |
| A link that wraps a `TraceLine` | `Source` | Refuses URLs that aren't http or https |
| `message.parts` filtered and deduped | `SourceList` and `uniqueSources` | |
| `title ?? new URL(url).hostname` | `sourceTitle` | Also drops `www.`, and never throws on a URL that doesn't parse |
| lucide's `GlobeIcon`, `ArrowUpRightIcon` | Icons drawn for RemixCN | |
| `useChat` with a scripted transport, Message and Bubble | `SourcesDemo` with timers | Fewer components to install; the Replay button stays so focus never drops |

## Accessibility checks

Automated in Chromium, Firefox and WebKit, in `test/references.test.e2e.ts`: the row is a native button named by its count, Enter and Space open and close it, and Tab reaches each link, named with "(opens in a new tab)"; the demo keeps focus on Replay; only http and https URLs are links; hydration keeps the server's HTML; axe's WCAG 2.2 A and AA rules pass in both themes; the page reflows at 320px with text at 200%.
