# Batch #434: the home page's examples gallery

[#434](https://github.com/janhesters/remixcn/issues/434) checks the home page's cards grid against shadcn/ui's current home page, under R-1316 and the R-1229 checklist's method. The gallery isn't a component docs page, so it has no row and stays out of the checklist's 66. Its result is [`homepage.md`](../../homepage.md), and its evidence is in [`evidence/homepage/`](../../evidence/homepage/).

## What's here

[`homepage.ts`](homepage.ts) opens both home pages in headless Chromium, each in a fresh context, and records, in light and dark at 1280×800, 1440×900 and 390×844:

- every card in the gallery: its id, by its title or first line, its column, its place in the column, its box, and whether it shows at that size;
- the gallery's panel, its column template, the top wash and the bottom fade, and where the fade ends against the footer's top line;
- each card's computed radius, padding, gap, background, border, shadow and font, and its title's type;
- each card's rendered structure at every size that shows it: one line per element with its tag, part slot, role, ARIA and state attributes, as the checklist's outline keeps them, without its depth limit, and `summary.md` shows the lines only one site renders at 1440 in light, and whether the other sizes and dark render anything else;
- at 1440, each card's accessibility tree, from Playwright's ARIA snapshot;
- the Tab order through the gallery, with each stop's card, its focus ring, whether the fade covers it, and whether a pointer at its middle reaches it;
- the gallery's last screen above the footer, and what a pointer reaches at each control the fade covers there;
- side-by-side pairs of the first screen, the whole gallery and the screen above the footer, and at 1440 of each card.

At 1920×1080 and 2300×1080, where shadcn's fifth column and its rails start, it records only the cards, the gallery with its rail cards, and the first screen.

Then, at 1440×900 in light with full motion, it presses every control of each card both sites show, by pointer and by keyboard (Enter, or Space for a checkbox, radio or switch), and types made-up text into text fields. A press reads the card's cell: the outermost box around the card that holds no other card, so it also sees what shows beside the card, such as RemixCN's line with Undo after Dismiss. For each press it records whether the pointer reached the card, the cell's text that changed, the checked, pressed, expanded and current states of its controls, a dialog, menu or listbox that opened, where focus went, a URL change, the requests the page sent, and the animations and transitions that ran. Escape closes what opened, and focus is recorded again.

- A control that a press shows, such as Undo, is pressed next on the same page, the same way, and its row says which press came first.
- Payout Threshold's currency is chosen as EUR, then Save Threshold is pressed, by pointer and by keyboard. A native select draws its list outside the page, so its pointer choice is scripted with `selectOption`, and the row says so.
- Each press after a change or an error starts from a fresh page. A press that fails keeps its row, marked not captured with the error, and a screenshot that can't be taken never drops the press's result.

A pointer press that opened a popup or changed the card on both sites is kept as a pair, `pressed-<card>-<control>`: the page with the popup open, or the cell once it settled.

On the public sites, it also records which build each site served on every page load: shadcn's deployment id, and RemixCN's `Last-Modified`, which GitHub Pages sets to the deployment's time. It reads main's head and the Pages workflow's latest runs on main from GitHub's public API at the start and the end, and names the run that deployed the served build and any lag behind main, under `remixcnBuild`. `--repo` names another repository.

## Rerun it

Against the public sites:

```sh
node docs/component-parity/batches/434/homepage.ts --out <scratch folder>
```

Against a commit's Pages build:

```sh
bun run build:site && PORT=4753 bun run preview:site
node docs/component-parity/batches/434/homepage.ts --remixcn http://localhost:4753/ --ref <commit> --out <scratch folder>
```

`--skip-interactions` leaves out the press sweep. Copy the run's `homepage.json`, `summary.md` and `pairs/` into `evidence/homepage/`. It reaches external sites, so no check lane runs it.
