# Field

Mixins that lay out native fieldsets, legends, labels, descriptions, separators and error alerts around a form control, stacked, in a row or responsive, with optional id wiring through `field.Context`.

- Source: `registry/ui/field.tsx`, which exposes the mixins of `registry/lib/field-mixins.ts` and the Context of `registry/lib/field-wiring.tsx`. Needs `registry/lib/theme.css`, `registry/lib/styles.ts`, `registry/lib/state.ts`, `registry/lib/icons.tsx` and `registry/ui/label.tsx`.
- Examples: `registry/examples/field-example.tsx`. Run them with `bun run field-examples`.
- Upstream: shadcn/ui [`field.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/field.tsx), its [docs](https://ui.shadcn.com/docs/components/base/field), and [Base UI Field](https://base-ui.com/react/components/field) for the behavior it describes.

## Usage

```tsx
import { describedBy, field, FieldError, fieldErrorMessages } from '#remixcn/ui/field.tsx'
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
</div>
```

Or let `field.Context` link the parts:

```tsx
<field.Context id="email">
  <div mix={field()}>
    <label mix={field.label()}>Billing email</label>
    <input name="email" type="email" required mix={[input(), field.control()]} />
    <p mix={field.description()}>The invoice and its reminders go here.</p>
    <FieldError errors={errors.email} />
  </div>
</field.Context>
```

## What Field does and doesn't do

Field lays out and labels the native elements you render. They carry the semantics: `<fieldset>` and `<legend>` group choices, `<label for>` names a control, and the controls validate, submit and reset themselves, also before any script runs.

Field never adds a `<form>`, a validation state or a submission of its own. Without `field.Context`, the caller owns the ids and links too:

- **Ids.** Give each control, description and error an id that stays the same on the server and in the browser, and wire them with `for`, `aria-describedby` and `aria-labelledby`. Don't derive them from `handle.id`, which differs between the two.
- **State.** Set `invalid` on `field()` and `aria-invalid` on the control together, from the same messages: `fieldErrorMessages()` returns the messages `FieldError` shows, so `invalid` is true exactly when an error renders.
- **References.** `describedBy()` joins only the ids of messages that are shown, so a cleared error never leaves `aria-describedby` pointing at a missing element.

`field.Context` is the optional way. It shares one field's ids: the control marked `field.control()` gets the Context's `id`, a `<label>` with `field.label()` gets `for`, and the control gets `aria-describedby` with each `field.description()` and `field.error()` part, `FieldError` too, in the document's order, and `aria-invalid="true"` while an error part renders, unless you pass `invalid`. It reads the parts written in its own children before they render, so the server's HTML already holds the links; a part inside a component of your own links once the browser inserts it. A part keeps an `id`, `for`, `aria-describedby`, `aria-labelledby` or `aria-invalid` you write. Outside a Context the parts' mixins change nothing.

## API

Every mixin goes on the native element you render, keeps your own attributes, returns its look's rule first, so a `css()` mixed in after it wins, and writes shadcn's `data-slot` as a default.

### `field.set()`

On a `<fieldset>` that stacks its fields. `disabled` disables every control inside it, natively. Its minimum width is 0, so it reflows on a narrow screen.

### `field.legend(options?)`

On the `<legend>` that names its fieldset. Make it the fieldset's first child.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `'legend' \| 'label'` | `'legend'` | A section heading, or the look of a field label for a group of choices |

### `field.group()`

On a `<div>` that stacks fields. It is the container that responsive fields measure. A `data-slot="checkbox-group"` you write tightens its gap, as in shadcn. Until `theme.css` applies, it sets `content-visibility: auto`, so a style or layout read while the stylesheet loads can't style its contents, whose colors would then transition from untokened values once the theme arrives (#303). Once the page renders, its contents show and take focus, also when the stylesheet failed and without JavaScript; a group far outside the window then renders as it scrolls near (#319). With the theme, it's `visible`.

### `field(options?)`

On a `<div>`, which it gives `role="group"` unless you write a role. Name the group with `aria-labelledby` when it helps; a group without a name is skipped by screen readers.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `orientation` | `'vertical' \| 'horizontal' \| 'responsive'` | `'vertical'` | Stacks the parts, puts them in a row, or stacks them until its `field.group()` is 28rem wide |
| `invalid` | `boolean` | | Colors the field red. Writes `data-invalid="true"` |
| `disabled` | `boolean` | | Dims the field. Writes `data-disabled="true"`. Disable the control itself too |

False leaves the attribute out.

### `field.content()`

On a `<div>` that stacks a label and its description beside a control in a row.

### `field.label()`

On a native `<label>`: [label()](./label.md) with the field's layout. Around a whole `field()` with a checkbox or radio, it is a choice card: a bordered box that is one large target, with a hover tint, a focus ring and a tint while its control is checked. In `field.Context`, it's the field's label part.

### `field.title()`

On a `<div>` that looks like a label but names nothing, such as the title of a choice card. It keeps shadcn's `data-slot="field-label"`, so it lays out like a label. Name the control with `aria-labelledby` pointing at it.

### `field.description()`

On a `<p>` of help text. Give it an id and name it in the control's `aria-describedby`, or let `field.Context` do it.

### `field.separator()`

A line between fields, drawn as borders, which forced colors keeps. On an `<hr>` alone, a separator already, it draws one line. For text such as "Or continue with", put it on a `<div>` that starts with a bare `<hr>`: the `<hr>` is the line before the text and the separator assistive technology reads, the text reads after it, and the `<div>` draws the line after the text.

```tsx
<div mix={field.separator()}>
  <hr />
  Or continue with
</div>
```

### `field.error()`

On the element of one error message, such as a `<p>`: `role="alert"` unless you write a role, and the error's look. Render it only while there is an error. In `field.Context`, it's an error part.

### `field.control()`

Marks the control of a `field.Context`, beside its own look, such as `mix={[input(), field.control()]}`. Outside a Context it changes nothing.

### `field.Context`

Renders nothing of its own and links the parts inside it, as above.

| Prop | Type | What it does |
| --- | --- | --- |
| `id` | `string` | The control's id, when the control writes none. The other parts' ids start with it, such as `email-description`. Without it, the Context makes one |
| `invalid` | `boolean` | Whether the control is invalid. Without it, the control is invalid while an error part renders |

### `FieldError`

A small component that renders `field.error()` on a `<div>` with an icon and the message, or nothing at all. In `field.Context`, it's an error part, also in the server's HTML.

| Prop | Type | What it does |
| --- | --- | --- |
| `errors` | `ReadonlyArray<{ message?: string \| null } \| null \| undefined>` | Validation issues, such as a Standard Schema result's issues. It shows their messages trimmed, once each, in the order they first appear: one as text, several as a list |
| `children` | | Shown instead of `errors` when they hold text. Empty elements and fragments, such as `<span> </span>`, don't count, however deep, so a styled reason whose text clears falls back to `errors` or renders nothing. A component counts, since its text is unknown until it renders |

Without a message it renders nothing, so an empty alert never exists. Messages are text, so the renderer escapes them.

### `fieldErrorMessages(errors)`

Returns the messages `FieldError` would show. Use it to set `invalid` and `aria-invalid`.

### `describedBy(...ids)`

Joins the ids it gets, once each, skipping `false`, `null`, `undefined` and blank ones. Returns `undefined` without ids, so the attribute goes away.

## Composition

- **Layout in a row.** A horizontal field, and a responsive one from 28rem, puts its parts in a row. Beside an input, textarea or select, the text and the control share the row evenly, so the controls of several rows line up; each keeps at least 8rem, and the row wraps before either gets narrower, so a narrow screen never scrolls sideways. Beside a checkbox or radio, the text stays on its line. Controls lay themselves out with `fieldItem` from `styles.ts`; merge it into your own control's `css()` to join in.
- **Choices.** Group checkboxes and radios in a `<fieldset mix={field.set()}>` with a `<legend mix={field.legend({ variant: 'label' })}>`. The radios of a [Radio Group](./controls.md) share one `name`, so arrow keys move the choice and the group is one Tab stop. The legend names the fieldset, not the `radiogroup` inside it, so give the legend an `id` and point the group's `aria-labelledby` at it: `<legend id="plan-legend" mix={field.legend({ variant: 'label' })}>Subscription Plan</legend>` then `<div role="radiogroup" aria-labelledby="plan-legend" mix={radioGroup()}>`. The group then takes its name from the visible legend, as the Radio and Choice Card examples do. A `field()` recognizes a native checkbox, switch or radio, and keeps it beside its label at any width.
- **Choice cards.** Wrap a horizontal `field()` in a `<label mix={field.label()}>`. The label's content becomes the control's name, so point the control's `aria-labelledby` at its `field.title()` and `aria-describedby` at its `field.description()`. A `<label>` may hold only phrasing content by the HTML standard; browsers handle the `<div>`s inside it, as in shadcn, but a validator reports them.
- **Errors for a group.** Put the `FieldError` in the fieldset and name it in the fieldset's `aria-describedby`.
- **Errors for the whole form.** A refused save or a lost connection isn't a field's fault. Show it in an [Alert](./alert.md) and name it in the form's `aria-describedby`, and mark no field invalid. The invoice example does this.

### Validation on the server and in the browser

React forms validate with hooks. A Remix form validates natively, and the examples show the whole loop:

1. Native attributes, such as `required`, `type="email"` and `min`, make the browser check the form before it sends it, also without JavaScript.
2. The server checks again and adds its own rules. It renders the page with `values`, field `errors` and a `formError`, so the server HTML already holds `aria-invalid="true"`, the error ids and `autofocus` on the first field it rejected.
3. Once hydrated, a client entry listens for `invalid` in the capture phase, calls `preventDefault()` to replace the browser's bubble with a `FieldError`, focuses the first invalid field, and on `input` updates a shown error to the field's current `validationMessage`, clearing it as soon as `validity.valid`.

See `FieldInvoiceForm` in the examples and `validateInvoice` in `test/fixtures/field/server.tsx`.

### Fields that come and go

Give each row an id when it is created, from a counter that never reuses one, as `FieldRecipients` does. Removing a row then never moves another row's error or description onto it. Move focus to the new row, or to the Add button when a row goes away.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `FieldSet`, `FieldLegend` with `variant` | `field.set()`, `field.legend({ variant })` on your `<fieldset>` and `<legend>` | The fieldset's minimum width is 0 |
| `FieldGroup` with `@container/field-group` | `field.group()`, `container-name: field-group` | A `data-slot="checkbox-group"` tightens the gap; a nested group gets gap 4. Until the theme applies, `content-visibility: auto` keeps a read while the stylesheet loads from styling its contents (#303), and a failed stylesheet still shows them (#319) |
| `Field` with `role="group"`, `orientation`, `fieldVariants` | `field({ orientation })`, which writes `role="group"` | Rows wrap when they can't fit, with 8rem floors, instead of overflowing. The `*:w-full` and `*:data-[slot=field-label]:flex-auto` child selectors move into each part's own rule (`fieldItem`), because Remix orders `css()` rules by where they first render |
| `data-invalid`, `data-disabled` | `invalid` and `disabled` options, which write `"true"` | A `data-invalid="true"` you write works too |
| `FieldContent`, `FieldTitle` (`data-slot="field-label"`), `FieldDescription` | `field.content()`, `field.title()`, `field.description()` | Long words break |
| `FieldLabel` with `has-data-checked` tints and a ring | `field.label()`, with `:has(input:checked)` and a 2px outline | The ring is an outline, so it stays in forced colors |
| `FieldSeparator` with an absolute Separator behind text on `bg-background` | `field.separator()`: an `<hr>` alone, or a `<div>` with a bare `<hr>` and text, whose end line is the `<div>`'s `::after` | No background, so it fits any surface. A divider with text reads its `<hr>` as the separator and then its text |
| `FieldError` with `errors`, `useMemo`, a `Map` dedupe | `fieldErrorMessages()`, computed each render | Messages are trimmed and blank ones dropped. One message isn't wrapped in a list. An icon starts the message, so the error doesn't rely on color |
| — | `describedBy()` | Keeps `aria-describedby` free of missing ids |
| Base UI's `Field.Root` ids and its parts' links | `field.Context`, `field.control()` and the label, description and error parts | Optional. Links in the server's HTML, not only after effects run |
| Examples at shadcn commit `c1ead5c`, in the live page's order (#247): Demo, Input, Textarea, Select, Slider, Fieldset, Checkbox, Radio, Switch, Choice Card, Field Group, RTL, Responsive Layout | `FieldDemo`, `FieldInputs`, `FieldTextareas`, `FieldSelect`, `FieldSliders`, `FieldFieldset`, `FieldCheckboxes`, `FieldRadios`, `FieldSwitches`, `FieldChoiceCard`, `FieldGroupExample`, `FieldRtl`, `FieldResponsive` | Same content. Select, the demo and the RTL form use Select, as upstream (#1499); until its script runs, the native select it posts with stands in for it, with the same name and description. Field Group's titles are legends, so they name their field sets. Each description has an id its control points at, and choice cards name their radio by its title. The Radio and Choice Card examples point their radio group's `aria-labelledby` at the visible legend, so the group has the legend's name. RTL's `language` picks Arabic, Hebrew or English, as upstream's language picker does |
| — | `FieldHorizontal`, `FieldSignIn`, `FieldInvoiceForm`, `FieldRecipients` | Labels beside their controls, the separator, server and browser validation with a form-level error, and changing fields. The states the browser tests check, such as required, invalid and disabled controls, live in `test/fixtures/field/states.tsx` |

## Accessibility checks

Automated (`bun run test`, `test:browser`, `test:e2e`):

- Server HTML: native fieldsets, legends and labels; `field.Context`'s `for`, `id`, `aria-describedby` and `aria-invalid`, with a `FieldError` among its parts; `aria-invalid` is always `"true"` or `"false"`; `data-invalid` and `data-disabled` are `"true"` or absent; no empty alert; every id is unique and every `for`, `aria-describedby`, `aria-labelledby`, `list` and `form` reference exists.
- Errors appear, list, clear and move between several changing fields without empty alerts, false invalid flags or stale references. Rows added and removed keep their own ids.
- A click on a label or anywhere on a choice card focuses or toggles its control. Each legend names its fieldset, and the Radio and Choice Card examples give the radio group inside the same name with `aria-labelledby` pointing at that legend: the Field and controls suites check that the legend shows and is the group's own, and the description the browser computes for the group (`test/legend.ts`). Tab follows the document order, skips disabled fields and stops on read-only ones.
- Validation works without JavaScript, from the server's HTML, and once hydrated, with focus on the first invalid field. A refused save marks no field invalid.
- Labels, legends, descriptions, errors and values are 4.5:1 or more in both themes with more contrast; focus rings, borders, separators and the chevron stay visible in forced colors; transitions take 0s with reduced motion; rows mirror in right-to-left text; the page fits 320px with text at 200%; and it passes axe-core's WCAG 2.2 A and AA rules in both color schemes.

Not checked, so not claimed: screen readers weren't run, so how each announces an alert that appears with its text is untested. Forced colors were emulated in Chromium and Firefox only. This isn't an accessibility certification.
