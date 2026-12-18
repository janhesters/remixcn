# Suggestion

An AI Elements pattern: a prompt the person sends without typing. Each one is an outline [Button](button.md) with the prompt as its label, in a row above the prompt field that scrolls sideways when they don't fit.

- Source: `registry/examples/suggestion.tsx`, a pattern that installs in your components directory. It exposes `suggestions()`, `suggestion()` and their event from `registry/lib/suggestion-mixins.tsx`. Needs `registry/ui/button.tsx`, `message.tsx`, `bubble.tsx` and `input-group.tsx`, and `registry/lib/icons.tsx` and `styles.ts`. Message, Bubble and Input Group are for the demo.
- Run the examples with `bun run turn-examples` (http://localhost:4524/).
- Upstream: shadcn/ui's [Suggestion page](https://ui.shadcn.com/docs/ai-elements/base/suggestion), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/suggestion.mdx) and its demo in `apps/v4/examples/base/suggestion-demo.tsx`.

## Usage

```tsx
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { onSuggestionSelect, suggestion, suggestions } from '#remixcn/components/suggestion.tsx'
import { button } from '#remixcn/ui/button.tsx'

export const Prompts = clientEntry(import.meta.url, function Prompts(handle: Handle<{ prompts: string[] }>) {
  let sent = ''

  return () => (
    <div>
      <div
        aria-label="Suggestions"
        mix={[
          suggestions(),
          // Send event.suggestion, such as with the AI SDK's sendMessage({ text: event.suggestion }).
          onSuggestionSelect((event) => {
            sent = event.suggestion
            void handle.update()
          }),
        ]}
      >
        {handle.props.prompts.map((prompt) => (
          <button key={prompt} mix={[button({ variant: 'outline', size: 'sm' }), suggestion(prompt)]}>
            {prompt}
          </button>
        ))}
      </div>
      <p role="status">{sent}</p>
    </div>
  )
})
```

You render the row and its buttons inside your client entry, where the row hears every pick. Put the buttons directly in the row.

In a form, a suggestion can send itself without JavaScript: give its button `type="submit"` and the field's name, and the form sends the suggestion as that field.

```tsx
<form action="/chat" method="post">
  <div aria-label="Suggestions" mix={suggestions()}>
    <button
      type="submit"
      name="prompt"
      mix={[button({ variant: 'outline', size: 'sm' }), suggestion('Fix the failing build')]}
    >
      Fix the failing build
    </button>
  </div>
</form>
```

## Scrolling

The row scrolls sideways when the suggestions don't fit, and each label stays on one line. A label wider than the row itself, as with large text on a narrow screen, wraps inside its button, as Button's labels do, so all of it shows. Once it runs in the browser, it fades the end that has more to show, in the text's direction, and marks it with `data-scrollable="start"`, `"end"` or `"start end"`. Each fade is 2.5rem wide, or a fifth of the row when that's less. Focus brings a suggestion all the way into view with its focus ring: the row scrolls sideways, by its own `scrollLeft`, and the page doesn't move, and while a suggestion has keyboard focus the row draws no fade, so a suggestion as wide as the row, as with large text in a narrow window, shows its whole label and ring. A thin scrollbar stays, so a mouse without a sideways wheel can drag it. Forced colors show no fade.

## API

| Mixin | Element | What it does |
| --- | --- | --- |
| `suggestions()` | `<div>` | The row. Name it with `aria-label` or `aria-labelledby`, and it's a `role="group"` |
| `suggestion(text)` | `<button>` | Announces `SuggestionSelectEvent` with `text`, which is also the button's `value`. Add its look with `button()` |
| `onSuggestionSelect(listener)` | the row, or anything around it | Hears the event, whose `suggestion` is the prompt to send |

The button keeps your own attributes, such as `name` and `disabled`, and is `type="button"` unless you set another type. The event bubbles. Cancel it with `event.preventDefault()` to keep a submit suggestion from sending its form, such as when you send it yourself. `scrollableEdges(scrollLeft, range)` returns the row's `data-scrollable` value for a scroll position.

## How it runs

A suggestion stays disabled until your client entry runs in the browser, so server HTML never shows a button that does nothing. A submit suggestion works from the start. `SuggestionDemo` is a client entry without props: picking a suggestion sends it as the message, as typing it would, and the reply comes from a script.

Take `suggestions()` off a row that stays, and it drops `data-scrollable` and stops watching the row's scrolling, size and content. Put it back, and it measures the row again.

## Differences from shadcn

- shadcn's page writes a row of Buttons in place. So do you, with `suggestions()` on the row and `suggestion()` on each button, which adds the event, and the suggestion as the button's value for forms.
- The fade comes from the row's scroll position instead of the `scroll-fade-x` utility, and follows the text's direction.
- The row keeps a thin scrollbar, where shadcn hides it.
- Focus scrolls the row sideways, and only the row, to bring a partly hidden suggestion all the way into view, and the fade lifts while a suggestion has keyboard focus.
- A label wider than the row wraps, where shadcn keeps every label on one line.
- The demo's replies are invented.

## Accessibility

- Each suggestion is a native button named by its text, with `type="button"`, so it never submits a form unless you ask.
- A named row is a group, so screen readers hear its name before the first suggestion.
- The row reserves room for the focus ring, which its scrolling would otherwise clip.
