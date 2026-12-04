# Batch #250: Context Menu, Dropdown Menu, Menubar and Navigation Menu

[#250](https://github.com/janhesters/remixcn/issues/250) compares these four components with shadcn's Base UI reference and ports the reference's examples in its order. Each component's page explains its result:

- [Context Menu](../../context-menu.md)
- [Dropdown Menu](../../dropdown-menu.md)
- [Menubar](../../menubar.md)
- [Navigation Menu](../../navigation-menu.md)

## What's here

- The four components' entries in [`specs.ts`](../../specs.ts) map each reference example to its RemixCN example and list the parts the capture measures at rest. The baseline ran with the mapping of commit `63bba01d`, which named the examples the public site shipped before this batch.
- [`interactions.ts`](interactions.ts) scripts the same steps on both sites for every reference example, in light at 1280×800 and 390×844. The shared capture opens only controls inside a component's root, and these menus open outside it, so this script drives them:
  - a click on the trigger, or a right click in a context menu's area, then where the menu shows, its fade, and its opened parts' computed styles, structure and accessibility tree;
  - Arrow Down twice, a hover on the third item, the first submenu opened under the pointer, Arrow Right into it and Arrow Left back, and where that submenu holds one of its own, such as Invite users > More options, Arrow Right back in, a hover on the inner submenu's trigger, Arrow Right into it and Escape out of it, with where focus goes back;
  - in a menubar, Arrow Right to the next menu and a hover on the third button while a menu is open;
  - Escape, again until the menu closes when the first closed only a submenu, and where focus goes back, the menu opened by key (Enter, or Shift+F10 in a context menu's area), End and Home, Escape again;
  - a radio that isn't checked yet, chosen by pointer, with the checked radios before and after and whether the menu stays open, and then a choice of the first item by pointer;
  - in a navigation menu, a hover that opens a panel, a hover on the next button, the pointer leaving, a click, Escape, Enter and Arrow Down into the panel, and Arrow Right along the list from the first button, which at 390×844 passes the Components button the demo hides there.

  It writes each component's `interactions.json` and interaction screenshot pairs.

## Rerun it

Baseline, against the public sites, with `specs.ts` as commit `63bba01d` left it:

```sh
bun run parity:capture context-menu
node docs/component-parity/batches/250/interactions.ts --evidence docs/component-parity/evidence --phase baseline
```

Fix, against the Pages build of a commit:

```sh
bun run build:site && PORT=4441 bun run preview:site
bun run parity:capture context-menu --remixcn http://localhost:4441 --ref <commit>
node docs/component-parity/batches/250/interactions.ts --evidence docs/component-parity/evidence --phase fix --remixcn http://localhost:4441 --ref <commit>
```

Swap `context-menu` for `dropdown-menu`, `menubar` or `navigation-menu`; `interactions.ts --only menubar` runs only the component it names. Copy each capture's `capture.json`, `summary.md` and `pairs/` into `evidence/<component>/`, or into `evidence/<component>/baseline/` for the baseline. These scripts reach external sites, so no check lane runs them.
