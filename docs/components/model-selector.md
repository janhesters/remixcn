# Model Selector

Two menus for a message to an agent: one picks the model it runs, grouped by provider, the other how hard it thinks. Each is a Dropdown Menu of choices on a small Input Group button that shows the current choice. It's an AI Elements pattern, a recipe of RemixCN's Dropdown Menu and Input Group, and installs as `@remixcn/model-selector`.

- Source: `registry/examples/model-selector.tsx`. Needs `registry/ui/dropdown-menu.tsx`, `registry/ui/input-group.tsx`, `registry/lib/icons.tsx`, `registry/lib/styles.ts` and what they need.
- Examples: `ModelSelectorExample` in the same file. Run it with `bun run composer-examples` (http://localhost:4523/), and `bun run capture:composer-examples` writes the screenshots in `docs/images/composer/`.
- Upstream: shadcn/ui's AI Elements [`model-selector.mdx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/model-selector.mdx), its [docs](https://ui.shadcn.com/docs/ai-elements/base/model-selector), and the [`model-selector-demo.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/model-selector-demo.tsx) example.

## Usage

```tsx
import { ModelEffortSelector, ModelSelector } from '#remixcn/components/model-selector.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'

const providers = [
  { name: 'OpenAI', models: [{ id: 'gpt-5', name: 'GPT-5' }, { id: 'gpt-5-mini', name: 'GPT-5 mini' }] },
  { name: 'Anthropic', models: [{ id: 'claude-sonnet-4-5', name: 'Claude Sonnet 4.5' }] },
]

<div mix={inputGroup.addon({ align: 'block-end' })}>
  <ModelSelector providers={providers} name="model" />
  <ModelEffortSelector name="effort" defaultValue="medium" />
  <button type="submit" aria-label="Send" mix={inputGroup.button({ size: 'icon-sm', variant: 'default' })}>
    <ArrowUpIcon />
  </button>
</div>
```

You supply the models and the efforts. With a `name`, each menu adds a hidden input to the form around it, so the choice goes with the message. The menus run inside your client entry, as `ModelSelectorExample` does, or inside Prompt Input. Before that, and without JavaScript, the buttons are disabled: they show the starting choices, which the hidden inputs send, since a choice couldn't reach the form yet. A disabled button doesn't open its menu natively either.

## API

### `ModelSelector`

`providers` lists the models, grouped by provider; the menu labels each group with the provider's name. `label` names the menu and starts the button's name, as in "Model: GPT-5" ("Model" by default, said only to screen readers). `value` with `onValueChange` controls the choice; `defaultValue` starts it, the first model by default. An ID that isn't among the choices shows the first. `name`, `disabled` and `mix`, for the button, work as usual.

### `ModelEffortSelector`

The same props, with `efforts` in place of `providers`: Low, Medium and High (`modelSelectorEfforts`) by default. Its button shows the label and the choice, as in "Effort Medium".

### `ArrowUpIcon`, `modelSelectorEfforts`, `exampleProviders`

The send icon of the example, the default efforts, and the example's providers.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `DropdownMenuTrigger render={<InputGroupButton size="sm" />}` | The button inside `ModelSelector` and `ModelEffortSelector`, with `menu.trigger()` | Outline, as in the demo, and named by its label |
| `DropdownMenuRadioGroup value onValueChange` with `DropdownMenuGroup` and `DropdownMenuLabel` per provider | One `menu.RadioContext` and `menu.radioGroup()` per provider, named by its label with `aria-labelledby`, and a separator between them | Uses only the Dropdown Menu's public parts |
| `DropdownMenuRadioItem closeOnClick` | `menu.radioItem()` | A pick closes the menu and returns focus to the button |
| The model and effort in React state | `value`, `defaultValue`, `onValueChange`, and a hidden input with `name` | The form sends the IDs |
| `ml-auto` on the first trigger | The caller's layout, or `mix` | Prompt Input puts them before the send button |
| AI SDK `model` in the request body | Not ported | Read the hidden inputs from the form |

## Accessibility checks

Automated, in Chromium and Firefox here, and WebKit in CI:

- Each button opens its menu with the keyboard; the arrow keys skip the provider labels; Enter picks, closes the menu and puts focus back on the button, whose name then says the choice.
- The form sends the chosen IDs. Without JavaScript, or while the script loads, each button is disabled, opens no menu, and shows the choice the form sends.
- axe-core finds no WCAG 2.2 A or AA violation, in both themes, with a menu open.
- The page fits 320px without scrolling sideways, also with text at 200%, and the menus swap sides in right-to-left text.

Not checked, so not claimed: screen readers, Safari itself and Windows forced colors. This isn't an accessibility certification.
