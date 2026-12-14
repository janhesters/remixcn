// The alternate canvas's form cards, after the Invoice, Shipping Address,
// Report Bug, Feedback Form, Book Appointment, GitHub Profile and
// Contributions & Activity cards of shadcn/create's preview block (MIT,
// Copyright (c) 2023 shadcn; SOURCES.md names the files). Each form keeps
// what it gets on the card: a submit says what an app would send, and
// nothing leaves the frame.
import { clientEntry, css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { Alert, AlertDescription, AlertTitle } from '../../../../registry/ui/alert.tsx'
import { badge } from '../../../../registry/ui/badge.tsx'
import { button } from '../../../../registry/ui/button.tsx'
import { card } from '../../../../registry/ui/card.tsx'
import { checkbox } from '../../../../registry/ui/checkbox.tsx'
import { field } from '../../../../registry/ui/field.tsx'
import { input } from '../../../../registry/ui/input.tsx'
import { nativeSelect } from '../../../../registry/ui/native-select.tsx'
import { select } from '../../../../registry/ui/select.tsx'
import { table } from '../../../../registry/ui/table.tsx'
import { textarea } from '../../../../registry/ui/textarea.tsx'
import { onToggleGroupChange, toggleGroup } from '../../../../registry/ui/toggle-group.tsx'
import { keptOnCard, underSera } from './create-alternate-preset.ts'
import { Status } from './showcase-cards.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const styles = {
  full: css({ width: '100%' }),
  pushEnd: css({ marginInlineStart: 'auto' }),
  pair: css({ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: space(3) }),
  pairGroup: css({ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }),
  numeric: css({ textAlign: 'end', fontVariantNumeric: 'tabular-nums' }),
  steps: css({ minHeight: space(24), resize: 'none' }),
  normal: css({ fontWeight: 400 }),
  wrap: css({ whiteSpace: 'normal' }),
  stack: css({ display: 'flex', flexDirection: 'column', gap: space(4) }),
  bugActions: css({ justifyContent: 'flex-end', [underSera]: { justifyContent: 'center' } }),
  seraGrow: css({ [underSera]: { flex: '1 1 0' } }),
  seraFull: css({ [underSera]: { width: '100%' } }),
  profile: css({ width: '100%', maxWidth: '28rem', marginInline: 'auto' }),
  link: css({ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '4px' }),
  hiddenLegend: css({
    position: 'absolute',
    width: '1px',
    height: '1px',
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    whiteSpace: 'nowrap',
  }),
}

/** Keeps a form's submit on the card: it says what an app would send. */
function keepSubmit(say: (form: HTMLFormElement) => string, handle: Handle, set: (message: string) => void) {
  return on<HTMLFormElement>('submit', (event) => {
    event.preventDefault()
    set(say(event.currentTarget as HTMLFormElement))
    void handle.update()
  })
}

const invoiceItems = [
  { item: 'Design System License', qty: 1, unitPrice: 499 },
  { item: 'Priority Support', qty: 12, unitPrice: 99 },
  { item: 'Custom Components', qty: 3, unitPrice: 250 },
]

const subtotal = invoiceItems.reduce((sum, row) => sum + row.qty * row.unitPrice, 0)
const tax = 0
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 })

/** An open invoice: its three lines with the subtotal, tax and total due, Download PDF and Pay Now. */
export const Invoice = clientEntry(import.meta.url, function Invoice(handle: Handle) {
  let message = ''
  let say = (text: string) =>
    on<HTMLElement>('click', () => {
      message = text
      void handle.update()
    })

  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <div mix={card.title()}>Invoice #INV-2847</div>
        <div mix={card.description()}>Due March 30, 2026</div>
        <div mix={card.action()}>
          <span mix={badge({ variant: 'secondary' })}>Pending</span>
        </div>
      </div>
      <div mix={card.content()}>
        <div role="region" aria-label="Invoice #INV-2847 items" tabIndex={0} mix={table.container()}>
          <table aria-label="Invoice #INV-2847" mix={table()}>
            <thead mix={table.header()}>
              <tr mix={table.row()}>
                <th mix={table.head()}>Item</th>
                <th mix={[table.head(), styles.numeric]}>Qty</th>
                <th mix={[table.head(), styles.numeric]}>Rate</th>
                <th mix={[table.head(), styles.numeric]}>Amount</th>
              </tr>
            </thead>
            <tbody mix={table.body()}>
              {invoiceItems.map((row) => (
                <tr key={row.item} mix={table.row()}>
                  <td mix={[table.cell(), styles.wrap]}>{row.item}</td>
                  <td mix={[table.cell(), styles.numeric]}>{row.qty}</td>
                  <td mix={[table.cell(), styles.numeric]}>{currency.format(row.unitPrice)}</td>
                  <td mix={[table.cell(), styles.numeric]}>{currency.format(row.qty * row.unitPrice)}</td>
                </tr>
              ))}
              {[
                { label: 'Subtotal', value: subtotal },
                { label: 'Tax', value: tax },
                { label: 'Total Due', value: subtotal + tax },
              ].map((row) => (
                <tr key={row.label} mix={table.row()}>
                  <th scope="row" colSpan={3} mix={[table.head(), styles.numeric, styles.normal]}>
                    {row.label}
                  </th>
                  <td mix={[table.cell(), styles.numeric]}>{currency.format(row.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Status message={message} />
      </div>
      <div mix={card.footer()}>
        <button
          mix={[
            button({ variant: 'outline', size: 'sm' }),
            say('The PDF downloads in an app. This preview downloads nothing.'),
          ]}
        >
          Download PDF
        </button>
        <button
          mix={[
            button({ size: 'sm' }),
            styles.pushEnd,
            say('Payment happens in an app. This preview charges nothing.'),
          ]}
        >
          Pay Now
        </button>
      </div>
    </div>
  )
})

const states = [
  { label: 'California', value: 'CA' },
  { label: 'New York', value: 'NY' },
  { label: 'Texas', value: 'TX' },
]

const countries = [
  { label: 'United States', value: 'US' },
  { label: 'Canada', value: 'CA' },
  { label: 'United Kingdom', value: 'UK' },
]

/** A shipping address with a state and a country to choose, Save as default, Cancel and Save Address. */
export const ShippingAddress = clientEntry(import.meta.url, function ShippingAddress(handle: Handle) {
  let message = ''
  let form: HTMLFormElement | undefined

  return () => {
    let id = handle.id
    return (
      <div mix={card()}>
        <div mix={card.header()}>
          <div mix={card.title()}>Shipping Address</div>
          <div mix={card.description()}>Where should we deliver?</div>
        </div>
        <div mix={card.content()}>
          <form
            id={`${id}-form`}
            method={keptOnCard}
            mix={[
              ref((node) => void (form = node as HTMLFormElement)),
              keepSubmit(
                (form) => {
                  let data = new FormData(form)
                  let city = String(data.get('city') ?? '').trim() || 'the city'
                  let state = states.find((entry) => entry.value === data.get('state'))?.label ?? 'the state'
                  return `An app would save the address in ${city}, ${state}. This preview saves nothing.`
                },
                handle,
                (text) => void (message = text),
              ),
              on('reset', () => {
                message = 'The address is back to where it started.'
                void handle.update()
              }),
            ]}
          >
            <div mix={field.group()}>
              <div mix={field()}>
                <label for={`${id}-street`} mix={field.label()}>
                  Street address
                </label>
                <input
                  id={`${id}-street`}
                  name="street"
                  autocomplete="off"
                  placeholder="123 Main Street"
                  mix={input()}
                />
              </div>
              <div mix={field()}>
                <label for={`${id}-apt`} mix={field.label()}>
                  Apt / Suite
                </label>
                <input id={`${id}-apt`} name="apt" autocomplete="off" placeholder="Apt 4B" mix={input()} />
              </div>
              <div mix={[field.group(), styles.pairGroup]}>
                <div mix={field()}>
                  <label for={`${id}-city`} mix={field.label()}>
                    City
                  </label>
                  <input id={`${id}-city`} name="city" autocomplete="off" placeholder="San Francisco" mix={input()} />
                </div>
                <div mix={field()}>
                  <label for={`${id}-state`} mix={field.label()}>
                    State
                  </label>
                  <select.Context name="state" defaultValue="CA">
                    <button id={`${id}-state`} mix={[select.trigger(), styles.full]}>
                      <span mix={select.value()} />
                    </button>
                    <select.Portal>
                      <div mix={select.content()}>
                        <div mix={select.scrollButton({ direction: 'up' })} />
                        <div mix={select.group()}>
                          {states.map((entry) => (
                            <div key={entry.value} mix={select.item({ value: entry.value })}>
                              {entry.label}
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
                </div>
              </div>
              <div mix={[field.group(), styles.pairGroup]}>
                <div mix={field()}>
                  <label for={`${id}-zip`} mix={field.label()}>
                    ZIP Code
                  </label>
                  <input
                    id={`${id}-zip`}
                    name="zip"
                    autocomplete="off"
                    inputMode="numeric"
                    placeholder="94102"
                    mix={input()}
                  />
                </div>
                <div mix={field()}>
                  <label for={`${id}-country`} mix={field.label()}>
                    Country
                  </label>
                  <select.Context name="country" defaultValue="US">
                    <button id={`${id}-country`} mix={[select.trigger(), styles.full]}>
                      <span mix={select.value()} />
                    </button>
                    <select.Portal>
                      <div mix={select.content()}>
                        <div mix={select.scrollButton({ direction: 'up' })} />
                        <div mix={select.group()}>
                          {countries.map((entry) => (
                            <div key={entry.value} mix={select.item({ value: entry.value })}>
                              {entry.label}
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
                </div>
              </div>
              <div mix={field({ orientation: 'horizontal' })}>
                <input type="checkbox" id={`${id}-default`} name="default" defaultChecked mix={checkbox()} />
                <label for={`${id}-default`} mix={[field.label(), styles.normal]}>
                  Save as default address
                </label>
              </div>
            </div>
          </form>
          <Status message={message} />
        </div>
        <div mix={card.footer()}>
          <button mix={[button({ variant: 'outline', size: 'sm' }), on<HTMLElement>('click', () => form?.reset())]}>
            Cancel
          </button>
          <button type="submit" form={`${id}-form`} mix={[button({ size: 'sm' }), styles.pushEnd]}>
            Save Address
          </button>
        </div>
      </div>
    )
  }
})

const severities = [
  { label: 'Critical', value: 'critical' },
  { label: 'High', value: 'high' },
  { label: 'Medium', value: 'medium' },
  { label: 'Low', value: 'low' },
]

const areas = [
  { label: 'Dashboard', value: 'dashboard' },
  { label: 'Auth', value: 'auth' },
  { label: 'API', value: 'api' },
  { label: 'Billing', value: 'billing' },
]

/**
 * A bug report: a title, a severity and a component to choose, the steps,
 * Attach File, which opens the browser's picker and names the files, and
 * Submit Bug, which says what an app would file.
 */
export const ReportBug = clientEntry(import.meta.url, function ReportBug(handle: Handle) {
  let message = ''
  let picker: HTMLInputElement | undefined
  let attached: string[] = []

  return () => {
    let id = handle.id
    return (
      <div mix={card()}>
        <div mix={card.header()}>
          <div mix={card.title()}>Report Bug</div>
          <div mix={card.description()}>Help us fix issues faster.</div>
        </div>
        <div mix={card.content()}>
          <form
            id={`${id}-form`}
            method={keptOnCard}
            mix={keepSubmit(
              (form) => {
                let data = new FormData(form)
                let title = String(data.get('title') ?? '').trim()
                let severity = severities.find((entry) => entry.value === data.get('severity'))?.label ?? 'Medium'
                let files = attached.length
                  ? ` with ${attached.length} ${attached.length === 1 ? 'file' : 'files'}`
                  : ''
                return title
                  ? `An app would file “${title}” as ${severity}${files}. This preview files nothing.`
                  : 'Give the bug a title first.'
              },
              handle,
              (text) => void (message = text),
            )}
          >
            <div mix={field.group()}>
              <div mix={field()}>
                <label for={`${id}-title`} mix={field.label()}>
                  Title
                </label>
                <input
                  id={`${id}-title`}
                  name="title"
                  autocomplete="off"
                  placeholder="Brief description of the issue"
                  mix={input()}
                />
              </div>
              <div mix={styles.pair}>
                <div mix={field()}>
                  <label for={`${id}-severity`} mix={field.label()}>
                    Severity
                  </label>
                  <select.Context name="severity" defaultValue="medium">
                    <button id={`${id}-severity`} mix={[select.trigger(), styles.full]}>
                      <span mix={select.value()} />
                    </button>
                    <select.Portal>
                      <div mix={select.content()}>
                        <div mix={select.scrollButton({ direction: 'up' })} />
                        <div mix={select.group()}>
                          {severities.map((entry) => (
                            <div key={entry.value} mix={select.item({ value: entry.value })}>
                              {entry.label}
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
                </div>
                <div mix={field()}>
                  <label for={`${id}-component`} mix={field.label()}>
                    Component
                  </label>
                  <select.Context name="component" defaultValue="dashboard">
                    <button id={`${id}-component`} mix={[select.trigger(), styles.full]}>
                      <span mix={select.value()} />
                    </button>
                    <select.Portal>
                      <div mix={select.content()}>
                        <div mix={select.scrollButton({ direction: 'up' })} />
                        <div mix={select.group()}>
                          {areas.map((entry) => (
                            <div key={entry.value} mix={select.item({ value: entry.value })}>
                              {entry.label}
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
                </div>
              </div>
              <div mix={field()}>
                <label for={`${id}-steps`} mix={field.label()}>
                  Steps to reproduce
                </label>
                <textarea
                  id={`${id}-steps`}
                  name="steps"
                  placeholder={'1. Go to\n2. Click on\n3. Observe...'}
                  mix={[textarea(), styles.steps]}
                />
              </div>
            </div>
            <input
              type="file"
              multiple
              hidden
              tabIndex={-1}
              mix={[
                ref((node) => void (picker = node as HTMLInputElement)),
                on('change', (event) => {
                  attached = [...(event.currentTarget.files ?? [])].map((file) => file.name)
                  message = attached.length ? `Attached: ${attached.join(', ')}.` : 'No file attached.'
                  event.currentTarget.value = ''
                  void handle.update()
                }),
              ]}
            />
          </form>
          <Status message={message} />
        </div>
        <div mix={card.footer()}>
          <div mix={[field({ orientation: 'horizontal' }), styles.bugActions]}>
            <button
              mix={[button({ variant: 'outline' }), styles.seraGrow, on<HTMLElement>('click', () => picker?.click())]}
            >
              Attach File
            </button>
            <button type="submit" form={`${id}-form`} mix={[button(), styles.seraGrow]}>
              Submit Bug
            </button>
          </div>
        </div>
      </div>
    )
  }
})

const topics = [
  { value: 'ai', label: 'AI' },
  { value: 'accounts-and-access-controls', label: 'Accounts and Access Controls' },
  { value: 'billing', label: 'Billing' },
  { value: 'cdn', label: 'CDN (Firewall, Caching)' },
  { value: 'ci-cd', label: 'CI/CD (Builds, Deployments, Environment Variables)' },
  { value: 'dashboard-interface', label: 'Dashboard Interface (Navigation, UI Issues)' },
  { value: 'domains', label: 'Domains' },
  { value: 'frameworks', label: 'Frameworks' },
  { value: 'marketplace-and-integrations', label: 'Marketplace and Integrations' },
  { value: 'observability', label: 'Observability (Observability, Logs, Monitoring)' },
  { value: 'storage', label: 'Storage' },
]

/** A topic among eleven and the feedback, with Submit outside the form. */
export const FeedbackForm = clientEntry(import.meta.url, function FeedbackForm(handle: Handle) {
  let message = ''

  return () => {
    let id = handle.id
    return (
      <div mix={card()}>
        <div mix={card.content()}>
          <form
            id={`${id}-form`}
            method={keptOnCard}
            mix={keepSubmit(
              (form) => {
                let topic = topics.find((entry) => entry.value === new FormData(form).get('topic'))
                return topic
                  ? `An app would send your feedback about ${topic.label}. This preview sends nothing.`
                  : 'Choose a topic first.'
              },
              handle,
              (text) => void (message = text),
            )}
          >
            <div mix={field.group()}>
              <div mix={field()}>
                <label for={`${id}-topic`} mix={field.label()}>
                  Topic
                </label>
                <select id={`${id}-topic`} name="topic" mix={nativeSelect()}>
                  <option value="">Select a topic</option>
                  {topics.map((topic) => (
                    <option key={topic.value} value={topic.value}>
                      {topic.label}
                    </option>
                  ))}
                </select>
              </div>
              <div mix={field()}>
                <label for={`${id}-feedback`} mix={field.label()}>
                  Feedback
                </label>
                <textarea
                  id={`${id}-feedback`}
                  name="feedback"
                  placeholder="Your feedback helps us improve..."
                  mix={textarea()}
                />
              </div>
            </div>
          </form>
          <Status message={message} />
        </div>
        <div mix={card.footer()}>
          <button type="submit" form={`${id}-form`} mix={[button(), styles.seraFull]}>
            Submit
          </button>
        </div>
      </div>
    )
  }
})

const times = ['9:00 AM', '10:30 AM', '11:00 AM', '1:30 PM']

/** Four times on one day, the first picked, a note for new patients, and Book Appointment. */
export const BookAppointment = clientEntry(import.meta.url, function BookAppointment(handle: Handle) {
  let picked = ['slot-0']
  let message = ''

  return () => {
    let label = `${handle.id}-day`
    return (
      <div mix={card()}>
        <div mix={card.header()}>
          <div mix={card.title()}>Book Appointment</div>
          <div mix={card.description()}>Dr. Sarah Chen · Cardiology</div>
        </div>
        <div mix={[card.content(), styles.stack]}>
          <div mix={field.group()}>
            <div mix={field()}>
              <label id={label} mix={field.label()}>
                Available on March 18, 2026
              </label>
              <toggleGroup.Context spacing={2} value={picked}>
                <div
                  aria-labelledby={label}
                  mix={[
                    toggleGroup.root(),
                    onToggleGroupChange((event) => {
                      picked = event.value
                      void handle.update()
                    }),
                  ]}
                >
                  {times.map((time, index) => (
                    <button key={time} mix={toggleGroup.item({ value: `slot-${index}` })}>
                      {time}
                    </button>
                  ))}
                </div>
              </toggleGroup.Context>
            </div>
          </div>
          <Alert>
            <AlertTitle>New patient?</AlertTitle>
            <AlertDescription>Please arrive 15 minutes early.</AlertDescription>
          </Alert>
          <Status message={message} />
        </div>
        <div mix={card.footer()}>
          <button
            mix={[
              button(),
              styles.full,
              on<HTMLElement>('click', () => {
                let slot = times[Number(picked[0]?.replace('slot-', ''))]
                message = slot
                  ? `An app would book March 18, 2026 at ${slot}. This preview books nothing.`
                  : 'Pick a time first.'
                void handle.update()
              }),
            ]}
          >
            Book Appointment
          </button>
        </div>
      </div>
    )
  }
})

/** A profile's name, public email and bio, with Save Profile outside the form. */
export const GithubProfile = clientEntry(import.meta.url, function GithubProfile(handle: Handle) {
  let message = ''

  return () => {
    let id = handle.id
    return (
      <div mix={[card(), styles.profile]}>
        <div mix={card.header()}>
          <div mix={card.title()}>Profile</div>
          <div mix={card.description()}>Manage your profile information.</div>
        </div>
        <div mix={card.content()}>
          <form
            id={`${id}-form`}
            method={keptOnCard}
            mix={keepSubmit(
              (form) => {
                let email = String(new FormData(form).get('email') ?? '')
                return `An app would save the profile with ${email} as its public email. This preview saves nothing.`
              },
              handle,
              (text) => void (message = text),
            )}
          >
            <div mix={field.group()}>
              <div mix={field()}>
                <label for={`${id}-name`} mix={field.label()}>
                  Name
                </label>
                <input id={`${id}-name`} name="name" autocomplete="off" placeholder="acme" mix={input()} />
                <p mix={field.description()}>
                  Your name may appear around the site where you contribute or are mentioned. You can remove it at any
                  time.
                </p>
              </div>
              <div mix={field()}>
                <label for={`${id}-email`} mix={field.label()}>
                  Public Email
                </label>
                <select id={`${id}-email`} name="email" mix={nativeSelect()}>
                  <option value="m@example.com">m@example.com</option>
                  <option value="m@example.org">m@example.org</option>
                </select>
                <p mix={field.description()}>
                  You can manage verified email addresses in your{' '}
                  <a
                    href="#email-settings"
                    mix={[
                      styles.link,
                      on<HTMLElement>('click', (event) => {
                        event.preventDefault()
                        message = 'Email settings open in an app. This preview links nowhere.'
                        void handle.update()
                      }),
                    ]}
                  >
                    email settings
                  </a>
                  .
                </p>
              </div>
              <div mix={field()}>
                <label for={`${id}-bio`} mix={field.label()}>
                  Bio
                </label>
                <textarea
                  id={`${id}-bio`}
                  name="bio"
                  placeholder="Tell us a little bit about yourself"
                  mix={textarea()}
                />
                <p mix={field.description()}>You can @mention other users and organizations to link to them.</p>
              </div>
            </div>
          </form>
          <Status message={message} />
        </div>
        <div mix={card.footer()}>
          <button type="submit" form={`${id}-form`} mix={[button(), styles.seraFull]}>
            Save Profile
          </button>
        </div>
      </div>
    )
  }
})

/** One setting, a private profile, with Save Changes outside the form. */
export const ContributionsActivity = clientEntry(import.meta.url, function ContributionsActivity(handle: Handle) {
  let message = ''

  return () => {
    let id = handle.id
    return (
      <div mix={card()}>
        <div mix={card.header()}>
          <div mix={card.title()}>Contributions & Activity</div>
          <div mix={card.description()}>Manage your contributions and activity visibility.</div>
        </div>
        <div mix={card.content()}>
          <form
            id={`${id}-form`}
            method={keptOnCard}
            mix={keepSubmit(
              (form) =>
                new FormData(form).has('private')
                  ? 'An app would make the profile private. This preview saves nothing.'
                  : 'An app would keep the profile public. This preview saves nothing.',
              handle,
              (text) => void (message = text),
            )}
          >
            <div mix={field.group()}>
              <fieldset mix={field.set()}>
                <legend mix={[field.legend(), styles.hiddenLegend]}>Contributions & activity</legend>
                <div mix={field.group()}>
                  <div mix={field({ orientation: 'horizontal' })}>
                    <input type="checkbox" id={`${id}-private`} name="private" mix={checkbox()} />
                    <div mix={field.content()}>
                      <label for={`${id}-private`} mix={field.label()}>
                        Make profile private and hide activity
                      </label>
                      <p mix={field.description()}>
                        Enabling this will hide your contributions and activity from your profile and from social
                        features like followers, stars, feeds, leaderboards and releases.
                      </p>
                    </div>
                  </div>
                </div>
              </fieldset>
            </div>
          </form>
          <Status message={message} />
        </div>
        <div mix={card.footer()}>
          <button type="submit" form={`${id}-form`} mix={[button(), styles.seraFull]}>
            Save Changes
          </button>
        </div>
      </div>
    )
  }
})
