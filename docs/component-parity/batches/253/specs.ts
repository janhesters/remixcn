// Batch #253's capture specs: Input, Input Group, Input OTP and Textarea. Each
// example maps the reference's heading to RemixCN's example by export name.
// PARITY_PHASE=baseline maps them to the examples the public site shipped
// before this batch, so the baseline run reproduces; without it, they map to
// this batch's examples.
import type { ComponentSpec, ExampleSpec, Locate } from '../../specs.ts'

const baseline = process.env.PARITY_PHASE === 'baseline'

const shadcnPreview = (heading?: string): Locate => ({ selector: '.preview', heading })
const remixcnPreview = (name: string): Locate => ({ selector: `[data-docs-example="${name}"] [data-docs-preview]` })

// The example's own root on either site: the first rendered child of shadcn's
// .preview, or the child of RemixCN's canvas. shadcn's Input OTP previews start
// with a <noscript>, which renders no box, so elements that never render are skipped.
const exampleRoot =
  ':scope > [data-docs-canvas] > *, :scope:not([data-docs-preview]) > :not(noscript, script, style, template, link, meta)'
const field = {
  label: '[data-slot="field-label"]',
  description: '[data-slot="field-description"]',
}

/** A reference example and its RemixCN counterpart, by name before and after the fix. */
function pair(
  id: string,
  title: string,
  heading: string | undefined,
  names: { fix?: string; baseline?: string },
  note?: string,
): ExampleSpec {
  let name = baseline ? names.baseline : names.fix
  return {
    id,
    title,
    shadcn: shadcnPreview(heading),
    ...(name ? { remixcn: remixcnPreview(name) } : {}),
    ...(note ? { note } : {}),
  }
}

/** A RemixCN example without a reference counterpart. */
function own(id: string, title: string, name: string): ExampleSpec {
  return { id, title, remixcn: remixcnPreview(name) }
}

export const batch253: ComponentSpec[] = [
  {
    name: 'input',
    shadcnPath: '/docs/components/base/input',
    remixcnPath: '/docs/components/input/',
    root: exampleRoot,
    parts: {
      root: ':scope',
      input: '[data-slot="input"]',
      ...field,
      button: '[data-slot="button"]',
      badge: '[data-slot="badge"]',
      group: '[data-slot="input-group"]',
    },
    examples: [
      pair('lead', 'Lead preview', undefined, { fix: 'InputDemo', baseline: 'InputBasic' }),
      pair('basic', 'Basic', 'basic', { fix: 'InputBasic', baseline: 'InputBasic' }),
      pair('field', 'Field', 'field', { fix: 'InputField', baseline: 'InputWithDescription' }),
      pair('field-group', 'Field Group', 'field-group', { fix: 'InputFieldGroup' }),
      pair('disabled', 'Disabled', 'disabled', { fix: 'InputDisabled', baseline: 'InputDisabled' }),
      pair('invalid', 'Invalid', 'invalid', { fix: 'InputInvalid', baseline: 'InputInvalid' }),
      pair('file', 'File', 'file', { fix: 'InputFile' }),
      pair('inline', 'Inline', 'inline', { fix: 'InputInline', baseline: 'InputWithButton' }),
      pair('grid', 'Grid', 'grid', { fix: 'InputGrid' }),
      pair('required', 'Required', 'required', { fix: 'InputRequired' }),
      pair('badge', 'Badge', 'badge', { fix: 'InputBadge' }),
      pair('input-group', 'Input Group', 'input-group', { fix: 'InputInputGroup' }),
      pair('button-group', 'Button Group', 'button-group', { fix: 'InputButtonGroup' }),
      pair('form', 'Form', 'form', { fix: 'InputForm', baseline: 'InputForm' }),
      pair('rtl', 'RTL', 'rtl', { fix: 'InputRtl' }),
      own('with-label', 'With label', 'InputWithLabel'),
      ...(baseline ? [] : [own('with-description', 'With description', 'InputWithDescription')]),
      own('read-only', 'Read only', 'InputReadOnly'),
      own('types', 'Types', 'InputTypes'),
      own('with-datalist', 'With datalist', 'InputWithDatalist'),
      ...(baseline ? [] : [own('with-button', 'With button', 'InputWithButton')]),
      own('with-native-select', 'With native select', 'InputWithNativeSelect'),
    ],
  },
  {
    name: 'input-group',
    shadcnPath: '/docs/components/base/input-group',
    remixcnPath: '/docs/components/input-group/',
    root: exampleRoot,
    parts: {
      root: ':scope',
      group: '[data-slot="input-group"]',
      control: '[data-slot="input-group-control"]',
      addon: '[data-slot="input-group-addon"]',
      icon: '[data-slot="input-group-addon"] svg',
      button: '[data-slot="input-group-addon"] [data-slot="button"]',
      kbd: '[data-slot="kbd"]',
      ...field,
    },
    examples: [
      pair('lead', 'Lead preview', undefined, { fix: 'InputGroupDemo', baseline: 'InputGroupBasic' }),
      pair('inline-start', 'inline-start', 'inline-start', { fix: 'InputGroupInlineStart' }),
      pair('inline-end', 'inline-end', 'inline-end', { fix: 'InputGroupInlineEnd' }),
      pair('block-start', 'block-start', 'block-start', { fix: 'InputGroupBlockStart' }),
      pair('block-end', 'block-end', 'block-end', { fix: 'InputGroupBlockEnd' }),
      pair('icon', 'Icon', 'icon', { fix: 'InputGroupIcon', baseline: 'InputGroupWithAddons' }),
      pair('text', 'Text', 'text', { fix: 'InputGroupTextAddons' }),
      pair('button', 'Button', 'button', { fix: 'InputGroupButtons', baseline: 'InputGroupWithButtons' }),
      pair('kbd', 'Kbd', 'kbd', { fix: 'InputGroupKbd', baseline: 'InputGroupWithKbd' }),
      pair('dropdown', 'Dropdown', 'dropdown', { fix: 'InputGroupDropdown' }),
      pair('spinner', 'Spinner', 'spinner', { fix: 'InputGroupSpinner' }),
      pair('textarea', 'Textarea', 'textarea', { fix: 'InputGroupCodeEditor', baseline: 'InputGroupTextareas' }),
      pair('custom-input', 'Custom Input', 'custom-input', {
        fix: 'InputGroupCustom',
        baseline: 'InputGroupCustomControl',
      }),
      pair('rtl', 'RTL', 'rtl', { fix: 'InputGroupRtl' }),
      ...(baseline ? [] : [own('basic', 'Basic', 'InputGroupBasic')]),
      ...(baseline ? [] : [own('with-addons', 'With addons', 'InputGroupWithAddons')]),
      ...(baseline ? [] : [own('with-buttons', 'With buttons', 'InputGroupWithButtons')]),
      own('copy-link', 'Copy link', 'InputGroupCopyLink'),
      ...(baseline ? [] : [own('with-kbd', 'With kbd', 'InputGroupWithKbd')]),
      own('in-card', 'In card', 'InputGroupInCard'),
      ...(baseline ? [] : [own('textareas', 'Textareas', 'InputGroupTextareas')]),
      own('in-button-group', 'In button group', 'InputGroupInButtonGroup'),
      own('search-form', 'Search form', 'InputGroupSearchForm'),
      own('counter', 'Counter', 'InputGroupCounter'),
      ...(baseline ? [] : [own('custom-control', 'Custom control', 'InputGroupCustomControl')]),
    ],
  },
  {
    name: 'input-otp',
    shadcnPath: '/docs/components/base/input-otp',
    remixcnPath: '/docs/components/input-otp/',
    root: exampleRoot,
    parts: {
      root: ':scope',
      otp: '[data-slot="input-otp"]',
      group: '[data-slot="input-otp-group"]',
      slot: '[data-slot="input-otp-slot"]',
      separator: '[data-slot="input-otp-separator"]',
      ...field,
      button: '[data-slot="button"]',
    },
    examples: [
      pair('lead', 'Lead preview', undefined, { fix: 'InputOTPDemo', baseline: 'InputOTPSimple' }),
      pair('pattern', 'Pattern', 'pattern', { fix: 'InputOTPDigitsOnly', baseline: 'InputOTPDigitsOnly' }),
      pair('separator', 'Separator', 'separator', { fix: 'InputOTPWithSeparator', baseline: 'InputOTPWithSeparator' }),
      pair('disabled', 'Disabled', 'disabled', { fix: 'InputOTPDisabled', baseline: 'InputOTPDisabled' }),
      pair('controlled', 'Controlled', 'controlled', { fix: 'InputOTPControlled', baseline: 'InputOTPControlled' }),
      pair('invalid', 'Invalid', 'invalid', { fix: 'InputOTPInvalid', baseline: 'InputOTPInvalid' }),
      pair('four-digits', 'Four Digits', 'four-digits', { fix: 'InputOTPFourDigits', baseline: 'InputOTPFourDigits' }),
      pair('alphanumeric', 'Alphanumeric', 'alphanumeric', {
        fix: 'InputOTPAlphanumeric',
        baseline: 'InputOTPAlphanumeric',
      }),
      pair('form', 'Form', 'form', { fix: 'InputOTPForm', baseline: 'InputOTPForm' }),
      pair('rtl', 'RTL', 'rtl', { fix: 'InputOTPRtl' }),
      own('simple', 'Simple', 'InputOTPSimple'),
      own('masked', 'Masked', 'InputOTPMasked'),
    ],
  },
  {
    name: 'textarea',
    shadcnPath: '/docs/components/base/textarea',
    remixcnPath: '/docs/components/textarea/',
    root: exampleRoot,
    parts: {
      root: ':scope',
      textarea: '[data-slot="textarea"]',
      ...field,
      button: '[data-slot="button"]',
    },
    examples: [
      pair('lead', 'Lead preview', undefined, { fix: 'TextareaBasic', baseline: 'TextareaBasic' }),
      pair('field', 'Field', 'field', { fix: 'TextareaField', baseline: 'TextareaWithDescription' }),
      pair('disabled', 'Disabled', 'disabled', { fix: 'TextareaDisabled', baseline: 'TextareaDisabled' }),
      pair('invalid', 'Invalid', 'invalid', { fix: 'TextareaInvalid', baseline: 'TextareaInvalid' }),
      pair('button', 'Button', 'button', { fix: 'TextareaButton' }),
      pair('rtl', 'RTL', 'rtl', { fix: 'TextareaRtl' }),
      own('with-label', 'With label', 'TextareaWithLabel'),
      ...(baseline ? [] : [own('with-description', 'With description', 'TextareaWithDescription')]),
    ],
  },
]
