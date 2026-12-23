// RemixCN Checkbox examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// Checkbox examples, after shadcn's Base UI checkbox demos. They need no
// JavaScript except "Select all", whose mixed state only the browser can show.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { checkbox } from '#remixcn/ui/checkbox.tsx'
import { field, FieldError } from '#remixcn/ui/field.tsx'
import { label } from '#remixcn/ui/label.tsx'
import { table } from '#remixcn/ui/table.tsx'

// Widths of shadcn's demos, which shrink with a narrow screen.
const width = (rem: number) => css({ width: `min(100%, ${rem}rem)`, marginInline: 'auto' })
const styles = {
  narrow: width(14),
  medium: width(18),
  wide: width(24),
  gapSmall: css({ gap: 'calc(var(--spacing) * 3)' }),
  normalWeight: css({ fontWeight: 400 }),
  selectColumn: css({ width: 'calc(var(--spacing) * 8)' }),
  name: css({ fontWeight: 500 }),
}

/** A checkbox with its label, one with a description, a disabled one and a choice card. */
export function CheckboxDemo() {
  return () => (
    <div mix={[field.group(), styles.wide]}>
      <div mix={field({ orientation: 'horizontal' })}>
        <input type="checkbox" id="terms-checkbox" name="terms-checkbox" mix={checkbox()} />
        <label for="terms-checkbox" mix={label()}>
          Accept terms and conditions
        </label>
      </div>
      <div mix={field({ orientation: 'horizontal' })}>
        <input
          type="checkbox"
          id="terms-checkbox-2"
          name="terms-checkbox-2"
          defaultChecked
          aria-describedby="terms-checkbox-2-description"
          mix={checkbox()}
        />
        <div mix={field.content()}>
          <label for="terms-checkbox-2" mix={field.label()}>
            Accept terms and conditions
          </label>
          <p id="terms-checkbox-2-description" mix={field.description()}>
            By clicking this checkbox, you agree to the terms.
          </p>
        </div>
      </div>
      <div mix={field({ orientation: 'horizontal', disabled: true })}>
        <input type="checkbox" id="toggle-checkbox" name="toggle-checkbox" disabled mix={checkbox()} />
        <label for="toggle-checkbox" mix={field.label()}>
          Enable notifications
        </label>
      </div>
      <label mix={field.label()}>
        <div mix={field({ orientation: 'horizontal' })}>
          <input
            type="checkbox"
            id="toggle-checkbox-2"
            name="toggle-checkbox-2"
            aria-labelledby="toggle-checkbox-2-title"
            aria-describedby="toggle-checkbox-2-description"
            mix={checkbox()}
          />
          <div mix={field.content()}>
            <div id="toggle-checkbox-2-title" mix={field.title()}>
              Enable notifications
            </div>
            <p id="toggle-checkbox-2-description" mix={field.description()}>
              You can enable or disable notifications at any time.
            </p>
          </div>
        </div>
      </label>
    </div>
  )
}

/** An invalid checkbox in an invalid field, with its error message, so color isn't the only sign. */
export function CheckboxInvalid() {
  return () => (
    <div mix={[field.group(), styles.narrow]}>
      <div mix={field({ orientation: 'horizontal', invalid: true })}>
        <input
          type="checkbox"
          id="terms-checkbox-invalid"
          name="terms-checkbox-invalid"
          required
          aria-invalid="true"
          aria-describedby="terms-checkbox-invalid-error"
          mix={checkbox()}
        />
        <label for="terms-checkbox-invalid" mix={field.label()}>
          Accept terms and conditions
        </label>
      </div>
      <FieldError id="terms-checkbox-invalid-error">Accept the terms to continue.</FieldError>
    </div>
  )
}

/** A checkbox with its label. */
export function CheckboxBasic() {
  return () => (
    <div mix={[field.group(), styles.narrow]}>
      <div mix={field({ orientation: 'horizontal' })}>
        <input type="checkbox" id="terms-checkbox-basic" name="terms-checkbox-basic" mix={checkbox()} />
        <label for="terms-checkbox-basic" mix={field.label()}>
          Accept terms and conditions
        </label>
      </div>
    </div>
  )
}

/** A label with a description the checkbox points at. */
export function CheckboxWithDescription() {
  return () => (
    <div mix={[field.group(), styles.medium]}>
      <div mix={field({ orientation: 'horizontal' })}>
        <input
          type="checkbox"
          id="terms-checkbox-desc"
          name="terms-checkbox-desc"
          defaultChecked
          aria-describedby="terms-checkbox-desc-description"
          mix={checkbox()}
        />
        <div mix={field.content()}>
          <label for="terms-checkbox-desc" mix={field.label()}>
            Accept terms and conditions
          </label>
          <p id="terms-checkbox-desc-description" mix={field.description()}>
            By clicking this checkbox, you agree to the terms and conditions.
          </p>
        </div>
      </div>
    </div>
  )
}

/** A disabled checkbox in a disabled field, which the form leaves out. */
export function CheckboxDisabled() {
  return () => (
    <div mix={[field.group(), styles.narrow]}>
      <div mix={field({ orientation: 'horizontal', disabled: true })}>
        <input
          type="checkbox"
          id="toggle-checkbox-disabled"
          name="toggle-checkbox-disabled"
          disabled
          mix={checkbox()}
        />
        <label for="toggle-checkbox-disabled" mix={field.label()}>
          Enable notifications
        </label>
      </div>
    </div>
  )
}

const desktopItems = [
  { id: 'hard-disks', label: 'Hard disks', checked: true },
  { id: 'external-disks', label: 'External disks', checked: true },
  { id: 'cds-dvds', label: 'CDs, DVDs, and iPods', checked: false },
  { id: 'connected-servers', label: 'Connected servers', checked: false },
]

/** Several checkboxes in a fieldset, with its legend and description. */
export function CheckboxGroup() {
  return () => (
    <fieldset mix={field.set()}>
      <legend mix={field.legend({ variant: 'label' })}>Show these items on the desktop:</legend>
      <p mix={field.description()}>Select the items you want to show on the desktop.</p>
      <div mix={[field.group(), styles.gapSmall]}>
        {desktopItems.map((item) => (
          <div key={item.id} mix={field({ orientation: 'horizontal' })}>
            <input
              type="checkbox"
              id={`finder-pref-${item.id}`}
              name="desktop"
              value={item.id}
              defaultChecked={item.checked || undefined}
              mix={checkbox()}
            />
            <label for={`finder-pref-${item.id}`} mix={[field.label(), styles.normalWeight]}>
              {item.label}
            </label>
          </div>
        ))}
      </div>
    </fieldset>
  )
}

interface Person {
  id: string
  name: string
  email: string
  role: string
}

/**
 * Checkboxes in a table, with one in the header that selects every row:
 * checked when every row is, and mixed when some are. The rows are native
 * checkboxes, so the selection submits without this island.
 */
export const CheckboxSelectAll = clientEntry(
  import.meta.url,
  function CheckboxSelectAll(handle: Handle<{ people: Person[]; selected: string[] }>) {
    let selected = new Set(handle.props.selected)

    function select(ids: string[], checked: boolean) {
      for (let id of ids) {
        if (checked) selected.add(id)
        else selected.delete(id)
      }
      void handle.update()
    }

    return () => {
      let { people } = handle.props
      let all = people.length > 0 && people.every((person) => selected.has(person.id))
      let some = !all && people.some((person) => selected.has(person.id))

      return (
        <div mix={table.container()}>
          <table mix={table()}>
            <thead mix={table.header()}>
              <tr mix={table.row()}>
                <th mix={[table.head(), styles.selectColumn]}>
                  <input
                    type="checkbox"
                    id="select-all-checkbox"
                    name="select-all-checkbox"
                    aria-label="Select all"
                    checked={all}
                    mix={[
                      checkbox({ indeterminate: some }),
                      on('change', (event) =>
                        select(
                          people.map((person) => person.id),
                          event.currentTarget.checked,
                        ),
                      ),
                    ]}
                  />
                </th>
                <th mix={table.head()}>Name</th>
                <th mix={table.head()}>Email</th>
                <th mix={table.head()}>Role</th>
              </tr>
            </thead>
            <tbody mix={table.body()}>
              {people.map((person) => (
                <tr key={person.id} data-state={selected.has(person.id) ? 'selected' : undefined} mix={table.row()}>
                  <td mix={table.cell()}>
                    <input
                      type="checkbox"
                      id={`row-${person.id}-checkbox`}
                      name="people"
                      value={person.id}
                      aria-label={`Select ${person.name}`}
                      checked={selected.has(person.id)}
                      mix={[checkbox(), on('change', (event) => select([person.id], event.currentTarget.checked))]}
                    />
                  </td>
                  <td mix={[table.cell(), styles.name]}>{person.name}</td>
                  <td mix={table.cell()}>{person.email}</td>
                  <td mix={table.cell()}>{person.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    }
  },
)

/** The demo's checkboxes in right-to-left text, in Arabic. */
export function CheckboxRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  let translations = {
    ar: {
      acceptTerms: 'قبول الشروط والأحكام',
      acceptTermsDescription: 'بالنقر على هذا المربع، فإنك توافق على الشروط.',
      enableNotifications: 'تفعيل الإشعارات',
      enableNotificationsDescription: 'يمكنك تفعيل أو إلغاء تفعيل الإشعارات في أي وقت.',
    },
    he: {
      acceptTerms: 'קבל תנאים והגבלות',
      acceptTermsDescription: 'על ידי לחיצה על תיבת הסימון הזו, אתה מסכים לתנאים.',
      enableNotifications: 'הפעל התראות',
      enableNotificationsDescription: 'אתה יכול להפעיל או להשבית התראות בכל עת.',
    },
    en: {
      acceptTerms: 'Accept terms and conditions',
      acceptTermsDescription: 'By clicking this checkbox, you agree to the terms.',
      enableNotifications: 'Enable notifications',
      enableNotificationsDescription: 'You can enable or disable notifications at any time.',
    },
  }

  return () => {
    let { language = 'ar' } = handle.props
    let text = translations[language]

    return (
      <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={[field.group(), styles.wide]}>
        <div mix={field({ orientation: 'horizontal' })}>
          <input type="checkbox" id="terms-checkbox-rtl" name="terms-checkbox" mix={checkbox()} />
          <label for="terms-checkbox-rtl" mix={label()}>
            {text.acceptTerms}
          </label>
        </div>
        <div mix={field({ orientation: 'horizontal' })}>
          <input
            type="checkbox"
            id="terms-checkbox-2-rtl"
            name="terms-checkbox-2"
            defaultChecked
            aria-describedby="terms-checkbox-2-rtl-description"
            mix={checkbox()}
          />
          <div mix={field.content()}>
            <label for="terms-checkbox-2-rtl" mix={field.label()}>
              {text.acceptTerms}
            </label>
            <p id="terms-checkbox-2-rtl-description" mix={field.description()}>
              {text.acceptTermsDescription}
            </p>
          </div>
        </div>
        <div mix={field({ orientation: 'horizontal', disabled: true })}>
          <input type="checkbox" id="toggle-checkbox-rtl" name="toggle-checkbox" disabled mix={checkbox()} />
          <label for="toggle-checkbox-rtl" mix={field.label()}>
            {text.enableNotifications}
          </label>
        </div>
        <label mix={field.label()}>
          <div mix={field({ orientation: 'horizontal' })}>
            <input
              type="checkbox"
              id="toggle-checkbox-2-rtl"
              name="toggle-checkbox-2"
              aria-labelledby="toggle-checkbox-2-rtl-title"
              aria-describedby="toggle-checkbox-2-rtl-description"
              mix={checkbox()}
            />
            <div mix={field.content()}>
              <div id="toggle-checkbox-2-rtl-title" mix={field.title()}>
                {text.enableNotifications}
              </div>
              <p id="toggle-checkbox-2-rtl-description" mix={field.description()}>
                {text.enableNotificationsDescription}
              </p>
            </div>
          </div>
        </label>
      </div>
    )
  }
}

/** Checkboxes with a title and a description each, in choice cards: the whole card is the label. */
export function CheckboxWithTitle() {
  return () => (
    <div mix={[field.group(), styles.wide]}>
      <label mix={field.label()}>
        <div mix={field({ orientation: 'horizontal' })}>
          <input
            type="checkbox"
            name="notifications-card"
            defaultChecked
            aria-labelledby="notifications-card-title"
            aria-describedby="notifications-card-description"
            mix={checkbox()}
          />
          <div mix={field.content()}>
            <div id="notifications-card-title" mix={field.title()}>
              Enable notifications
            </div>
            <p id="notifications-card-description" mix={field.description()}>
              You can enable or disable notifications at any time.
            </p>
          </div>
        </div>
      </label>
      <label mix={field.label()}>
        <div mix={field({ orientation: 'horizontal', disabled: true })}>
          <input
            type="checkbox"
            name="notifications-card-disabled"
            disabled
            aria-labelledby="notifications-card-disabled-title"
            aria-describedby="notifications-card-disabled-description"
            mix={checkbox()}
          />
          <div mix={field.content()}>
            <div id="notifications-card-disabled-title" mix={field.title()}>
              Enable notifications
            </div>
            <p id="notifications-card-disabled-description" mix={field.description()}>
              Disabled: your workspace manages notifications.
            </p>
          </div>
        </div>
      </label>
    </div>
  )
}
