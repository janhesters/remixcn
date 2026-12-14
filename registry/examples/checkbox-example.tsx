// RemixCN Checkbox examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// Checkbox examples, after shadcn's Base UI checkbox demos. They need no
// JavaScript except "Select all", whose mixed state only the browser can show.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Checkbox } from '#remixcn/ui/checkbox.tsx'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from '#remixcn/ui/field.tsx'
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
    <FieldGroup mix={styles.wide}>
      <Field orientation="horizontal">
        <Checkbox id="terms-checkbox" name="terms-checkbox" />
        <label for="terms-checkbox" mix={label()}>
          Accept terms and conditions
        </label>
      </Field>
      <Field orientation="horizontal">
        <Checkbox
          id="terms-checkbox-2"
          name="terms-checkbox-2"
          defaultChecked
          aria-describedby="terms-checkbox-2-description"
        />
        <FieldContent>
          <FieldLabel for="terms-checkbox-2">Accept terms and conditions</FieldLabel>
          <FieldDescription id="terms-checkbox-2-description">
            By clicking this checkbox, you agree to the terms.
          </FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal" disabled>
        <Checkbox id="toggle-checkbox" name="toggle-checkbox" disabled />
        <FieldLabel for="toggle-checkbox">Enable notifications</FieldLabel>
      </Field>
      <FieldLabel>
        <Field orientation="horizontal">
          <Checkbox
            id="toggle-checkbox-2"
            name="toggle-checkbox-2"
            aria-labelledby="toggle-checkbox-2-title"
            aria-describedby="toggle-checkbox-2-description"
          />
          <FieldContent>
            <FieldTitle id="toggle-checkbox-2-title">Enable notifications</FieldTitle>
            <FieldDescription id="toggle-checkbox-2-description">
              You can enable or disable notifications at any time.
            </FieldDescription>
          </FieldContent>
        </Field>
      </FieldLabel>
    </FieldGroup>
  )
}

/** An invalid checkbox in an invalid field, with its error message, so color isn't the only sign. */
export function CheckboxInvalid() {
  return () => (
    <FieldGroup mix={styles.narrow}>
      <Field orientation="horizontal" invalid>
        <Checkbox
          id="terms-checkbox-invalid"
          name="terms-checkbox-invalid"
          required
          aria-invalid="true"
          aria-describedby="terms-checkbox-invalid-error"
        />
        <FieldLabel for="terms-checkbox-invalid">Accept terms and conditions</FieldLabel>
      </Field>
      <FieldError id="terms-checkbox-invalid-error">Accept the terms to continue.</FieldError>
    </FieldGroup>
  )
}

/** A checkbox with its label. */
export function CheckboxBasic() {
  return () => (
    <FieldGroup mix={styles.narrow}>
      <Field orientation="horizontal">
        <Checkbox id="terms-checkbox-basic" name="terms-checkbox-basic" />
        <FieldLabel for="terms-checkbox-basic">Accept terms and conditions</FieldLabel>
      </Field>
    </FieldGroup>
  )
}

/** A label with a description the checkbox points at. */
export function CheckboxWithDescription() {
  return () => (
    <FieldGroup mix={styles.medium}>
      <Field orientation="horizontal">
        <Checkbox
          id="terms-checkbox-desc"
          name="terms-checkbox-desc"
          defaultChecked
          aria-describedby="terms-checkbox-desc-description"
        />
        <FieldContent>
          <FieldLabel for="terms-checkbox-desc">Accept terms and conditions</FieldLabel>
          <FieldDescription id="terms-checkbox-desc-description">
            By clicking this checkbox, you agree to the terms and conditions.
          </FieldDescription>
        </FieldContent>
      </Field>
    </FieldGroup>
  )
}

/** A disabled checkbox in a disabled field, which the form leaves out. */
export function CheckboxDisabled() {
  return () => (
    <FieldGroup mix={styles.narrow}>
      <Field orientation="horizontal" disabled>
        <Checkbox id="toggle-checkbox-disabled" name="toggle-checkbox-disabled" disabled />
        <FieldLabel for="toggle-checkbox-disabled">Enable notifications</FieldLabel>
      </Field>
    </FieldGroup>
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
    <FieldSet>
      <FieldLegend variant="label">Show these items on the desktop:</FieldLegend>
      <FieldDescription>Select the items you want to show on the desktop.</FieldDescription>
      <FieldGroup mix={styles.gapSmall}>
        {desktopItems.map((item) => (
          <Field key={item.id} orientation="horizontal">
            <Checkbox
              id={`finder-pref-${item.id}`}
              name="desktop"
              value={item.id}
              defaultChecked={item.checked || undefined}
            />
            <FieldLabel for={`finder-pref-${item.id}`} mix={styles.normalWeight}>
              {item.label}
            </FieldLabel>
          </Field>
        ))}
      </FieldGroup>
    </FieldSet>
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
                  <Checkbox
                    id="select-all-checkbox"
                    name="select-all-checkbox"
                    aria-label="Select all"
                    checked={all}
                    indeterminate={some}
                    mix={on('change', (event) =>
                      select(
                        people.map((person) => person.id),
                        event.currentTarget.checked,
                      ),
                    )}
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
                    <Checkbox
                      id={`row-${person.id}-checkbox`}
                      name="people"
                      value={person.id}
                      aria-label={`Select ${person.name}`}
                      checked={selected.has(person.id)}
                      mix={on('change', (event) => select([person.id], event.currentTarget.checked))}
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
export function CheckboxRtl() {
  return () => (
    <FieldGroup dir="rtl" lang="ar" mix={styles.wide}>
      <Field orientation="horizontal">
        <Checkbox id="terms-checkbox-rtl" name="terms-checkbox" />
        <label for="terms-checkbox-rtl" mix={label()}>
          قبول الشروط والأحكام
        </label>
      </Field>
      <Field orientation="horizontal">
        <Checkbox
          id="terms-checkbox-2-rtl"
          name="terms-checkbox-2"
          defaultChecked
          aria-describedby="terms-checkbox-2-rtl-description"
        />
        <FieldContent>
          <FieldLabel for="terms-checkbox-2-rtl">قبول الشروط والأحكام</FieldLabel>
          <FieldDescription id="terms-checkbox-2-rtl-description">
            بالنقر على هذا المربع، فإنك توافق على الشروط.
          </FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal" disabled>
        <Checkbox id="toggle-checkbox-rtl" name="toggle-checkbox" disabled />
        <FieldLabel for="toggle-checkbox-rtl">تفعيل الإشعارات</FieldLabel>
      </Field>
      <FieldLabel>
        <Field orientation="horizontal">
          <Checkbox
            id="toggle-checkbox-2-rtl"
            name="toggle-checkbox-2"
            aria-labelledby="toggle-checkbox-2-rtl-title"
            aria-describedby="toggle-checkbox-2-rtl-description"
          />
          <FieldContent>
            <FieldTitle id="toggle-checkbox-2-rtl-title">تفعيل الإشعارات</FieldTitle>
            <FieldDescription id="toggle-checkbox-2-rtl-description">
              يمكنك تفعيل أو إلغاء تفعيل الإشعارات في أي وقت.
            </FieldDescription>
          </FieldContent>
        </Field>
      </FieldLabel>
    </FieldGroup>
  )
}

/** Checkboxes with a title and a description each, in choice cards: the whole card is the label. */
export function CheckboxWithTitle() {
  return () => (
    <FieldGroup mix={styles.wide}>
      <FieldLabel>
        <Field orientation="horizontal">
          <Checkbox
            name="notifications-card"
            defaultChecked
            aria-labelledby="notifications-card-title"
            aria-describedby="notifications-card-description"
          />
          <FieldContent>
            <FieldTitle id="notifications-card-title">Enable notifications</FieldTitle>
            <FieldDescription id="notifications-card-description">
              You can enable or disable notifications at any time.
            </FieldDescription>
          </FieldContent>
        </Field>
      </FieldLabel>
      <FieldLabel>
        <Field orientation="horizontal" disabled>
          <Checkbox
            name="notifications-card-disabled"
            disabled
            aria-labelledby="notifications-card-disabled-title"
            aria-describedby="notifications-card-disabled-description"
          />
          <FieldContent>
            <FieldTitle id="notifications-card-disabled-title">Enable notifications</FieldTitle>
            <FieldDescription id="notifications-card-disabled-description">
              Disabled: your workspace manages notifications.
            </FieldDescription>
          </FieldContent>
        </Field>
      </FieldLabel>
    </FieldGroup>
  )
}
