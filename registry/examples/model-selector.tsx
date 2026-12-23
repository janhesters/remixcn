// RemixCN Model Selector: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { ChevronDownIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { modelSelector, modelSelectorChoice } from '#remixcn/lib/model-selector-mixins.ts'
import type { ModelSelectorChoice } from '#remixcn/lib/model-selector-mixins.ts'
import { menu, onMenuValueChange } from '#remixcn/ui/dropdown-menu.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'

export { modelSelector, modelSelectorChoice } from '#remixcn/lib/model-selector-mixins.ts'
export type { ModelSelectorChoice, ModelSelectorLabelOptions } from '#remixcn/lib/model-selector-mixins.ts'

// Two menus for a message to an agent: one picks the model it runs, the
// other how hard it thinks. Each is a Dropdown Menu of choices on a small
// Input Group button that shows the current choice, as you render them:
// modelSelector.trigger() on the button, menu.content() on the menu, and a
// menu.RadioContext with menu.radioGroup(), menu.label() and
// menu.radioItem() per group. You hold each choice, take a new one from
// onMenuValueChange() once its event is over and nobody cancelled it, and
// put it in a hidden input, so the form sends it.
// The menus run in the browser inside your client entry, as
// ModelSelectorExample does. Before that, and without JavaScript, the
// buttons are disabled: they show the starting choices, which the hidden
// inputs send, since no choice could reach the form yet.

export interface ModelSelectorProvider {
  /** The provider's name, which labels its models in the menu, such as OpenAI. */
  name: string
  models: ModelSelectorChoice[]
}

/** Low, Medium and High, the efforts of the shadcn example. */
export const modelSelectorEfforts: ModelSelectorChoice[] = [
  { id: 'low', name: 'Low' },
  { id: 'medium', name: 'Medium' },
  { id: 'high', name: 'High' },
]

/** Points up, for a send button. */
export function ArrowUpIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M12 19.5v-15M5.5 11 12 4.5l6.5 6.5" />
    </Icon>
  )
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

/** The providers and models of the shadcn example. */
export const exampleProviders: ModelSelectorProvider[] = [
  {
    name: 'OpenAI',
    models: [
      { id: 'gpt-5', name: 'GPT-5' },
      { id: 'gpt-5-mini', name: 'GPT-5 mini' },
    ],
  },
  {
    name: 'Anthropic',
    models: [
      { id: 'claude-sonnet-4-5', name: 'Claude Sonnet 4.5' },
      { id: 'claude-haiku-4-5', name: 'Claude Haiku 4.5' },
    ],
  },
]

const formStyles = css({ display: 'grid', gap: space(3), width: '100%', maxWidth: '32rem', marginInline: 'auto' })
const textareaStyles = css({ padding: space(3) })
const toolsStyles = css({
  display: 'flex',
  flex: '1 1 0%',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: space(2),
  // Takes the room between the buttons, and wraps its controls before it gets narrower than 8rem.
  minWidth: 'min(100%, 8rem)',
})
// shadcn's w-48 and w-36, since the menus are wider than their buttons.
const modelMenuStyles = css({ width: space(48) })
const effortMenuStyles = css({ width: space(36) })
const sendStyles = css({ borderRadius: '9999px' })
const statusStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})

export interface ModelSelectorExampleProps {
  /** The model chosen at the start. Defaults to GPT-5. */
  model?: string
  /** The effort chosen at the start. Defaults to Medium. */
  effort?: string
}

/**
 * The shadcn example: a message field with both menus beside the send
 * button. It holds each choice and puts it in a hidden input. Send reads
 * the model and the effort from the form, as a server would, and says what
 * it would have sent. Nothing leaves the page.
 */
export const ModelSelectorExample = clientEntry(
  import.meta.url,
  function ModelSelectorExample(handle: Handle<ModelSelectorExampleProps>) {
    let sent = ''
    let running = false
    let form: HTMLFormElement | undefined
    let model = handle.props.model
    let effort = handle.props.effort ?? 'medium'

    return () => {
      if (!running) {
        handle.queueTask(() => {
          running = true
          void handle.update()
        })
      }

      let models = exampleProviders.flatMap((provider) => provider.models)
      let currentModel = modelSelectorChoice(models, model)!
      let currentEffort = modelSelectorChoice(modelSelectorEfforts, effort)!

      return (
        <form
          aria-label="Message the agent"
          mix={[
            formStyles,
            ref((node) => (form = node)),
            on('submit', (event) => {
              event.preventDefault()
              let data = new FormData(event.currentTarget)
              let text = String(data.get('text') ?? '').trim()
              let model = models.find((item) => item.id === data.get('model'))?.name
              let effort = modelSelectorEfforts.find((item) => item.id === data.get('effort'))?.name
              sent = text ? `Sent “${text}” to ${model} with ${effort} effort.` : 'Write a message first.'
              if (text) form?.reset()
              void handle.update()
            }),
          ]}
        >
          <div mix={inputGroup()}>
            <textarea
              name="text"
              aria-label="Message"
              placeholder="Ask the agent to change your code..."
              mix={[inputGroup.control(), textareaStyles]}
            />
            <div mix={inputGroup.addon({ align: 'block-end' })}>
              <div mix={toolsStyles}>
                <menu.Context>
                  <button mix={modelSelector.trigger()}>
                    <span mix={modelSelector.value()}>
                      <span mix={modelSelector.label({ hidden: true })}>Model: </span>
                      {currentModel.name}
                    </span>
                    <ChevronDownIcon data-icon="inline-end" />
                  </button>
                  <div
                    mix={[
                      menu.content(),
                      modelMenuStyles,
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
                    {exampleProviders.map((provider, index) => [
                      index > 0 ? (
                        <div key={`separator-${provider.name}`} role="separator" mix={menu.separator()} />
                      ) : null,
                      <menu.RadioContext key={provider.name} value={currentModel.id}>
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
                <input type="hidden" name="model" value={currentModel.id} />
                <menu.Context>
                  <button mix={modelSelector.trigger()}>
                    <span mix={modelSelector.value()}>
                      <span mix={modelSelector.label()}>Effort</span> {currentEffort.name}
                    </span>
                    <ChevronDownIcon data-icon="inline-end" />
                  </button>
                  <div
                    mix={[
                      menu.content(),
                      effortMenuStyles,
                      onMenuValueChange((event) => {
                        queueMicrotask(() => {
                          if (event.defaultPrevented) return
                          effort = event.value
                          void handle.update()
                        })
                      }),
                    ]}
                  >
                    <menu.RadioContext value={currentEffort.id}>
                      <div mix={menu.radioGroup()}>
                        <div mix={menu.label()}>Effort</div>
                        {modelSelectorEfforts.map((item) => (
                          <button key={item.id} mix={menu.radioItem({ value: item.id, closeOnClick: true })}>
                            {item.name}
                          </button>
                        ))}
                      </div>
                    </menu.RadioContext>
                  </div>
                </menu.Context>
                <input type="hidden" name="effort" value={currentEffort.id} />
              </div>
              <button
                type="submit"
                aria-label="Send"
                // The form has no server to send to: until the script runs, Send would put the message in the address.
                disabled={!running}
                mix={[inputGroup.button({ size: 'icon-sm', variant: 'default' }), sendStyles]}
              >
                <ArrowUpIcon />
              </button>
            </div>
          </div>
          <p role="status" mix={statusStyles}>
            {sent}
          </p>
        </form>
      )
    }
  },
)
