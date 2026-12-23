// Lets a reader switch a right-to-left example's language, as shadcn's docs
// do (#1517). A bar above the example's preview holds a language picker, and
// a button that opens a note about the translations. The bar belongs to the
// docs, not to the example, which only takes the chosen language as its
// `language` prop, so its source stays what an app copies.
//
// Each example module gets one client entry for these previews, beside the
// one `examplePreviewEntry()` makes. It keeps the language and renders the
// example in its guarded preview, so a switch updates the example in place,
// also one that is a client entry of its own. Until the entry runs, the picker
// is inert, like the example. The note's button opens natively before that.
import { clientEntry, css, Fragment } from 'remix/component'
import type { Handle, RemixNode, SerializableObject } from 'remix/component'

import { CircleAlertIcon } from '../../../../registry/lib/icons.tsx'
import { button } from '../../../../registry/ui/button.tsx'
import { popover } from '../../../../registry/ui/popover.tsx'
import { onSelectChange, select } from '../../../../registry/ui/select.tsx'
import { separator } from '../../../../registry/ui/separator.tsx'
import { GuardedPreview } from './example-guard.tsx'
import type { ExamplePreviewEntryProps } from './example-guard.tsx'
import { languagePreviewExport } from './preview-entry.ts'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

/** The languages a right-to-left example shows, in the picker's order. */
export const exampleLanguages = [
  { value: 'en', label: 'English' },
  { value: 'ar', label: 'Arabic (العربية)' },
  { value: 'he', label: 'Hebrew (עברית)' },
] as const

export type ExampleLanguage = (typeof exampleLanguages)[number]['value']

/** The language an example starts in, as in shadcn's docs and in the example's own source. */
export const defaultLanguage: ExampleLanguage = 'ar'

const note: Array<{ language: ExampleLanguage; text: string }> = [
  {
    language: 'en',
    text: "I used AI to translate the text for demonstration purposes. It's not perfect and may contain errors.",
  },
  {
    language: 'ar',
    text: 'لقد استخدمت الذكاء الاصطناعي لترجمة النص للأغراض التجريبية فقط. قد لا تكون الترجمة دقيقة وقد تحتوي على أخطاء.',
  },
  {
    language: 'he',
    text: 'השתמשתי בבינה מלאכותית כדי לתרגם את הטקסט למטרות הדגמה. זה לא מושלם ויכול להכיל שגיאות.',
  },
]

const styles = {
  bar: css({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space(2),
    boxSizing: 'border-box',
    minHeight: space(16),
    paddingInline: space(4),
    borderBlockEnd: '1px solid var(--border)',
  }),
  picker: css({ minWidth: 0, '@media (scripting: none)': { visibility: 'hidden' } }),
  trigger: css({ width: '9rem', maxWidth: '100%', whiteSpace: 'nowrap' }),
  note: css({ width: '14rem', fontSize: 'var(--text-xs)', lineHeight: 'var(--text-xs--line-height)' }),
  noteText: css({ margin: 0 }),
  // From edge to edge, across the note's padding.
  noteLine: css({ width: 'auto', marginInline: space(-2.5) }),
}

function LanguageBar(handle: Handle<{ language: ExampleLanguage; onChange: (language: ExampleLanguage) => void }>) {
  let ready = false
  handle.queueTask(() => {
    ready = true
    void handle.update()
  })

  return () => {
    let { language, onChange } = handle.props
    return (
      <div data-docs-languages="" mix={styles.bar}>
        <div
          inert={!ready}
          mix={[
            styles.picker,
            onSelectChange(({ value }) => {
              let chosen = exampleLanguages.find((option) => option.value === value)
              if (chosen) onChange(chosen.value)
            }),
          ]}
        >
          <select.Context items={exampleLanguages} value={language}>
            <button
              data-docs-language=""
              aria-label="Example language"
              mix={[select.trigger({ size: 'sm' }), styles.trigger]}
            >
              <span mix={select.value()} />
            </button>
            <select.Portal>
              <div mix={select.content()}>
                <div mix={select.group()}>
                  {exampleLanguages.map((option) => (
                    <div key={option.value} mix={select.item({ value: option.value })}>
                      {option.label}
                    </div>
                  ))}
                </div>
              </div>
            </select.Portal>
          </select.Context>
        </div>
        <popover.Context>
          <button
            data-docs-translation-note=""
            aria-label="About the translations"
            mix={[button({ variant: 'ghost', size: 'icon-sm' }), popover.trigger()]}
          >
            <CircleAlertIcon />
          </button>
          <popover.Portal>
            <div
              data-docs-note=""
              aria-label="About the translations"
              mix={[popover.content({ align: 'end' }), styles.note]}
            >
              {note.map(({ language, text }, index) => (
                <Fragment key={language}>
                  {index > 0 ? <div mix={[separator({ decorative: true }), styles.noteLine]} /> : null}
                  <p lang={language} dir={language === 'en' ? 'ltr' : 'rtl'} mix={styles.noteText}>
                    {text}
                  </p>
                </Fragment>
              ))}
            </div>
          </popover.Portal>
        </popover.Context>
      </div>
    )
  }
}

type TranslatedExample = (handle: Handle<Record<string, unknown>>) => () => RemixNode

const languageEntries = new WeakMap<object, (handle: Handle<ExamplePreviewEntryProps>) => () => RemixNode>()

/**
 * The client entry that renders a right-to-left example of `module` under its
 * language bar, by its export name. One per module, on the server and in the
 * browser alike; `moduleUrl` is the module's own URL, which names the entry.
 */
export function languagePreviewEntry(module: Record<string, unknown>, moduleUrl: string) {
  let entry = languageEntries.get(module)
  if (entry) return entry
  entry = clientEntry(
    `${moduleUrl}#${languagePreviewExport}`,
    function DocsLanguagePreview(handle: Handle<ExamplePreviewEntryProps>) {
      let language = defaultLanguage
      let choose = (next: ExampleLanguage) => {
        language = next
        void handle.update()
      }

      return () => {
        let { example, props = {}, ...options } = handle.props
        let Example = module[example]
        if (typeof Example !== 'function') throw new Error(`${moduleUrl} doesn't export ${example}`)
        let Shown = Example as TranslatedExample
        let shownProps: SerializableObject = { ...props, language }
        return (
          <>
            <LanguageBar language={language} onChange={choose} />
            <GuardedPreview {...options}>
              <Shown {...shownProps} />
            </GuardedPreview>
          </>
        )
      }
    },
  )
  languageEntries.set(module, entry)
  return entry
}
