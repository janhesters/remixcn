// RemixCN Field mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { FieldContext, fieldControl, fieldDescription, fieldError, fieldLabel } from '#remixcn/lib/field-wiring.tsx'
import { fieldRowBasis, focusRing, keptRadius, mergeStyles, transition } from '#remixcn/lib/styles.ts'
import { label } from '#remixcn/ui/label.tsx'

export type FieldOrientation = 'vertical' | 'horizontal' | 'responsive'
export type FieldLegendVariant = 'legend' | 'label'

export interface FieldOptions {
  /**
   * vertical stacks the label, control and messages. horizontal puts them in
   * a row, such as a checkbox before its label. responsive stacks them until
   * its field.group() is 28rem wide, then puts them in a row.
   */
  orientation?: FieldOrientation
  /**
   * Shows the field in its invalid colors. Set aria-invalid="true" on the
   * control too and name its error in aria-describedby, or let field.Context
   * do both: the field doesn't validate.
   */
  invalid?: boolean
  /** Dims the field. Disable the control itself too, or put the field in a disabled fieldset. */
  disabled?: boolean
}

export interface FieldLegendOptions {
  /** A heading for a section, or the look of a field label for a group of choices. */
  variant?: FieldLegendVariant
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const smallText = { fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)' }

const fieldSetRule = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(4),
  // A fieldset is as wide as its content by default, which breaks reflow on a narrow screen.
  minWidth: 0,
  margin: 0,
  padding: 0,
  border: 0,
  '&:has(> [data-slot="checkbox-group"], > [data-slot="radio-group"])': { gap: space(3) },
})

const legendRule = css({
  marginBlockEnd: space(1.5),
  padding: 0,
  fontWeight: 500,
  overflowWrap: 'anywhere',
  '&:where([data-variant="legend"])': { fontSize: 'var(--text-base)', lineHeight: 'var(--text-base--line-height)' },
  '&:where([data-variant="label"])': smallText,
})

const groupRule = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(5),
  width: '100%',
  minWidth: 0,
  // Responsive fields inside put their parts in a row once the group is 28rem wide.
  containerType: 'inline-size',
  containerName: 'field-group',
  // Chromium styles a size container's children during layout. A layout
  // before theme.css applies there gives them styles without the tokens, and
  // the tokens' arrival then transitions their colors from black and
  // transparent (#303). Without the theme, var() takes the fallback, auto,
  // which skips the children until the page first renders, so a read while
  // the stylesheet loads styles none of them, and a page whose stylesheet
  // failed still shows and focuses them (#319). With the theme, --spacing is
  // a length, which content-visibility can't take, so it's visible, its
  // initial value.
  contentVisibility: 'var(--spacing, auto)',
  '&[data-slot="checkbox-group"]': { gap: space(3) },
  ':where([data-slot="field-group"]) > &': { gap: space(4) },
})

// A row wraps when its parts can't fit, so a narrow screen never scrolls sideways.
const row = { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' } as const
const startWithContent = { alignItems: 'flex-start' } as const
// A native checkbox, radio or switch.
const choice = ':is(input[type="checkbox"], input[type="radio"], [role="checkbox"], [role="radio"], [role="switch"])'
// A switch keeps its own place beside a title: only a box or radio is a pixel lower.
const mark =
  ':is(input:is([type="checkbox"], [type="radio"]):not(:where([role="switch"])), [role="checkbox"], [role="radio"])'

const fieldRule = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(2),
  width: '100%',
  minWidth: 0,
  '&[data-invalid="true"]': { color: 'var(--destructive)' },
  '&:where([data-orientation="horizontal"])': row,
  '&:where([data-orientation="horizontal"]:has(> [data-slot="field-content"]))': startWithContent,
  '@container field-group (min-width: 28rem)': {
    '&:where([data-orientation="responsive"])': row,
    '&:where([data-orientation="responsive"]:has(> [data-slot="field-content"]))': startWithContent,
  },
  // A native checkbox or radio loses the browser's margins and lines up with
  // the first line of the content beside it. Its own styles still win.
  ':where(& > input:is([type="checkbox"], [type="radio"]))': { flexShrink: 0, margin: 0 },
  [`&:has(> [data-slot="field-content"]) > ${mark}`]: { marginBlockStart: '1px' },
  // A field inside a choice card's label takes the card's padding.
  ':where(label[data-slot="field-label"]) > &': { padding: space(2.5) },
})

const inHorizontalField = ':where([data-slot="field"][data-orientation="horizontal"]) > &'
const inResponsiveField = ':where([data-slot="field"][data-orientation="responsive"]) > &'
const inDisabledField = ':where([data-slot="field"][data-disabled="true"]) &'
const inStackedField =
  ':where([data-slot="field"]:is([data-orientation="vertical"], [data-orientation="responsive"])) > &'
// Rows with a text-like control, not a checkbox or radio.
const besideHorizontalControl =
  `:where([data-slot="field"][data-orientation="horizontal"]:not(:has(> ${choice}))) > &` as const
const besideResponsiveControl =
  `:where([data-slot="field"][data-orientation="responsive"]:not(:has(> ${choice}))) > &` as const

// In a row, the text shares the room with the control. Beside an input or
// select, it keeps at least 8rem, so the control moves to the next line
// first. Beside a checkbox or radio, it stays on the checkbox's line.
const textInRow = mergeStyles(
  { [inHorizontalField]: { flex: `1 1 ${fieldRowBasis}` }, [besideHorizontalControl]: { minWidth: 'min(100%, 8rem)' } },
  {
    '@container field-group (min-width: 28rem)': {
      [inResponsiveField]: { flex: `1 1 ${fieldRowBasis}` },
      [besideResponsiveControl]: { minWidth: 'min(100%, 8rem)' },
    },
  },
)

const contentRule = css(
  mergeStyles(
    { display: 'flex', flex: '1 1 0%', flexDirection: 'column', gap: space(0.5), minWidth: 0, lineHeight: 1.375 },
    textInRow,
  ),
)

// A label or title is as wide as its text and fills a stacked field.
const labelLayout = mergeStyles(
  {
    width: 'fit-content',
    gap: space(2),
    lineHeight: 1.375,
    [inStackedField]: { width: '100%' },
    [inDisabledField]: { opacity: 0.5 },
  },
  textInRow,
)

const cardSelector = '&:has(> [data-slot="field"])'
const fieldLabelRule = css(
  mergeStyles(
    labelLayout,
    {
      // A label around a whole field is a choice card: the field inside is
      // one large target, with a border, a hover tint and a checked tint.
      [cardSelector]: {
        width: '100%',
        flexDirection: 'column',
        alignItems: 'stretch',
        border: '1px solid var(--border)',
        borderRadius: keptRadius('md', 'var(--radius-lg)'),
      },
      [`${cardSelector}:not(:has(:disabled)):hover`]: {
        backgroundColor: 'color-mix(in oklab, var(--muted) 50%, transparent)',
      },
      [`${cardSelector}:has(:focus-visible)`]: { borderColor: 'var(--ring)' },
      '&:has(input:checked)': {
        backgroundColor:
          'light-dark(color-mix(in oklab, var(--primary) 5%, transparent), color-mix(in oklab, var(--primary) 10%, transparent))',
        borderColor:
          'light-dark(color-mix(in oklab, var(--primary) 30%, transparent), color-mix(in oklab, var(--primary) 20%, transparent))',
      },
    },
    focusRing(`${cardSelector}:has(:focus-visible)`),
    transition('background-color', 'border-color'),
  ),
)

const titleRule = css(
  mergeStyles(labelLayout, {
    display: 'flex',
    alignItems: 'center',
    ...smallText,
    fontWeight: 500,
    overflowWrap: 'anywhere',
  }),
)

const descriptionRule = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  ...smallText,
  lineHeight: 1.5,
  fontWeight: 400,
  textAlign: 'start',
  overflowWrap: 'anywhere',
  // Close to the label above it, and closer still under a legend.
  '&:nth-last-child(2)': { marginBlockStart: space(-1) },
  '&:last-child': { marginBlockStart: 0 },
  '[data-variant="legend"] + &': { marginBlockStart: space(-1.5) },
  ':where([data-slot="field"][data-orientation="horizontal"]) &': { textWrap: 'balance' },
  // The padding takes a press just past the text, without moving the lines.
  '& > a': {
    paddingBlock: space(0.5),
    color: 'inherit',
    textDecoration: 'underline',
    textUnderlineOffset: '4px',
  },
  '& > a:hover': { color: 'var(--primary)' },
})

const line = { content: '""', flex: '1 1 0%', minWidth: space(4), borderBlockStart: '1px solid var(--border)' }

// Lines drawn as borders, which forced colors keeps, hold the text between
// them, so it needs no background and fits any surface. An <hr> alone draws
// one line; a divider with text starts with a bare <hr>, which stays the
// separator assistive technology reads, and draws the end line itself.
const separatorRule = css({
  display: 'flex',
  alignItems: 'center',
  width: 'auto',
  height: 'auto',
  minHeight: space(5),
  marginBlock: space(-2),
  marginInline: 0,
  padding: 0,
  border: 0,
  overflow: 'visible',
  color: 'var(--muted-foreground)',
  ...smallText,
  textAlign: 'center',
  overflowWrap: 'anywhere',
  '&:not(hr)': { gap: space(2) },
  '&:where(hr)::before': line,
  '& > hr': {
    flex: '1 1 0%',
    minWidth: space(4),
    height: 0,
    margin: 0,
    border: 0,
    borderBlockStart: '1px solid var(--border)',
  },
  '&:not(hr):not(:empty)::after': line,
})

const errorRule = css({
  display: 'flex',
  alignItems: 'flex-start',
  gap: space(1.5),
  margin: 0,
  color: 'var(--destructive)',
  ...smallText,
  fontWeight: 400,
  overflowWrap: 'anywhere',
  '& > svg': { flexShrink: 0, width: '1rem', height: '1rem', marginBlockStart: '0.125rem' },
  '& > ul': {
    display: 'flex',
    flexDirection: 'column',
    gap: space(1),
    margin: 0,
    paddingInlineStart: space(4),
    listStyleType: 'disc',
  },
})

/**
 * Lays out one control with its label, description and error on the element
 * you render, as role="group", with data-slot="field", data-orientation and,
 * when set, data-invalid and data-disabled. It wires nothing: point a label's
 * for at the control's id and its aria-describedby at the messages, or let
 * field.Context link them.
 */
function root({ orientation = 'vertical', invalid, disabled }: FieldOptions = {}): MixInput<HTMLElement> {
  return [
    fieldRule,
    attrs({
      role: 'group',
      'data-slot': 'field',
      'data-orientation': orientation,
      'data-invalid': invalid ? 'true' : undefined,
      'data-disabled': disabled ? 'true' : undefined,
    }),
  ]
}

/** A native `<fieldset>` that groups related fields. Its disabled disables every control inside it. */
function set(): MixInput<HTMLElement> {
  return [fieldSetRule, attrs({ 'data-slot': 'field-set' })]
}

/** The native `<legend>` that names its fieldset. Make it the fieldset's first child. */
function legend({ variant = 'legend' }: FieldLegendOptions = {}): MixInput<HTMLElement> {
  return [legendRule, attrs({ 'data-slot': 'field-legend', 'data-variant': variant })]
}

/** Stacks fields, and lets responsive fields inside react to its width. */
function group(): MixInput<HTMLElement> {
  return [groupRule, attrs({ 'data-slot': 'field-group' })]
}

/** Stacks a label and its description beside a control in a horizontal field. */
function content(): MixInput<HTMLElement> {
  return [contentRule, attrs({ 'data-slot': 'field-content' })]
}

/**
 * The look of label() for a field's native `<label>`: point for at the
 * control's id, or let field.Context do it. Around a whole field with a
 * checkbox or radio, it is a choice card.
 */
function fieldLabelMixin(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'field-label' }), label(), fieldLabelRule, fieldLabel()]
}

/**
 * A title that looks like a label but names nothing, such as the heading of
 * a choice card. It keeps shadcn's data-slot="field-label".
 */
function title(): MixInput<HTMLElement> {
  return [titleRule, attrs({ 'data-slot': 'field-label' })]
}

/** Help text for a field, on a `<p>`. Give it an id the control's aria-describedby names, or let field.Context do it. */
function description(): MixInput<HTMLElement> {
  return [descriptionRule, attrs({ 'data-slot': 'field-description' }), fieldDescription()]
}

/**
 * A line between fields: an `<hr>`, which is a separator already, or a
 * `<div>` that holds a bare `<hr>` and then text such as "Or continue with",
 * which reads between two lines, the `<hr>` as the separator.
 */
function separator(): MixInput<HTMLElement> {
  return [separatorRule, attrs({ 'data-slot': 'field-separator' })]
}

/**
 * An error message with role="alert" on the element you render, such as a
 * `<p>`. Render it only while there is an error, and name its id in the
 * control's aria-describedby, or let field.Context do it. FieldError renders
 * one from a list of issues.
 */
function error(): MixInput<HTMLElement> {
  return [errorRule, attrs({ role: 'alert', 'data-slot': 'field-error' }), fieldError()]
}

/**
 * Marks the control of a field.Context, such as `<input mix={[input(), field.control()]} />`,
 * so it gets the Context's id, its descriptions and errors in
 * aria-describedby and aria-invalid="true" while it's invalid. Outside a
 * Context it changes nothing.
 */
function control(): MixInput<HTMLElement> {
  return fieldControl()
}

/**
 * shadcn's field look on the native elements you render, such as
 * `<div mix={field()}><label for="email" mix={field.label()}>Email</label><input id="email" mix={input()} /></div>`.
 * Every part works without JavaScript and keeps your own attributes. Each
 * mixin returns its look's rule first, so a `css()` made for your element and
 * mixed in after it wins, then its data-slot as a default. field.Context is
 * the optional way to link the label, control, descriptions and errors by id.
 */
export const field = Object.assign(root, {
  set,
  legend,
  group,
  content,
  label: fieldLabelMixin,
  title,
  description,
  separator,
  error,
  control,
  Context: FieldContext,
})
