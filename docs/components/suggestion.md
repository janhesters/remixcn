# Suggestion

An AI Elements pattern: a prompt the person sends without typing. Each one is an outline [Button](button.md) with the prompt as its label, in a row above the prompt field that scrolls sideways when they don't fit.

- Source: `registry/examples/suggestion.tsx`, a pattern that installs in your components directory. Needs `registry/ui/button.tsx`, `message.tsx`, `bubble.tsx` and `input-group.tsx`, and `registry/lib/icons.tsx` and `styles.ts`. Message, Bubble and Input Group are for the demo.
- Run the examples with `bun run turn-examples` (http://localhost:4524/).
- Upstream: shadcn/ui's [Suggestion page](https://ui.shadcn.com/docs/ai-elements/base/suggestion), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/suggestion.mdx) and its demo in `apps/v4/examples/base/suggestion-demo.tsx`.

## Usage

Render them inside your client entry, where they can call you back. The label is the message:

```tsx
// npx shadcn@latest add @remixcn/suggestion installs it in your components directory.
import { Suggestion, Suggestions } from './suggestion.tsx'

<Suggestions aria-label="Suggestions">
  {suggestions.map((suggestion) => (
    <Suggestion key={suggestion} suggestion={suggestion} onSelect={(text) => sendMessage({ text })} />
  ))}
</Suggestions>
```

In a form, a suggestion can send itself without JavaScript: give it `type="submit"` and the field's name, and the form sends the suggestion as that field.

```tsx
<form action="/chat" method="post">
  <Suggestions aria-label="Suggestions">
    <Suggestion suggestion="Fix the failing build" type="submit" name="prompt" />
  </Suggestions>
</form>
```

## Scrolling

The row scrolls sideways when the suggestions don't fit, and each label stays on one line. A label wider than the row itself, as with large text on a narrow screen, wraps inside its button, as Button's labels do, so all of it shows. Once it runs in the browser, it fades the end that has more to show, in the text's direction, and marks it with `data-scrollable="start"`, `"end"` or `"start end"`. Each fade is 2.5rem wide, or a fifth of the row when that's less. Focus brings a suggestion all the way into view with its focus ring: the row scrolls sideways, by its own `scrollLeft`, and the page doesn't move, and while a suggestion has keyboard focus the row draws no fade, so a suggestion as wide as the row, as with large text in a narrow window, shows its whole label and ring. A thin scrollbar stays, so a mouse without a sideways wheel can drag it. Forced colors show no fade.

## API

### `Suggestions`

A `div` that takes every `div` prop. Name it with `aria-label` or `aria-labelledby`, and it's a `role="group"`.

### `Suggestion`

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `suggestion` | `string` | required | The prompt: the label unless you pass children, and the button's `value` |
| `onSelect` | `(suggestion: string) => void` | | Called when the person picks it. Call `preventDefault()` in your own click handler to stop it |
| `variant` | Button variant | `'outline'` | |
| `size` | Button size | `'sm'` | |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | `'submit'` sends the suggestion with its form |

It takes every other Button prop, such as `name` and `disabled`. `scrollableEdges(scrollLeft, range)` returns the row's `data-scrollable` value for a scroll position.

## How it runs

A suggestion with a callback stays disabled until it runs in the browser inside your client entry, so server HTML never shows a button that does nothing. A submit suggestion works from the start. `SuggestionDemo` is a client entry without props: picking a suggestion sends it as the message, as typing it would, and the reply comes from a script.

## Differences from shadcn

- shadcn's page writes a row of Buttons in place. RemixCN ships them as `Suggestions` and `Suggestion`, with AI SDK Elements' callback as `onSelect`, and the suggestion as the button's value for forms.
- The fade comes from the row's scroll position instead of the `scroll-fade-x` utility, and follows the text's direction.
- The row keeps a thin scrollbar, where shadcn hides it.
- Focus scrolls the row sideways, and only the row, to bring a partly hidden suggestion all the way into view, and the fade lifts while a suggestion has keyboard focus.
- A label wider than the row wraps, where shadcn keeps every label on one line.
- The demo's replies are invented.

## Accessibility

- Each suggestion is a native button named by its text, with `type="button"`, so it never submits a form unless you ask.
- A named row is a group, so screen readers hear its name before the first suggestion.
- The row reserves room for the focus ring, which its scrolling would otherwise clip.
