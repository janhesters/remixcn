# Breadcrumb

The trail to the current page: mixins for an ordered list of native links, separators, the current page and an ellipsis for collapsed levels, on elements you render.

- Source: `registry/ui/breadcrumb.tsx`. Needs `registry/lib/theme.css` and `registry/lib/styles.ts`.
- Examples: `registry/examples/breadcrumb-example.tsx`. Run them with `bun run display-examples`.
- Upstream: shadcn/ui [`breadcrumb.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/breadcrumb.tsx) and its [docs](https://ui.shadcn.com/docs/components/base/breadcrumb).

## Usage

```tsx
import { breadcrumb } from '#remixcn/ui/breadcrumb.tsx'

<nav aria-label="Breadcrumb">
  <ol mix={breadcrumb()}>
    <li>
      <a href="/" mix={breadcrumb.link()}>Home</a>
    </li>
    <li mix={breadcrumb.separator()} />
    <li>
      <span aria-current="page" mix={breadcrumb.page()}>INV-0042</span>
    </li>
  </ol>
</nav>
```

## API

| Mixin | On | Gives |
| --- | --- | --- |
| `breadcrumb()` | the `<ol>` | A wrapping row, and centers each `<li>` |
| `breadcrumb.link()` | an `<a>`, or a button that opens a menu | The link look: muted, the foreground color on hover |
| `breadcrumb.page()` | a `<span>` | The current page's look, `role="link"` and `aria-disabled="true"`. You add `aria-current="page"` |
| `breadcrumb.separator()` | an `<li>` | `role="presentation"` and `aria-hidden="true"`. Empty, it draws a chevron that points onward, mirrored in right-to-left text; your own children, such as `/`, replace it |
| `breadcrumb.ellipsis()` | a `<span>` around your icon | A 1rem icon, hidden from assistive technology |

Each mixin also renders shadcn's `data-slot`, unless you set your own. You render the `<nav>` and name it.

## Composition

- **Collapsed levels.** Put `breadcrumb.ellipsis()` in a button named for what it does, such as "Show 2 hidden levels". The Collapsed example shows the levels in place and moves focus to the first one. Its button is 24px in a row of 20px: a negative margin lets its edges reach into the gaps around it, so the row stays as tall as its text. The Dropdown and Demo examples put the levels in a Dropdown Menu instead.
- **Router links.** Links are native, so they work with Remix navigation and without JavaScript. Add your own mixins beside `breadcrumb.link()` in `mix`.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Breadcrumb`, `BreadcrumbItem` | Your `<nav aria-label>` and `<li>` | |
| `BreadcrumbList` | `breadcrumb()` | |
| `BreadcrumbLink` with `render` | `breadcrumb.link()` on any element | |
| `BreadcrumbPage` | `breadcrumb.page()` | `aria-current` is yours |
| `BreadcrumbSeparator` with a chevron and `cn-rtl-flip` | `breadcrumb.separator()`, whose chevron `indicator()` draws | No icon child |
| `BreadcrumbEllipsis` with a hidden "More" | `breadcrumb.ellipsis()` around your dots | shadcn's "More" sits inside `aria-hidden`, so no one hears it. RemixCN leaves it out and asks the control around the dots for a name |
| Nova's `gap-1.5` list and `gap-1` item, a color-only hover | Same | |
| Docs: Demo, Basic, Custom separator, Dropdown, Collapsed, Link component, RTL | `BreadcrumbDemo`, `BreadcrumbBasic`, `BreadcrumbCustomSeparator`, `BreadcrumbDropdown`, `BreadcrumbCollapsed`, `BreadcrumbWithLinkVariants`, `BreadcrumbRtl` | Collapsed keeps a 24px button that shows the hidden level in place, so it works without a menu, in shadcn's 20px row (#1544) |

## Accessibility checks

Automated: each mixin on a plain element, with and without hydration; native links with their href that a click follows; the current page marked; separators and dots hidden; the collapsed levels open with Enter, or a click at the edge of their 24px button, and focus moves to the first one; link text is 4.5:1 or more in both themes with more contrast; links show a focus ring also in forced colors; chevrons point onward in both directions, also without JavaScript. Screen readers weren't run. This isn't an accessibility certification.
