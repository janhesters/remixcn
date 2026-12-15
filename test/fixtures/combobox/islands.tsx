// Client entries of the Combobox fixture page: a form whose single and
// multiple comboboxes each offer an item with an empty value, beside the
// placeholder's empty value, so the browser tests can tell them apart (#631).
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { XIcon } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { combobox } from '#remixcn/ui/combobox.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'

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
          <combobox.Context name="status" items={statuses} defaultValue={statuses[1]}>
            <div mix={[inputGroup(), combobox.box()]}>
              <input id={statusId} placeholder="Select a status" mix={[inputGroup.control(), combobox.input()]} />
              <div mix={inputGroup.addon({ align: 'inline-end' })}>
                <button aria-label="Show suggestions" mix={combobox.toggle()} />
              </div>
            </div>
            <combobox.Portal>
              <div mix={combobox.content()}>
                <div mix={combobox.empty()}>No statuses found.</div>
                <div mix={combobox.list()}>
                  {statuses.map((status) => (
                    <div key={status.label} mix={combobox.item(status)}>
                      {status.label}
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
        <div mix={field()}>
          <label for={labelsId} mix={field.label()}>
            Labels
          </label>
          <combobox.Context name="labels" multiple items={labels} defaultValue={[labels[1]]}>
            <div mix={combobox.chips()}>
              <combobox.Values>
                {(values: Choice[]) => (
                  <>
                    {values.map((choice) => (
                      <span key={choice.label} mix={combobox.chip(choice)}>
                        {choice.label}
                        <button mix={combobox.chipRemove(choice)}>
                          <XIcon />
                        </button>
                      </span>
                    ))}
                    <input id={labelsId} placeholder="Add labels" mix={combobox.input()} />
                  </>
                )}
              </combobox.Values>
            </div>
            <combobox.Portal>
              <div mix={combobox.content()}>
                <div mix={combobox.empty()}>No labels found.</div>
                <div mix={combobox.list()}>
                  {labels.map((choice) => (
                    <div key={choice.label} mix={combobox.item(choice)}>
                      {choice.label}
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
          <combobox.Context name="owner" defaultValue={owners[1]}>
            <div mix={[inputGroup(), combobox.box()]}>
              <input id={ownerId} placeholder="Select an owner" mix={[inputGroup.control(), combobox.input()]} />
              <div mix={inputGroup.addon({ align: 'inline-end' })}>
                <button aria-label="Show suggestions" mix={combobox.toggle()} />
              </div>
            </div>
            <combobox.Portal>
              <div mix={combobox.content()}>
                <div mix={combobox.list()}>
                  {owners.map((owner) => (
                    <div key={owner.label} mix={combobox.item(owner)}>
                      {owner.label}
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
        <div mix={field()}>
          <label for={dueId} mix={field.label()}>
            Due
          </label>
          <combobox.Context name="due" filteredItems={dues} defaultValue={dues[1]}>
            <div mix={[inputGroup(), combobox.box()]}>
              <input id={dueId} placeholder="Select a due date" mix={[inputGroup.control(), combobox.input()]} />
              <div mix={inputGroup.addon({ align: 'inline-end' })}>
                <button aria-label="Show suggestions" mix={combobox.toggle()} />
              </div>
            </div>
            <combobox.Portal>
              <div mix={combobox.content()}>
                <div mix={combobox.list()}>
                  {dues.map((due) => (
                    <div key={due.label} mix={combobox.item(due)}>
                      {due.label}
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
      </div>
      <div mix={rowStyles}>
        <button type="submit" mix={button()}>
          Submit
        </button>
      </div>
    </form>
  )
})
