// A model menu composed from Model Selector's mixins as a caller writes it,
// for tests of the forms and fields around it, such as Prompt Input's and
// Chat's. It holds its choice and keeps it in a hidden input.
import type { Handle } from 'remix/component'

import { ChevronDownIcon } from '../registry/lib/icons.tsx'
import { modelSelector, modelSelectorChoice } from '../registry/lib/model-selector-mixins.ts'
import type { ModelSelectorProvider } from '../registry/examples/model-selector.tsx'
import { menu, onMenuValueChange } from '../registry/ui/dropdown-menu.tsx'

export interface ModelMenuProps {
  providers: ModelSelectorProvider[]
  /** The hidden input's name. */
  name: string
  /** The model chosen at the start. Defaults to the first. */
  defaultValue?: string
}

export function ModelMenu(handle: Handle<ModelMenuProps>) {
  let model = handle.props.defaultValue

  return () => {
    let { providers, name } = handle.props
    let current = modelSelectorChoice(
      providers.flatMap((provider) => provider.models),
      model,
    )!

    return [
      <menu.Context key="menu">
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
                  <button key={item.id} mix={menu.radioItem({ value: item.id })}>
                    {item.name}
                  </button>
                ))}
              </div>
            </menu.RadioContext>,
          ])}
        </div>
      </menu.Context>,
      <input key="value" type="hidden" name={name} value={current.id} />,
    ]
  }
}
