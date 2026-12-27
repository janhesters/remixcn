# Button

A `button()` mixin that gives a native `<button>`, a link or any other element you render shadcn's variants and sizes, with Base UI's focusable disabled state.

- Source: `registry/ui/button.tsx`. Needs `registry/lib/theme.css`, `registry/lib/styles.ts`, and `registry/lib/aria.ts`.
- Examples: `registry/examples/button-example.tsx`. Run them with `bun run button-examples`.
- Upstream: shadcn/ui [`button.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/button.tsx), its [docs](https://ui.shadcn.com/docs/components/base/button), and [Base UI Button](https://base-ui.com/react/components/button.md).

## Usage

```tsx
import { button } from '#remixcn/ui/button.tsx'

<button mix={button({ variant: 'outline', size: 'sm' })}>Archive</button>
<a href="/invoices" mix={button({ variant: 'outline' })}>View invoices</a>
<button disabled={saving} mix={button({ focusableWhenDisabled: true })}>Save</button>
```

## API

### `button(options?)`

The mixins for the element you render, after Remix UI's `button()`, written in RemixCN with the look included (R-1667). It returns the look's rule first, as a style helper does, so a `css()` you mix in after it wins. Your own attributes, events, refs and mixins stay as they are.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'outline' \| 'secondary' \| 'ghost' \| 'destructive' \| 'link'` | `'default'` | The look |
| `size` | `'default' \| 'xs' \| 'sm' \| 'lg' \| 'icon' \| 'icon-xs' \| 'icon-sm' \| 'icon-lg'` | `'default'` | Height and padding. The icon sizes are squares for an icon without text |
| `focusableWhenDisabled` | `boolean` | `false` | Keeps a disabled button focusable once it runs in the browser, for a loading state |

It renders `data-slot="button"`, `data-variant` and `data-size`, so an app rule can target one variant. An element that has its own `data-slot`, such as a dialog's trigger, keeps it. On a native `<button>` without a `type`, it renders `type="button"`, so only `submit` and `reset` touch a form. A link gets no `type`.

`disabled` disables the button natively, also in the server's HTML. With `focusableWhenDisabled`, or when you mark it `aria-disabled="true"` yourself, a disabled button stays in the tab order once it runs in the browser: it renders `aria-disabled="true"` instead and cancels its `pointerdown`, `mousedown` and `click` before your handlers run, capturing ones too when `button()` comes before them in `mix`, so a press neither submits, resets nor calls them. Enter, Space and a form's implicit submission activate a native button with a click, so the same guard stops them. Other keys, such as Tab, Escape and the arrow keys, hover and focus still reach your handlers, so a tooltip can say why the button waits. That behavior is `disabledControl()` from `registry/lib/aria.ts`, which `button()` composes.

A mixin is never a client entry: it runs in the browser inside your client entry. So before hydration, and on a page that only renders on the server, a disabled or aria-disabled button is disabled natively. It never submits there, but it leaves the tab order. That's fine on a static page, where nothing changes the disabled state while a button has focus.

A link has no native disabled state, so an ordinary link always navigates. A link you mark `aria-disabled="true"` cancels its clicks once it runs in the browser.

### Also exported

`buttonVariantNames` and `buttonSizes` list the options. `ButtonOptions`, `ButtonVariant` and `ButtonSize` are the types.

## Composition

- **Links.** Use `button()` on a native `<a href>`. It keeps its link role, opens in a new tab with a modifier key, and works without JavaScript.
- **Icons.** Put an icon before or after the label and mark it with `data-icon="inline-start"` or `"inline-end"`, which the RemixCN icons accept. The button then tightens the padding on that side. Mirror an arrow that points onward with `mirrorInRtl` from `styles.ts`, for example `mix={css({ '& svg': mirrorInRtl })}`.
- **Icon only.** Name the action with `aria-label`, such as `aria-label="Delete invoice INV-0042"`. The icons hide themselves from assistive technology.
- **Forms.** Set `type="submit"` with `name` and `value` to tell the server which button sent the form. `formAction`, `formMethod` and `formNoValidate` override the form for that button. `type="reset"` restores the defaults.
- **Loading.** Set `disabled` and pass `focusableWhenDisabled: true` while it works, so focus stays on the button. Base UI suggests naming the button through `aria-labelledby` with the changing label, and a `role="status"` message says when it's done. The Loading example shows it.
- **Disabled.** Say why in text next to the button, and point `aria-describedby` at it.
- **Overrides.** A `css()` you pass with `mix` renders after the button's own rule, so it wins. A token such as `--primary` on an ancestor reaches every button inside. A rule in `@layer app` beats every component rule.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Button` on Base UI's `Button` | `button()` on your native `<button>` | The wrapper is gone (#1180): you render the element |
| Base UI's default `type="button"` | Same default | Base UI's usage guidelines ask for an explicit `type="submit"` too |
| `disabled` | Native `disabled` | |
| `focusableWhenDisabled` | Same option | Base UI sets `aria-disabled` and skips your press and click handlers. RemixCN does so while it runs in the browser: as Remix UI's `button()` does, it cancels `pointerdown`, `mousedown` and `click` in the capture phase, which also stops submit and reset. A button you mark `aria-disabled` behaves the same. Base UI also skips your key handlers; RemixCN leaves keys to them and to the native button, whose Enter and Space send a click the guard cancels. Before hydration, and outside a client entry, both are natively disabled |
| `render` and `nativeButton={false}` | Not ported | `button()` on the element you render replaces them. shadcn's docs advise against rendering links through Button, because Base UI adds `role="button"` |
| `buttonVariants` (cva class names) | `button()`, a mixin | Adds the data attributes, so a link in a Button Group joins its neighbors |
| Variants and sizes in `style-nova.css`, shadcn's default style (#232) | Same names and measures: `rounded-lg`, `h-8` by default, `h-7` with `text-[0.8rem]` for `sm`, no shadow on `outline` | Tailwind classes become theme tokens, such as `h-8` to a minimum height of `calc(var(--spacing) * 8)`, so a long label may wrap. `sm` takes the line height of the text around it, as shadcn's does: `cn` drops `text-sm`, and its line height with it, once `text-[0.8rem]` follows (#1490) |
| `focus-visible:ring-3` | The theme's 2px outline in `--ring` | Stays visible in forced colors. Destructive buttons draw it in `--destructive` |
| `aria-invalid:border-destructive aria-invalid:ring-3` | `invalidState` from `styles.ts` | The same border and 3px ring. Focus adds a destructive outline |
| `disabled:opacity-50 disabled:pointer-events-none` | `disabledState` from `styles.ts` | Dims `aria-disabled` too and shows the default cursor |
| `hover:` colors and Link's underline | The same, inside `@media (hover: hover)`, as Tailwind's `hover:` is | So a tap on a touch screen leaves no hover fill behind (#1633) |
| `active:not-aria-[haspopup]:translate-y-px` | Same, skipped while disabled | |
| `aria-expanded:bg-muted` and friends | Same | For menu and popover triggers. In dark, shadcn's `dark:bg-input/30` wins over it on `outline`, so an open one keeps its resting fill; with more contrast it takes `--muted` there too (#1490) |
| `[&_svg]` sizing, `has-data-[icon=…]` padding | Same | |
| `in-data-[slot=button-group]:rounded-lg` | Same, through an ancestor selector in the button's own rule | |
| `dark:` colors | `light-dark()` | So `data-theme` picks them too, not only the system preference |
| Docs: Size, Default, Outline, Secondary, Ghost, Destructive, Link, Icon, With Icon, Invalid | `ButtonVariantsAndSizes`, `ButtonWithIcons`, `ButtonIconOnly`, `ButtonInvalid` | |
| Docs: Rounded | `ButtonRounded`, `ButtonOverrides` | A caller `css()` instead of the `rounded-full` class |
| Docs: Spinner | `ButtonSpinner`, `ButtonLoading` | `ButtonSpinner` uses Spinner; `ButtonLoading` draws its own ring |
| Docs: As Link | `ButtonLogin`, `ButtonAsLink` | shadcn's example calls `buttonVariants()` without `cn`, so its small link keeps the default size's 10px corners and `text-sm`'s line height. `ButtonLogin` sets both with a `css()` (#1490) |
| Docs: RTL | `ButtonRtl` | |
| Docs: Button Group | See `button-group.md` | |
| Docs: Cursor | The same (#1490) | A button shows the browser's default cursor and a link the pointer. An app that wants the pointer over its buttons writes it in `@layer app`, such as `button:not(:disabled, [aria-disabled="true"]) { cursor: pointer }` |
| — | `ButtonForm`, `ButtonDisabled` | Submit, reset and action buttons, and disabled buttons with a reason |

### Where it looks different from shadcn

- **Destructive text** is shadcn's red. On its own red tint, that is 3.97:1 in light mode and 4.35:1 on hover in dark mode, below 4.5:1, so with more contrast a quarter of `--foreground` mixes in.
- **Long labels wrap** instead of overflowing, but only when the button would be wider than its container. A button never grows past its container, and the text sizes use a minimum height instead of a fixed one.
- **A focused aria-disabled button** draws its ring in `--foreground`, because half opacity would fade the usual ring to about 1.9:1.
- **In forced colors**, an aria-disabled button turns `GrayText`, as a natively disabled one does.

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- A button in a form doesn't submit it; a submit button sends its name and value; `formAction`, `formMethod` and `formNoValidate` reach the server; a reset button resets.
- Enter and Space activate buttons; Enter follows a link; a native disabled button ignores clicks.
- Without JavaScript, forms still submit, and a `focusableWhenDisabled` button is natively disabled.
- Rendered by a server-only page, outside any client entry, `aria-disabled` and `focusableWhenDisabled` buttons stay natively disabled after hydration and don't submit.
- A focused button that turns disabled or aria-disabled keeps its focus and never passes through native `disabled`.
- A loading button keeps focus, cancels repeated clicks, and announces when it's done.
- Every button and link on the example page has a name; icons inside buttons are hidden.
- Text is 4.5:1 or more in every variant, at rest and on hover, in both themes, with more contrast. A focused aria-disabled button's ring is 3:1 or more in both themes.
- Every variant takes its hover look under the mouse. In Chromium with an emulated touch screen, a tap leaves none behind.
- The focus ring shows, also in forced colors.
- Transitions and the loading ring stop for reduced motion.
- The page fits 320px without scrolling sideways, with normal text and at 200%.
- Arrows, padding and joins mirror in right-to-left text.

Not checked, so not claimed:

- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) weren't tested.
- Safari itself wasn't run, only Playwright's WebKit in CI. Forced colors were emulated in Chromium and Firefox, not tested in Windows.
- Touch targets: the `xs` and `icon-xs` sizes are 24px tall, the WCAG 2.2 AA minimum. Use larger sizes for touch-first screens.
- This isn't an accessibility certification.
