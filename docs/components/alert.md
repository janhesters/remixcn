# Alert

A callout for a message, with an optional icon, title, description and action. Its parts are look mixins on the elements you render, so you pick the heading and the live role.

- Source: `registry/ui/alert.tsx`, which exposes `registry/lib/alert-mixins.ts`. Needs `registry/lib/theme.css`.
- Examples: `registry/examples/alert-example.tsx`. Run them with `bun run display-examples`.
- Upstream: shadcn/ui [`alert.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/alert.tsx) and its [docs](https://ui.shadcn.com/docs/components/base/alert).

## Usage

```tsx
import { alert } from '#remixcn/ui/alert.tsx'
import { button } from '#remixcn/ui/button.tsx'

<div role="alert" mix={alert({ variant: 'destructive' })}>
  <CircleAlertIcon />
  <h5 mix={alert.title()}>Payment failed</h5>
  <p mix={alert.description()}>The card ending in 4242 was declined.</p>
  <div mix={alert.action()}>
    <button mix={button({ variant: 'destructive', size: 'xs' })}>Retry</button>
  </div>
</div>
```

## API

`alert` and its roles are mixins: put each in the `mix` of an element you render. They set the part's `data-slot` and styles, and nothing else, so every attribute you write stays.

| Mixin | Put it on | What it does |
| --- | --- | --- |
| `alert({ variant })` | The callout, such as a `<div>` or `<section>` | A grid with an icon column when it starts with an icon, and an action column when it has an action. `variant`: `'default'`, neutral, or `'destructive'`, red for an error. It sets `data-slot="alert"` and `data-variant` |
| `alert.title()` | A heading, such as an `<h5>`, or a `<div>` | Medium weight in the alert's text size, without the heading's own margins |
| `alert.description()` | A `<p>` or a `<div>` | The message, muted. Paragraphs inside get space between them, and links are underlined |
| `alert.action()` | A `<div>` around a button or link | Sits in the end corner, 0.5rem from the alert's edges, with 4.5rem kept free for it. A wider one takes room from the text, so the text never runs under it. In an alert narrower than about 16rem, it moves under the text |

## Composition

- **Heading.** Pick the element that fits the page's outline, such as an `<h2>` under the page title, or a `<div>` for a callout that shouldn't join it.
- **Urgency.** `alert()` sets no live role. Write `role="alert"` for a message that must interrupt, such as a failed payment, `role="status"` for one that can wait, and none for content that is there when the page loads. For a message that appears or changes later, render the live element before the change and change its text: a live region that appears together with its text may not be announced. The Live status example shows it.
- **Icon.** Put an icon first. It takes a column of its own and the alert's text color. RemixCN icons hide themselves from assistive technology, so the text carries the meaning.
- **Colors.** Pass a `css()` with `mix`, after `alert()`, or set `--card`, `--card-foreground` and `--destructive` on an ancestor.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Alert`, a `<div>` with `role="alert"` | `alert()` on the element you render | shadcn interrupts screen readers for every alert. RemixCN sets no role: you write `role="alert"`, `role="status"` or none for the message's urgency |
| `variant`: default, destructive | `alert({ variant })` | |
| `AlertTitle`, `AlertDescription`, as `<div>` | `alert.title()`, `alert.description()` on the element you pick | A heading or a paragraph keeps the part's look, without its own margins |
| `AlertAction`, absolute in the end corner with `pr-18` on the alert | `alert.action()`, a grid column at the end that reaches into the same 4.5rem | The same place and text width for an action up to 3.625rem wide. shadcn's fixed padding lets a wider one cover the text; here the column grows with it. A container query moves it under the text in a narrow alert |
| `*:[svg]` icon column, `translate-y-0.5` | Same, in the alert's own rule | |
| `[&_a]:underline` | Same | |
| Destructive description `text-destructive/90` | The same, and `--destructive` mixed with 15% `--foreground` with more contrast | Keeps 4.5:1 or more there |
| `text-balance md:text-pretty` | Same | |
| Docs: the lead demo, Basic, Destructive, Action, Custom Colors, RTL | `AlertDemo`, `AlertBasic`, `AlertDestructive`, `AlertWithActions`, `AlertCustomColors`, `AlertRtl` | shadcn's text, icons, amber colors and 28rem width, in its order (#235). Action keeps its earlier heading, With actions, so its published link still lands |
| Example: With Icons | `AlertWithIcons` | Long text that wraps, and links in the title and description |
| — | `AlertLiveStatus` | A polite status that stays rendered while its text changes |

## Accessibility checks

Automated (`bun run test`, `test:browser`, `test:e2e`):

- `alert()` and its roles set their slots and styles on the element the caller renders, keep its role and attributes, follow a new variant, and leave the element plain once they're removed. The examples keep their roles: none for a default callout, `role="alert"` for the destructive ones, and `role="status"` for the Live status.
- A polite status keeps its element while its text changes, from a click or Enter.
- Title, description and alert-colored text are 4.5:1 or more in both themes with more contrast.
- The action sits where shadcn's does, in both directions, keeps clear of the text at any width, and moves under it in a narrow alert. Long words break.
- The page passes axe-core's WCAG 2.2 A and AA rules, fits 320px with text at 200%, and mirrors in right-to-left text.

Not checked, so not claimed: screen readers weren't run, so whether each one announces a live region as intended is untested. Forced colors were emulated in Chromium and Firefox only. This isn't an accessibility certification.
