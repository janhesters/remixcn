// Client entries of the Combobox fixture page: a form whose single and
// multiple comboboxes each offer an item with an empty value, beside the
// placeholder's empty value, so the browser tests can tell them apart (#631).
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
} from '#remixcn/ui/combobox.tsx'
import { field } from '#remixcn/ui/field.tsx'

interface Choice {
  value: string
  label: string
}

const statuses: Choice[] = [
  { value: '', label: 'None' },
  { value: 'open', label: 'Open' },
  { value: 'paid', label: 'Paid' },
]

const labels: Choice[] = [
  { value: '', label: 'Unlabelled' },
  { value: 'urgent', label: 'Urgent' },
  { value: 'billing', label: 'Billing' },
]

const formStyles = css({ display: 'grid', gap: 'calc(var(--spacing) * 4)', width: 'min(100%, 24rem)' })
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', gap: 'calc(var(--spacing) * 2)' })

function ChoiceList() {
  return () => (
    <ComboboxList>
      {(choice: Choice) => (
        <ComboboxItem key={choice.label} value={choice}>
          {choice.label}
        </ComboboxItem>
      )}
    </ComboboxList>
  )
}

/** An item whose value is empty, None or Unlabelled, chosen apart from the placeholder. */
export const EmptyValueChoices = clientEntry(import.meta.url, function EmptyValueChoices(handle: Handle) {
  let statusId = `${handle.id}-status`
  let labelsId = `${handle.id}-labels`

  return () => (
    <form method="get" action="/echo" mix={formStyles}>
      <div mix={field.group()}>
        <div mix={field()}>
          <label for={statusId} mix={field.label()}>
            Status
          </label>
          <Combobox name="status" items={statuses} defaultValue={statuses[1]}>
            <ComboboxInput id={statusId} placeholder="Select a status" />
            <ComboboxContent>
              <ComboboxEmpty>No statuses found.</ComboboxEmpty>
              <ChoiceList />
            </ComboboxContent>
          </Combobox>
        </div>
        <div mix={field()}>
          <label for={labelsId} mix={field.label()}>
            Labels
          </label>
          <Combobox name="labels" multiple items={labels} defaultValue={[labels[1]]}>
            <ComboboxChips>
              <ComboboxValue>
                {(values: Choice[]) => (
                  <>
                    {values.map((choice) => (
                      <ComboboxChip key={choice.label}>{choice.label}</ComboboxChip>
                    ))}
                    <ComboboxChipsInput id={labelsId} placeholder="Add labels" />
                  </>
                )}
              </ComboboxValue>
            </ComboboxChips>
            <ComboboxContent>
              <ComboboxEmpty>No labels found.</ComboboxEmpty>
              <ChoiceList />
            </ComboboxContent>
          </Combobox>
        </div>
      </div>
      <div mix={rowStyles}>
        <button type="submit" mix={button()}>
          Submit
        </button>
        <button type="reset" mix={button({ variant: 'outline' })}>
          Reset
        </button>
      </div>
    </form>
  )
})

const owners: Choice[] = [
  { value: '', label: 'None' },
  { value: 'ada', label: 'Ada' },
  { value: 'grace', label: 'Grace' },
]

const dues: Choice[] = [
  { value: '', label: 'None' },
  { value: 'today', label: 'Today' },
  { value: 'tomorrow', label: 'Tomorrow' },
]

/** The same handoff for items the list registers: written by hand, or passed only as filteredItems. */
export const ListedEmptyValueChoices = clientEntry(import.meta.url, function ListedEmptyValueChoices(handle: Handle) {
  let ownerId = `${handle.id}-owner`
  let dueId = `${handle.id}-due`

  return () => (
    <form method="get" action="/echo" mix={formStyles}>
      <div mix={field.group()}>
        <div mix={field()}>
          <label for={ownerId} mix={field.label()}>
            Owner
          </label>
          <Combobox name="owner" defaultValue={owners[1]}>
            <ComboboxInput id={ownerId} placeholder="Select an owner" />
            <ComboboxContent>
              <ComboboxList>
                {owners.map((owner) => (
                  <ComboboxItem key={owner.label} value={owner}>
                    {owner.label}
                  </ComboboxItem>
                ))}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </div>
        <div mix={field()}>
          <label for={dueId} mix={field.label()}>
            Due
          </label>
          <Combobox name="due" filteredItems={dues} defaultValue={dues[1]}>
            <ComboboxInput id={dueId} placeholder="Select a due date" />
            <ComboboxContent>
              <ChoiceList />
            </ComboboxContent>
          </Combobox>
        </div>
      </div>
      <div mix={rowStyles}>
        <button type="submit" mix={button()}>
          Submit
        </button>
      </div>
    </form>
  )
})
