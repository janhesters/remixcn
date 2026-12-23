# Typography

Styles for long-form text: headings, paragraphs, quotes, lists, inline code, links and tables, through one `typography()` mixin on the element that holds them. It's a recipe: copy it, mix `typography()` into an `article` or another container, and write native elements inside it.

- Source: `registry/examples/typography.tsx`, which delegates to `registry/lib/typography-mixin.ts`. Needs `registry/lib/theme.css`.
- Run it with `bun run display-examples`.
- Upstream: shadcn/ui's [Typography docs](https://ui.shadcn.com/docs/components/base/typography), which style native elements with utility classes.

## Usage

```tsx
// npx shadcn@latest add @remixcn/typography installs it in your components directory.
import { typography } from './typography.tsx'

<article mix={typography()}>
  <h2>Payment terms</h2>
  <p>Invoices are due in 14 days.</p>
</article>
```

## API

`typography()` takes no options. It styles the `h1`, `h2`, `h3`, `h4`, `p`, `a`, `blockquote`, `ul`, `ol`, `li`, `small`, inline `code`, `table`, `caption`, `tr`, `th` and `td` elements inside the element you mix it into, and a `role="region"` that holds a wide table. It sets `data-slot="typography"` on that element unless you set your own. The file also exports its examples: `TypographyDemo`, `TypographyHeadings`, `TypographyText`, `TypographyTable` and `TypographyRtl`, the demo in Arabic, right to left.

- `data-variant="lead"`, `"large"` or `"muted"` on an element inside, usually a `p`, gives it shadcn's lead, large or muted text. A lead stays a paragraph, so it keeps a paragraph's space above it.
- Nothing outside the element changes, so the recipe never restyles the rest of your app.
- An element with `data-slot`, as every RemixCN part has, and everything inside it keep their own styles, so a Card or a Code Block in the text looks as it does anywhere else. A `pre`'s code keeps its own look too.
- All the styles are one `css()` rule, so they resolve by specificity inside it, never by which rule a page renders first. A `css()` you mix into one element of the text first renders after the scope's, so it wins; for a rule that wins for sure, use `@layer app` or a token.
- Headings keep a scroll margin, so a sticky header doesn't cover them after a link jumps to them.
- Inline code has 4px corners at any `--radius`, as shadcn's `rounded` has, unless your app sets `--radius-sm`.
- A table sits in a region that scrolls sideways on a narrow screen. Give the region `role="region"`, `tabindex="0"` and a name, such as its caption or an `aria-label`, so a keyboard can scroll it. Column headers use `scope="col"`, and `data-align="end"` aligns numbers.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| h1, h2, h3, h4, p, blockquote, table, list, inline code, small | The native elements inside `typography()` | Same sizes and weights, with logical margins and borders. Ordered lists take decimal numbers |
| lead, large, muted | `data-variant="lead"`, `"large"` and `"muted"` inside `typography()` | |
| `[&[align=center]]` on cells | `data-align` | |
| Table wrapper `overflow-y-auto` | A named, focusable region that scrolls sideways | |
| The demo article and the examples | `TypographyDemo`, `TypographyHeadings`, `TypographyText` and `TypographyTable` | shadcn's text, with the page leading with the demo as the retired Base UI page did. The demo shows the elements in one article; `TypographyHeadings` gathers the h1 to h4 examples in one scope, in order, `TypographyText` the lead, large, small, muted and inline code examples in one scope, and `TypographyTable` the table. Inline code shows `remix/component` in place of a Radix package. The table's region is named with `aria-label`, so it shows no caption, as upstream's |
| The RTL example | `TypographyRtl` | shadcn's Arabic text, with the same styles: the logical margins and borders move to the right |

## Accessibility checks

Automated: native elements, heading levels in order, column headers, the scrolling region named and focusable, and components inside the scope left as they are. The page passes axe-core's WCAG 2.2 A and AA rules and fits 320px with text at 200%, with the table scrolling in its region. This isn't an accessibility certification.
