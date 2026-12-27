# Parity rows: Dialog, Drawer, Sheet and Sidebar (#251)

The evidence page for batch [#251](https://github.com/janhesters/remixcn/issues/251). Its rows are in [`251.json`](251.json), in the checklist's format from [#240](https://github.com/janhesters/remixcn/issues/240), and `bun run parity` counts them.

## How it was compared

- **Reference:** the live shadcn site, Base UI pages: [Dialog](https://ui.shadcn.com/docs/components/base/dialog), [Drawer](https://ui.shadcn.com/docs/components/base/drawer), [Sheet](https://ui.shadcn.com/docs/components/base/sheet) and [Sidebar](https://ui.shadcn.com/docs/components/base/sidebar), in a fresh context without cookies or storage. Dialog, Sheet and Sidebar render the `base-nova` style, Drawer `base-rhea`. Their demos match the pinned shadcn commit.
- **Sidebar's lead:** shadcn's page shows its demo as a 1600px frame scaled down on a wide window, and as a still image on a narrow one. The comparison opens the frame's own page, [`view/base-nova/sidebar-demo`](https://ui.shadcn.com/view/base-nova/sidebar-demo), at the window's size, so the demo itself is compared.
- **RemixCN before:** the deployed site, https://remixcn.com/, built from main.
- **RemixCN after:** this PR's commits on main at [`4265cb1`](https://github.com/janhesters/remixcn/commit/4265cb1b), with the shared styles of [#232](https://github.com/janhesters/remixcn/issues/232) and the anchor fix of [#334](https://github.com/janhesters/remixcn/pull/334): [`87f345a`](https://github.com/janhesters/remixcn/commit/87f345a84f4159c06c78fff2ad4e49ebdb0bd07a) for Sidebar, the Drawer demo's toast and the scripted interactions, [`6336c95`](https://github.com/janhesters/remixcn/commit/6336c950c17438878efaab8339f870cc1004b0c9) for Sheet, and [`760e8b1`](https://github.com/janhesters/remixcn/commit/760e8b1b7772f8ae68a24413b7a9ab893119ade3) for Dialog and the other Drawer examples, whose code the later commits leave as it was. Each was built with `bun run build:site` and served the way `bun run preview:site` serves it, the files the Pages workflow publishes. Round 2's evidence, before #232, stays at [`71009e6`](https://github.com/janhesters/remixcn/tree/71009e6511e90e4fe6117110e6edde84452c5b20).
- **Capture:** on 3 December 2026, the after side between 20:50 and 22:07 CET, headless Chromium 156.0.8078.4, desktop 1280×800 and mobile 390×844, light and dark (each site's own theme setting and the color scheme), reduced motion for the screens and full motion for the interactions, fonts loaded, each preview scrolled into view.
- **Evidence:** the review-only branch [`review/251-parity`](https://github.com/janhesters/remixcn/tree/144896ccc65df50dbd93f26649851ef63dd3c35e), so shadcn's screens stay out of main: side-by-side pairs of every example at rest and opened, [before](https://github.com/janhesters/remixcn/tree/144896ccc65df50dbd93f26649851ef63dd3c35e/pairs-before) and [after](https://github.com/janhesters/remixcn/tree/144896ccc65df50dbd93f26649851ef63dd3c35e/pairs-after); the [measured](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/measured-after.md) popups, structure, ARIA, focus on open, Tab order and Escape of each pair; the same [scripted interactions](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/interact-after.json) on both sites with motion on; and the scripts that made them.

## Rows

| Component | shadcn | RemixCN | Example map | Screens | Styles and HTML | Scripted | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Dialog | [base/dialog](https://ui.shadcn.com/docs/components/base/dialog) | [dialog](https://remixcn.com/docs/components/dialog/) | [Dialog](#dialog) | [pairs](https://github.com/janhesters/remixcn/tree/144896ccc65df50dbd93f26649851ef63dd3c35e/pairs-after) | [measured](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/measured-after.md) | [interactions](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/interact-after.json) | Pending: [#1633](https://github.com/janhesters/remixcn/issues/1633) |
| Drawer | [base/drawer](https://ui.shadcn.com/docs/components/base/drawer) | [drawer](https://remixcn.com/docs/components/drawer/) | [Drawer](#drawer) | [pairs](https://github.com/janhesters/remixcn/tree/144896ccc65df50dbd93f26649851ef63dd3c35e/pairs-after) | [measured](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/measured-after.md) | [interactions](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/interact-after.json) | Pending: [#1633](https://github.com/janhesters/remixcn/issues/1633), [#1638](https://github.com/janhesters/remixcn/issues/1638) |
| Sheet | [base/sheet](https://ui.shadcn.com/docs/components/base/sheet) | [sheet](https://remixcn.com/docs/components/sheet/) | [Sheet](#sheet) | [pairs](https://github.com/janhesters/remixcn/tree/144896ccc65df50dbd93f26649851ef63dd3c35e/pairs-after) | [measured](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/measured-after.md) | [interactions](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/interact-after.json) | Pending: [#1633](https://github.com/janhesters/remixcn/issues/1633) |
| Sidebar | [base/sidebar](https://ui.shadcn.com/docs/components/base/sidebar) | [sidebar](https://remixcn.com/docs/components/sidebar/) | [Sidebar](#sidebar) | [pairs](https://github.com/janhesters/remixcn/tree/144896ccc65df50dbd93f26649851ef63dd3c35e/pairs-after) | [measured](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/measured-after.md) | [interactions](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/interact-after.json) | Differs, for Remix or accessibility |

**Now.** The result above is the current one, after the move to Nova. 4 components compared, 0 identical, 3 pending. **Dialog** is held back: a tap leaves Button's hover fill on a touch screen ([#1633](https://github.com/janhesters/remixcn/issues/1633)). **Drawer** is held back: a tap leaves Button's hover fill on a touch screen ([#1633](https://github.com/janhesters/remixcn/issues/1633)), and the header of a drawer from the top or bottom isn't centered from 768px ([#1638](https://github.com/janhesters/remixcn/issues/1638)). **Sheet** is held back: a tap leaves Button's hover fill on a touch screen ([#1633](https://github.com/janhesters/remixcn/issues/1633)). **Sidebar** has nothing open. [`251.json`](251.json) says what each keeps, and why. The text below is the record of the first comparison. Its *Settled since* lines say what later changes made of it.

At that comparison, no row counted as identical. [#232](https://github.com/janhesters/remixcn/issues/232) landed with [PR #260](https://github.com/janhesters/remixcn/pull/260), and this round compares every example again on its shared styles. Each page shows shadcn's examples in shadcn's order, with shadcn's text, and the same steps give the same results on both sites. Dialog now has shadcn's 384px width, 16px padding, 14px radius and muted footer band, and every sheet opens with shadcn's box on each edge. What still differs comes from the components that keep Vega's measures under R-1228, Field, Input, Sheet, Sidebar and Toast, and from the Rhea style shadcn's Drawer page renders, where RemixCN follows Nova. The [#410](https://github.com/janhesters/remixcn/issues/410) sweep checks those shared measures across the catalog, so each row stays pending on it.

This round fixed three differences of its own, each with a test in [`site-dialogs.test.e2e.ts`](../../../test/site-dialogs.test.e2e.ts):

- **Sidebar collapsed to icons** (`registry/ui/sidebar.tsx`): the team switcher, a large row, kept its 48px height, and each hidden group label wrapped in the narrow column and took two rows, so the icons sat 40px below the header. Now the switcher is a 32px icon and the first section sits 8px under the header, as in shadcn's. A collapsed sidebar in every Sidebar block changes the same way.
- **Sidebar's team and account menus** (`registry/examples/sidebar-example.tsx`): 239px wide, as their trigger, where shadcn's are 224px. shadcn's demo sizes them with Radix's trigger-width variable, which Base UI doesn't set, so they take their 14rem minimum. RemixCN's demo now does the same.
- **Drawer's toast** (`apps/docs/app/content/components/drawer.tsx`): it showed at the bottom right. shadcn's site mounts its Toaster at the top center, as RemixCN's Message Scroller page already does, and the Drawer page now does too.

## The same steps on both sites

[`interact-after.json`](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/interact-after.json) records each example at 1280×800 in light, with motion on. On both sites, for every matched example:

- the trigger stays where it was while the popup opens and closes, and the page doesn't scroll;
- no layout shift happens while a dialog, drawer or sheet opens;
- Escape closes it and gives focus back to its trigger;
- a press outside a modal popup closes it and gives focus back to its trigger. Where the popup covers the window's corner the script pressed, the top sheet and the left sheet, it stays open on both, since the press lands on it. The left drawer covers that corner only on RemixCN, which follows Nova's drawer on the edge, so it stays open there and closes on shadcn's page, whose Rhea drawer floats 8px in;
- Drawer's non-modal example stays open after a press outside, on both;
- each popup opens on the same edge with the same width: the side drawers and sheets are 384px wide on both, every dialog 384px but Custom Close Button's 448px, and the Responsive dialog 425px;
- Drawer's snap points open at the same 31rem peek, the popup 704px tall on both, with its footer below the window until it's dragged up;
- Sidebar's trigger collapses the demo to its icons, and the trigger moves 208px with the sidebar's edge on both.

## Changed states on both sites

[`states.json`](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/states/states.json) records the same steps on both sites, in light and dark at 1280×800 and 390×844, with reduced motion, and [`pairs-states`](https://github.com/janhesters/remixcn/tree/144896ccc65df50dbd93f26649851ef63dd3c35e/pairs-states) shows the window after them, shadcn beside RemixCN. They ran on this PR's commit [`87f345a`](https://github.com/janhesters/remixcn/commit/87f345a84f4159c06c78fff2ad4e49ebdb0bd07a) for the Drawer demo and Sidebar, and [`760e8b1`](https://github.com/janhesters/remixcn/commit/760e8b1b7772f8ae68a24413b7a9ab893119ade3) for Sheet and Drawer's nested and snap point examples, with `scripts/states.mjs` on the evidence branch.

| State | Steps | shadcn | RemixCN |
| --- | --- | --- | --- |
| [Sheet, Side: each edge](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/pairs-states/sheet-side-bottom.png) | Press Top, Right, Bottom and Left in turn, then Escape | Each opens on its edge: top and bottom 400px tall at 1280×800 and 422px at 390×844, right and left 384px wide, or 293px on the phone. Escape gives focus back to its trigger | The same boxes on every edge and size. Escape gives focus back to its trigger. Focus opens on the scroll region, as under [Sheet](#sheet) |
| [Drawer, demo: delivery confirmed](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/pairs-states/drawer-demo-delivery-time-confirmed.png) | Open Drawer, pick 5:30 PM – 5:45 PM, Confirm Delivery Time | The drawer closes, a toast at the top center says "Delivery time confirmed" with "5:30 PM – 5:45 PM", and focus is back on Open Drawer | The same, the toast 384px wide and 16px from the top, where Sonner's is 356px wide (#410) |
| [Drawer, nested: four open](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/pairs-states/drawer-nested-four-drawers-open.png) | Open Drawer, then Open Nested, Third and Fourth Drawer, then Escape four times | Four drawers on the right edge, each behind 20px shorter at each end and peeking out. Each Escape closes the front one and gives focus back to the trigger that opened it | The same stack, heights and focus, on the window's edge, as Nova's drawer sits. Rhea's stack floats 8px from the edges |
| [Drawer, snap points: dragged up](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/pairs-states/drawer-snap-points-dragged-to-full-height.png) | Open Snap Drawer, drag its handle 400px up | From the 31rem peek to its full height, marked `data-expanded`, its top at 88px | The same, its top at 96px, since it sits on the edge as Nova's does |
| [Sidebar, demo: team menu](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/pairs-states/sidebar-demo-team-menu-open.png) | Press the team switcher | A menu beside it: Acme Inc, Acme Corp., Evil Corp. with ⌘1 to ⌘3, then Add team | The same teams and Add team as radio items, Acme Inc checked, without the shortcut hints, 224px wide. On a phone it opens below the switcher, as shadcn's |
| [Sidebar, demo: another team](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/pairs-states/sidebar-demo-another-team-picked.png) | Pick Acme Corp. | The switcher shows Acme Corp., Startup, and keeps focus | The same, on a wide window |
| [Sidebar, demo: a section](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/pairs-states/sidebar-demo-models-section-opened.png) | Press Models | Genesis, Explorer and Quantum show | The same, in a native disclosure |
| [Sidebar, demo: project actions](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/pairs-states/sidebar-demo-project-actions-on-hover.png) | Point at Design Engineering, press its action | The action shows on hover (opacity 0 to 1), always on a phone, and opens View, Share and Delete Project, 192px wide | The same, 192px wide |
| [Sidebar, demo: account menu](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/pairs-states/sidebar-demo-account-menu-open.png) | Press the account | Upgrade to Pro, Account, Billing, Notifications, Log out, 224px wide | The same items, 224px wide on both sizes |
| [Sidebar, demo: collapsed tooltip](https://github.com/janhesters/remixcn/blob/144896ccc65df50dbd93f26649851ef63dd3c35e/pairs-states/sidebar-demo-collapsed-playground-hovered.png) | Collapse with the trigger, point at Playground | A "Playground" tooltip 36px right of the section's edge, the section 8px under the header | The same, since this round: the team switcher is a 32px icon, so the section sits 8px under the header |

Round 2's states found two defects in round 1's examples, fixed since: Sheet's bottom edge filled the whole window, since the example capped it with a rule the sheet's own bottom rule beat, and the Sidebar demo's project menu was 128px wide.

[`site-dialogs.test.e2e.ts`](../../../test/site-dialogs.test.e2e.ts) drives the new examples on the static build: Drawer's demo confirms the picked time in a toast and gives focus back, opens from the bottom on a phone, stacks four nested drawers and closes them from the front with Escape, the toast shows at the top center, Sheet's Side example opens on each edge, top and bottom at half the window, Dialog's and Sheet's RTL forms lay out right to left, and Sidebar's demo opens its 224px team menu and collapses to icons inside its preview, with its team switcher a 32px icon, its first section 8px under the header, and its tooltip.

## Dialog

| shadcn | RemixCN | Result | Observed |
| --- | --- | --- | --- |
| `dialog-demo`, the lead | `DialogWithForm`, the lead | Fixed | "Open Dialog", Edit profile with Name and Username, Cancel and Save changes in a muted footer band, 384px wide, as shadcn's. It edited a customer. The fields sit in a native form, so Save changes submits them. |
| `dialog-close-button`, Custom Close Button | `DialogCustomCloseButton` | Fixed | Share link with a read-only link field and a Close button at the start of the footer, 448px wide, as shadcn's. The link is RemixCN's installation page. |
| `dialog-no-close-button` | `DialogNoCloseButton` | Fixed | Title and description only, as shadcn's. |
| `dialog-sticky-footer` | `DialogWithStickyFooter` | Fixed | Ten paragraphs that scroll under a footer with a Close button. |
| `dialog-scrollable-content` | `DialogScrollableContent` | Fixed | Ten paragraphs that scroll inside the dialog, without a footer. |
| `dialog-rtl` | `DialogRtl` | Fixed | Added: Arabic, right to left, the close button on the left. |
| — | `DialogWithChoices`, `DialogNonModal`, `DialogControlled` | RemixCN only | From earlier RemixCN work; shadcn's page has none of them. |

*Settled since:* [#1543](../dialog.md#nova-comparison) matched the edge, the header and every panel's size, [#1499](https://github.com/janhesters/remixcn/issues/1499) Field's gaps, and [#1585](https://github.com/janhesters/remixcn/issues/1585) the backdrop's curve, so the forms are as tall as shadcn's now and Shared below describes the older look.

Still different:

- **Focus on open** (accessibility, kept): Sticky Footer and Scrollable Content focus their scroll region, which has a name and is a Tab stop, so the keyboard can scroll it. shadcn's region isn't focusable, so its dialog focuses the close button.
- **Tab order** (accessibility, kept): RemixCN's native modal dialog keeps Tab inside it. On shadcn's page, Tab from the last control passes a focus guard and reaches the page's own links.
- **Shared** (#410): Field and Input keep Vega's measures under R-1228: the inputs are 36px tall, where shadcn's are 32px, and each field takes 90px, where shadcn's takes 74px, so the lead and RTL forms are 331px tall, where shadcn's are 305px, and Custom Close Button 6px taller. Since [#1491](../input.md#dialog-after-the-repair), the inputs are 32px and the lead 323px tall; Field's gaps and the panel's 1px border make the rest. Labels and titles have shadcn's size and weight; RemixCN loads no font, so they show in the system's face where Inter isn't installed. Fixed by #232: the dialog's 384px width, 16px padding, 14px radius and muted footer band match shadcn's now.

## Drawer

| shadcn | RemixCN | Result | Observed |
| --- | --- | --- | --- |
| `drawer-demo`, the lead | `DrawerDemo`, the lead | Fixed | Added: Pick a delivery time, five choice cards with "Fastest" on the first, Confirm Delivery Time and Cancel. It opens on the right on a wide window and from the bottom with a swipe handle on a narrow one. Confirm closes it and shows "Delivery time confirmed" with the picked time in a toast, as shadcn's does. It was an invoice to pay. |
| `drawer-sides`, Position | `DrawerSides` | Fixed | One drawer on the left edge, Move Goal, as shadcn's. It showed a drawer on each edge. |
| `drawer-swipe-handle` | `DrawerWithSwipeHandle` | Fixed | One bottom drawer with the handle, as shadcn's. |
| `drawer-nested` | `DrawerNested` | Fixed | Four drawers from the same edge, each one behind shrinking and peeking out. It was three on each edge. |
| `drawer-non-modal` | `DrawerNonModal` | Fixed | Non Modal Drawer on the right, the page usable beside it. |
| `drawer-snap-points` | `DrawerSnapPoints` | Fixed | Snap points at 31rem and the full height, as shadcn's, where it peeked at 20rem with a list of invoices. |
| `drawer-dialog`, Responsive | `DrawerResponsive` | Fixed | Edit Profile with Email and Username: a 425px dialog on a wide window and a drawer on a narrow one. |
| — | `DrawerScrollableContent`, `DrawerCustomSize`, `DrawerWithForm`, `DrawerControlled` | RemixCN only | From earlier RemixCN work. The drawers they replaced stay in the drawer fixture, so their browser tests stay. |

*Settled since:* [#1586](../batches/1586/README.md) gave it shadcn's motion, handle and header gap, and [#1499](https://github.com/janhesters/remixcn/issues/1499) matched Field's gaps in the choice cards. Its header from 768px is open in [#1638](https://github.com/janhesters/remixcn/issues/1638).

Still different:

- **Snap point buttons** (accessibility, kept): Snap points keeps a Peek and a Full height button, so the keyboard reaches both snap points.
- **Radio names** (accessibility, kept): each delivery time is named by its title and described by its line, as Field's choice cards are.
- **The reference's style**: shadcn's Drawer page renders `base-rhea`, whose drawer floats 8px from the window's edges with 24px corners and a shadow. RemixCN follows Nova's drawer under R-1228, as the pinned `style-nova.css` draws it: on the edge, 14px corners on its inner side and a 1px border, the same as shadcn's other pages. The checklist's reference is Nova.
- **Shared** (#410): the choice cards' fields keep Field's Vega measures, and the toast is Toast's 384px, where Sonner's is 356px.

## Sheet

| shadcn | RemixCN | Result | Observed |
| --- | --- | --- | --- |
| `sheet-demo`, the lead | `SheetWithForm`, the lead | Fixed | "Open", Edit profile with Name and Username, Save changes and Close, as shadcn's. It edited a customer. |
| `sheet-side` | `SheetSides` | Fixed | Top, Right, Bottom and Left open Edit profile with ten paragraphs that scroll, Save changes and Cancel, as shadcn's. |
| `sheet-no-close-button` | `SheetNoCloseButton` | Fixed | "Open Sheet", shadcn's title and description, no buttons. It had a button to close it. |
| `sheet-rtl` | `SheetRtl` | Fixed | Added: Arabic, right to left, from the left edge, as shadcn's. |
| — | `SheetLongContent` | RemixCN only | A sheet whose whole panel scrolls. |

Still different:

*Settled since:* [#1506](../sheet.md#nova-comparison) has matched the close button, the header, the backdrop and Side's first focus to Nova, and [#1491](../input.md#nova-comparison) the fields' height, so the first and last points below describe the older look.

- **Focus on open** (accessibility, kept): Side focuses its scroll region, as Dialog's do; shadcn's focuses Save changes.
- **RTL's Save changes** (kept): it submits the form around the sheet. shadcn's is a submit button outside any form, so it does nothing.
- **Shared** (#410): Sheet and Input keep Vega's measures under R-1228: the close button sits 16px from the corner, where Nova's sits 12px, the header leaves room for it, so the description wraps a few words sooner, and the fields are 36px tall, where shadcn's are 32px. Every sheet's box on each edge matches shadcn's at both sizes.

## Sidebar

| shadcn | RemixCN | Result | Observed |
| --- | --- | --- | --- |
| `sidebar-demo`, the lead | `SidebarDemo`, the lead | Fixed | Added: shadcn's demo, ported from the Sidebar 07 block: the team switcher, Platform with its sections, Projects, the account, and a rail. Its trigger collapses it to icons on a wide window, the switcher a 32px icon above the sections, and opens it as a sheet on a narrow one, as shadcn's. Its menus are 224px and 192px wide, as shadcn's. The lead was the documentation example. |
| — | `SidebarDocs`, `SidebarIcons`, `SidebarFloatingRight`, `SidebarInsetLayout`, `SidebarControlled`, `SidebarSettings` | RemixCN only | shadcn's page shows only its demo. |

Still different:

- **The preview** (docs renderer): RemixCN renders the demo live inside its panel, at the panel's width, on every window. shadcn's page shows a 1600px frame scaled down, and a still image on a narrow window. The comparison uses shadcn's view page, as above.
- **Avatar** (kept): the account shows the initials CN, where shadcn's loads a photo.
- **Team menu** (accessibility, kept): the teams show ⌘1 to ⌘3 since [#1507](../sidebar.md#nova-comparison), as shadcn's do. They stay radio items that say which is picked, as in Sidebar 07.
- **Rows**: fixed in [#1507](../sidebar.md#nova-comparison). They sat 4px apart, so Platform and Projects were 12px taller. Now they touch, as Nova's do.
- **Phone, docs preview**: fixed on main by [#334](https://github.com/janhesters/remixcn/pull/334). In the narrow sheet, the team menu now opens below the switcher, as shadcn's.
- **Large rows collapsed to icons**: fixed in this round. See [Rows](#rows).
- **State across reloads** ([#435](https://github.com/janhesters/remixcn/issues/435)): fixed. shadcn's provider writes the `sidebar_state` cookie, `true` or `false` at `path=/` for seven days, and its app reads it on the server. RemixCN's provider now writes the same cookie once a wide change takes effect and restores it when it starts in the browser, so a static page needs no server. `test/sidebar.test.e2e.ts` collapses, reloads, expands and reloads in Chromium, Firefox and WebKit, checking the cookie's value, path and lifetime and the trigger's `aria-expanded`, and `test/blocks.test.e2e.ts` does the same on Sidebar 07, which renders the provider as an installed app does.

## Recorded for their owners

- **The docs renderer** (`apps/docs/app/ui.tsx`): a preview widens its canvas to 32rem when the example holds a field group, also when the group is inside a closed dialog. Dialog's lead and RTL and Sheet's RTL center their trigger in their form, so the trigger stays centered as shadcn's.
- **Radio Group** (`registry/ui/radio-group.tsx`): inside a client entry, a group's `defaultValue` checks its radio in the server's HTML, but hydration drops the check. Drawer's demo controls its group with `value`, as shadcn's demo does, so it isn't affected.
- **Anchor positioning** (`registry/lib/anchor-position.ts`): `isAnchorVisible()` counted the clipping ancestors above a top-layer dialog, so in the docs preview the demo's team menu stayed hidden in Sidebar's narrow sheet. [#332](https://github.com/janhesters/remixcn/issues/332) fixed it with [PR #334](https://github.com/janhesters/remixcn/pull/334), and this round shows the menu there.
