# Input Group

One box around a native input or textarea and the icons, text, keys and buttons beside it. The box draws the focus ring and the invalid border; the control keeps its own element, events, refs and form value.

- Source: `registry/ui/input-group.tsx`, which passes on the mixins of `registry/lib/input-group-mixins.ts`. Needs `registry/lib/theme.css`, `registry/lib/styles.ts`, Button and Input.
- Examples: `registry/examples/input-group-example.tsx`. Run them with `bun run input-group-examples`.
- Upstream: shadcn/ui [`input-group.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/input-group.tsx) and its [docs](https://ui.shadcn.com/docs/components/base/input-group).

## Usage

```tsx
import { inputGroup } from '#remixcn/ui/input-group.tsx'

<div mix={inputGroup()}>
  <input id="website" name="website" placeholder="acme.example" mix={inputGroup.control()} />
  <div mix={inputGroup.addon()}>
    <span mix={inputGroup.text()}>https://</span>
  </div>
  <div mix={inputGroup.addon({ align: 'inline-end' })}>
    <button type="submit" mix={inputGroup.button()}>Check</button>
  </div>
</div>
```

## API

You render every element; the mixins give it its look and role. Each returns its look's rule first, so a `css()` you mix in after it wins.

| Mixin | On | What it does |
| --- | --- | --- |
| `inputGroup()` | a `<div>` | `role="group"` and `data-slot="input-group"` by default. Draws the border, the background, the focus ring while the control has keyboard focus, and a red border and ring while a part with a `data-slot` has `aria-invalid="true"`. A disabled control dims and fills the whole group; a disabled button in it dims only itself. `data-disabled="true"` dims the addons, and does nothing more once the control is disabled. A press on the group, but not on a link, button, label or other control in it, focuses the control once it runs in your client entry; `preventDefault()` in a click listener on the part you press keeps focus where it is |
| `inputGroup.control()` | an `<input>` or `<textarea>` | [input()](./input.md)'s look without its own border, background and ring, marked `data-slot="input-group-control"`. Every native attribute stays yours. The textarea keeps Textarea's height and doesn't resize by hand |
| `inputGroup.addon({ align })` | a `<div>` | `role="group"`, `data-slot="input-group-addon"` and `data-align`. `align` is `'inline-start'` (the default), `'inline-end'`, `'block-start'` or `'block-end'` |
| `inputGroup.text()` | a `<span>` | The muted text of a prefix, a unit or a count, `data-slot="input-group-text"` |
| `inputGroup.button({ variant, size, focusableWhenDisabled })` | a `<button>` | [button()](./button.md), `'ghost'` and `'xs'` by default, so `type="button"` unless you say otherwise. `size` is `'xs'`, `'sm'`, `'icon-xs'` or `'icon-sm'` |

## Composition

- **Order.** Keyboard focus and screen readers follow the order you write the parts in. `align` moves only the look. Write an addon with buttons after the control when its buttons should come after it in the tab order, as shadcn advises.
- **Errors and descriptions.** Set `aria-invalid` and `aria-describedby` on the control, as on a plain Input. They change with your values without moving focus or replacing the control.
- **Disabled.** Disable the control, or put the group in a disabled fieldset; the whole group dims and fills. The control dims once more inside it, as at shadcn. `data-disabled="true"` on the group dims only the addons while the control stays enabled, such as during a check.
- **Custom controls.** Add `data-slot="input-group-control"` to your own control, such as a native `<select>`, so the group draws its ring and a press on an addon focuses it.
- **Buttons at the end of a line.** In an addon above or below the control, let the text before the buttons grow with `css({ flexGrow: 1 })`, or set `justifyContent: 'flex-end'` on the addon. A margin on a group button can lose to the button's own `margin: 0` (see [Layers and overrides](../../AGENTS.md#layers-and-overrides)).
- **Groups and fields.** In a Button Group, the group joins its neighbors and grows from 8rem. In a Field, it fills a stacked field and shares a row like an Input.
- **Narrow screens.** The group grows with its text. When the addons and an input of 4rem don't fit on one line, the parts wrap inside the box, so the page never scrolls sideways.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `InputGroup`: `div role="group"`, `relative flex w-full min-w-0 items-center`, Nova's `h-8 rounded-lg border transition-colors`, `dark:bg-input/30` | `inputGroup()` on your `<div>`: same tokens and no shadow, with a minimum height of 2rem | Grows with large text, and wraps its parts when a line can't hold them |
| `has-[[data-slot=input-group-control]:focus-visible]:border-ring ring-3` | Border in `--ring` and the theme's 2px outline on the group | The outline stays in forced colors |
| `has-[[data-slot][aria-invalid=true]]:border-destructive` with a ring | Same, with `invalidLook` | |
| `has-disabled:bg-input/50 has-disabled:opacity-50` | `:has()` on the group's own control | shadcn's group also dims and fills for a disabled button in it, which leaves an enabled field's text at half strength. RemixCN's field keeps its full contrast, and only the button dims ([#1492](https://github.com/janhesters/remixcn/issues/1492)) |
| `has-[>[data-align=block-*]]:flex-col h-auto`, `has-[>textarea]:h-auto` | The group stacks its parts; the minimum height covers the rest | |
| `has-[>[data-align=…]]:[&>input]:pl-1.5 / pr-1.5 / pt-3 / pb-3` | The input's own rule reacts to the group's addons | So the group never styles its children |
| `InputGroupAddon`, `align` with `order-first` and `order-last` | `inputGroup.addon()`, `data-align` and `order` | |
| `py-1.5` on every addon | The same padding. An addon beside the control takes it back with a negative block margin | A press reaches as far as shadcn's, 28px around an icon and 36px around an `xs` button, and the group stays 2rem tall though its height isn't fixed |
| `has-[>button]:ml-[-0.3rem]`, `has-[>kbd]:ml-[-0.15rem]` and their ends | A padding smaller by the same amount, in logical properties | The button sits in the same place, and the addon's box never reaches past the group's border when it ends a wrapped line |
| `group-data-[disabled=true]/input-group:opacity-50` | Same, while the control is enabled | shadcn's dims the addons a second time in a group whose control is disabled too, a pairing its pages never show |
| `[&>kbd]:rounded-[calc(var(--radius)-5px)]` | Kbd's own rule, which reacts to the group | |
| Addon `onClick`: focuses the parent's first `input`, unless the press is on a `button` | `inputGroup()` focuses its `data-slot="input-group-control"`, input or textarea, on a press on an addon or the group, unless the press is on a link, button, label or control, or a listener prevented it | Upstream's handler replaced a caller's `onClick`; here both run |
| `InputGroupButton`: Button with `variant="ghost"`, `type="button"`, `data-size`, size classes, but no Button `size` | `inputGroup.button()`: button() with the matching size, plus `text-sm`, `shadow-none` and the group's padding | `sm` is Button's `sm` (2rem) instead of the default height upstream falls back to |
| `rounded-[calc(var(--radius)-3px)]` on `xs` and `icon-xs` | The same radius, unless the app set its own `--radius-sm` | |
| Outline button text from the addon | The same muted text, and `--foreground` with more contrast | The stronger tint there would drop the muted text below 4.5:1 in dark mode |
| `InputGroupText`: `span` | `inputGroup.text()` on your `<span>`, with `data-slot="input-group-text"` | |
| `InputGroupInput`, `InputGroupTextarea`: `rounded-none border-0 bg-transparent shadow-none ring-0`, `flex-1`, `resize-none` | `inputGroup.control()` on your `<input>` or `<textarea>`, with the outline moved to the group and a minimum width of 4rem for the input | |
| `in-data-[slot=combobox-content]` rules | Combobox's own rule | Combobox styles its search box in the popup |
| `[.border-b]:pb-2`, `[.border-t]:pt-2` | Your own `css()` on the addon | Remix has no class names to react to; the code editor example sets its border and padding |
| Docs (#253): the demo, inline-start, inline-end, block-start, block-end, Icon, Text, Button, Kbd, Dropdown, Spinner, Textarea, Custom Input, RTL | `InputGroupDemo`, `InputGroupInlineStart`, `InputGroupInlineEnd`, `InputGroupBlockStart`, `InputGroupBlockEnd`, `InputGroupIcon`, `InputGroupTextAddons`, `InputGroupButtons`, `InputGroupKbd`, `InputGroupDropdown`, `InputGroupSpinner`, `InputGroupCodeEditor`, `InputGroupCustom`, `InputGroupRtl` | In shadcn's order. Button's info button opens a Popover and its star says it's pressed; Dropdown opens Dropdown Menus; Custom Input is a native textarea with `field-sizing` in place of a third-party autosize one. The text before a button takes the free room instead of the button's `ml-auto`, which could lose to Button's own rule |
| Example: Basic | `InputGroupBasic` | RemixCN's own, after shadcn's, as are the rows below |
| Example: With Addons | `InputGroupWithAddons` | |
| Example: With Buttons | `InputGroupWithButtons`, `InputGroupCopyLink` | Copy uses the browser's clipboard and says whether it worked, in place of a toast |
| Example: With Tooltip, Dropdown, Popover | Its Button Group part is `InputGroupInButtonGroup` | `InputGroupCustomControl` shows a native select |
| Example: With Kbd | `InputGroupWithKbd` | |
| Example: In Card | `InputGroupInCard` | A form that sends its fields |
| Example: Textarea | `InputGroupTextareas` | |
| — | `InputGroupSearchForm`, `InputGroupCounter` | A search form with submit and reset buttons, and a live count with an error past the limit |

## Accessibility checks

Automated: one native control per group and no forms of its own, button types, Enter and the buttons submitting and resetting their form, also without JavaScript; a press on an addon focusing its input or textarea and not a press on its buttons; the tab order; description links and focus kept while the value and error change; the focus ring and border on the group, also in forced colors; addons dimmed with a disabled control, group or fieldset; contrast of the control, addons and text in both themes; mirrored addons in right-to-left text; no sideways scrolling at 320px, also with text at 200%; and axe-core's WCAG 2.2 A and AA rules in both schemes, before and after hydration. Axe can't tell that the addons dimmed with a disabled control belong to it, which WCAG 1.4.3 exempts, so the axe test skips only those; the contrast test measures them at full strength. Screen readers weren't run. This isn't an accessibility certification.
