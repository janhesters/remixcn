// Client entries of the Context, Model Selector and Prompt Input fixture
// page: the patterns with Arabic data in right-to-left text, and a Prompt
// Input whose menus a test controls by their hidden inputs.
import { clientEntry, css } from 'remix/component'

import { contextMeter, formatTokens } from '#remixcn/components/context.tsx'
import { ModelEffortSelector, ModelSelector } from '#remixcn/components/model-selector.tsx'
import type { ModelSelectorProvider } from '#remixcn/components/model-selector.tsx'
import { PromptInput } from '#remixcn/components/prompt-input.tsx'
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

const efforts = [
  { id: 'low', name: 'منخفض' },
  { id: 'medium', name: 'متوسط' },
  { id: 'high', name: 'مرتفع' },
]

/** The patterns in Arabic: the menus and the attach and send buttons swap sides. */
export const ComposerRtl = clientEntry(import.meta.url, function ComposerRtl() {
  return () => (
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
        <ModelSelector providers={providers} label="النموذج" name="model" />
        <ModelEffortSelector efforts={efforts} label="الجهد" name="effort" defaultValue="medium" />
      </PromptInput>
    </div>
  )
})
