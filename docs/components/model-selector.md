# Model Selector

Menus for a message to an agent: one picks the model it runs, grouped by provider, another how hard it thinks. Each is a Dropdown Menu of choices on a small Input Group button that shows the current choice, on the elements you render. It's an AI Elements pattern, a recipe of RemixCN's Dropdown Menu and Input Group, and installs as `@remixcn/model-selector`.

- Source: `registry/examples/model-selector.tsx`, which exposes the mixins of `registry/lib/model-selector-mixins.ts`. Needs `registry/ui/dropdown-menu.tsx`, `registry/ui/input-group.tsx`, `registry/lib/icons.tsx`, `registry/lib/styles.ts` and what they need.
- Examples: `ModelSelectorExample` in the same file. Run it with `bun run composer-examples` (http://localhost:4523/), and `bun run capture:composer-examples` writes the screenshots in `docs/images/composer/`.
- Upstream: shadcn/ui's AI Elements [`model-selector.mdx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/model-selector.mdx), its [docs](https://ui.shadcn.com/docs/ai-elements/base/model-selector), and the [`model-selector-demo.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/model-selector-demo.tsx) example.

## Usage

```tsx
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { modelSelector, modelSelectorChoice } from '#remixcn/components/model-selector.tsx'
import type { ModelSelectorProvider } from '#remixcn/components/model-selector.tsx'
import { ChevronDownIcon } from '#remixcn/lib/icons.tsx'
import { menu, onMenuValueChange } from '#remixcn/ui/dropdown-menu.tsx'

const providers: ModelSelectorProvider[] = [
  { name: 'OpenAI', models: [{ id: 'gpt-5', name: 'GPT-5' }, { id: 'gpt-5-mini', name: 'GPT-5 mini' }] },
  { name: 'Anthropic', models: [{ id: 'claude-sonnet-4-5', name: 'Claude Sonnet 4.5' }] },
]
const models = providers.flatMap((provider) => provider.models)

export const ModelMenu = clientEntry(import.meta.url, function ModelMenu(handle: Handle<{ model?: string }>) {
  let model = handle.props.model

  return () => {
    let current = modelSelectorChoice(models, model)!

    return (
      <>
        <menu.Context>
          <button mix={modelSelector.trigger()}>
            <span mix={modelSelector.value()}>
              <span mix={modelSelector.label({ hidden: true })}>Model: </span>
              {current.name}
            </span>
            <ChevronDownIcon data-icon="inline-end" />
          </button>
          <div
            mix={[
              menu.content(),
              css({ width: '12rem' }),
              onMenuValueChange((event) => {
                // A listener further out can still cancel the change, so take it once the event is over.
                queueMicrotask(() => {
                  if (event.defaultPrevented) return
                  model = event.value
                  void handle.update()
                })
              }),
            ]}
          >
            {providers.map((provider, index) => [
              index > 0 ? <div key={`separator-${provider.name}`} role="separator" mix={menu.separator()} /> : null,
              <menu.RadioContext key={provider.name} value={current.id}>
                <div mix={menu.radioGroup()}>
                  <div mix={menu.label()}>{provider.name}</div>
                  {provider.models.map((item) => (
                    <button key={item.id} mix={menu.radioItem({ value: item.id, closeOnClick: true })}>
                      {item.name}
                    </button>
                  ))}
                </div>
              </menu.RadioContext>,
            ])}
          </div>
        </menu.Context>
        <input type="hidden" name="model" value={current.id} />
      </>
    )
  }
})
```

You render the button, the menu and its choices, as the shadcn example composes them, and hold the choice yourself: `onMenuValueChange()` on the menu hears each pick as a bubbling, cancelable `MenuValueChangeEvent`, and a hidden input keeps the chosen ID, so the form sends it with the message. Any listener around the menu may cancel the change too, so take the new choice in a microtask, once the event is over, and only when `event.defaultPrevented` is false. An effort menu is the same with one radio group, named by a visible `modelSelector.label()` before the choice, as in "Effort Medium". The menus run inside your client entry, as `ModelSelectorExample` does, or inside Prompt Input. Before that, and without JavaScript, `modelSelector.trigger()` keeps each button disabled: it shows the starting choice, which the hidden input sends, since a choice couldn't reach the form yet. A disabled button doesn't open its menu natively either.

## API

### `modelSelector.trigger()`

On the `<button>` inside `menu.Context`: a small outline Input Group button, as in the demo, with `menu.trigger()`, so it opens the menu and names it as its popover target. It stays within its line, and it's disabled until the script runs. `disabled` on the button or on `menu.Context` keeps it disabled after that too.

### `modelSelector.value()` and `modelSelector.label(options?)`

`value()` goes on the button's text, a `<span>` around the label and the choice, which shrinks with the button and wraps between words. `label()` goes on the label inside it: shown muted and at a normal weight, such as "Effort", or with `{ hidden: true }` said only to screen readers, such as "Model: ". The button's name is then its label and the choice, such as "Model: GPT-5".

### `modelSelectorChoice(choices, id)`

The choice an ID names, or the first one for an ID that isn't among them, as in the demo.

### `ModelSelectorChoice`, `ModelSelectorProvider`

A choice's `id`, which the form sends, and `name`, which people read; a provider's `name`, which labels its group, and its `models`.

### `ArrowUpIcon`, `modelSelectorEfforts`, `exampleProviders`

The send icon of the example, the efforts of the demo, Low, Medium and High, and the example's providers.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `DropdownMenuTrigger render={<InputGroupButton size="sm" variant="outline" />}` | `<button mix={modelSelector.trigger()}>` in `menu.Context` | Named by its label and the choice; disabled until the script runs |
| `aria-label={`Model: ${currentModel.name}`}` and the muted Effort label | `modelSelector.label({ hidden: true })` and `modelSelector.label()` in `modelSelector.value()` | The visible label is muted too, and takes the button's color with more contrast, since the muted one misses 4.5:1 on a dark outline button |
| `DropdownMenuContent align="start"` with `w-48` or `w-36` | `menu.content()` with a `css()` width of 12rem or 9rem | Starts at the button's start edge |
| `DropdownMenuRadioGroup value onValueChange` with `DropdownMenuGroup` and `DropdownMenuLabel` per provider | One `menu.RadioContext` and `menu.radioGroup()` per provider, named by its `menu.label()`, and `menu.separator()` between them | Uses only the Dropdown Menu's public parts |
| `DropdownMenuRadioItem closeOnClick` | `menu.radioItem({ closeOnClick: true })` | A pick closes the menu and returns focus to the button |
| The model and effort in React state | Your state, `onMenuValueChange()`, and a hidden input | The form sends the IDs; cancel the event to keep the choice |
| `models.find(...) ?? models[0]` | `modelSelectorChoice()` | An unknown ID shows the first choice |
| `ml-auto` on the first trigger | The caller's layout | Prompt Input puts them before the send button |
| AI SDK `model` in the request body | Not ported | Read the hidden inputs from the form |

## Accessibility checks

Automated, in Chromium and Firefox here, and WebKit in CI:

- Each button opens its menu with the keyboard; the arrow keys pass the provider labels and reach a disabled model, which nothing picks; Enter picks, closes the menu and puts focus back on the button, whose name then says the choice.
- The form sends the chosen IDs. Without JavaScript, or while the script loads, each button is disabled, opens no menu, and shows the choice the form sends.
- axe-core finds no WCAG 2.2 A or AA violation, in both themes, with a menu open.
- The page fits 320px without scrolling sideways, also with text at 200%, and the menus swap sides in right-to-left text.

Not checked, so not claimed: screen readers, Safari itself and Windows forced colors. This isn't an accessibility certification.
