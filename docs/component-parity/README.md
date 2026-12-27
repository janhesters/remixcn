# Component parity checklist

This checklist tracks whether each RemixCN component looks and behaves like shadcn's Base UI reference (R-1229). It has one row per canonical shadcn component, 66 in all, and counts how many are identical. It lives outside the served site; nothing here ships to remixcn.com.

## How it works

- **The inventory.** [`inventory.json`](inventory.json) lists the 66 components from shadcn's [Components index](https://ui.shadcn.com/docs/components) and [sitemap](https://ui.shadcn.com/sitemap.xml), each with its Base UI page and its RemixCN page, and the result of checking both routes and both sites' indexes and sitemaps. Radix and React Aria pages of the same component count once, as their Base UI row. Typography's Base UI page redirects to Typeset, so its row links the pinned page RemixCN's Typography follows. Form and Sonner are RemixCN-only companion pages: they show below the checklist and stay out of the 66. The mapping keeps the one the [#172 audit](https://github.com/janhesters/remixcn/issues/172#issuecomment-7330331629) set: `/docs/components/base/<name>` pairs with `/docs/components/<name>/`. `bun run parity:inventory` checks the live sites again and rewrites it.
- **The rows.** `rows/<issue>.json` holds the rows of the batch that first compared those components, so several share a file. [One combined update](#batches-and-shared-records) writes them after a batch. [`rows/235.json`](rows/235.json) holds Accordion, the first row.
- **The aggregate.** `bun run parity` checks that every component has exactly one row, in its batch's file, with the evidence its result needs, and prints the totals. `bun run parity --table` prints the progress and the whole checklist as Markdown too. Both are made from the rows on demand and aren't checked in. It also prints how many [outstanding differences](#outstanding-differences) hold components back. A checklist with problems gets no totals or table: the command lists the problems and exits 1. The test lane runs the same checks offline, in [`parity.test.ts`](parity.test.ts).
- **The recorded comparison.** `bun run parity:styles` compares every component page by computed style and behavior with its record. See [Recorded comparison](#recorded-comparison) and the [first table](style-differences.md).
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

To add a component, add its examples to [`specs.ts`](specs.ts), run the capture, copy the retained files into `evidence/<component>/`, and write its page. Its row follows in the [combined update](#batches-and-shared-records).

## Batches and shared records

A batch is one issue's comparison or repair, and several run side by side. So each one writes only files of its own, and one later pull request updates the records they share, as [#1547](batches/1547/README.md) did for the move to Nova, [#1653](batches/1653/README.md) for the repairs after it, and [#1660](batches/1660/README.md) for the last four.

| Who | Writes |
| --- | --- |
| A batch's PR | `batches/<issue>/`: its scripts, how to run them again, and a `README.md` with its inputs and results |
| | `evidence/<component>/<issue>/`, or `evidence/<subject>/<issue>/` for several components: what it measured |
| | The component's own page, such as `accordion.md` |
| | `resolved/<issue>.json`: the findings its issue owns and settles |
| The combined update | `outstanding.json`, every `rows/*.json` and the pages beside them, `states.md`, `popups.md`, `colors.md`, `frames.md`, `prior-decisions.md` and this guide |

1. **Propose.** A batch lists what the shared records should say in its `README.md`: the file, the finding or row, the component, the proposed result, its evidence, and what's still open and with whom. A finding that another issue owns, and a new one, go there too.
2. **Combine.** Once the batches are on main, one documentation PR reads every list and applies each proposal once. Where two disagree, the latest measurement counts, and a quick check on both sites settles what nobody measured since.
3. **Count.** A component stays `pending` while a fix, a missing measurement or a shared part it shows is open. It's `same` or `fixed` only when the evidence shows no difference that matters.
4. **Own.** Every finding still open names an open issue as its `owner`, since a resolution counts only from the finding's owner.

`bun run parity` checks the result, and [`parity.test.ts`](parity.test.ts) runs the same checks in the test lane.

## Recorded comparison

`bun run parity:styles` compares RemixCN's component pages with shadcn's: the main demo and the examples both sites show, how their controls take a pointer, a key and a tap, and the docs page around them ([#1476](https://github.com/janhesters/remixcn/issues/1476)). Someone runs it by hand, such as before a release. No check lane runs it, so a pull request never waits for it, and a component's fix needs no change of a record.

[`style-differences.md`](style-differences.md) is the table of 23 December 2026: its rows to fix, its inputs, its pictures and [what it doesn't measure](style-differences.md#not-measured). The rows [RemixCN keeps](style-differences-keep.md) and those [shadcn's own pages cause](style-differences-reference.md) have pages of their own. Each row says why. Later tables come from the records on demand.

### Before a release

You need the repo's own setup (`bun install --frozen-lockfile`, Node from `engines`), Playwright's Chromium (`bunx playwright install chromium`), and a connection to ui.shadcn.com for a comparison with shadcn's live pages. Nothing signs in anywhere.

1. Build the docs: `bun run build:site`.
2. Compare the build with the records: `bun run parity:styles --local --check`. It reads no other site and names each place that differs from its record, with shadcn's value, the recorded and the measured one. A component that was fixed since the records shows up here, as a value that moved or now matches shadcn. All 66 pages take a long time, up to an hour or more on a busy machine. Name components to run a part, such as `bun run parity:styles --local --check button input select`, and split the rest over several runs.
3. Compare with shadcn's live pages: `bun run parity:styles --remixcn <origin> [component …]`, with a preview's address, or without `--remixcn` for remixcn.com. It lists what moved on shadcn's page apart from what moved on ours. remixcn.com answers 429 after about 30 page loads in a row, so use `bun run preview:site` for more than a few components.
4. Read the findings. A fix that landed as planned needs no more, and [Records and exceptions](#records-and-exceptions) says how to update its record. Anything else is a regression, or a new difference for its component's ticket.
5. Check by hand what the command leaves out and the release touches, such as Tab through a whole docs page, a long example like Data Table or Sidebar, or any page in dark or on a phone. [Not measured](style-differences.md#not-measured) has the list.

The command exits with 1 when it finds a difference from the records, a move of shadcn's page, or a page it couldn't measure, and lists the three apart.

| Command | Does |
| --- | --- |
| `bun run parity:styles [component …]` | Measures shadcn's live page and remixcn.com, and reports apart where shadcn's page moved since its reference and where RemixCN's no longer matches its record. It changes nothing. |
| `bun run parity:styles --local --check [component …]` | Measures the built docs in `dist/site` alone. No other site is read. |
| `bun run parity:styles --local --write [component …]` | Measures shadcn's pages and the local build, and rewrites those components' records with the commit they measured. Without names, it rewrites them all and the docs pages' record. |
| `bun run parity:styles --table [component …]` | Prints every recorded difference as one Markdown table, offline. `--only fix` or `--only keep` leaves out the others. |
| `bun run parity:styles --local --shots <folder> [component …]` | Writes both sites' pages side by side, and close-ups of their parts at four times their size. |

`--remixcn <origin>` measures another build, `--jobs <n>` sets how many pages open at once, and `--out <dir>` where every raw value goes, a scratch folder unless named. `--write --from <dir>` makes the records from such a folder without measuring again.

All of them share one capture of the main demo ([`style-capture.ts`](style-capture.ts), with its parts and states in [`style-specs.ts`](style-specs.ts)), one of the rest of the page ([`page-capture.ts`](page-capture.ts), with the docs' parts in [`page-specs.ts`](page-specs.ts)) and one comparison ([`style-records.ts`](style-records.ts)).

### What it measures

- **The view.** A fresh Chromium context at 1280×800 and 390×844, each in light and dark, with reduced motion, English, UTC and the clock at 22 December 2026, 12:00 UTC, so a calendar shows the same month. The 390px context has a touch screen. Each page must show its style, a 10px radius, its theme and the window's width, or the capture fails.
- **The main demo.** Each part at rest, those its menus, dialogs and other panels show once opened, and what the keyboard's focus changes, by computed style: height, padding, gap, font size and family, radius, borders, background, shadow, outline and an SVG's fill.
- **Every other example both sites have.** The same styles for the parts every example shows, with its variants and sizes, and each control in it. What its popups show once open isn't measured there.
- **Controls.** The area a press works on, the cursor, what hovering and pressing change, and what a click or tap, one at the area's edge, one outside, Space, Enter, an arrow key and Escape do, and where they leave the focus. The first four controls of a kind in an example are tried: in light the first one with every action, in dark with a click and Space, and the others with a click or tap. A slider's area and ring are its thumb's. The order Tab goes through each example is recorded on the wide window in light only, and [up to a limit](#how-it-reads-them).
- **The docs page.** The preview's frame, its code and line numbers, titles and descriptions, View Code, the copy buttons, the installation tabs, the header, the search, the sidebar, the outline and the phone's menu, with the same measures and actions. Each page is measured on its own. Its `region order` comes from the markup, not from pressing Tab. Where pages agree, `docs-pages.json` holds one difference for all of them, and `* except alert` names the ones that don't.
- **Presence.** An example, part or control only one side shows differs in its `presence`.

Text and its wording stay with `parity:capture`.

### How it reads them

- **The area a press works on.** The browser is asked which element a press reaches, one pixel after another from the control's middle outward, so an edge is exact to one CSS pixel. So a pseudo-element that widens a link counts, and what another element covers doesn't. `target beyond box` says how far the area reaches past the control's own box on each side, and `target gap` how many pixels between two links follow neither.
- **An action.** A control's actions run one after another, and what one opened is closed before the next. An action that changed the demo is undone, or the page opened anew, before the next control's turn. The result names what changed: an open or closed popup, a state the control tells assistive technology, a value, or "changes what shows", in its text, its slide or the button's own icon. "nothing" means the page stayed as it was. The browser lets the pages write to a clipboard of its own, and a copy button gets three seconds to answer, since it may load its text first.
- **Focus order.** `focus order` is what pressing Tab reaches in an example at 1280×800 in light, starting right before it. A number is a control's place in the example, and anything else that takes focus shows its role. The walk stops after two stops more than the example has controls, and after 14 at most. An order that got that far ends in `maybe more`: what comes after it is unknown, also where both sites agree so far. Dark, the phone's width and Shift+Tab aren't walked.
- **Region order.** `region order` lists the docs page's regions that hold something Tab can reach, such as header, sidebar and article, in the order of the markup. No key is pressed, so it's an inference of where Tab goes, not a measured focus order.
- **Pairs.** Examples pair by the map in [`specs.ts`](specs.ts), and controls by their role and name, or by their order where the two sites name them differently.
- **Equivalent CSS.** Colors are written as rgb. A border, outline or shadow layer that draws nothing is `none`, any fully transparent color is `transparent`, and a corner of 9999px or half a square box is `full`.
- **Rounding.** Two heights under 0.5px apart, and two channels of a color one step apart, count as equal. A pressable width may differ by 12%, since the docs' fonts set the same word wider or narrower. Nothing else has a tolerance.
- **Fonts.** RemixCN names Inter first and loads no font, so the capture gives its pages the pinned Inter from `registry/presets/fonts/inter/`, and the measures don't depend on the machine. shadcn's docs render in Geist, whatever the style, so the font family differs on most parts. Arabic and Hebrew letters come from the machine's own fonts on RemixCN's page, so the height of such a text of more than 24 characters, which its line breaks decide, is left out on both sides.

### Reference pages that aren't Nova

- shadcn's pages of Attachment, Bubble, Code Block, Drawer, Marker, Message, Message Scroller and Trace render their demos in Rhea, not in Nova. Their differences are recorded against the page as it's served, but they're no target for Nova: each record links Nova's own source.
- Typography's Base UI page redirects to Typeset, which shows no demo, so its record measures the former demos' own pages, in the New York style, and Typeset for the docs page.
- Sidebar's page shows its demo in a scaled frame, and as an image on a phone, so its record measures the frame's own page.
- shadcn's docs also set some colors of their own over the Neutral theme: black for `--primary` and `--foreground` in light, a lighter `--accent` in dark, and blue chart colors. Those differences carry the reason `docs-tokens`.
- Form and Sonner are RemixCN's companion pages, without a component page of their own at shadcn, so they have no record.

### Records and exceptions

`styles/<component>.json` holds one component's record: both URLs, shadcn's build, RemixCN's commit, the date and browser, shadcn's measures, and each difference with its places, property, viewports, themes, both exact values and a reason. A place is `example or state · part`. A reason is the record's own or a shared one of [`style-reasons.json`](style-reasons.json), and has a status, a text and its evidence:

| Status | Means | Advice |
| --- | --- | --- |
| Nova migration | RemixCN uses other measures than Nova's, mostly Vega's. | Fix |
| Color | The value comes from a color token RemixCN sets darker or lighter for contrast. | Fix |
| Docs page | The docs page around the example looks different. | Fix |
| Interaction gap | A control is smaller, or does less, than shadcn's. | Fix |
| Accepted choice | RemixCN differs for a stated reason. `approval` says whether the decision is on record in [`prior-decisions.md`](prior-decisions.md) or still needs a review. | Keep |
| Reference page | shadcn's page causes it, such as its docs font or a demo in another style. | Keep |

The check fails on a difference without an exception, on one whose value moved, on one that matches shadcn now while its exception stays, on a part, state or control it can't measure, and on an exception that's unreviewed, unused or doesn't fit the reference. An exception covers exactly its own values in its own places, viewports and themes, so it can't hide the next change of the same property. [`style-records.test.ts`](style-records.test.ts) proves each case and that every checked-in record is complete. It opens no page.

The records describe the build they name. A fix may land without touching them, and the next refresh takes it in:

1. Build the site and run `bun run parity:styles --local --check <component>`.
2. Remove the exceptions that now match shadcn, or run `--local --write <component>`. A change of the docs pages needs `--local --write` without names, since every page shares their record. A rewrite keeps a reason only where the place and both values are the same as before. Everything else comes out `unreviewed`, and the check refuses it until someone gives it a reason, so no command accepts a change by itself.
3. When shadcn's page moved, the refresh lists it under "shadcn's page moved since its reference". That's no regression of RemixCN: review it, then rewrite the component's record in a change of its own.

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

To settle a finding, add it to `resolved/<issue>.json`, the owning issue's own file. `outstanding.json` keeps the finding, and changes only in the [combined update](#batches-and-shared-records):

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

**The move to Nova** is done. [#1477](batches/1477/README.md), [#1478](batches/1478/README.md) and [#1479](batches/1479/README.md) measured their families after the component repairs and settled row 23 on every component. [#1547](batches/1547/README.md#still-open) lists what was open then, each with the issue that owned it, [#1653](batches/1653/README.md#still-open) what was open after those, and [#1660](batches/1660/README.md#still-open) what's open now.

## The default colors

[`colors.md`](colors.md) compares the default colors of Button, Input, Select, Checkbox, Card and Marker's shimmer with shadcn's before and after [#1481](https://github.com/janhesters/remixcn/issues/1481), and the theme's tokens on all 66 pages. That issue settled rows 1 to 4, 6 and 7 of the earlier decisions: shadcn's colors are the default, and the stronger ones show to readers who ask for more contrast. So a report from before it that keeps a darker border, fill or muted or destructive text for contrast describes the older look. [`batches/1481/`](batches/1481/README.md) holds the captures.

## The control states

[`states.md`](states.md) compares the invalid, disabled and focused states of 21 components with shadcn's before and after [#1487](https://github.com/janhesters/remixcn/issues/1487), and the cursors and transition lengths on all 66 pages. That issue settled the shared part of rows 11, 12, 15 and 16. So a report from before it that names a missing invalid ring, a missing disabled fill or a 100ms color change describes the older look. The cursors that a component sets itself are settled since, with that component's issue. [`batches/1487/`](batches/1487/README.md) holds the captures.

## The popups

[`popups.md`](popups.md) compares how popups open, close, take their side and pad their content with shadcn's before and after [#1489](https://github.com/janhesters/remixcn/issues/1489), on all 27 pages that show one. That issue settled rows 13, 30, 80 and 146 and the tooltip's part of row 35. So a report from before it that says popups only fade, have 16px of padding or get narrower beside their trigger on a phone describes the older look. [`batches/1489/`](batches/1489/README.md) holds the captures.

## The examples' frames

[`frames.md`](frames.md) compares the frame around the examples, its preview and its code box, with shadcn's before and after [#1482](https://github.com/janhesters/remixcn/issues/1482), on Button, Input, Select, Checkbox and Card, and the size of every preview both sites show, on 64 pages. That issue settled rows 39 and 56 of the earlier decisions, and the shared frame of row 41. So a report from before it that names a preview's 24px padding, or examples 308px wide on a phone against 260px, describes the older look. [`batches/1482/`](batches/1482/README.md) holds the captures.

## The examples' languages and the page around them

[#1517](https://github.com/janhesters/remixcn/issues/1517) put shadcn's language picker and translation note above the right-to-left examples, on 57 pages, and settled row 42. [Its summary](evidence/languages/1517/summary.md) compares both sites. [#1518](batches/1518/README.md) matched what every page shares outside the frames, such as the text's size, and settled row 40. So a report from before them that misses the picker, or reads 16px text against 15px, describes the older page.

## The home page's gallery

The home page's examples gallery isn't a component docs page, so it has no row and the checklist's 66 stay as they are. [`homepage.md`](homepage.md) compares its cards, columns, fade and interactions with shadcn/ui's home page ([#434](https://github.com/janhesters/remixcn/issues/434), under R-1316), and [`batches/434/`](batches/434/README.md) holds the capture that made [`evidence/homepage/`](evidence/homepage/). [`batches/1519/`](batches/1519/README.md) compares the builds before and after [#1519](https://github.com/janhesters/remixcn/issues/1519)'s fixes.
