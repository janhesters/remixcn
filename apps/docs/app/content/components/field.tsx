import * as examples from '../../../../../registry/examples/field-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P, Snippet } from '../../ui.tsx'

const namedRadioGroup = `<fieldset mix={field.set()}>
  <legend id="plan-legend" mix={field.legend({ variant: 'label' })}>
    Subscription Plan
  </legend>
  <p id="plan-description" mix={field.description()}>Yearly and lifetime plans offer significant savings.</p>
  <div role="radiogroup" aria-labelledby="plan-legend" aria-describedby="plan-description" mix={radioGroup()}>
    <div mix={field({ orientation: 'horizontal' })}>
      <input type="radio" name="plan" value="monthly" id="plan-monthly" defaultChecked mix={radio()} />
      <label for="plan-monthly" mix={field.label()}>Monthly</label>
    </div>
  </div>
</fieldset>`

const contextWiring = `<field.Context id="email">
  <div mix={field()}>
    <label mix={field.label()}>Billing email</label>
    <input name="email" type="email" required mix={[input(), field.control()]} />
    <p mix={field.description()}>The invoice and its reminders go here.</p>
    <FieldError errors={errors.email} />
  </div>
</field.Context>`

export const page = componentPage({
  name: 'field',
  keywords: ['form', 'label', 'fieldset', 'legend', 'description', 'error', 'validation', 'describedBy'],
  usage: `import { describedBy, field, FieldError, fieldErrorMessages } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'

let invalid = fieldErrorMessages(errors.email).length > 0

<div mix={field({ invalid })}>
  <label for="email" mix={field.label()}>Billing email</label>
  <input
    id="email"
    name="email"
    type="email"
    required
    aria-invalid={invalid}
    aria-describedby={describedBy('email-hint', invalid && 'email-error')}
    mix={input()}
  />
  <p id="email-hint" mix={field.description()}>The invoice and its reminders go here.</p>
  <FieldError id="email-error" errors={errors.email} />
</div>`,
  usageNotes: () => (
    <>
      <P>
        Field is a set of mixins on the native elements you render. The elements carry the meaning:{' '}
        <Code>{'<fieldset>'}</Code> and <Code>{'<legend>'}</Code> group choices, <Code>{'<label for>'}</Code> names a
        control, and the controls validate, submit and reset themselves. <Code>field()</Code> lays out one control with
        its label, description and error; <Code>field.set()</Code>, <Code>field.legend()</Code>,{' '}
        <Code>field.group()</Code>, <Code>field.content()</Code>, <Code>field.label()</Code>, <Code>field.title()</Code>
        , <Code>field.description()</Code>, <Code>field.separator()</Code> and <Code>field.error()</Code> style the
        rest.
      </P>
      <P>
        Field never adds a form, a validation state or a submission of its own. Give each control, description and error
        an id that stays the same on the server and in the browser. Set <Code>invalid</Code> on <Code>field()</Code> and{' '}
        <Code>aria-invalid</Code> on the control from the same messages, and join the shown messages' ids with{' '}
        <Code>describedBy()</Code>, so a cleared error leaves no reference behind.
      </P>
      <P>
        Or let <Code>field.Context</Code> do the wiring: it gives the control its <Code>id</Code>, the label its{' '}
        <Code>for</Code>, and the control <Code>aria-describedby</Code> and <Code>aria-invalid</Code> from the
        description and error parts inside it, already in the server's HTML. Mark the control with{' '}
        <Code>field.control()</Code>. A part keeps an <Code>id</Code>, <Code>for</Code> or ARIA attribute you write.
      </P>
      <Snippet title="field.Context" code={contextWiring} label="a field that field.Context links" language="tsx" />
    </>
  ),
  examples: {
    // The live reference's order (#247); RemixCN's own forms follow.
    order: [
      'FieldInputs',
      'FieldTextareas',
      'FieldSelect',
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
    // The Select example was a native select until #1499.
    anchors: { FieldSelect: ['example-native-selects'] },
    // Their text is narrower than the 20rem shadcn's take.
    widths: { FieldSelect: '20rem', FieldSliders: '20rem', FieldRadios: '20rem' },
    module: examples,
    props: { FieldSignIn: { action: '/sign-in' }, FieldInvoiceForm: { action: '/invoices' } },
  },
  keyboard: [['Tab', 'Follows the document order, skips disabled fields and stops on read-only ones.']],
  accessibility: () => (
    <>
      <List>
        <li>
          <Code>aria-invalid</Code> is always <Code>"true"</Code> or <Code>"false"</Code>, and an error alert renders
          only with a message, never empty. <Code>field.error()</Code> and <Code>FieldError</Code> are{' '}
          <Code>role="alert"</Code>.
        </li>
        <li>A click on a label or anywhere on a choice card focuses or toggles its control.</li>
        <li>
          <Code>field()</Code> is <Code>role="group"</Code>. A separator is an <Code>{'<hr>'}</Code>; one with text,
          such as "Or continue with", is a <Code>{'<div>'}</Code> that starts with a bare <Code>{'<hr>'}</Code>, so a
          screen reader reads the separator and then the text.
        </li>
        <li>
          Group radios in a <Code>{'<fieldset>'}</Code> with a <Code>{'<legend>'}</Code>. The legend names the fieldset,
          but not the radio group inside it, so give the legend an <Code>id</Code> and point the group's{' '}
          <Code>aria-labelledby</Code> at it. The group then takes its name from the visible legend, as the snippet
          below shows.
        </li>
        <li>
          Labels, descriptions and errors are 4.5:1 or more in both themes when a reader asks for more contrast, and
          errors carry an icon besides color.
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
      Field is markup and styles. Native validation works before any script runs, errors the server renders show from
      its HTML, and <Code>field.Context</Code> writes its links there too. Checking a field as you type needs your
      client entry.
    </P>
  ),
})
