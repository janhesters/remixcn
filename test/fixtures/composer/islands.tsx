// Client entries of the Context, Model Selector and Prompt Input fixture
// page: the patterns with Arabic data in right-to-left text, and a Prompt
// Input whose menus a test controls by their hidden inputs.
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { contextMeter, formatTokens } from '#remixcn/components/context.tsx'
import { modelSelector, modelSelectorChoice } from '#remixcn/components/model-selector.tsx'
import type { ModelSelectorChoice, ModelSelectorProvider } from '#remixcn/components/model-selector.tsx'
import { PromptInput } from '#remixcn/components/prompt-input.tsx'
import { ChevronDownIcon } from '#remixcn/lib/icons.tsx'
import { menu, onMenuValueChange } from '#remixcn/ui/dropdown-menu.tsx'
import { hoverCard } from '#remixcn/ui/hover-card.tsx'
import { progress } from '#remixcn/ui/progress.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4) })

const providers: ModelSelectorProvider[] = [
  {
    name: 'أوبن إيه آي',
    models: [
      { id: 'gpt-5', name: 'جي بي تي ٥' },
      { id: 'gpt-5-mini', name: 'جي بي تي ٥ ميني' },
    ],
  },
  { name: 'أنثروبيك', models: [{ id: 'claude-sonnet-4-5', name: 'كلود سونيت ٤٫٥' }] },
]

const usage: [string, number][] = [
  ['المدخلات', 8420],
  ['المخرجات', 1260],
  ['الاستدلال', 980],
]

const efforts: ModelSelectorChoice[] = [
  { id: 'low', name: 'منخفض' },
  { id: 'medium', name: 'متوسط' },
  { id: 'high', name: 'مرتفع' },
]

/** The patterns in Arabic: the menus and the attach and send buttons swap sides. */
export const ComposerRtl = clientEntry(import.meta.url, function ComposerRtl(handle: Handle) {
  let models = providers.flatMap((provider) => provider.models)
  let model = models[0]?.id
  let effort = 'medium'

  return () => {
    let currentModel = modelSelectorChoice(models, model)!
    let currentEffort = modelSelectorChoice(efforts, effort)!

    return (
      <div dir="rtl" lang="ar" mix={stackStyles}>
        <div>
          <hoverCard.Context>
            <button mix={contextMeter.trigger()}>السياق 8٪</button>
            <hoverCard.Portal>
              <div mix={contextMeter.content()}>
                <div mix={contextMeter.header()}>
                  <span mix={contextMeter.title()}>السياق</span>
                  <span mix={contextMeter.used()}>
                    {formatTokens(10_660)} / {formatTokens(128_000)}
                  </span>
                </div>
                <div aria-label="السياق المستخدم" mix={progress({ value: 8 })}>
                  <div mix={progress.indicator()} />
                </div>
                <dl mix={contextMeter.body()}>
                  {usage.map(([name, tokens]) => (
                    <div key={name} mix={contextMeter.row()}>
                      <dt>{name}</dt>
                      <dd>{formatTokens(tokens)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </hoverCard.Portal>
          </hoverCard.Context>
        </div>
        <PromptInput
          placeholder="اطلب من الوكيل تعديل الشيفرة..."
          labels={{
            message: 'الرسالة',
            attach: 'إرفاق ملفات',
            send: 'إرسال',
            remove: (name) => `إزالة ${name}`,
            attached: (count) => `${count} ملفات مرفقة`,
            files: 'الملفات المرفقة',
          }}
          onSubmit={() => false}
        >
          <menu.Context>
            <button mix={modelSelector.trigger()}>
              <span mix={modelSelector.value()}>
                <span mix={modelSelector.label({ hidden: true })}>النموذج: </span>
                {currentModel.name}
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
                <menu.RadioContext key={provider.name} value={currentModel.id}>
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
          </menu.Context>
          <input type="hidden" name="model" value={currentModel.id} />
          <menu.Context>
            <button mix={modelSelector.trigger()}>
              <span mix={modelSelector.value()}>
                <span mix={modelSelector.label()}>الجهد</span> {currentEffort.name}
              </span>
              <ChevronDownIcon data-icon="inline-end" />
            </button>
            <div
              mix={[
                menu.content(),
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
                  <div mix={menu.label()}>الجهد</div>
                  {efforts.map((item) => (
                    <button key={item.id} mix={menu.radioItem({ value: item.id })}>
                      {item.name}
                    </button>
                  ))}
                </div>
              </menu.RadioContext>
            </div>
          </menu.Context>
          <input type="hidden" name="effort" value={currentEffort.id} />
        </PromptInput>
      </div>
    )
  }
})
