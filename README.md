# Parity evidence for #251: Dialog, Drawer, Sheet and Sidebar

A review-only branch, so shadcn's screens stay off main. The page that explains these files is
`docs/component-parity/rows/251-dialog-drawer-sheet-sidebar.md` on the PR's branch.

- `pairs-after/`: every example of both pages after this PR, one image per example. Rows are desktop 1280×800 and
  mobile 390×844, in light and dark. Columns are shadcn at rest, RemixCN at rest, shadcn after its trigger, and
  RemixCN after its trigger (the whole window, since the popup covers it).
- `pairs-before/`: the same against the deployed https://remixcn.com/, before this PR.
- `measured-after.md`, `measured-before.md`: for each pair, the trigger, the popup's box, the focus on open, what
  Escape left, the Tab order inside the popup and the popup's own styles, from the runs in `runs/`.
- `interact-after.json`: the same scripted steps on both sites with motion on, at 1280×800 in light: the trigger's
  place and the page's scroll, the animations that ran, the layout shift, Escape, and a press outside.
- `pairs-states/`: the changed states, the same steps on both sites, one image per state. Rows are desktop 1280×800
  and mobile 390×844, in light and dark, with shadcn on the left and RemixCN on the right, each the whole window after
  the steps. `states/states.json` records what each step changed: Sheet's Side on each of its four edges, Drawer's
  delivery time picked and confirmed with its toast, the four nested drawers and Escape back through them, the snap
  point drawer dragged by its handle to its full height, and the Sidebar demo's team menu, a team picked, a section
  opened, a project's actions on hover with their menu, the account menu, and the collapsed sidebar's tooltip.
  `scripts/states.mjs` runs them and `scripts/compose-states.mjs` lays them out. They ran on round 2's build.
- `runs/`: the raw capture runs: computed styles, tags, roles, ARIA, data-slot and state attributes of each
  preview and popup.
- `scripts/`: the scripts that made them. `compare.mjs` captures, `compose.mjs` lays out the pairs, `analyze.mjs`
  writes the measured pages and `interact.mjs` scripts the steps. `pairs.mjs` maps each shadcn example to its RemixCN
  counterpart.

Reference: the live ui.shadcn.com Base UI pages, captured on 3 December 2026 in headless Chromium 156.0.8078.4.
Sidebar's lead is compared on its view page, https://ui.shadcn.com/view/base-nova/sidebar-demo, since the docs page
shows it as a scaled frame and, on a narrow window, as a still image.

`runs/before-sheet-sidebar.json` captured Sidebar's lead from the docs page's scaled frame. `runs/before-sidebar.json`
captures it again on the view page, and `pairs-before/sidebar-*.png` come from it.
