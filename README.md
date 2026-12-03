# Parity evidence for #251: Dialog, Drawer, Sheet and Sidebar

A review-only branch, so shadcn's screens stay off main. The page that explains these files is
`docs/component-parity/rows/251-dialog-drawer-sheet-sidebar.md` on the PR's branch.

- **Round 3, after #232.** Everything under `-after` and `states` was captured again on 3 December 2026, on this PR's
  commits on main with the shared styles of #232 and the anchor fix of #334: `87f345a` for Sidebar, the Drawer demo's
  toast state and the scripted interactions, `6336c95` for Sheet, and `760e8b1` for Dialog and the other Drawer
  examples and states, whose code the later commits leave as they were. Round 2's files, before #232, stay at commit
  `71009e6` of this branch.
- `pairs-after/`: every example of both pages after this PR, one image per example. Rows are desktop 1280×800 and
  mobile 390×844, in light and dark. Columns are shadcn at rest, RemixCN at rest, shadcn after its trigger, and
  RemixCN after its trigger (the whole window, since the popup covers it). Each RemixCN column names its commit.
- `pairs-before/`: the same against the deployed https://remixcn.com/, before this PR.
- `measured-after.md`, `measured-before.md`: for each pair, the trigger, the popup's box, the focus on open, what
  Escape left, the Tab order inside the popup and the popup's own styles, from the runs in `runs/`.
- `interact-after.json`: the same scripted steps on both sites with motion on, at 1280×800 in light: the trigger's
  place and the page's scroll, the animations that ran, the largest layout shift, Escape, and a press outside.
- `pairs-states/`: the changed states, the same steps on both sites, one image per state. Rows are desktop 1280×800
  and mobile 390×844, in light and dark, with shadcn on the left and RemixCN on the right, each the whole window after
  the steps. `states/states.json` records what each step changed: Sheet's Side on each of its four edges, Drawer's
  delivery time picked and confirmed with its toast, the four nested drawers and Escape back through them, the snap
  point drawer dragged by its handle to its full height, and the Sidebar demo's team menu, a team picked, a section
  opened, a project's actions on hover with their menu, the account menu, and the collapsed sidebar's tooltip.
  `scripts/states.mjs` runs them and `scripts/compose-states.mjs` lays them out. Sheet's and Drawer's nested and snap
  point states ran on `760e8b1`, the Drawer demo and Sidebar on `87f345a`.
- `runs/`: the raw capture runs: computed styles, tags, roles, ARIA, data-slot and state attributes of each
  preview and popup. `after-sheet.json` comes from a run stopped in its Sidebar part, after all its Sheet captures,
  so it keeps only those; `after-sidebar.json` holds Sidebar. The RemixCN-only Sidebar Settings example has no
  sidebar trigger, so it keeps its screen at rest and records the trigger's timeout.
- `scripts/`: the scripts that made them. `compare.mjs` captures, `compose.mjs` lays out the pairs, `analyze.mjs`
  writes the measured pages and `interact.mjs` scripts the steps. `pairs.mjs` maps each shadcn example to its RemixCN
  counterpart.

Reference: the live ui.shadcn.com Base UI pages, captured on 3 December 2026 in headless Chromium 156.0.8078.4.
Sidebar's lead is compared on its view page, https://ui.shadcn.com/view/base-nova/sidebar-demo, since the docs page
shows it as a scaled frame and, on a narrow window, as a still image.

`runs/before-sheet-sidebar.json` captured Sidebar's lead from the docs page's scaled frame. `runs/before-sidebar.json`
captures it again on the view page, and `pairs-before/sidebar-*.png` come from it.
