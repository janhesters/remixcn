# Item

A row that shows media, a title, a description and actions about one thing. Items in a group form a list.

- Source: `registry/ui/item.tsx`, which exposes `registry/lib/item-mixins.ts`. Needs `registry/lib/theme.css`, `registry/lib/styles.ts`, `registry/lib/separator-mixins.ts` and `registry/ui/separator.tsx`.
- Examples: `registry/examples/item-example.tsx`. Run them with `bun run display-examples`.
- Upstream: shadcn/ui [`item.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/item.tsx) and its [docs](https://ui.shadcn.com/docs/components/base/item).

## Usage

```tsx
import { button } from '#remixcn/ui/button.tsx'
import { item } from '#remixcn/ui/item.tsx'

<div role="list" aria-label="Customers" mix={item.group()}>
  <div role="listitem" mix={item({ variant: 'outline' })}>
    <div mix={item.content()}>
      <h3 mix={item.title()}>Acme Labs</h3>
      <p mix={item.description()}>3 open invoices</p>
    </div>
    <div mix={item.actions()}><button mix={button({ size: 'sm' })}>Remind</button></div>
  </div>
</div>
```

## API

Each part is a mixin for the element you render. It adds its look and `data-slot`, unless your element names its own slot, and keeps every attribute, role and mixin of yours; a `css()` mixed in after it wins.

| Mixin | On | Notes |
| --- | --- | --- |
| `item(options?)` | A `<div>`, or an `<a>` that is the whole row | `variant`: `'default'`, `'outline'` or `'muted'`. `size`: `'default'`, `'sm'` or `'xs'`, as [Sizes](#sizes) lists. Renders `data-variant` and `data-size` |
| `item.group()` | A `<div>` | Give it `role="list"`, and a name with `aria-label` where it helps, when its items form a list |
| `item.separator(options?)` | An `<hr>` or a `<div>` | A horizontal `separator()`, hidden from assistive technology, since a list holds only list items. `decorative: false` announces it outside a list |
| `item.media(options?)` | A `<div>` | `variant`: `'default'`, `'icon'` or `'image'`, which crops an image to a square that follows the item's size |
| `item.content()` | A `<div>` | Takes the room the row has. On a row too narrow for 8rem, it wraps onto a line of its own. A second content part keeps its own width |
| `item.title()` | A `<div>`, or a heading such as an `<h3>` | A heading joins the document outline |
| `item.description()` | A `<p>` | Links are underlined |
| `item.actions()` | A `<div>` | Buttons or links at the end |
| `item.header()`, `item.footer()` | A `<div>` | Full-width lines above and below the content |

`itemVariantNames` and `itemSizes` list the options.

## Sizes

The measures are those of shadcn's default style, Nova, at the default `--spacing`.

| Size | Padding | Gap | Description | Image | Gap of its group |
| --- | --- | --- | --- | --- | --- |
| `'default'` | 10px 12px | 10px | 14px on 21px | 40px | 16px |
| `'sm'` | 10px 12px | 10px | 14px on 21px | 32px | 10px |
| `'xs'` | 8px 10px, or none in a menu | 8px | 12px on 18px | 24px | 8px |

## Composition

- **Lists.** Write `role="list"` on the group and `role="listitem"` on each item where they form a list; the mixins add no role.
- **Link rows.** Use `item()` on a native `<a>`, so the whole row is one link. In a group, wrap it in an element with `role="listitem"`, since a link with that role would no longer be a link. The Group of links example shows it.
- **Media.** Give a decorative image `alt=""`; the title says what it is.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `ItemGroup role="list"` and its parts, components | `item.group()` and the other roles, mixins on the elements you render | You write `role="list"` and `role="listitem"`, also on the server |
| `Item` with `render` | `item()` on your own element | |
| `ItemSeparator` on Separator | `item.separator()` on `separator()`, decorative | |
| Variants and sizes | Same names, and Nova's measures | In Nova, `default` and `sm` share their padding and gap |
| `[a]:hover:bg-muted` on a link | The same, inside `@media (hover: hover)`, as Tailwind's `hover:` is | So a tap on a touch screen leaves none behind (#1657) |
| `focus-visible:ring-[3px]`, `outline-none` | The border takes the ring's color too, inside the theme's 2px outline | The outline stays visible in forced colors |
| `line-clamp-1` title, `line-clamp-2` description | Not clamped; long words break | So no text is lost on a narrow screen or with large text. Clamp with your own `css()` where the full text shows elsewhere |
| `ItemContent` `flex-1` | Also a minimum of 8rem | So a narrow row wraps instead of squeezing the text |
| Media `translate-y-0.5 self-start` with a description | Same | |
| `in-data-[slot=dropdown-menu-content]:p-0` for `xs` | Same | |
| Docs: Demo, Variant, Size, Icon, Avatar, Image, Group, Header, Link, Dropdown, RTL | `ItemDemo`, `ItemVariantExample`, `ItemSizeExample`, `ItemIcon`, `ItemAvatar`, `ItemImage`, `ItemGroupWithActions`, `ItemHeaderExample`, `ItemLink`, `ItemDropdown`, `ItemRtl`, in that order | Invented people and drawn images replace the photos. The Dropdown uses RemixCN's Dropdown Menu |

## Accessibility checks

Automated: each mixin on plain elements on the server and in the browser, with the caller's list roles and a link row that keeps its link role; link rows navigate with Enter and show a focus ring also in forced colors; content wraps on a narrow row; title and description text are 4.5:1 or more in both themes with more contrast; the page passes axe-core's WCAG 2.2 A and AA rules and fits 320px with text at 200%. This isn't an accessibility certification.
