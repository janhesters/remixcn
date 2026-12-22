# Form

A native Remix form that you install and change. shadcn's [Forms guide](https://ui.shadcn.com/docs/forms/react-hook-form) builds a form from Field with React Hook Form and Zod. RemixCN's Form recipe builds the same flows with what the browser and Remix already have: `<form method="post">`, HTML constraints, `FormData`, and an action that checks the post again on the server. It works before its script loads and with JavaScript off.

- Source: `registry/examples/form.tsx`, a companion recipe to the Forms guide. Needs `registry/ui/field.tsx`, `input.tsx`, `native-select.tsx`, `textarea.tsx`, `alert.tsx` and `button.tsx`, and `registry/lib/icons.tsx` and `navigation.ts`.
- The server side, which you write in your app: `test/fixtures/form/invoice.ts` checks a post with `remix/data-schema`, and `test/fixtures/form/server.tsx` is the route. Run them with `bun run form-examples`.
- Upstream: shadcn/ui's [React Hook Form guide](https://ui.shadcn.com/docs/forms/react-hook-form) and its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/forms/react-hook-form.mdx).

## Install

```sh
npx shadcn@latest add @remixcn/form
```

It copies `form.tsx` into your components directory, and Field, Input, Native Select, Textarea, Alert, Button, Navigation, the icons and the theme into your ui and lib directories, if they aren't there yet. Your app needs only `remix`.

Without the CLI, copy the files the Form page's [Manual](https://remixcn.com/docs/components/form/#installation-manual) installation shows, each to the path above its code: they already import each other by relative paths.

From a checkout of this repository, copy each file below to the same path in your app that the Manual installation uses. The theme stylesheet and the license texts are on the list too, although no file imports them: your document links the theme, and the license texts travel with the code.

| From the checkout | To your app |
| --- | --- |
| `registry/examples/form.tsx` | `app/ui/public/components/form.tsx` |
| `registry/ui/alert.tsx` | `app/ui/public/components/ui/alert.tsx` |
| `registry/ui/button.tsx` | `app/ui/public/components/ui/button.tsx` |
| `registry/ui/field.tsx` | `app/ui/public/components/ui/field.tsx` |
| `registry/ui/input.tsx` | `app/ui/public/components/ui/input.tsx` |
| `registry/ui/label.tsx` | `app/ui/public/components/ui/label.tsx` |
| `registry/ui/native-select.tsx` | `app/ui/public/components/ui/native-select.tsx` |
| `registry/ui/textarea.tsx` | `app/ui/public/components/ui/textarea.tsx` |
| `registry/lib/alert-mixins.ts` | `app/ui/public/lib/alert-mixins.ts` |
| `registry/lib/aria.ts` | `app/ui/public/lib/aria.ts` |
| `registry/lib/field-mixins.ts` | `app/ui/public/lib/field-mixins.ts` |
| `registry/lib/field-wiring.tsx` | `app/ui/public/lib/field-wiring.tsx` |
| `registry/lib/icons.tsx` | `app/ui/public/lib/icons.tsx` |
| `registry/lib/native-select-mixin.ts` | `app/ui/public/lib/native-select-mixin.ts` |
| `registry/lib/navigation.ts` | `app/ui/public/lib/navigation.ts` |
| `registry/lib/state.ts` | `app/ui/public/lib/state.ts` |
| `registry/lib/styles.ts` | `app/ui/public/lib/styles.ts` |
| `registry/lib/theme.css` | `app/ui/public/lib/theme.css` |
| `LICENSE` | `app/ui/public/lib/remixcn/LICENSE` |
| `THIRD_PARTY_NOTICES.md` | `app/ui/public/lib/remixcn/THIRD_PARTY_NOTICES.md` |

Then change each `#remixcn/` import in the copied TypeScript files to a relative path to the copied file, such as `#remixcn/ui/field.tsx` in `form.tsx` to `./ui/field.tsx`.

Either way, your document links the theme stylesheet, as [Link the theme](https://remixcn.com/docs/installation/#theme) shows, and your browser entry starts Remix's runtime, as [Start the browser runtime](https://remixcn.com/docs/installation/#client-entries) shows. The [Forms guide](https://remixcn.com/docs/forms/) adds the action the form posts to.

## Usage

Render the form in your route, and give it what your action found:

```tsx
import { InvoiceForm } from './ui/public/components/form.tsx'

// GET: an empty form, or the notice of the last save.
<InvoiceForm action="/invoices" notice={notice} />

// POST that failed: the values the user sent, the field errors, or an error for the whole form.
<InvoiceForm action="/invoices" values={values} errors={errors} formError={formError} />
```

`InvoiceForm` is a client entry. Its props are plain JSON, so the server renders it with the errors in place and the browser hydrates it with the same props.

| Prop | Type | What it does |
| --- | --- | --- |
| `action` | `string` | Where the form posts |
| `values` | `Partial<Record<InvoiceFormField, string>>` | The text the server received, so a refused form keeps it |
| `errors` | `Partial<Record<InvoiceFormField, FieldErrorEntry[]>>` | The server's errors by field name, such as Standard Schema issues grouped by their path |
| `formError` | `string` | A failure of the whole operation, such as a refused save. It shows in a destructive Alert and marks no field invalid |
| `notice` | `string` | What the last save did. It shows in a polite Alert, and a new notice empties the form |

## Change it

Three places hold the form. Change them together.

1. **Fields** live in `form.tsx`. Each field is a `<div mix={field()}>` with a `<label mix={field.label()}>`, the control and a `FieldError`, and the `control(name, 'hint')` helper gives the control its stable id, `name`, `aria-invalid` and `aria-describedby`. To add a field, add its name to `invoiceFormFields`, render it like its neighbors, and give the browser what it can check: `required`, `type`, `min`, `maxLength` or `pattern`. Ids come from the name, such as `invoice-form-email`, `invoice-form-email-hint` and `invoice-form-email-error`, so they're the same on the server and in the browser.
2. **Server validation** lives in your app, outside the installed file, as in `test/fixtures/form/invoice.ts`. Check every field again with the browser's own rules, since a request can skip the browser's checks: the fixture also refuses an amount off the field's 0.05 step and a day that doesn't exist, such as 2026-02-30. Then add the rules only the server knows, such as an approval limit. Group the issues by field for `errors`, and keep a failure that isn't one field's fault, such as a closed account, for `formError`.
3. **Submit handling** lives in your route's action, as in `test/fixtures/form/server.tsx`:

```tsx
router.post('/invoices', async (context) => {
  let data = await context.request.formData()
  let parsed = s.parseSafe(invoiceSchema, data)
  if (!parsed.success) {
    // 400 keeps the user's text and shows each error next to its field.
    return context.render(<Page values={readValues(data)} errors={errorsByField(parsed.issues)} />, { status: 400 })
  }
  // Save parsed.value, then redirect with 303, so a reload doesn't post again.
  return redirect('/?created=INV-1001', 303)
})
```

The fixture keeps its invoices in memory and puts the invoice number in the redirect's URL. In an app, save to your database, and pass the notice through [session flash data](https://unpkg.com/remix@3.5.0/guides/10-auth-sessions-security.md).

## Behavior

- **Without JavaScript.** The browser checks the required fields, the email type, the minimum amount, the date and the note's length before it sends the form. The server renders a refused post with the values, `aria-invalid="true"`, the error ids in `aria-describedby`, and `autofocus` on the first field it rejected. Reset returns each field to what the server rendered. A save redirects to the page with its notice and an empty form.
- **With JavaScript.** Remix's runtime posts the form and renders the action's answer in place, also after the redirect. The form listens for `invalid` in the capture phase and shows the browser's message in the field's `FieldError` instead of the browser's bubble. It focuses the first invalid field, or the first field the server rejected. While you type, a shown message follows the field's current problem, such as an empty email that now lacks its domain, and it clears as soon as the field is valid. Reset drops the browser's messages. After a save, the form empties itself. While a post is on its way, `pending()` from `registry/lib/navigation.ts` marks the submit button with `data-pending` and `aria-busy="true"`, until the answer renders or the post fails; it disables nothing, and the server renders neither mark.
- **Before hydration.** What the user typed or picked stays. Remix replays an `input` event for each field edited before hydration, so the form counts those edits, and a fix typed before the script ran also clears that field's server error. A choice in the currency's Native Select stays too: since Remix 3.3, hydration keeps a select's options as the server rendered them, with the user's choice, so it doesn't jump back to its `defaultValue`.
- **Errors.** A field error is a `FieldError`, a `role="alert"` with an icon and text, named in the control's `aria-describedby`, and the field and control are invalid together. An error for the whole form is a destructive Alert named in the form's `aria-describedby`, and no field turns invalid. A saved notice is a `role="status"` Alert.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `useForm()` with `zodResolver(formSchema)` | Native constraints in the browser, `remix/data-schema` in the action | The browser checks before a post; the action checks every post again |
| `<Controller>` and `field.onChange` | Uncontrolled controls with `name` and `defaultValue` | The browser owns the values, so the form submits and resets without a script |
| `data-invalid={fieldState.invalid}`, `aria-invalid` | `field({ invalid })` and `aria-invalid` from `fieldErrorMessages()` | Both come from the same messages |
| `<FieldError errors={[fieldState.error]} />` | `FieldError errors={…}`, with `describedBy()` | `aria-describedby` names only errors that are shown |
| `form.handleSubmit(onSubmit)` and a toast | The action's `303` redirect and a `notice` Alert | Post, redirect, get: a reload doesn't post again |
| `form.reset()` | A native reset button | The client entry drops its messages on `reset` |
| Bug report demo with a Card | An invoice form | Taken from Field's `FieldInvoiceForm` and its server validation |
| `useFieldArray()` | Not in the recipe | Field's `FieldRecipients` example shows fields that come and go |

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test:e2e`, `test/form.test.e2e.ts`):

- The server HTML has a native form, `aria-invalid="true"` or `"false"`, unique ids and no reference to a missing id or an empty live region, and it hydrates without errors.
- A valid post redirects, says what was saved and empties the form. A field the server rejects keeps its value and error, has focus, moves on with Tab and back with Shift+Tab, shows its focus ring, and recovers once corrected. A refused save is an alert for the whole form that marks no field invalid, and recovers.
- Once hydrated, the browser's messages show in each field, focus moves to the first, each follows its field's current problem while you type and clears when fixed; Reset drops them.
- Without JavaScript, the browser refuses an empty form and a bad email, the server's error and value show with focus on the field, Reset returns the server's values, and a corrected post saves.
- While a post is held, the submit button has `data-pending` and `aria-busy="true"`, the form doesn't, and axe-core finds no violation; both marks go once the answer renders, and the server's HTML has neither.
- Values typed before hydration stay, and a typed fix clears its server error once the script runs.
- The page fits 320px with an error and text at 200%, and axe-core finds no WCAG 2.2 A or AA violation in both color schemes, with and without errors.

Not checked, so not claimed: screen readers weren't run, so how each announces an error or a notice that appears with its text is untested. This isn't an accessibility certification.
