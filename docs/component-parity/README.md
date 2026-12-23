# Component parity checklist

This checklist tracks whether each RemixCN component looks and behaves like shadcn's Base UI reference (R-1229). It has one row per canonical shadcn component, 66 in all, and counts how many are identical. It lives outside the served site; nothing here ships to remixcn.com.

## How it works

- **The inventory.** [`inventory.json`](inventory.json) lists the 66 components from shadcn's [Components index](https://ui.shadcn.com/docs/components) and [sitemap](https://ui.shadcn.com/sitemap.xml), each with its Base UI page and its RemixCN page, and the result of checking both routes and both sites' indexes and sitemaps. Radix and React Aria pages of the same component count once, as their Base UI row. Typography's Base UI page redirects to Typeset, so its row links the pinned page RemixCN's Typography follows. Form and Sonner are RemixCN-only companion pages: they show below the checklist and stay out of the 66. The mapping keeps the one the [#172 audit](https://github.com/janhesters/remixcn/issues/172#issuecomment-7330331629) set: `/docs/components/base/<name>` pairs with `/docs/components/<name>/`. `bun run parity:inventory` checks the live sites again and rewrites it.
- **The rows.** Each batch keeps its own rows in `rows/<issue>.json`, so a batch's PR changes only its own file. [`rows/235.json`](rows/235.json) holds Accordion, the first row.
- **The aggregate.** `bun run parity` checks that every component has exactly one row, in its batch's file, with the evidence its result needs, and prints the totals. `bun run parity --table` prints the progress and the whole checklist as Markdown too. Both are made from the rows on demand and aren't checked in, so a batch's PR changes only its own row file and its evidence. It also prints how many [outstanding differences](#outstanding-differences) hold components back. A checklist with problems gets no totals or table: the command lists the problems and exits 1. The test lane runs the same checks offline, in [`parity.test.ts`](parity.test.ts).
- **The capture.** `bun run parity:capture <component>` compares one component's pages in headless Chromium and writes its results to scratch. See [Evidence](#evidence).

## Results

| Result | Means | Counts as identical |
| --- | --- | --- |
| Not started | Nobody has compared it yet. | No |
| Pending | It was compared, and a gap or a missing piece of evidence remains. `findings` links what's open. | No |
| Unavailable | One side can't be compared, such as a page that's missing or won't load. The inventory's route checks show why. | No |
| Same | The evidence shows no difference that matters, and nothing is outstanding. | Yes |
| Fixed | It differed, and the evidence of the fix, on the submitted build, shows it matches now. `fix` links the change. | Yes |
| Differs: Remix or accessibility | It differs on purpose, for Remix or for measured accessibility, and the summary says why. | No |

Progress is the identical rows out of 66. Justified, pending, unavailable and unstarted rows are counted separately. A component with an outstanding difference can't be Same, Fixed or Differs, so its row stays Pending.

## Row format

```json
{
  "name": "accordion",
  "result": "pending",
  "summary": "What the evidence shows, in one or two plain sentences.",
  "evidence": ["accordion.md", "https://github.com/janhesters/remixcn/pull/123#issuecomment-1"],
  "findings": ["https://github.com/janhesters/remixcn/issues/231"],
  "fix": ["https://github.com/janhesters/remixcn/pull/124"]
}
```

`result` is `not-started`, `pending`, `unavailable`, `same`, `fixed` or `justified`. Every result but `not-started` needs a `summary` and `evidence`; `pending` needs `findings`, and `fixed` needs `fix`. Links are files in this folder, relative to it, or `https://github.com/janhesters/remixcn/` links.

## Evidence

Each compared component gets a page here, such as [`accordion.md`](accordion.md), that explains its result from the evidence, and an `evidence/<component>/` folder with the capture's `capture.json`, `summary.md` and the side-by-side pairs. Keep the raw run in scratch.

A comparison covers the lead preview and every example of both pages, mapped by the reference's example inventory, so a missing counterpart shows. For each example, in light and dark at 1280×800 and 390×844:

- screenshot pairs at rest and after opening;
- computed radius, padding, type size and weight, colors, borders, shadows, icon size and gap of the component's parts;
- rendered tags, roles, ARIA, `data-slot` and state attributes, the accessibility tree, and the focus order;
- scripted hover, pointer and keyboard open and close, with the animations that ran, the trigger's position and the page's scroll before and after, and the largest shift while it settles.

A preview that shows without the component's root, such as shadcn's chart tooltip demo, which draws tooltips without a chart, keeps its rest screenshot and its theme. The capture labels it "no root" in `capture.json` and the summary, lists it under "Previews without the component's root", and measures nothing that needs the root, rather than borrowing another element; the examples after it are captured as usual. A preview the page lacks still reads as missing. [`capture.test.e2e.ts`](capture.test.e2e.ts) runs the capture on local pages with all three cases, in the e2e lane.

The capture records its inputs: the date, both URLs and builds, the browser, viewports, themes and motion setting. The reference is the live, uncustomized Base UI docs view (#232's pin: Nova, Neutral, Lucide), in a fresh browser context. A baseline compares the public sites. A fix is checked against the submitted commit's Pages build, from `bun run build:site` and `bun run preview:site`, with `--remixcn http://localhost:4441 --ref <commit>`. External sites stay out of required CI. Jan's recordings and frames stay private.

To add a component, add its examples to [`specs.ts`](specs.ts), run the capture, copy the retained files into `evidence/<component>/`, write its page, and update its row.

## Checklist

Run `bun run parity --table` for the current progress and checklist: one row per component, with both routes and their checks, the batch, the result, the evidence and what's open, then the RemixCN-only companion pages.

## Earlier decisions

[`prior-decisions.md`](prior-decisions.md) collects what the earlier reports decided about differences from shadcn: the reason, whether it's still there, the approval evidence and a recommendation. It's a dated review. The next section tracks what became of each row.

## Outstanding differences

[`outstanding.json`](outstanding.json) routes every row of the earlier decisions to the issue that owns it and the components it holds back ([#1486](https://github.com/janhesters/remixcn/issues/1486)). `bun run parity --table` lists them all, and each component's Open column links the issues it waits for with their row numbers.

| Kind | Means |
| --- | --- |
| `fix` | RemixCN has to match shadcn, or do better. |
| `conditional` | `condition` decides whether it's a fix. It stays open until someone measures that. |
| `keep` | The difference may stay once evidence shows that it looks the same or behaves better, or that a stronger contrast shows only to readers who ask for more. |

- **Affected components.** A `fix` or `conditional` lists each component whose page shows it, also through another component in an example, such as the Input in Card's demo. A `keep` lists the components it's about, and may stand beside the fix of a row that recommends both. `"all"` means all 66. `outside` names what a finding is about when that's none of the 66, such as the home page.
- **Cited reports.** Each component whose report a row cites is either in a finding of that row or in its `unaffected`, with the reason and evidence, such as a component whose reference page has no right-to-left preview. `bun run parity` fails otherwise.
- **Shared rows.** A row that several issues split has one finding per issue. A difference stays open on each component until that component has evidence, so fixing it in one place doesn't clear the others. [#1477](https://github.com/janhesters/remixcn/issues/1477), [#1478](https://github.com/janhesters/remixcn/issues/1478) and [#1479](https://github.com/janhesters/remixcn/issues/1479) each own their family's kept differences.
- **New differences.** One that the catalog comparison ([#1476](https://github.com/janhesters/remixcn/issues/1476)) measures gets `measured`, its ID in the comparison's records, in place of `decision`, and links its record in `evidence`.

To settle a finding, add it to `resolved/<issue>.json`, the owning issue's own file, and leave `outstanding.json` as it is:

```json
{
  "rows": [
    {
      "finding": 29,
      "components": ["item"],
      "outcome": "fixed",
      "summary": "What the measurement shows, in one or two plain sentences.",
      "evidence": ["item.md#findings"],
      "fix": ["https://github.com/janhesters/remixcn/pull/124"]
    }
  ]
}
```

`outcome` is `fixed`, which needs `fix`, or `kept`, for a `keep` or a `conditional`. `evidence` needs a file in this repository, measured with the fix. `"all"` settles every component of the finding. The PR links its issue and the rows it leaves open. Once nothing is outstanding on a component, its row can move on from Pending with the evidence its result needs.

**The move to Nova** is in progress. Row 23 stays open on every component until [#1477](https://github.com/janhesters/remixcn/issues/1477), [#1478](https://github.com/janhesters/remixcn/issues/1478) and [#1479](https://github.com/janhesters/remixcn/issues/1479) have measured its family.

## The default colors

[`colors.md`](colors.md) compares the default colors of Button, Input, Select, Checkbox, Card and Marker's shimmer with shadcn's before and after [#1481](https://github.com/janhesters/remixcn/issues/1481), and the theme's tokens on all 66 pages. That issue settled rows 1 to 4, 6 and 7 of the earlier decisions: shadcn's colors are the default, and the stronger ones show to readers who ask for more contrast. So a report from before it that keeps a darker border, fill or muted or destructive text for contrast describes the older look. [`batches/1481/`](batches/1481/README.md) holds the captures.

## The control states

[`states.md`](states.md) compares the invalid, disabled and focused states of 21 components with shadcn's before and after [#1487](https://github.com/janhesters/remixcn/issues/1487), and the cursors and transition lengths on all 66 pages. That issue settled the shared part of rows 11, 12, 15 and 16. So a report from before it that names a missing invalid ring, a missing disabled fill or a 100ms color change describes the older look. The cursors that a component sets itself stay open with that component's issue. [`batches/1487/`](batches/1487/README.md) holds the captures.

## The home page's gallery

The home page's examples gallery isn't a component docs page, so it has no row and the checklist's 66 stay as they are. [`homepage.md`](homepage.md) compares its cards, columns, fade and interactions with shadcn/ui's home page ([#434](https://github.com/janhesters/remixcn/issues/434), under R-1316), and [`batches/434/`](batches/434/README.md) holds the capture that made [`evidence/homepage/`](evidence/homepage/). [`batches/1519/`](batches/1519/README.md) compares the builds before and after [#1519](https://github.com/janhesters/remixcn/issues/1519)'s fixes.
