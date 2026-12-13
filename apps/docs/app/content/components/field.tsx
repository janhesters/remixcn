import * as examples from '../../../../../registry/examples/field-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P, Snippet } from '../../ui.tsx'

const namedRadioGroup = `<FieldSet>
  <FieldLegend id="plan-legend" variant="label">
    Subscription Plan
  </FieldLegend>
  <FieldDescription id="plan-description">Yearly and lifetime plans offer significant savings.</FieldDescription>
  <RadioGroup name="plan" defaultValue="monthly" aria-labelledby="plan-legend" aria-describedby="plan-description">
    <Field orientation="horizontal">
      <RadioGroupItem value="monthly" id="plan-monthly" />
      <FieldLabel for="plan-monthly">Monthly</FieldLabel>
    </Field>
  </RadioGroup>
</FieldSet>`

export const page = componentPage({
  name: 'field',
  keywords: ['form', 'label', 'fieldset', 'legend', 'description', 'error', 'validation', 'describedBy'],
  usage: `import { describedBy, Field, FieldDescription, FieldError, fieldErrorMessages, FieldLabel } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'

let invalid = fieldErrorMessages(errors.email).length > 0

<Field invalid={invalid}>
  <FieldLabel for="email">Billing email</FieldLabel>
  <input
    id="email"
    name="email"
    type="email"
    required
    aria-invalid={invalid}
    aria-describedby={describedBy('email-hint', invalid && 'email-error')}
    mix={input()}
  />
  <FieldDescription id="email-hint">The invoice and its reminders go here.</FieldDescription>
  <FieldError id="email-error" errors={errors.email} />
</Field>`,
  usageNotes: () => (
    <>
      <P>
        Field lays out and labels. The native elements carry the meaning: <Code>{'<fieldset>'}</Code> and{' '}
        <Code>{'<legend>'}</Code> group choices, <Code>{'<label for>'}</Code> names a control, and the controls
        validate, submit and reset themselves.
      </P>
      <P>
        Field never adds a form, an id, a validation state or a submission of its own. Give each control, description
        and error an id that stays the same on the server and in the browser. Set <Code>invalid</Code> on the Field and{' '}
        <Code>aria-invalid</Code> on the control from the same messages, and join the shown messages' ids with{' '}
        <Code>describedBy()</Code>, so a cleared error leaves no reference behind.
      </P>
    </>
  ),
  examples: {
    // The live reference's order (#247); RemixCN's own forms follow.
    order: [
      'FieldInputs',
      'FieldTextareas',
      'FieldNativeSelects',
      'FieldSliders',
      'FieldFieldset',
      'FieldCheckboxes',
      'FieldRadios',
      'FieldSwitches',
      'FieldChoiceCard',
      'FieldGroupExample',
      'FieldRtl',
      'FieldResponsive',
    ],
    titles: { FieldGroupExample: 'Field group', FieldRtl: 'RTL' },
    module: examples,
    props: { FieldSignIn: { action: '/sign-in' }, FieldInvoiceForm: { action: '/invoices' } },
  },
  keyboard: [['Tab', 'Follows the document order, skips disabled fields and stops on read-only ones.']],
  accessibility: () => (
    <>
      <List>
        <li>
          <Code>aria-invalid</Code> is always <Code>"true"</Code> or <Code>"false"</Code>, and an error alert renders
          only with a message, never empty.
        </li>
        <li>A click on a label or anywhere on a choice card focuses or toggles its control.</li>
        <li>
          Group radios in a <Code>FieldSet</Code> with a <Code>FieldLegend</Code>. The legend names the fieldset, but
          not the radio group inside it, so give the legend an <Code>id</Code> and point the <Code>RadioGroup</Code>'s{' '}
          <Code>aria-labelledby</Code> at it. The group then takes its name from the visible legend, as the snippet
          below shows.
        </li>
        <li>
          Labels, descriptions and errors are 4.5:1 or more in both themes, and errors carry an icon besides color.
        </li>
      </List>
      <Snippet
        title="Subscription Plan"
        code={namedRadioGroup}
        label="a radio group named by its legend"
        language="tsx"
      />
    </>
  ),
  forms: () => (
    <P>
      The browser validates, submits and resets the controls. The Invoice form example takes the values and errors a
      server returns for a refused post, so the form shows them again, and it focuses the first invalid field once it
      runs.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      Field is markup and styles. Native validation works before any script runs, and errors the server renders show
      from its HTML. Checking a field as you type needs your client entry.
    </P>
  ),
})
