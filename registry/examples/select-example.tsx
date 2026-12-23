// RemixCN Select examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon, XIcon } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { dialog } from '#remixcn/ui/dialog.tsx'
import { field, FieldError } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { item } from '#remixcn/ui/item.tsx'
import { nativeSelect } from '#remixcn/ui/native-select.tsx'
import { onSelectChange, select } from '#remixcn/ui/select.tsx'
import { switchControl } from '#remixcn/ui/switch.tsx'

// Each example is a client entry, so its select runs in the browser. Until
// then, and without JavaScript, the native select it renders is the control.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  justifyItems: 'start',
  gap: space(4),
})
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })
const growStyles = css({ flex: '1 1 10rem', minWidth: 0 })
const sideStyles = css({ width: 'min(100%, 7rem)', textTransform: 'capitalize' })
const narrowStyles = css({ width: 'min(100%, 9rem)' })
const planStyles = css({ width: 'min(100%, 18rem)' })
const multipleStyles = css({ width: 'min(100%, 18rem)' })
const statusStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})
const fruitWidth = css({ width: '100%', maxWidth: '12rem' })
const timezoneWidth = css({ width: '100%', maxWidth: '16rem' })
const rtlWidth = css({ width: 'min(100%, 8rem)' })
const alignedStyles = css({ width: '100%', maxWidth: '20rem' })
const planItemStyles = css({ width: '100%', padding: 0, whiteSpace: 'normal' })

const fruits = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Blueberry', value: 'blueberry' },
  { label: 'Grapes', value: 'grapes' },
  { label: 'Pineapple', value: 'pineapple' },
]

/**
 * The fruits, after an item without a value that shows as the placeholder and
 * clears the choice. Items and groups inside a component of yours name their
 * label, so the server's native select shows them.
 */
function FruitItems(handle: Handle<{ disabled?: string; label?: string }>) {
  return () => (
    <div mix={select.group({ label: handle.props.label })}>
      {handle.props.label ? <div mix={select.label()}>{handle.props.label}</div> : null}
      <div mix={select.item({ value: null, label: 'Select a fruit' })}>Select a fruit</div>
      {fruits.map((fruit) => (
        <div
          key={fruit.value}
          mix={select.item({
            value: fruit.value,
            label: fruit.label,
            disabled: fruit.value === handle.props.disabled,
          })}
        >
          {fruit.label}
        </div>
      ))}
    </div>
  )
}

/** Fruits under a label, after an item without a value that shows as the placeholder and clears the choice. */
export const SelectBasic = clientEntry(import.meta.url, function SelectBasic() {
  return () => (
    <select.Context name="fruit">
      <button aria-label="Fruit" mix={[select.trigger(), fruitWidth]}>
        <span mix={select.value()} />
      </button>
      <select.Portal>
        <div mix={select.content()}>
          <div mix={select.scrollButton({ direction: 'up' })} />
          <FruitItems label="Fruits" />
          <div mix={select.scrollButton({ direction: 'down' })} />
        </div>
      </select.Portal>
      <select mix={select.hiddenInput()}>
        <select.Options />
      </select>
    </select.Context>
  )
})

/**
 * The switch turns `alignItemWithTrigger` on and off: on, the list opens over
 * the trigger with the chosen item where the value is; off, it opens below.
 */
export const SelectItemAligned = clientEntry(import.meta.url, function SelectItemAligned(handle: Handle) {
  let id = `${handle.id}-align-item`
  let alignItemWithTrigger = true

  return () => (
    <div mix={[field.group(), alignedStyles]}>
      <div mix={field({ orientation: 'horizontal' })}>
        <div mix={field.content()}>
          <label for={id} mix={field.label()}>
            Align Item
          </label>
          <p id={`${id}-description`} mix={field.description()}>
            Toggle to align the item with the trigger.
          </p>
        </div>
        <input
          type="checkbox"
          role="switch"
          id={id}
          checked={alignItemWithTrigger}
          aria-describedby={`${id}-description`}
          mix={[
            switchControl(),
            on('change', (event) => {
              alignItemWithTrigger = (event.currentTarget as HTMLInputElement).checked
              void handle.update()
            }),
          ]}
        />
      </div>
      <div mix={field()}>
        <select.Context name="aligned-fruit" defaultValue="banana">
          <button aria-label="Fruit" mix={select.trigger()}>
            <span mix={select.value()} />
          </button>
          <select.Portal>
            <div mix={select.content({ alignItemWithTrigger })}>
              <div mix={select.scrollButton({ direction: 'up' })} />
              <FruitItems />
              <div mix={select.scrollButton({ direction: 'down' })} />
            </div>
          </select.Portal>
          <select mix={select.hiddenInput()}>
            <select.Options />
          </select>
        </select.Context>
      </div>
    </div>
  )
})

/** Labelled groups with a separator between them. */
export const SelectWithGroups = clientEntry(import.meta.url, function SelectWithGroups() {
  return () => (
    <select.Context>
      <button aria-label="Produce" mix={[select.trigger(), fruitWidth]}>
        <span mix={select.value({ placeholder: 'Select a fruit' })} />
      </button>
      <select.Portal>
        <div mix={select.content()}>
          <div mix={select.scrollButton({ direction: 'up' })} />
          <div mix={select.group()}>
            <div mix={select.label()}>Fruits</div>
            <div mix={select.item({ value: 'apple' })}>Apple</div>
            <div mix={select.item({ value: 'banana' })}>Banana</div>
            <div mix={select.item({ value: 'blueberry' })}>Blueberry</div>
          </div>
          <div mix={select.separator()} />
          <div mix={select.group()}>
            <div mix={select.label()}>Vegetables</div>
            <div mix={select.item({ value: 'carrot' })}>Carrot</div>
            <div mix={select.item({ value: 'broccoli' })}>Broccoli</div>
            <div mix={select.item({ value: 'spinach' })}>Spinach</div>
          </div>
          <div mix={select.scrollButton({ direction: 'down' })} />
        </div>
      </select.Portal>
      <select mix={select.hiddenInput()}>
        <select.Options />
      </select>
    </select.Context>
  )
})

const timezoneGroups = [
  {
    label: 'North America',
    items: [
      { label: 'Eastern Standard Time', value: 'est' },
      { label: 'Central Standard Time', value: 'cst' },
      { label: 'Mountain Standard Time', value: 'mst' },
      { label: 'Pacific Standard Time', value: 'pst' },
      { label: 'Alaska Standard Time', value: 'akst' },
      { label: 'Hawaii Standard Time', value: 'hst' },
    ],
  },
  {
    label: 'Europe & Africa',
    items: [
      { label: 'Greenwich Mean Time', value: 'gmt' },
      { label: 'Central European Time', value: 'cet' },
      { label: 'Eastern European Time', value: 'eet' },
      { label: 'Western European Summer Time', value: 'west' },
      { label: 'Central Africa Time', value: 'cat' },
      { label: 'East Africa Time', value: 'eat' },
    ],
  },
  {
    label: 'Asia',
    items: [
      { label: 'Moscow Time', value: 'msk' },
      { label: 'India Standard Time', value: 'ist' },
      { label: 'China Standard Time', value: 'cst_china' },
      { label: 'Japan Standard Time', value: 'jst' },
      { label: 'Korea Standard Time', value: 'kst' },
      { label: 'Indonesia Central Standard Time', value: 'ist_indonesia' },
    ],
  },
  {
    label: 'Australia & Pacific',
    items: [
      { label: 'Australian Western Standard Time', value: 'awst' },
      { label: 'Australian Central Standard Time', value: 'acst' },
      { label: 'Australian Eastern Standard Time', value: 'aest' },
      { label: 'New Zealand Standard Time', value: 'nzst' },
      { label: 'Fiji Time', value: 'fjt' },
    ],
  },
  {
    label: 'South America',
    items: [
      { label: 'Argentina Time', value: 'art' },
      { label: 'Bolivia Time', value: 'bot' },
      { label: 'Brasilia Time', value: 'brt' },
      { label: 'Chile Standard Time', value: 'clt' },
    ],
  },
]

/** Time zones in five groups: the list scrolls, with buttons that scroll it on hover. */
export const SelectLargeList = clientEntry(import.meta.url, function SelectLargeList() {
  return () => (
    <select.Context name="timezone">
      <button aria-label="Time zone" mix={[select.trigger(), timezoneWidth]}>
        <span mix={select.value({ placeholder: 'Select a timezone' })} />
      </button>
      <select.Portal>
        <div mix={select.content()}>
          <div mix={select.scrollButton({ direction: 'up' })} />
          {timezoneGroups.map((group) => (
            <div key={group.label} mix={select.group()}>
              <div mix={select.label()}>{group.label}</div>
              {group.items.map((zone) => (
                <div key={zone.value} mix={select.item({ value: zone.value })}>
                  {zone.label}
                </div>
              ))}
            </div>
          ))}
          <div mix={select.scrollButton({ direction: 'down' })} />
        </div>
      </select.Portal>
      <select mix={select.hiddenInput()}>
        <select.Options />
      </select>
    </select.Context>
  )
})

/** A disabled select, which leaves the form. Grapes is off too. */
export const SelectDisabled = clientEntry(import.meta.url, function SelectDisabled() {
  return () => (
    <select.Context name="disabled-fruit" disabled>
      <button aria-label="Fruit, disabled" mix={[select.trigger(), fruitWidth]}>
        <span mix={select.value()} />
      </button>
      <select.Portal>
        <div mix={select.content()}>
          <div mix={select.scrollButton({ direction: 'up' })} />
          <FruitItems disabled="grapes" />
          <div mix={select.scrollButton({ direction: 'down' })} />
        </div>
      </select.Portal>
      <select mix={select.hiddenInput()}>
        <select.Options />
      </select>
    </select.Context>
  )
})

/** An invalid trigger in a Field, with its error. */
export const SelectInvalid = clientEntry(import.meta.url, function SelectInvalid(handle: Handle) {
  let id = `${handle.id}-fruit`

  return () => (
    <div mix={[field({ invalid: true }), fruitWidth]}>
      <label for={id} mix={field.label()}>
        Fruit
      </label>
      <select.Context>
        <button id={id} aria-invalid="true" aria-describedby={`${id}-error`} mix={select.trigger()}>
          <span mix={select.value()} />
        </button>
        <select.Portal>
          <div mix={select.content()}>
            <div mix={select.scrollButton({ direction: 'up' })} />
            <div mix={select.group()}>
              <div mix={select.item({ value: null })}>Select a fruit</div>
              {fruits.slice(0, 3).map((fruit) => (
                <div key={fruit.value} mix={select.item({ value: fruit.value })}>
                  {fruit.label}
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
      <FieldError id={`${id}-error`} errors={[{ message: 'Please select a fruit.' }]} />
    </div>
  )
})

/** Right-to-left: the chevron, the checks and the lined-up list sit on the mirrored side. */
export const SelectRtl = clientEntry(
  import.meta.url,
  function SelectRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: {
        fruit: 'الفاكهة',
        selectFruit: 'اختر فاكهة',
        fruits: 'الفواكه',
        apple: 'تفاح',
        banana: 'موز',
        blueberry: 'توت أزرق',
        grapes: 'عنب',
        pineapple: 'أناناس',
        vegetables: 'الخضروات',
        carrot: 'جزر',
        broccoli: 'بروكلي',
        spinach: 'سبانخ',
      },
      he: {
        fruit: 'פרי',
        selectFruit: 'בחר פרי',
        fruits: 'פירות',
        apple: 'תפוח',
        banana: 'בננה',
        blueberry: 'אוכמניה',
        grapes: 'ענבים',
        pineapple: 'אננס',
        vegetables: 'ירקות',
        carrot: 'גזר',
        broccoli: 'ברוקולי',
        spinach: 'תרד',
      },
      en: {
        fruit: 'Fruit',
        selectFruit: 'Select a fruit',
        fruits: 'Fruits',
        apple: 'Apple',
        banana: 'Banana',
        blueberry: 'Blueberry',
        grapes: 'Grapes',
        pineapple: 'Pineapple',
        vegetables: 'Vegetables',
        carrot: 'Carrot',
        broccoli: 'Broccoli',
        spinach: 'Spinach',
      },
    }

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]

      return (
        <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language}>
          <select.Context>
            <button aria-label={text.fruit} mix={[select.trigger(), rtlWidth]}>
              <span mix={select.value({ placeholder: text.selectFruit })} />
            </button>
            <select.Portal>
              <div mix={select.content()}>
                <div mix={select.scrollButton({ direction: 'up' })} />
                <div mix={select.group()}>
                  <div mix={select.label()}>{text.fruits}</div>
                  <div mix={select.item({ value: 'apple' })}>{text.apple}</div>
                  <div mix={select.item({ value: 'banana' })}>{text.banana}</div>
                  <div mix={select.item({ value: 'blueberry' })}>{text.blueberry}</div>
                  <div mix={select.item({ value: 'grapes' })}>{text.grapes}</div>
                  <div mix={select.item({ value: 'pineapple' })}>{text.pineapple}</div>
                </div>
                <div mix={select.separator()} />
                <div mix={select.group()}>
                  <div mix={select.label()}>{text.vegetables}</div>
                  <div mix={select.item({ value: 'carrot' })}>{text.carrot}</div>
                  <div mix={select.item({ value: 'broccoli' })}>{text.broccoli}</div>
                  <div mix={select.item({ value: 'spinach' })}>{text.spinach}</div>
                </div>
                <div mix={select.scrollButton({ direction: 'down' })} />
              </div>
            </select.Portal>
            <select mix={select.hiddenInput()}>
              <select.Options />
            </select>
          </select.Context>
        </div>
      )
    }
  },
)

const sides = ['inline-start', 'left', 'top', 'bottom', 'right', 'inline-end'] as const

/** The list beside the trigger on every side. Inline start and end follow the text direction. */
export const SelectSides = clientEntry(import.meta.url, function SelectSides() {
  return () => (
    <div mix={rowStyles}>
      {sides.map((side) => (
        <select.Context key={side}>
          <button aria-label={`Fruit, list on ${side.replace('-', ' ')}`} mix={[select.trigger(), sideStyles]}>
            <span mix={select.value({ placeholder: side.replace('-', ' ') })} />
          </button>
          <select.Portal>
            <div mix={select.content({ side, alignItemWithTrigger: false })}>
              <div mix={select.scrollButton({ direction: 'up' })} />
              <div mix={select.group()}>
                {fruits.slice(0, 3).map((fruit) => (
                  <div key={fruit.value} mix={select.item({ value: fruit.value })}>
                    {fruit.label}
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
      ))}
    </div>
  )
})

function LineChartIcon() {
  return () => (
    <Icon>
      <path d="M4 4v16h16" />
      <path d="m7 15 4-5 3 3 5-6" />
    </Icon>
  )
}

function BarChartIcon() {
  return () => (
    <Icon>
      <path d="M4 4v16h16" />
      <path d="M8 16v-4M12 16V8M16 16v-6" />
    </Icon>
  )
}

function PieChartIcon() {
  return () => (
    <Icon>
      <path d="M12 3a9 9 0 1 0 9 9h-9z" />
      <path d="M15 3.5A9 9 0 0 1 20.5 9H15z" />
    </Icon>
  )
}

const charts = [
  { value: 'line', label: 'Line', icon: LineChartIcon },
  { value: 'bar', label: 'Bar', icon: BarChartIcon },
  { value: 'pie', label: 'Pie', icon: PieChartIcon },
]

function ChartSelect(handle: Handle<{ size: 'sm' | 'default' }>) {
  return () => (
    <select.Context defaultValue="line">
      <button aria-label={`Chart type, ${handle.props.size} size`} mix={select.trigger({ size: handle.props.size })}>
        <span mix={select.value()} />
      </button>
      <select.Portal>
        <div mix={select.content()}>
          <div mix={select.scrollButton({ direction: 'up' })} />
          <div mix={select.group()}>
            {charts.map((chart) => (
              <div key={chart.value} mix={select.item({ value: chart.value, label: chart.label })}>
                <chart.icon />
                {chart.label}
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
  )
}

/** Items with an icon before their text. The trigger shows the chosen item's icon too. */
export const SelectWithIcons = clientEntry(import.meta.url, function SelectWithIcons() {
  return () => (
    <div mix={stackStyles}>
      <ChartSelect size="sm" />
      <ChartSelect size="default" />
    </div>
  )
})

/** Several choices. The list stays open while you choose, and the trigger counts them. */
export const SelectMultiple = clientEntry(import.meta.url, function SelectMultiple() {
  let labels = new Map(fruits.map((fruit) => [fruit.value, fruit.label]))

  return () => (
    <select.Context name="fruits" multiple defaultValue={[]}>
      <button aria-label="Fruits" mix={[select.trigger(), multipleStyles]}>
        <span
          mix={select.value({
            format: (value: string[]) =>
              value.length === 0
                ? 'Select fruits'
                : value.length === 1
                  ? (labels.get(value[0]) ?? value[0])
                  : `${value.length} fruits selected`,
          })}
        />
      </button>
      <select.Portal>
        <div mix={select.content()}>
          <div mix={select.scrollButton({ direction: 'up' })} />
          <div mix={select.group()}>
            {fruits.map((fruit) => (
              <div key={fruit.value} mix={select.item({ value: fruit.value })}>
                {fruit.label}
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
  )
})

function SizedFruit(handle: Handle<{ size: 'sm' | 'default' }>) {
  return () => (
    <select.Context>
      <button aria-label={`Fruit, ${handle.props.size} size`} mix={select.trigger({ size: handle.props.size })}>
        <span mix={select.value()} />
      </button>
      <select.Portal>
        <div mix={select.content()}>
          <div mix={select.scrollButton({ direction: 'up' })} />
          <FruitItems />
          <div mix={select.scrollButton({ direction: 'down' })} />
        </div>
      </select.Portal>
      <select mix={select.hiddenInput()}>
        <select.Options />
      </select>
    </select.Context>
  )
}

/** The small and the default trigger. */
export const SelectSizes = clientEntry(import.meta.url, function SelectSizes() {
  return () => (
    <div mix={stackStyles}>
      <SizedFruit size="sm" />
      <SizedFruit size="default" />
    </div>
  )
})

const plans = [
  { value: 'starter', name: 'Starter', description: 'For one person sending a few invoices.' },
  { value: 'team', name: 'Team', description: 'Shared clients and invoices for a small team.' },
  { value: 'enterprise', name: 'Enterprise', description: 'Approvals and audit logs for larger firms.' },
]

function PlanItem(handle: Handle<{ value: string | null }>) {
  return () => {
    let plan = plans.find((entry) => entry.value === handle.props.value) ?? plans[0]
    return (
      <div mix={[item({ size: 'xs' }), planItemStyles]}>
        <div mix={item.content()}>
          <div mix={item.title()}>{plan.name}</div>
          <p mix={item.description()}>{plan.description}</p>
        </div>
      </div>
    )
  }
}

/**
 * Items with a title and a description, in the list and in the trigger.
 * Base UI takes objects as values; here the value is the plan's key, and
 * select.value() shows the chosen item's content.
 */
export const SelectPlan = clientEntry(import.meta.url, function SelectPlan() {
  return () => (
    <select.Context name="plan" defaultValue="starter">
      <button aria-label="Subscription plan" mix={[select.trigger(), planStyles]}>
        <span mix={select.value()} />
      </button>
      <select.Portal>
        <div mix={select.content()}>
          <div mix={select.scrollButton({ direction: 'up' })} />
          <div mix={select.group()}>
            {plans.map((plan) => (
              <div key={plan.value} mix={select.item({ value: plan.value, label: plan.name })}>
                <PlanItem value={plan.value} />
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
  )
})

/** A select beside a button of the same height, in both sizes. */
export const SelectWithButton = clientEntry(import.meta.url, function SelectWithButton() {
  return () => (
    <div mix={stackStyles}>
      <div mix={rowStyles}>
        <SizedFruit size="sm" />
        <button mix={button({ variant: 'outline', size: 'sm' })}>Submit</button>
      </div>
      <div mix={rowStyles}>
        <SizedFruit size="default" />
        <button mix={button({ variant: 'outline' })}>Submit</button>
      </div>
    </div>
  )
})

/** A label and a description in a Field. The label's `for` names the trigger. */
export const SelectWithField = clientEntry(import.meta.url, function SelectWithField(handle: Handle) {
  let id = `${handle.id}-fruit`

  return () => (
    <div mix={field()}>
      <label for={id} mix={field.label()}>
        Favorite fruit
      </label>
      <select.Context name="favorite">
        <button id={id} aria-describedby={`${id}-description`} mix={select.trigger()}>
          <span mix={select.value()} />
        </button>
        <select.Portal>
          <div mix={select.content()}>
            <div mix={select.scrollButton({ direction: 'up' })} />
            <FruitItems />
            <div mix={select.scrollButton({ direction: 'down' })} />
          </div>
        </select.Portal>
        <select mix={select.hiddenInput()}>
          <select.Options />
        </select>
      </select.Context>
      <p id={`${id}-description`} mix={field.description()}>
        Choose your favorite fruit from the list.
      </p>
    </div>
  )
})

const filters = [
  { label: 'Filter', value: null },
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Inactive', value: 'inactive' },
]

/** A search field, a Select and a native select in one row. */
export const SelectInline = clientEntry(import.meta.url, function SelectInline() {
  return () => (
    <div mix={rowStyles}>
      <input aria-label="Search" placeholder="Search..." mix={[input(), growStyles]} />
      <select.Context>
        <button aria-label="Filter" mix={[select.trigger(), narrowStyles]}>
          <span mix={select.value()} />
        </button>
        <select.Portal>
          <div mix={select.content()}>
            <div mix={select.scrollButton({ direction: 'up' })} />
            <div mix={select.group()}>
              {filters.map((filter) => (
                <div key={filter.label} mix={select.item({ value: filter.value })}>
                  {filter.label}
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
      <select aria-label="Sort by" mix={[nativeSelect(), narrowStyles]}>
        <option value="">Sort by</option>
        <option value="name">Name</option>
        <option value="date">Date</option>
        <option value="status">Status</option>
      </select>
    </div>
  )
})

/** A select in a dialog: its list opens above the dialog, and Escape closes only the list. */
export const SelectInDialog = clientEntry(import.meta.url, function SelectInDialog() {
  return () => (
    <dialog.Context>
      <button mix={[button({ variant: 'outline' }), dialog.trigger()]}>Open dialog</button>
      <dialog mix={dialog.content()}>
        <div mix={dialog.header()}>
          <h2 mix={dialog.title()}>Select example</h2>
          <p mix={dialog.description()}>Use the select below to choose a fruit.</p>
        </div>
        <select.Context>
          <button aria-label="Fruit in the dialog" mix={select.trigger()}>
            <span mix={select.value()} />
          </button>
          <select.Portal>
            <div mix={select.content()}>
              <div mix={select.scrollButton({ direction: 'up' })} />
              <FruitItems />
              <div mix={select.scrollButton({ direction: 'down' })} />
            </div>
          </select.Portal>
          <select mix={select.hiddenInput()}>
            <select.Options />
          </select>
        </select.Context>
        <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), dialog.close({ corner: true })]}>
          <XIcon label="Close" />
        </button>
      </dialog>
    </dialog.Context>
  )
})

const sortings = [
  { value: 'due', label: 'Due date' },
  { value: 'amount', label: 'Amount' },
  { value: 'client', label: 'Client' },
]

/** A select you control: the status follows the value, and a button clears it. */
export const SelectControlled = clientEntry(import.meta.url, function SelectControlled(handle: Handle) {
  let value: string | null = 'due'
  let set = (next: string | null) => {
    value = next
    void handle.update()
  }

  return () => (
    <div mix={stackStyles}>
      <div mix={rowStyles}>
        <select.Context value={value} items={sortings}>
          <button aria-label="Sort invoices by" mix={[select.trigger(), onSelectChange(({ value }) => set(value))]}>
            <span mix={select.value({ placeholder: 'Sort by' })} />
          </button>
          <select.Portal>
            <div mix={select.content()}>
              <div mix={select.scrollButton({ direction: 'up' })} />
              <div mix={select.group()}>
                {sortings.map((sorting) => (
                  <div key={sorting.value} mix={select.item({ value: sorting.value })}>
                    {sorting.label}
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
        <button mix={[button({ variant: 'outline' }), on('click', () => set(null))]}>Clear</button>
      </div>
      <p role="status" mix={statusStyles}>
        {value
          ? `Invoices sorted by ${sortings.find((sorting) => sorting.value === value)?.label.toLowerCase()}.`
          : 'Invoices unsorted.'}
      </p>
    </div>
  )
})

/** A required select in a form that works without JavaScript: submit, reset, and the browser's own check. */
export const SelectForm = clientEntry(import.meta.url, function SelectForm(handle: Handle) {
  let id = `${handle.id}-country`

  return () => (
    <form method="get" action="/echo" mix={stackStyles}>
      <div mix={field()}>
        <label for={id} mix={field.label()}>
          Billing country
        </label>
        <select.Context name="country" required defaultValue={null} autocomplete="country">
          <button id={id} aria-describedby={`${id}-hint`} mix={select.trigger()}>
            <span mix={select.value({ placeholder: 'Select a country' })} />
          </button>
          <select.Portal>
            <div mix={select.content()}>
              <div mix={select.scrollButton({ direction: 'up' })} />
              <div mix={select.group()}>
                <div mix={select.label()}>Europe</div>
                <div mix={select.item({ value: 'AT' })}>Austria</div>
                <div mix={select.item({ value: 'DE' })}>Germany</div>
                <div mix={select.item({ value: 'CH' })}>Switzerland</div>
              </div>
              <div mix={select.separator()} />
              <div mix={select.group()}>
                <div mix={select.label()}>Elsewhere</div>
                <div mix={select.item({ value: 'CA' })}>Canada</div>
                <div mix={select.item({ value: 'JP' })}>Japan</div>
              </div>
              <div mix={select.scrollButton({ direction: 'down' })} />
            </div>
          </select.Portal>
          <select mix={select.hiddenInput()}>
            <select.Options />
          </select>
        </select.Context>
        <p id={`${id}-hint`} mix={field.description()}>
          Invoices show the tax rules of this country.
        </p>
      </div>
      <div mix={rowStyles}>
        <button type="submit" mix={button()}>
          Save
        </button>
        <button type="reset" mix={button({ variant: 'outline' })}>
          Reset
        </button>
      </div>
    </form>
  )
})
