// Client entries of the Context, Model Selector and Prompt Input fixture
// page: the patterns with Arabic data in right-to-left text, and a Prompt
// Input whose menus a test controls by their hidden inputs.
import { clientEntry, css } from 'remix/component'

import { Context } from '#remixcn/components/context.tsx'
import { ModelEffortSelector, ModelSelector } from '#remixcn/components/model-selector.tsx'
import type { ModelSelectorProvider } from '#remixcn/components/model-selector.tsx'
import { PromptInput } from '#remixcn/components/prompt-input.tsx'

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
        <Context
          usedTokens={10_660}
          maxTokens={128_000}
          usage={{ input: 8420, output: 1260, reasoning: 980 }}
          labels={{
            title: 'السياق',
            trigger: (percent) => `السياق ${percent ?? '؟'}٪`,
            progress: 'السياق المستخدم',
            usage: { input: 'المدخلات', output: 'المخرجات', reasoning: 'الاستدلال' },
          }}
        />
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
