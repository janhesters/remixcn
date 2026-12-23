import * as examples from '../../../../../registry/examples/model-selector.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

/** A complete client entry, which test/cli.test.ts compiles and renders in a clean app. */
export const usage = `// npx shadcn@latest add @remixcn/model-selector installs it in your components directory.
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
              index > 0 ? <div key={\`separator-\${provider.name}\`} role="separator" mix={menu.separator()} /> : null,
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
})`

export const page = componentPage({
  name: 'model-selector',
  keywords: ['model', 'effort', 'provider', 'menu', 'picker', 'dropdown', 'ai'],
  usage,
  usageNotes: () => (
    <P>
      Menus for a message field, such as the model, grouped by provider, and the effort. Each is a{' '}
      <A to="docs/components/dropdown-menu/">Dropdown Menu</A> of radio items that you render: the{' '}
      <Code>modelSelector</Code> mixins give its button the look of a small Input Group button, and{' '}
      <Code>menu.radioGroup()</Code>, <Code>menu.label()</Code> and <Code>menu.radioItem()</Code> list the choices. You
      hold the choice, take a new one from <Code>onMenuValueChange()</Code>, and keep it in a hidden input, so the form
      sends it with the message. The menus run inside your client entry, or inside{' '}
      <A to="docs/ai-elements/prompt-input/">Prompt Input</A>.
    </P>
  ),
  examples: {
    module: examples,
    only: ['ModelSelectorExample'],
    titles: { ModelSelectorExample: 'In a message field' },
  },
  keyboard: [
    ['Enter, Space, Arrow Down', 'Open the menu on its button.'],
    ['Arrow Up, Arrow Down', 'Move between the choices, past the provider labels.'],
    ['Enter', 'Picks, closes the menu and returns focus to the button.'],
    ['Escape', 'Closes the menu and returns focus to the button.'],
  ],
  accessibility: () => (
    <List>
      <li>
        Each button is named by its label and the choice, such as “Model: GPT-5”, and says the new choice once you pick.
      </li>
      <li>
        Each provider's models are a radio group named by the provider. The menus swap sides in right-to-left text.
      </li>
    </List>
  ),
  forms: () => (
    <P>
      Your hidden input holds the chosen ID, so a native form or your <Code>FormData</Code> sends it. Each pick is a
      bubbling, cancelable <Code>MenuValueChangeEvent</Code> from the chosen item, which{' '}
      <Code>onMenuValueChange()</Code> on the menu hears; cancel it with <Code>preventDefault()</Code>, there or on any
      element around it, to keep the current choice and the menu open. So take the new choice in a microtask, as the
      usage does, once every listener has had its say.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders each button with the starting choice and its menu, which it names as its popover target.{' '}
      <Code>modelSelector.trigger()</Code> keeps the button disabled until your entry runs, and without JavaScript, so
      it shows the choice the hidden input sends and opens no menu whose choices couldn't reach the form.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        <Code>modelSelectorChoice()</Code> gives the first model for an ID that isn't among the choices, as the shadcn
        example does.
      </li>
      <li>
        <Code>modelSelectorEfforts</Code> holds Low, Medium and High, the efforts of the shadcn example, for an effort
        menu such as the example's.
      </li>
      <li>
        A model you mark with <Code>disabled</Code> on its item stays in the list. The keys reach it, and nothing picks
        it.
      </li>
    </List>
  ),
  replaces: [['lucide-react', 'The icons RemixCN draws itself, such as `ArrowUpIcon`.']],
  related: ['dropdown-menu', 'prompt-input', 'input-group'],
})
