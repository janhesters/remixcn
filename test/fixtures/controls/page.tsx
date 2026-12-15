// The controls showcase: a synthetic page with every example of Checkbox,
// Radio Group, Switch, Toggle and Toggle Group, a native form, and a
// right-to-left panel. It is a local fixture for tests and screenshots, not
// the public site.
import type { ScriptEntry } from 'remix/assets'
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { ImportMap } from 'remix/component/server'

import { Checkbox } from '#remixcn/ui/checkbox.tsx'
import { radio, radioGroup } from '#remixcn/ui/radio-group.tsx'
import { Switch } from '#remixcn/ui/switch.tsx'

import * as checkbox from '../../../registry/examples/checkbox-example.tsx'
import * as radioGroupExamples from '../../../registry/examples/radio-group-example.tsx'
import * as switches from '../../../registry/examples/switch-example.tsx'
import * as toggleGroup from '../../../registry/examples/toggle-group-example.tsx'
import * as toggle from '../../../registry/examples/toggle-example.tsx'
import { ReadOnlyInvoice } from './islands.tsx'
import * as styles from './styles.ts'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const shrinkingColumn = 'minmax(0, 1fr)'

const pageStyles = css({
  maxWidth: '72rem',
  marginInline: 'auto',
  padding: space(6),
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  gap: space(12),
  '@media (max-width: 40rem)': { padding: space(4), gap: space(10) },
})
const headerStyles = css({
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  gap: space(2),
  '& p': { margin: 0, maxWidth: '44rem' },
})
const titleStyles = css({
  fontSize: 'var(--text-3xl)',
  lineHeight: 'var(--text-3xl--line-height)',
  margin: 0,
  fontWeight: 600,
  letterSpacing: '-0.025em',
})
const sectionStyles = css({ display: 'grid', gridTemplateColumns: shrinkingColumn, gap: space(4) })
const sectionTitleStyles = css({
  fontSize: 'var(--text-xl)',
  lineHeight: 'var(--text-xl--line-height)',
  margin: 0,
  fontWeight: 600,
})
const gridStyles = css({
  display: 'grid',
  gap: space(4),
  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 20rem), 1fr))',
  alignItems: 'start',
})
const exampleStyles = css({
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  gap: space(4),
  minWidth: 0,
  padding: space(5),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-xl)',
  '& h3': {
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    margin: 0,
    fontWeight: 500,
    color: 'var(--muted-foreground)',
  },
})
const formStyles = css({ display: 'grid', gridTemplateColumns: shrinkingColumn, gap: space(6), maxWidth: '36rem' })
const buttonStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: space(9),
  paddingInline: space(4),
  border: '1px solid var(--input)',
  borderRadius: 'var(--radius-md)',
  background: 'transparent',
  fontSize: 'var(--text-sm)',
  fontWeight: 500,
  '&[type="submit"]': {
    background: 'var(--primary)',
    borderColor: 'var(--primary)',
    color: 'var(--primary-foreground)',
  },
})

function Section(handle: Handle<{ id: string; title: string; description: string; children?: RemixNode }>) {
  return () => {
    let { id, title, description, children } = handle.props
    return (
      <section aria-labelledby={id} mix={sectionStyles}>
        <h2 id={id} mix={sectionTitleStyles}>
          {title}
        </h2>
        <p mix={styles.description}>{description}</p>
        {children}
      </section>
    )
  }
}

function Example(handle: Handle<{ title: string; children?: RemixNode }>) {
  return () => (
    <article data-example={handle.props.title} mix={exampleStyles}>
      <h3>{handle.props.title}</h3>
      {handle.props.children}
    </article>
  )
}

const people = [
  { id: '1', name: 'Sarah Chen', email: 'sarah.chen@example.com', role: 'Admin' },
  { id: '2', name: 'Marcus Rodriguez', email: 'marcus.rodriguez@example.com', role: 'User' },
  { id: '3', name: 'Priya Patel', email: 'priya.patel@example.com', role: 'User' },
  { id: '4', name: 'David Kim', email: 'david.kim@example.com', role: 'Editor' },
]

/** A form that only native controls drive: it submits and resets without JavaScript. */
function NativeForm() {
  return () => (
    <form method="get" action="/submitted" aria-labelledby="native-form" mix={formStyles}>
      <fieldset mix={styles.fieldset}>
        <legend>Reminders</legend>
        <div mix={styles.row}>
          <Checkbox id="form-email" name="reminders" value="email" defaultChecked />
          <label for="form-email" mix={styles.plainLabel}>
            Email
          </label>
        </div>
        <div mix={styles.row}>
          <Checkbox id="form-sms" name="reminders" value="sms" />
          <label for="form-sms" mix={styles.plainLabel}>
            SMS
          </label>
        </div>
      </fieldset>
      <fieldset mix={styles.fieldset}>
        <legend id="form-plan">Plan</legend>
        <div role="radiogroup" aria-required="true" aria-labelledby="form-plan" mix={radioGroup()}>
          <div mix={styles.row}>
            <input type="radio" name="plan" id="form-free" value="free" defaultChecked required mix={radio()} />
            <label for="form-free" mix={styles.plainLabel}>
              Free
            </label>
          </div>
          <div mix={styles.row}>
            <input type="radio" name="plan" id="form-pro" value="pro" required mix={radio()} />
            <label for="form-pro" mix={styles.plainLabel}>
              Pro
            </label>
          </div>
        </div>
      </fieldset>
      <div mix={styles.row}>
        <Switch id="form-autopay" name="autopay" value="yes" />
        <label for="form-autopay" mix={styles.label}>
          Pay automatically
        </label>
      </div>
      <div mix={styles.row}>
        <Checkbox id="form-terms" name="terms" value="accepted" required />
        <label for="form-terms" mix={styles.label}>
          I accept the terms
        </label>
      </div>
      <div mix={styles.stack}>
        <p mix={styles.description}>Formatting toolbar: its toggles never submit the form or add a value to it.</p>
        <toggleGroup.ToggleGroupBasic />
      </div>
      <div mix={styles.wrap}>
        <button type="submit" mix={buttonStyles}>
          Save
        </button>
        <button type="reset" mix={buttonStyles}>
          Reset
        </button>
      </div>
    </form>
  )
}

/** Read-only controls outside any client entry: the server's HTML is all they get. */
function ServerReadOnly() {
  return () => (
    <>
      <form
        id="server-invoice"
        method="get"
        action="/submitted"
        aria-label="Locked invoice without a client entry"
        mix={formStyles}
      >
        <div mix={styles.row}>
          <Checkbox id="server-paid" name="paid" defaultValue="confirmed" defaultChecked readOnly />
          <label for="server-paid" mix={styles.label}>
            Paid
          </label>
        </div>
        <div mix={styles.row}>
          <Switch id="server-reminders" name="reminders" value="yes" readOnly />
          <label for="server-reminders" mix={styles.label}>
            Send reminders
          </label>
        </div>
        <div role="radiogroup" aria-label="Billing period" mix={radioGroup({ readOnly: true })}>
          <div mix={styles.row}>
            <input type="radio" name="period" id="server-monthly" value="monthly" mix={radio({ readOnly: true })} />
            <label for="server-monthly" mix={styles.plainLabel}>
              Monthly
            </label>
          </div>
          <div mix={styles.row}>
            <input
              type="radio"
              name="period"
              id="server-yearly"
              value="yearly"
              defaultChecked
              mix={radio({ readOnly: true })}
            />
            <label for="server-yearly" mix={styles.plainLabel}>
              Yearly
            </label>
          </div>
        </div>
        <div role="radiogroup" aria-label="Plan" mix={radioGroup({ readOnly: true })}>
          <div mix={styles.row}>
            <input
              type="radio"
              name="plan"
              id="server-legacy"
              value="legacy"
              defaultChecked
              disabled
              mix={radio({ readOnly: true })}
            />
            <label for="server-legacy" mix={styles.plainLabel}>
              Legacy, retired
            </label>
          </div>
          {/* The checked plan is disabled, so a native radio could either take the selection or no focus. Buttons keep each option's Tab stop and change nothing. */}
          {[
            ['basic', 'Basic'],
            ['pro', 'Pro'],
          ].map(([plan, label]) => (
            <div key={plan} mix={styles.row}>
              <button type="button" role="radio" aria-checked="false" id={`server-${plan}`} mix={radio()} />
              <label for={`server-${plan}`} mix={styles.plainLabel}>
                {label}
              </label>
            </div>
          ))}
        </div>
        <div mix={styles.wrap}>
          <button type="submit" mix={buttonStyles}>
            Send
          </button>
        </div>
      </form>
      <div mix={styles.row}>
        <Switch
          id="server-autopay"
          name="autopay"
          defaultValue="scheduled"
          form="server-invoice"
          defaultChecked
          readOnly
        />
        <label for="server-autopay" mix={styles.label}>
          Pay automatically, outside the form
        </label>
      </div>
    </>
  )
}

const rtlStyles = css({
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  gap: space(4),
  padding: space(5),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-xl)',
})

/** The same controls in Arabic text, written from right to left. */
function RightToLeft() {
  return () => (
    <div dir="rtl" lang="ar" data-rtl mix={rtlStyles}>
      <div mix={styles.row}>
        <Checkbox id="rtl-terms" defaultChecked />
        <label for="rtl-terms" mix={styles.label}>
          أوافق على الشروط
        </label>
      </div>
      <div mix={styles.row}>
        <Switch id="rtl-wifi" defaultChecked />
        <label for="rtl-wifi" mix={styles.label}>
          واي فاي
        </label>
      </div>
      <div role="radiogroup" aria-label="فترة الفوترة" mix={radioGroup()}>
        <div mix={styles.row}>
          <input type="radio" name="rtl-period" id="rtl-monthly" value="monthly" defaultChecked mix={radio()} />
          <label for="rtl-monthly" mix={styles.plainLabel}>
            شهري
          </label>
        </div>
        <div mix={styles.row}>
          <input type="radio" name="rtl-period" id="rtl-yearly" value="yearly" mix={radio()} />
          <label for="rtl-yearly" mix={styles.plainLabel}>
            سنوي
          </label>
        </div>
      </div>
      <toggleGroup.ToggleGroupJoined label="المحاذاة" />
    </div>
  )
}

export function ControlsPage(handle: Handle<{ stylesheets: string[]; script: ScriptEntry }>) {
  return () => {
    let { stylesheets, script } = handle.props

    return (
      <html lang="en">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>RemixCN controls: Checkbox, Radio Group, Switch and Toggle</title>
          {stylesheets.map((href) => (
            <link key={href} rel="stylesheet" href={href} />
          ))}
          <ImportMap value={script.importMap} />
          {script.preloads.map((preload) => (
            <link key={preload} rel="modulepreload" href={preload} />
          ))}
          <script type="module" src={script.href}></script>
        </head>
        <body>
          <main mix={pageStyles}>
            <header mix={headerStyles}>
              <h1 mix={titleStyles}>Checkbox, Radio Group, Switch and Toggle</h1>
              <p>
                Synthetic examples of RemixCN's stateful controls, after shadcn/ui's examples. Checkboxes, radios and
                switches are native inputs and work before JavaScript runs. Toggles need the browser to change state.
              </p>
            </header>

            <Section
              id="checkbox"
              title="Checkbox"
              description="A native checkbox, with a mixed state for partial selections."
            >
              <div mix={gridStyles}>
                <Example title="Demo">
                  <checkbox.CheckboxDemo />
                </Example>
                <Example title="Invalid">
                  <checkbox.CheckboxInvalid />
                </Example>
                <Example title="Basic">
                  <checkbox.CheckboxBasic />
                </Example>
                <Example title="With description">
                  <checkbox.CheckboxWithDescription />
                </Example>
                <Example title="Disabled">
                  <checkbox.CheckboxDisabled />
                </Example>
                <Example title="Group">
                  <checkbox.CheckboxGroup />
                </Example>
                <Example title="Select all">
                  <checkbox.CheckboxSelectAll people={people} selected={['1', '3']} />
                </Example>
                <Example title="RTL">
                  <checkbox.CheckboxRtl />
                </Example>
                <Example title="With title">
                  <checkbox.CheckboxWithTitle />
                </Example>
              </div>
            </Section>

            <Section
              id="radio-group"
              title="Radio Group"
              description="Native radios with one name: the browser moves the selection with the arrow keys."
            >
              <div mix={gridStyles}>
                <Example title="Basic">
                  <radioGroupExamples.RadioGroupBasic />
                </Example>
                <Example title="With descriptions">
                  <radioGroupExamples.RadioGroupWithDescriptions />
                </Example>
                <Example title="Choice card">
                  <radioGroupExamples.RadioGroupChoiceCard />
                </Example>
                <Example title="With fieldset">
                  <radioGroupExamples.RadioGroupWithFieldset />
                </Example>
                <Example title="Disabled">
                  <radioGroupExamples.RadioGroupDisabled />
                </Example>
                <Example title="Invalid">
                  <radioGroupExamples.RadioGroupInvalid />
                </Example>
                <Example title="RTL">
                  <radioGroupExamples.RadioGroupRtl />
                </Example>
                <Example title="Grid">
                  <radioGroupExamples.RadioGroupGrid />
                </Example>
                <Example title="Controlled">
                  <radioGroupExamples.RadioGroupControlled initialValue="monthly" />
                </Example>
              </div>
            </Section>

            <Section id="switch" title="Switch" description="A native checkbox with the switch role, in two sizes.">
              <div mix={gridStyles}>
                <Example title="Basic">
                  <switches.SwitchBasic />
                </Example>
                <Example title="With description">
                  <switches.SwitchWithDescription />
                </Example>
                <Example title="Choice card">
                  <switches.SwitchChoiceCard />
                </Example>
                <Example title="Disabled">
                  <switches.SwitchDisabled />
                </Example>
                <Example title="Invalid">
                  <switches.SwitchInvalid />
                </Example>
                <Example title="Sizes">
                  <switches.SwitchSizes />
                </Example>
                <Example title="RTL">
                  <switches.SwitchRtl />
                </Example>
                <Example title="With label">
                  <switches.SwitchWithLabel />
                </Example>
                <Example title="Controlled">
                  <switches.SwitchControlled initiallyOn />
                </Example>
              </div>
            </Section>

            <Section
              id="toggle"
              title="Toggle"
              description="A native button with aria-pressed. A bar under a pressed toggle marks it beyond its color."
            >
              <div mix={gridStyles}>
                <Example title="Basic">
                  <toggle.ToggleBasic />
                </Example>
                <Example title="Outline">
                  <toggle.ToggleOutline />
                </Example>
                <Example title="Sizes">
                  <toggle.ToggleSizes />
                </Example>
                <Example title="Disabled">
                  <toggle.ToggleDisabled />
                </Example>
                <Example title="With icon">
                  <toggle.ToggleWithIcon />
                </Example>
                <Example title="Formatting">
                  <toggle.ToggleFormatting />
                </Example>
              </div>
            </Section>

            <Section
              id="toggle-group"
              title="Toggle Group"
              description="Toggles with one value, in single or multiple mode. The group is one tab stop; the arrow keys move inside it."
            >
              <div mix={gridStyles}>
                <Example title="Multiple">
                  <toggleGroup.ToggleGroupBasic />
                </Example>
                <Example title="Outline">
                  <toggleGroup.ToggleGroupOutline />
                </Example>
                <Example title="Sizes">
                  <toggleGroup.ToggleGroupSizes />
                </Example>
                <Example title="Joined">
                  <toggleGroup.ToggleGroupJoined label="Alignment" />
                </Example>
                <Example title="Vertical">
                  <toggleGroup.ToggleGroupVertical />
                </Example>
                <Example title="Outline icons">
                  <toggleGroup.ToggleGroupDemo />
                </Example>
                <Example title="Disabled">
                  <toggleGroup.ToggleGroupDisabled />
                </Example>
                <Example title="Filter">
                  <toggleGroup.ToggleGroupFilter />
                </Example>
              </div>
            </Section>

            <Section
              id="read-only"
              title="Read only"
              description="Read-only controls keep their state and take focus, and the form submits them as usual."
            >
              <div mix={gridStyles}>
                <Example title="In a client entry">
                  <ReadOnlyInvoice />
                </Example>
                <Example title="Without a client entry">
                  <p mix={styles.description}>
                    No script runs here, so each box and switch stays a stand-in that takes focus and keeps its state,
                    and hidden inputs submit their values. The radios that aren't checked stay locked.
                  </p>
                  <ServerReadOnly />
                </Example>
              </div>
            </Section>

            <Section
              id="native-form"
              title="Native form"
              description="Submits with GET to a page that lists the values, and resets to the defaults."
            >
              <NativeForm />
            </Section>

            <Section
              id="right-to-left"
              title="Right to left"
              description="Checks, thumbs and joined corners follow the text direction."
            >
              <RightToLeft />
            </Section>
          </main>
        </body>
      </html>
    )
  }
}

/** The page a submission of the native form lands on: each submitted name and value. */
export function SubmittedPage(handle: Handle<{ stylesheets: string[]; entries: Array<[string, string]> }>) {
  return () => (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Submitted values</title>
        {handle.props.stylesheets.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </head>
      <body>
        <main mix={pageStyles}>
          <h1 mix={titleStyles}>Submitted values</h1>
          <ul aria-label="Submitted values" mix={styles.list}>
            {handle.props.entries.map(([name, value], index) => (
              <li key={index}>
                {name}={value}
              </li>
            ))}
          </ul>
          <a href="/">Back to the controls</a>
        </main>
      </body>
    </html>
  )
}

/** One form with a required, read-only control and an unchecked value, as the server renders it without a script. */
function RequiredReadOnlyForm(
  handle: Handle<{ label: string; checked?: boolean; control: (id: string) => RemixNode }>,
) {
  return () => {
    let { label, checked, control } = handle.props
    let id = `${label.toLowerCase().replace(/\s+/g, '-')}${checked ? '-on' : '-off'}`

    return (
      <form method="get" action="/submitted" aria-label={`${label}, ${checked ? 'on' : 'off'}`} mix={formStyles}>
        <input type="hidden" name="invoice" value="42" />
        <div mix={styles.row}>
          {control(id)}
          <label for={id} mix={styles.label}>
            {label}
          </label>
        </div>
        <button type="submit" mix={buttonStyles}>
          Save
        </button>
      </form>
    )
  }
}

/** Required read-only controls with an unchecked value, off and on, on a page without a script. */
export function RequiredReadOnlyPage(handle: Handle<{ stylesheets: string[] }>) {
  return () => (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Required read-only controls</title>
        {handle.props.stylesheets.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </head>
      <body>
        <main mix={pageStyles}>
          <h1 mix={titleStyles}>Required read-only controls</h1>
          {[false, true].flatMap((checked) => [
            <RequiredReadOnlyForm
              key={`paid-${checked}`}
              label="Paid"
              checked={checked}
              control={(id) => (
                <Checkbox
                  id={id}
                  name="paid"
                  value="yes"
                  uncheckedValue="no"
                  required
                  readOnly
                  defaultChecked={checked}
                />
              )}
            />,
            <RequiredReadOnlyForm
              key={`reminders-${checked}`}
              label="Send reminders"
              checked={checked}
              control={(id) => (
                <Switch
                  id={id}
                  name="reminders"
                  value="yes"
                  uncheckedValue="no"
                  required
                  readOnly
                  defaultChecked={checked}
                />
              )}
            />,
          ])}
        </main>
      </body>
    </html>
  )
}
