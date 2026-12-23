# Empty

Shows that there is nothing here yet, and what to do about it.

- Source: `registry/ui/empty.tsx`, which exposes `registry/lib/empty-mixins.ts`. Needs `registry/lib/theme.css` and `registry/lib/styles.ts`.
- Examples: `registry/examples/empty-example.tsx`. Run them with `bun run display-examples`.
- Upstream: shadcn/ui [`empty.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/empty.tsx) and its [docs](https://ui.shadcn.com/docs/components/base/empty).

## Usage

```tsx
import { button } from '#remixcn/ui/button.tsx'
import { empty } from '#remixcn/ui/empty.tsx'

<div mix={empty()}>
  <div mix={empty.header()}>
    <div mix={empty.media({ variant: 'icon' })}><InboxIcon /></div>
    <h3 mix={empty.title()}>No invoices yet</h3>
    <p mix={empty.description()}>Create your first invoice.</p>
  </div>
  <div mix={empty.content()}><button mix={button()}>New invoice</button></div>
</div>
```

## API

`empty` and its roles are mixins: put each in the `mix` of an element you render. They set the part's `data-slot` and styles, and nothing else, so every attribute you write stays.

| Mixin | Put it on | Notes |
| --- | --- | --- |
| `empty()` | The region, such as a `<div>` or `<section>` | Centered column. Its border is dashed and 0 wide: give it a width, such as `css({ borderWidth: '1px' })`, to draw it |
| `empty.header()` | A `<div>` or `<header>` | Holds the media, title and description, up to 24rem wide |
| `empty.media({ variant })` | A `<div>` | Sets `data-slot="empty-icon"`, as shadcn does. `variant`: `'default'` holds content as it is; `'icon'` puts an icon on a muted tile |
| `empty.title()` | A heading, such as an `<h3>`, or a `<div>` | Without the heading's own margins |
| `empty.description()` | A `<p>` or a `<div>` | Links are underlined, and take a press from 2px above to 2px below their text |
| `empty.content()` | A `<div>` | The actions, such as buttons or a search field |

## Composition

- **Heading.** Pick the element that fits the page's outline, such as an `<h2>` under the page title.
- **Loading.** For a pending state, put a named Spinner in the media and mark the region `aria-busy="true"`.
- **Backgrounds and borders.** Pass a `css()` with `mix`, after `empty()`, such as a muted background or a border width.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Empty` in Nova: `gap-4 rounded-xl border-dashed p-6` | Same: 1rem gap, 1.5rem padding, the `xl` corner | The dashed border shows once you give it a width |
| `EmptyMedia` icon in Nova: `size-8 rounded-lg`, its icon `size-4` | Same: a 2rem tile, a 1rem icon | |
| `EmptyContent` in Nova: `gap-2.5 text-sm` | Same | |
| `EmptyMedia` variants and `data-slot="empty-icon"` | `empty.media({ variant })` | The tile draws a border in forced colors |
| `Empty`, `EmptyHeader`, `EmptyTitle`, `EmptyDescription`, `EmptyContent`, as `<div>` | `empty()`, `empty.header()`, `empty.title()`, `empty.description()`, `empty.content()` on the elements you render | A heading or a paragraph keeps the part's look, without its own margins. Long words break |
| `text-balance` | Same | |
| Docs: the demo, then Outline, Background, Avatar, Avatar Group, InputGroup, RTL | `EmptyDemo`, `EmptyOutline`, `EmptyBackground`, `EmptyAvatar`, `EmptyAvatarGroup`, `EmptyInputGroup`, `EmptyRtl`, in that order, then RemixCN's own examples | Avatars show their initials instead of remote photos. The search field has a name for assistive technology. Icons are Lucide's |
| Demo: `Learn More`, a small link button | Same size and padding | Its press area reaches 3px past the button above and below |
| Example: In Card | `EmptyLoading` | A pending state in a card |

## Accessibility checks

Automated: every role on the server and on the elements the caller renders, a new media variant and a removed mixin in the browser; title and description are 4.5:1 or more in both themes with more contrast; long titles break; a description's link takes a press just outside its text without a taller line, and Learn More just outside its button; the page fits 320px with text at 200% and passes axe-core's WCAG 2.2 A and AA rules. This isn't an accessibility certification.
