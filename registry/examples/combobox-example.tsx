// RemixCN Combobox examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { ChevronDownIcon, Icon, LoaderIcon, XIcon } from '#remixcn/lib/icons.tsx'
import { moreContrast } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import { card } from '#remixcn/ui/card.tsx'
import { combobox, onComboboxChange, onComboboxInputChange } from '#remixcn/ui/combobox.tsx'
import type { ComboboxInputChangeEvent } from '#remixcn/ui/combobox.tsx'
import { dialog } from '#remixcn/ui/dialog.tsx'
import { field, FieldError } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'
import { item } from '#remixcn/ui/item.tsx'
import { select } from '#remixcn/ui/select.tsx'

// Each example is a client entry, so its combobox runs in the browser. Until
// then, and without JavaScript, the native select it renders is the control.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  justifyItems: 'start',
  gap: space(4),
  width: '100%',
})
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })
const fieldWidth = css({ width: 'min(100%, 16rem)' })
const chipsWidth = css({ width: '100%', maxWidth: '20rem' })
// shadcn's w-60 list is wider than its input, so it keeps 15rem, where the group's width would set the least.
const addonListWidth = css({ width: '15rem', minWidth: 'min(15rem, var(--available-width, 100vw))' })
const rtlStyles = css({ width: '100%', maxWidth: '20rem', marginInline: 'auto' })
const sideStyles = css({ width: 'min(100%, 8rem)', '& input': { textTransform: 'capitalize' } })
const otherWidth = css({ width: 'min(100%, 13rem)' })
const fakeTriggerStyles = css({
  width: 'min(100%, 13rem)',
  justifyContent: 'space-between',
  fontWeight: 400,
  color: 'var(--muted-foreground)',
})
// shadcn renders the Popup's trigger as an outline Button, so it takes the outline Button's measures and colors.
const triggerStyles = css({
  width: 'min(100%, 16rem)',
  minHeight: 'calc(var(--spacing) * 8)',
  paddingBlock: 0,
  paddingInline: 'calc(var(--spacing) * 2.5)',
  justifyContent: 'space-between',
  fontWeight: 400,
  borderColor: 'light-dark(var(--border), var(--input))',
  backgroundColor: 'light-dark(var(--background), color-mix(in oklab, var(--input) 30%, transparent))',
  boxShadow: 'none',
  '&:hover:not(:disabled)': {
    backgroundColor: 'light-dark(var(--muted), color-mix(in oklab, var(--input) 50%, transparent))',
    color: 'var(--foreground)',
  },
  '&[aria-expanded="true"]': {
    backgroundColor: 'light-dark(var(--muted), color-mix(in oklab, var(--input) 30%, transparent))',
    color: 'var(--foreground)',
    ...moreContrast({ backgroundColor: 'var(--muted)' }),
  },
  '&:focus-visible': { borderColor: 'light-dark(var(--ring), var(--input))' },
})
const statusStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})
const asyncStatusStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: space(2),
  paddingInline: space(2),
  paddingBlock: space(1.5),
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '& svg': { width: '1rem', height: '1rem' },
  '&:empty': { display: 'none' },
})
const customItemStyles = css({ width: '100%', padding: 0 })
const personStyles = css({ display: 'grid', gap: '0.125rem', minWidth: 0 })
const emailStyles = css({ color: 'var(--muted-foreground)', fontSize: 'var(--text-xs)' })

const frameworks = ['Next.js', 'SvelteKit', 'Nuxt.js', 'Remix', 'Astro']

const timezones = [
  {
    value: 'Americas',
    items: [
      '(GMT-5) New York',
      '(GMT-8) Los Angeles',
      '(GMT-6) Chicago',
      '(GMT-5) Toronto',
      '(GMT-8) Vancouver',
      '(GMT-3) São Paulo',
    ],
  },
  {
    value: 'Europe',
    items: ['(GMT+0) London', '(GMT+1) Paris', '(GMT+1) Berlin', '(GMT+1) Rome', '(GMT+1) Madrid', '(GMT+1) Amsterdam'],
  },
  {
    value: 'Asia/Pacific',
    items: [
      '(GMT+9) Tokyo',
      '(GMT+8) Shanghai',
      '(GMT+8) Singapore',
      '(GMT+4) Dubai',
      '(GMT+11) Sydney',
      '(GMT+9) Seoul',
    ],
  },
]

function GlobeIcon() {
  return () => (
    <Icon>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </Icon>
  )
}

const countries = [
  { code: '', value: '', label: 'Select country', continent: '' },
  { code: 'ar', value: 'argentina', label: 'Argentina', continent: 'South America' },
  { code: 'au', value: 'australia', label: 'Australia', continent: 'Oceania' },
  { code: 'br', value: 'brazil', label: 'Brazil', continent: 'South America' },
  { code: 'ca', value: 'canada', label: 'Canada', continent: 'North America' },
  { code: 'cn', value: 'china', label: 'China', continent: 'Asia' },
  { code: 'co', value: 'colombia', label: 'Colombia', continent: 'South America' },
  { code: 'eg', value: 'egypt', label: 'Egypt', continent: 'Africa' },
  { code: 'fr', value: 'france', label: 'France', continent: 'Europe' },
  { code: 'de', value: 'germany', label: 'Germany', continent: 'Europe' },
  { code: 'it', value: 'italy', label: 'Italy', continent: 'Europe' },
  { code: 'jp', value: 'japan', label: 'Japan', continent: 'Asia' },
  { code: 'ke', value: 'kenya', label: 'Kenya', continent: 'Africa' },
  { code: 'mx', value: 'mexico', label: 'Mexico', continent: 'North America' },
  { code: 'nz', value: 'new-zealand', label: 'New Zealand', continent: 'Oceania' },
  { code: 'ng', value: 'nigeria', label: 'Nigeria', continent: 'Africa' },
  { code: 'za', value: 'south-africa', label: 'South Africa', continent: 'Africa' },
  { code: 'kr', value: 'south-korea', label: 'South Korea', continent: 'Asia' },
  { code: 'gb', value: 'united-kingdom', label: 'United Kingdom', continent: 'Europe' },
  { code: 'us', value: 'united-states', label: 'United States', continent: 'North America' },
]

const namedCountries = countries.filter((country) => country.code !== '')

/** Chips for the chosen frameworks, and a search after them. The list lines up with the chips. */
function FrameworkChips(
  handle: Handle<{
    label: string
    defaultValue?: string[]
    disabled?: boolean
    invalid?: boolean
    showRemove?: boolean
    id?: string
    describedBy?: string
  }>,
) {
  return () => {
    let { label, defaultValue, disabled, invalid, showRemove = true, id, describedBy } = handle.props
    return (
      <combobox.Context
        name="frameworks"
        multiple
        autoHighlight
        items={frameworks}
        defaultValue={defaultValue}
        disabled={disabled}
      >
        <div mix={[combobox.chips(), chipsWidth]}>
          <combobox.Values>
            {(values: string[]) => (
              <>
                {values.map((value) => (
                  <span key={value} mix={combobox.chip(value)}>
                    {value}
                    {showRemove ? (
                      <button mix={combobox.chipRemove(value)}>
                        <XIcon />
                      </button>
                    ) : null}
                  </span>
                ))}
                <input
                  id={id}
                  aria-label={id ? undefined : label}
                  aria-invalid={invalid ? 'true' : undefined}
                  aria-describedby={describedBy}
                  placeholder={values.length === 0 ? 'Add framework' : undefined}
                  mix={combobox.input()}
                />
              </>
            )}
          </combobox.Values>
        </div>
        <combobox.Portal>
          <div mix={combobox.content()}>
            <div mix={combobox.empty()}>No items found.</div>
            <div mix={combobox.list()}>
              {frameworks.map((framework) => (
                <div key={framework} mix={combobox.item(framework)}>
                  {framework}
                </div>
              ))}
            </div>
            <div mix={combobox.status()} />
          </div>
        </combobox.Portal>
        <select mix={combobox.hiddenInput()}>
          <combobox.Options />
        </select>
      </combobox.Context>
    )
  }
}

/** A combobox of frameworks: type to filter, then choose. */
export const ComboboxBasic = clientEntry(import.meta.url, function ComboboxBasic() {
  return () => (
    <combobox.Context name="framework" items={frameworks}>
      <div mix={[inputGroup(), combobox.box(), fieldWidth]}>
        <input aria-label="Framework" placeholder="Select a framework" mix={[inputGroup.control(), combobox.input()]} />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <button aria-label="Show suggestions" mix={combobox.toggle()} />
        </div>
      </div>
      <combobox.Portal>
        <div mix={combobox.content()}>
          <div mix={combobox.empty()}>No items found.</div>
          <div mix={combobox.list()}>
            {frameworks.map((framework) => (
              <div key={framework} mix={combobox.item(framework)}>
                {framework}
              </div>
            ))}
          </div>
          <div mix={combobox.status()} />
        </div>
      </combobox.Portal>
      <select mix={combobox.hiddenInput()}>
        <combobox.Options />
      </select>
    </combobox.Context>
  )
})

/** Several frameworks as chips. Backspace removes the last; the arrow keys reach the chips. */
export const ComboboxMultiple = clientEntry(import.meta.url, function ComboboxMultiple() {
  return () => <FrameworkChips label="Frameworks" defaultValue={[frameworks[0]]} />
})

/** A clear button takes the chevron's place while there is a value. */
export const ComboboxWithClear = clientEntry(import.meta.url, function ComboboxWithClear() {
  return () => (
    <combobox.Context items={frameworks} defaultValue={frameworks[0]}>
      <div mix={[inputGroup(), combobox.box(), fieldWidth]}>
        <input
          aria-label="Framework, clearable"
          placeholder="Select a framework"
          mix={[inputGroup.control(), combobox.input()]}
        />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <button aria-label="Clear" mix={combobox.clear()}>
            <XIcon />
          </button>
          <button aria-label="Show suggestions" mix={combobox.toggle()} />
        </div>
      </div>
      <combobox.Portal>
        <div mix={combobox.content()}>
          <div mix={combobox.empty()}>No items found.</div>
          <div mix={combobox.list()}>
            {frameworks.map((framework) => (
              <div key={framework} mix={combobox.item(framework)}>
                {framework}
              </div>
            ))}
          </div>
          <div mix={combobox.status()} />
        </div>
      </combobox.Portal>
      <select mix={combobox.hiddenInput()}>
        <combobox.Options />
      </select>
    </combobox.Context>
  )
})

/** Time zones in groups with a separator between them; a group without a match leaves. */
export const ComboboxWithGroups = clientEntry(import.meta.url, function ComboboxWithGroups() {
  return () => (
    <combobox.Context items={timezones}>
      <div mix={[inputGroup(), combobox.box(), fieldWidth]}>
        <input aria-label="Time zone" placeholder="Select a timezone" mix={[inputGroup.control(), combobox.input()]} />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <button aria-label="Show suggestions" mix={combobox.toggle()} />
        </div>
      </div>
      <combobox.Portal>
        <div mix={combobox.content()}>
          <div mix={combobox.empty()}>No timezones found.</div>
          <div mix={combobox.list()}>
            {timezones.map(({ value, items }, index) => (
              <div key={value} mix={combobox.group()}>
                <div mix={combobox.label()}>{value}</div>
                {items.map((timezone) => (
                  <div key={timezone} mix={combobox.item(timezone)}>
                    {timezone}
                  </div>
                ))}
                {index < timezones.length - 1 ? <div mix={combobox.separator()} /> : null}
              </div>
            ))}
          </div>
          <div mix={combobox.status()} />
        </div>
      </combobox.Portal>
      <select mix={combobox.hiddenInput()}>
        <combobox.Options />
      </select>
    </combobox.Context>
  )
})

/** Items with a title and a description, matched by the country's name. */
export const ComboboxWithCustomItems = clientEntry(import.meta.url, function ComboboxWithCustomItems() {
  return () => (
    <combobox.Context items={namedCountries} itemToStringValue={(country: (typeof countries)[number]) => country.label}>
      <div mix={[inputGroup(), combobox.box(), fieldWidth]}>
        <input
          aria-label="Country, with details"
          placeholder="Search countries..."
          mix={[inputGroup.control(), combobox.input()]}
        />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <button aria-label="Show suggestions" mix={combobox.toggle()} />
        </div>
      </div>
      <combobox.Portal>
        <div mix={combobox.content()}>
          <div mix={combobox.empty()}>No countries found.</div>
          <div mix={combobox.list()}>
            {namedCountries.map((country) => (
              <div key={country.code} mix={combobox.item(country)}>
                <div mix={[item({ size: 'xs' }), customItemStyles]}>
                  <div mix={item.content()}>
                    <div mix={item.title()}>{country.label}</div>
                    <p mix={item.description()}>
                      {country.continent} ({country.code})
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div mix={combobox.status()} />
        </div>
      </combobox.Portal>
      <select mix={combobox.hiddenInput()}>
        <combobox.Options />
      </select>
    </combobox.Context>
  )
})

/** An invalid input: its border and ring take the destructive color. */
export const ComboboxInvalid = clientEntry(import.meta.url, function ComboboxInvalid() {
  return () => (
    <combobox.Context items={frameworks}>
      <div mix={[inputGroup(), combobox.box(), fieldWidth]}>
        <input
          aria-label="Framework, invalid"
          placeholder="Select a framework"
          aria-invalid="true"
          mix={[inputGroup.control(), combobox.input()]}
        />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <button aria-label="Show suggestions" mix={combobox.toggle()} />
        </div>
      </div>
      <combobox.Portal>
        <div mix={combobox.content()}>
          <div mix={combobox.empty()}>No items found.</div>
          <div mix={combobox.list()}>
            {frameworks.map((framework) => (
              <div key={framework} mix={combobox.item(framework)}>
                {framework}
              </div>
            ))}
          </div>
          <div mix={combobox.status()} />
        </div>
      </combobox.Portal>
      <select mix={combobox.hiddenInput()}>
        <combobox.Options />
      </select>
    </combobox.Context>
  )
})

/** A disabled input turns the combobox off. */
export const ComboboxDisabled = clientEntry(import.meta.url, function ComboboxDisabled() {
  return () => (
    <combobox.Context items={frameworks}>
      <div mix={[inputGroup(), combobox.box(), fieldWidth]}>
        <input
          aria-label="Framework, disabled"
          placeholder="Select a framework"
          disabled
          mix={[inputGroup.control(), combobox.input()]}
        />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <button aria-label="Show suggestions" mix={combobox.toggle()} />
        </div>
      </div>
      <combobox.Portal>
        <div mix={combobox.content()}>
          <div mix={combobox.empty()}>No items found.</div>
          <div mix={combobox.list()}>
            {frameworks.map((framework) => (
              <div key={framework} mix={combobox.item(framework)}>
                {framework}
              </div>
            ))}
          </div>
          <div mix={combobox.status()} />
        </div>
      </combobox.Portal>
      <select mix={combobox.hiddenInput()}>
        <combobox.Options />
      </select>
    </combobox.Context>
  )
})

/** The first match lights up as you type, so Enter chooses it. */
export const ComboboxAutoHighlight = clientEntry(import.meta.url, function ComboboxAutoHighlight() {
  return () => (
    <combobox.Context items={frameworks} autoHighlight>
      <div mix={[inputGroup(), combobox.box(), fieldWidth]}>
        <input
          aria-label="Framework, first match highlighted"
          placeholder="Select a framework"
          mix={[inputGroup.control(), combobox.input()]}
        />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <button aria-label="Show suggestions" mix={combobox.toggle()} />
        </div>
      </div>
      <combobox.Portal>
        <div mix={combobox.content()}>
          <div mix={combobox.empty()}>No items found.</div>
          <div mix={combobox.list()}>
            {frameworks.map((framework) => (
              <div key={framework} mix={combobox.item(framework)}>
                {framework}
              </div>
            ))}
          </div>
          <div mix={combobox.status()} />
        </div>
      </combobox.Portal>
      <select mix={combobox.hiddenInput()}>
        <combobox.Options />
      </select>
    </combobox.Context>
  )
})

/**
 * A button that shows the value and opens a popup with the search at its top,
 * as shadcn's "Combobox in Popup". The button is the control, and focus moves
 * to the search while the popup is open.
 */
export const ComboboxInPopup = clientEntry(import.meta.url, function ComboboxInPopup() {
  return () => (
    <combobox.Context name="country" items={countries} defaultValue={countries[0]}>
      <button aria-label="Country" mix={[combobox.trigger(), triggerStyles]}>
        <span mix={combobox.value()} />
      </button>
      <combobox.Portal>
        <div mix={combobox.content()}>
          <div mix={[inputGroup(), combobox.box()]}>
            <input aria-label="Search countries" placeholder="Search" mix={[inputGroup.control(), combobox.input()]} />
          </div>
          <div mix={combobox.empty()}>No items found.</div>
          <div mix={combobox.list()}>
            {countries.map((country) => (
              <div key={country.code} mix={combobox.item(country)}>
                {country.label}
              </div>
            ))}
          </div>
          <div mix={combobox.status()} />
        </div>
      </combobox.Portal>
      <select mix={combobox.hiddenInput()}>
        <combobox.Options />
      </select>
    </combobox.Context>
  )
})

/** An icon before the text, in an inputGroup.addon(). */
export const ComboboxInputAddon = clientEntry(import.meta.url, function ComboboxInputAddon() {
  return () => (
    <combobox.Context items={timezones}>
      <div mix={[inputGroup(), combobox.box(), fieldWidth]}>
        <input
          aria-label="Time zone, with an icon"
          placeholder="Select a timezone"
          mix={[inputGroup.control(), combobox.input()]}
        />
        <div mix={inputGroup.addon()}>
          <GlobeIcon />
        </div>
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <button aria-label="Show suggestions" mix={combobox.toggle()} />
        </div>
      </div>
      {/* shadcn's list lines up with the input and moves 28px back to the group's start. This one lines up with the group. */}
      <combobox.Portal>
        <div mix={[combobox.content(), addonListWidth]}>
          <div mix={combobox.empty()}>No timezones found.</div>
          <div mix={combobox.list()}>
            {timezones.map(({ value, items }) => (
              <div key={value} mix={combobox.group()}>
                <div mix={combobox.label()}>{value}</div>
                {items.map((timezone) => (
                  <div key={timezone} mix={combobox.item(timezone)}>
                    {timezone}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div mix={combobox.status()} />
        </div>
      </combobox.Portal>
      <select mix={combobox.hiddenInput()}>
        <combobox.Options />
      </select>
    </combobox.Context>
  )
})

/** Right-to-left: the chips, the checks and the arrow keys follow the mirrored side. */
export const ComboboxRtl = clientEntry(
  import.meta.url,
  function ComboboxRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let id = `${handle.id}-categories`

    let translations = {
      ar: {
        label: 'الفئات',
        placeholder: 'أضف فئات',
        empty: 'لم يتم العثور على فئات.',
        remove: (label: string) => `إزالة ${label}`,
        results: (count: number) => `عدد النتائج: ${count}`,
        categories: [
          { value: 'technology', label: 'التكنولوجيا' },
          { value: 'design', label: 'التصميم' },
          { value: 'business', label: 'الأعمال' },
          { value: 'marketing', label: 'التسويق' },
          { value: 'education', label: 'التعليم' },
          { value: 'health', label: 'الصحة' },
        ],
      },
      he: {
        label: 'קטגוריות',
        placeholder: 'הוסף קטגוריות',
        empty: 'לא נמצאו קטגוריות.',
        remove: (label: string) => `הסר ${label}`,
        results: (count: number) => `מספר התוצאות: ${count}`,
        categories: [
          { value: 'technology', label: 'טכנולוגיה' },
          { value: 'design', label: 'עיצוב' },
          { value: 'business', label: 'עסקים' },
          { value: 'marketing', label: 'שיווק' },
          { value: 'education', label: 'חינוך' },
          { value: 'health', label: 'בריאות' },
        ],
      },
      en: {
        label: 'Categories',
        placeholder: 'Add categories',
        empty: 'No categories found.',
        remove: (label: string) => `Remove ${label}`,
        results: (count: number) => `${count} ${count === 1 ? 'result' : 'results'}`,
        categories: [
          { value: 'technology', label: 'Technology' },
          { value: 'design', label: 'Design' },
          { value: 'business', label: 'Business' },
          { value: 'marketing', label: 'Marketing' },
          { value: 'education', label: 'Education' },
          { value: 'health', label: 'Health' },
        ],
      },
    }

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]

      return (
        <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={rtlStyles}>
          <div mix={field()}>
            <label for={id} mix={field.label()}>
              {text.label}
            </label>
            <combobox.Context
              key={language}
              name="categories"
              multiple
              autoHighlight
              items={text.categories}
              defaultValue={[text.categories[0]]}
              itemToStringValue={(category: (typeof text.categories)[number]) => category.value}
            >
              <div mix={combobox.chips()}>
                <combobox.Values>
                  {(values: typeof text.categories) => (
                    <>
                      {values.map((value) => (
                        <span key={value.value} mix={combobox.chip(value)}>
                          {value.label}
                          <button aria-label={text.remove(value.label)} mix={combobox.chipRemove(value)}>
                            <XIcon />
                          </button>
                        </span>
                      ))}
                      <input id={id} placeholder={text.placeholder} mix={combobox.input()} />
                    </>
                  )}
                </combobox.Values>
              </div>
              <combobox.Portal>
                <div mix={combobox.content()}>
                  <div mix={combobox.empty()}>{text.empty}</div>
                  <div mix={combobox.list()}>
                    {text.categories.map((category) => (
                      <div key={category.value} mix={combobox.item(category)}>
                        {category.label}
                      </div>
                    ))}
                  </div>
                  <div mix={combobox.status({ label: text.results })} />
                </div>
              </combobox.Portal>
              <select mix={combobox.hiddenInput()}>
                <combobox.Options />
              </select>
            </combobox.Context>
          </div>
        </div>
      )
    }
  },
)

const sides = ['inline-start', 'left', 'top', 'bottom', 'right', 'inline-end'] as const

/** The list beside the input on every side. Inline start and end follow the text direction. */
export const ComboboxSides = clientEntry(import.meta.url, function ComboboxSides() {
  return () => (
    <div mix={rowStyles}>
      {sides.map((side) => (
        <combobox.Context key={side} items={frameworks}>
          <div mix={[inputGroup(), combobox.box(), sideStyles]}>
            <input
              aria-label={`Framework, list on ${side.replace('-', ' ')}`}
              placeholder={side.replace('-', ' ')}
              mix={[inputGroup.control(), combobox.input()]}
            />
            <div mix={inputGroup.addon({ align: 'inline-end' })}>
              <button aria-label="Show suggestions" mix={combobox.toggle()} />
            </div>
          </div>
          <combobox.Portal>
            <div mix={combobox.content({ side })}>
              <div mix={combobox.empty()}>No items found.</div>
              <div mix={combobox.list()}>
                {frameworks.map((framework) => (
                  <div key={framework} mix={combobox.item(framework)}>
                    {framework}
                  </div>
                ))}
              </div>
              <div mix={combobox.status()} />
            </div>
          </combobox.Portal>
          <select mix={combobox.hiddenInput()}>
            <combobox.Options />
          </select>
        </combobox.Context>
      ))}
    </div>
  )
})

const largeList = Array.from({ length: 100 }, (_, index) => `Item ${index + 1}`)

/** A hundred items: the list scrolls, and the highlight stays in view. */
export const ComboboxLargeList = clientEntry(import.meta.url, function ComboboxLargeList() {
  return () => (
    <combobox.Context items={largeList}>
      <div mix={[inputGroup(), combobox.box(), fieldWidth]}>
        <input aria-label="Item" placeholder="Search from 100 items" mix={[inputGroup.control(), combobox.input()]} />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <button aria-label="Show suggestions" mix={combobox.toggle()} />
        </div>
      </div>
      <combobox.Portal>
        <div mix={combobox.content()}>
          <div mix={combobox.empty()}>No items found.</div>
          <div mix={combobox.list()}>
            {largeList.map((item) => (
              <div key={item} mix={combobox.item(item)}>
                {item}
              </div>
            ))}
          </div>
          <div mix={combobox.status()} />
        </div>
      </combobox.Portal>
      <select mix={combobox.hiddenInput()}>
        <combobox.Options />
      </select>
    </combobox.Context>
  )
})

/** A required combobox in a form that works without JavaScript: submit, reset, and the browser's own check. */
export const ComboboxWithForm = clientEntry(import.meta.url, function ComboboxWithForm(handle: Handle) {
  let id = `${handle.id}-framework`
  let formId = `${handle.id}-form`

  return () => (
    <div mix={[card({ size: 'sm' }), css({ width: 'min(100%, 24rem)' })]}>
      <div mix={card.content()}>
        <form id={formId} method="get" action="/echo">
          <div mix={field.group()}>
            <div mix={field()}>
              <label for={id} mix={field.label()}>
                Framework
              </label>
              <combobox.Context name="framework" items={frameworks} required>
                <div mix={[inputGroup(), combobox.box()]}>
                  <input
                    id={id}
                    placeholder="Select a framework"
                    aria-describedby={`${id}-hint`}
                    mix={[inputGroup.control(), combobox.input()]}
                  />
                  <div mix={inputGroup.addon({ align: 'inline-end' })}>
                    <button aria-label="Show suggestions" mix={combobox.toggle()} />
                  </div>
                </div>
                <combobox.Portal>
                  <div mix={combobox.content()}>
                    <div mix={combobox.empty()}>No items found.</div>
                    <div mix={combobox.list()}>
                      {frameworks.map((framework) => (
                        <div key={framework} mix={combobox.item(framework)}>
                          {framework}
                        </div>
                      ))}
                    </div>
                    <div mix={combobox.status()} />
                  </div>
                </combobox.Portal>
                <select mix={combobox.hiddenInput()}>
                  <combobox.Options />
                </select>
              </combobox.Context>
              <p id={`${id}-hint`} mix={field.description()}>
                The form sends the framework you choose, not the text you type.
              </p>
            </div>
          </div>
        </form>
      </div>
      <div mix={[card.footer(), rowStyles]}>
        <button type="submit" form={formId} mix={button()}>
          Submit
        </button>
        <button type="reset" form={formId} mix={button({ variant: 'outline' })}>
          Reset
        </button>
      </div>
    </div>
  )
})

/** A disabled multiple combobox: its chips can't be removed, and it leaves the form. */
export const ComboboxMultipleDisabled = clientEntry(import.meta.url, function ComboboxMultipleDisabled() {
  return () => <FrameworkChips label="Frameworks, disabled" defaultValue={[frameworks[0], frameworks[1]]} disabled />
})

/** Invalid chips, alone and in a Field with its error. */
export const ComboboxMultipleInvalid = clientEntry(import.meta.url, function ComboboxMultipleInvalid(handle: Handle) {
  let id = `${handle.id}-frameworks`

  return () => (
    <div mix={stackStyles}>
      <FrameworkChips label="Frameworks, invalid" defaultValue={[frameworks[0], frameworks[1]]} invalid />
      <div mix={field({ invalid: true })}>
        <label for={id} mix={field.label()}>
          Frameworks
        </label>
        <FrameworkChips
          label="Frameworks"
          id={id}
          describedBy={`${id}-description ${id}-error`}
          defaultValue={[frameworks[0], frameworks[1], frameworks[2]]}
          invalid
        />
        <p id={`${id}-description`} mix={field.description()}>
          Please select at least one framework.
        </p>
        <FieldError id={`${id}-error`} errors={[{ message: 'This field is required.' }]} />
      </div>
    </div>
  )
})

/** Chips without remove buttons: Backspace and the chips' keys still remove them. */
export const ComboboxMultipleNoRemove = clientEntry(import.meta.url, function ComboboxMultipleNoRemove() {
  return () => (
    <FrameworkChips
      label="Frameworks, chips without buttons"
      defaultValue={[frameworks[0], frameworks[1]]}
      showRemove={false}
    />
  )
})

/** A combobox in a dialog: its list opens above the dialog, and Escape closes only the list. */
export const ComboboxInDialog = clientEntry(import.meta.url, function ComboboxInDialog(handle: Handle) {
  let id = `${handle.id}-framework`

  return () => (
    <dialog.Context>
      <button mix={[button({ variant: 'outline' }), dialog.trigger()]}>Open dialog</button>
      <dialog mix={dialog.content()}>
        <div mix={dialog.header()}>
          <h2 mix={dialog.title()}>Select framework</h2>
          <p mix={dialog.description()}>Choose your preferred framework from the list below.</p>
        </div>
        <div mix={field()}>
          <label for={id} mix={field.label()}>
            Framework
          </label>
          <combobox.Context items={frameworks}>
            <div mix={[inputGroup(), combobox.box()]}>
              <input id={id} placeholder="Select a framework" mix={[inputGroup.control(), combobox.input()]} />
              <div mix={inputGroup.addon({ align: 'inline-end' })}>
                <button aria-label="Show suggestions" mix={combobox.toggle()} />
              </div>
            </div>
            <combobox.Portal>
              <div mix={combobox.content()}>
                <div mix={combobox.empty()}>No items found.</div>
                <div mix={combobox.list()}>
                  {frameworks.map((framework) => (
                    <div key={framework} mix={combobox.item(framework)}>
                      {framework}
                    </div>
                  ))}
                </div>
                <div mix={combobox.status()} />
              </div>
            </combobox.Portal>
            <select mix={combobox.hiddenInput()}>
              <combobox.Options />
            </select>
          </combobox.Context>
        </div>
        <div mix={dialog.footer()}>
          <button mix={[button({ variant: 'outline' }), dialog.close()]}>Cancel</button>
          <button mix={[button(), dialog.close()]}>Confirm</button>
        </div>
        <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), dialog.close({ corner: true })]}>
          <XIcon label="Close" />
        </button>
      </dialog>
    </dialog.Context>
  )
})

const otherItems = [
  { label: 'Select a framework', value: null },
  ...frameworks.map((framework) => ({ label: framework, value: framework.toLowerCase() })),
]

/** A combobox beside a Select, a button, an Input and an input group of the same height. */
export const ComboboxWithOtherInputs = clientEntry(import.meta.url, function ComboboxWithOtherInputs() {
  return () => (
    <div mix={rowStyles}>
      <combobox.Context items={frameworks}>
        <div mix={[inputGroup(), combobox.box(), otherWidth]}>
          <input
            aria-label="Framework, combobox"
            placeholder="Select a framework"
            mix={[inputGroup.control(), combobox.input()]}
          />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <button aria-label="Show suggestions" mix={combobox.toggle()} />
          </div>
        </div>
        <combobox.Portal>
          <div mix={combobox.content()}>
            <div mix={combobox.empty()}>No items found.</div>
            <div mix={combobox.list()}>
              {frameworks.map((framework) => (
                <div key={framework} mix={combobox.item(framework)}>
                  {framework}
                </div>
              ))}
            </div>
            <div mix={combobox.status()} />
          </div>
        </combobox.Portal>
        <select mix={combobox.hiddenInput()}>
          <combobox.Options />
        </select>
      </combobox.Context>
      <select.Context>
        <button aria-label="Framework, select" mix={[select.trigger(), otherWidth]}>
          <span mix={select.value()} />
        </button>
        <select.Portal>
          <div mix={select.content()}>
            <div mix={select.scrollButton({ direction: 'up' })} />
            <div mix={select.group()}>
              {otherItems.map((item) => (
                <div key={item.label} mix={select.item({ value: item.value })}>
                  {item.label}
                </div>
              ))}
            </div>
            <div mix={select.scrollButton({ direction: 'down' })} />
          </div>
        </select.Portal>
        <select mix={select.hiddenInput()}>
          <select.Options />
        </select>
      </select.Context>
      <button mix={[button({ variant: 'outline' }), fakeTriggerStyles]}>
        Select a framework
        <ChevronDownIcon />
      </button>
      <input aria-label="Framework, input" placeholder="Select a framework" mix={[input(), otherWidth]} />
      <div mix={[inputGroup(), otherWidth]}>
        <input aria-label="Framework, input group" placeholder="Select a framework" mix={inputGroup.control()} />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <ChevronDownIcon />
        </div>
      </div>
    </div>
  )
})

const unavailable = ['Nuxt.js', 'Remix']

/** Nuxt.js and Remix show, but can't be chosen. */
export const ComboboxDisabledItems = clientEntry(import.meta.url, function ComboboxDisabledItems() {
  return () => (
    <combobox.Context items={frameworks}>
      <div mix={[inputGroup(), combobox.box(), fieldWidth]}>
        <input
          aria-label="Framework, some disabled"
          placeholder="Select a framework"
          mix={[inputGroup.control(), combobox.input()]}
        />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <button aria-label="Show suggestions" mix={combobox.toggle()} />
        </div>
      </div>
      <combobox.Portal>
        <div mix={combobox.content()}>
          <div mix={combobox.empty()}>No items found.</div>
          <div mix={combobox.list()}>
            {frameworks.map((framework) => (
              <div key={framework} mix={combobox.item(framework, { disabled: unavailable.includes(framework) })}>
                {framework}
              </div>
            ))}
          </div>
          <div mix={combobox.status()} />
        </div>
      </combobox.Portal>
      <select mix={combobox.hiddenInput()}>
        <combobox.Options />
      </select>
    </combobox.Context>
  )
})

/** A combobox you control: the status follows the value, and a button clears it. */
export const ComboboxControlled = clientEntry(import.meta.url, function ComboboxControlled(handle: Handle) {
  let value: string | null = 'Remix'
  let set = (next: string | null) => {
    value = next
    void handle.update()
  }

  return () => (
    <div mix={stackStyles}>
      <div mix={rowStyles}>
        <combobox.Context items={frameworks} value={value}>
          <div mix={[inputGroup(), combobox.box(), fieldWidth]}>
            <input
              aria-label="Framework, controlled"
              placeholder="Select a framework"
              mix={[inputGroup.control(), combobox.input(), onComboboxChange(({ value }) => set(value))]}
            />
            <div mix={inputGroup.addon({ align: 'inline-end' })}>
              <button aria-label="Show suggestions" mix={combobox.toggle()} />
            </div>
          </div>
          <combobox.Portal>
            <div mix={combobox.content()}>
              <div mix={combobox.empty()}>No items found.</div>
              <div mix={combobox.list()}>
                {frameworks.map((framework) => (
                  <div key={framework} mix={combobox.item(framework)}>
                    {framework}
                  </div>
                ))}
              </div>
              <div mix={combobox.status()} />
            </div>
          </combobox.Portal>
          <select mix={combobox.hiddenInput()}>
            <combobox.Options />
          </select>
        </combobox.Context>
        <button mix={[button({ variant: 'outline' }), on('click', () => set(null))]}>Clear</button>
      </div>
      <p role="status" mix={statusStyles}>
        {value ? `You chose ${value}.` : 'No framework chosen.'}
      </p>
    </div>
  )
})

const people = [
  { id: 'p1', name: 'Ada Brightwater', email: 'ada@example.com' },
  { id: 'p2', name: 'Bram Okafor', email: 'bram@example.com' },
  { id: 'p3', name: 'Chiara Lindqvist', email: 'chiara@example.com' },
  { id: 'p4', name: 'Dmitri Halvorsen', email: 'dmitri@example.com' },
  { id: 'p5', name: 'Elif Marchetti', email: 'elif@example.com' },
  { id: 'p6', name: 'Farah Quist', email: 'farah@example.com' },
  { id: 'p7', name: 'Gideon Ruiz', email: 'gideon@example.com' },
  { id: 'p8', name: 'Hana Sorensen', email: 'hana@example.com' },
]

type Person = (typeof people)[number]

/**
 * A made-up directory that answers later, the longer the shorter the search,
 * so a slow answer for an older search can arrive after a newer one.
 */
function searchPeople(text: string, signal: AbortSignal): Promise<Person[]> {
  let query = text.trim().toLowerCase()
  let delay = Math.max(150, 650 - query.length * 150)
  return new Promise((resolve, reject) => {
    let timer = setTimeout(() => resolve(people.filter((person) => person.name.toLowerCase().includes(query))), delay)
    signal.addEventListener('abort', () => {
      clearTimeout(timer)
      reject(signal.reason)
    })
  })
}

/**
 * Results you load as the search changes. Combobox sends no request: you do,
 * with the signal of each search, which aborts once the text changes again,
 * so an older answer never replaces a newer one. The chosen person stays in
 * the items, so its name stays known.
 */
export const ComboboxAsync = clientEntry(import.meta.url, function ComboboxAsync(handle: Handle) {
  let results: Person[] = []
  let selected: Person | null = null
  let searching = false
  let query = ''
  let id = `${handle.id}-reviewer`

  function search({ text, reason, signal }: ComboboxInputChangeEvent) {
    query = text.trim()
    if (reason !== 'input-change' || query === '') {
      searching = false
      void handle.update()
      return
    }
    searching = true
    void handle.update()
    searchPeople(text, signal).then(
      (found) => {
        if (signal.aborted) return
        results = found
        searching = false
        void handle.update()
      },
      () => {},
    )
  }

  function status() {
    if (searching) return 'Searching…'
    if (query === '') return selected ? '' : 'Start typing to search people.'
    if (results.length === 0) return `No matches for “${query}”.`
    return ''
  }

  return () => {
    let items = selected && !results.some((person) => person.id === selected!.id) ? [...results, selected] : results
    let text = status()
    return (
      <div mix={[field(), fieldWidth]}>
        <label for={id} mix={field.label()}>
          Assign reviewer
        </label>
        <combobox.Context
          name="reviewer"
          items={items}
          filter={null}
          value={selected}
          itemToStringLabel={(person: Person) => person.name}
          itemToStringValue={(person: Person) => person.id}
          isItemEqualToValue={(person: Person, value: Person) => person.id === value.id}
        >
          <div mix={[inputGroup(), combobox.box()]}>
            <input
              id={id}
              placeholder="e.g. Ada"
              mix={[
                inputGroup.control(),
                combobox.input(),
                onComboboxInputChange(search),
                onComboboxChange(({ value }) => {
                  selected = value
                  void handle.update()
                }),
              ]}
            />
            <div mix={inputGroup.addon({ align: 'inline-end' })}>
              <button aria-label="Clear" mix={combobox.clear()}>
                <XIcon />
              </button>
              <button aria-label="Show suggestions" mix={combobox.toggle()} />
            </div>
          </div>
          <combobox.Portal>
            <div aria-busy={searching ? 'true' : undefined} mix={combobox.content()}>
              <div mix={asyncStatusStyles}>
                {searching ? <LoaderIcon /> : null}
                {text}
              </div>
              <div mix={combobox.list()}>
                {items.map((person) => (
                  <div key={person.id} mix={combobox.item(person)}>
                    <span mix={personStyles}>
                      <span>{person.name}</span>
                      <span mix={emailStyles}>{person.email}</span>
                    </span>
                  </div>
                ))}
              </div>
              <div mix={combobox.status()} />
            </div>
          </combobox.Portal>
          <select mix={combobox.hiddenInput()}>
            <combobox.Options />
          </select>
        </combobox.Context>
      </div>
    )
  }
})
