import * as examples from '../../../../../registry/examples/model-selector.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'model-selector',
  keywords: ['model', 'effort', 'provider', 'menu', 'picker', 'dropdown', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/model-selector installs it in your components directory.
import { ModelEffortSelector, ModelSelector } from '#remixcn/components/model-selector.tsx'

const providers = [
  { name: 'OpenAI', models: [{ id: 'gpt-5', name: 'GPT-5' }, { id: 'gpt-5-mini', name: 'GPT-5 mini' }] },
  { name: 'Anthropic', models: [{ id: 'claude-sonnet-4-5', name: 'Claude Sonnet 4.5' }] },
]

function MessageMenus() {
  return () => (
    <>
      <ModelSelector providers={providers} name="model" />
      <ModelEffortSelector name="effort" defaultValue="medium" />
    </>
  )
}`,
  usageNotes: () => (
    <P>
      Two menus for a message field: the model, grouped by provider, and the effort. They are{' '}
      <A to="docs/components/dropdown-menu/">Dropdown Menus</A> with radio items. With a <Code>name</Code>, each adds a
      hidden input to the form around it, so the choice goes with the message. They run inside your client entry, or
      inside <A to="docs/ai-elements/prompt-input/">Prompt Input</A>.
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
      With <Code>name</Code>, the menu keeps a hidden input with the chosen ID, so a native form or your{' '}
      <Code>FormData</Code> sends it. <Code>value</Code> with <Code>onValueChange</Code> controls the choice.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      Before your entry runs, and without JavaScript, the buttons are disabled: they show the starting choices, which
      the hidden inputs send.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>An ID that isn't among the choices shows the first model.</li>
      <li>
        The efforts are Low, Medium and High by default (<Code>modelSelectorEfforts</Code>); pass <Code>efforts</Code>{' '}
        for your own.
      </li>
    </List>
  ),
  replaces: [['lucide-react', 'The icons RemixCN draws itself, such as `ArrowUpIcon`.']],
  related: ['dropdown-menu', 'prompt-input', 'input-group'],
})
