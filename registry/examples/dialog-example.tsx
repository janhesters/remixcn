// RemixCN Dialog examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '#remixcn/ui/dialog.tsx'
import type { DialogChangeReason } from '#remixcn/ui/dialog.tsx'
import { Field, FieldGroup } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { label } from '#remixcn/ui/label.tsx'

// Every example handles events, so each is a client entry: its dialog parts
// run in the browser inside it. Before the browser runs them, triggers and
// close buttons still open and close the native dialog in browsers with
// invoker commands.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const outline = button({ variant: 'outline' })
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })
const stackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4) })
// shadcn's sm:max-w-sm and sm:max-w-md on DialogContent.
// A form around a trigger keeps it centered where its container is wider, as the docs' preview of a field group is.
const triggerForm = css({ display: 'flex', justifyContent: 'center' })
const smallDialog = css({ '@media (min-width: 40rem)': { maxWidth: '24rem' } })
const mediumDialog = css({ '@media (min-width: 40rem)': { maxWidth: '28rem' } })
const hiddenLabel = css(visuallyHidden)
const linkRowStyles = css({ display: 'flex', alignItems: 'center', gap: space(2) })
const linkFieldStyles = css({ display: 'grid', flex: '1 1 0%', gap: space(2), minWidth: 0 })
// shadcn's sm:justify-start on the footer.
const startFooter = css({ '@media (min-width: 40rem)': { justifyContent: 'flex-start' } })
// A scroll region inside the dialog, so its header and footer stay in place.
// It hides its scroll bar, as shadcn's no-scrollbar does, and still scrolls by
// wheel, touch and, since it takes focus, the keyboard.
const scrollStyles = css({
  maxHeight: '50vh',
  overflowY: 'auto',
  scrollbarWidth: 'none',
  '&::-webkit-scrollbar': { display: 'none' },
  '& p': { margin: `0 0 ${space(4)}`, lineHeight: 1.5 },
})
const statusStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})

const lorem =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
const paragraphs = Array.from({ length: 10 }, (_, index) => index)

/**
 * A form inside the dialog. The dialog stays where you render it in the
 * document, so its fields belong to the form around them and the submit
 * button sends them, also without a script.
 */
export const DialogWithForm = clientEntry(import.meta.url, function DialogWithForm(handle: Handle<{ action: string }>) {
  return () => {
    let id = handle.id

    return (
      <form action={handle.props.action} method="post" mix={triggerForm}>
        <Dialog>
          <DialogTrigger mix={outline}>Open Dialog</DialogTrigger>
          <DialogContent mix={smallDialog}>
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>Make changes to your profile here. Click save when you're done.</DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <Field>
                <label for={`${id}-name`} mix={label()}>
                  Name
                </label>
                <input id={`${id}-name`} name="name" defaultValue="Pedro Duarte" mix={input()} />
              </Field>
              <Field>
                <label for={`${id}-username`} mix={label()}>
                  Username
                </label>
                <input id={`${id}-username`} name="username" defaultValue="@peduarte" mix={input()} />
              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose mix={outline}>Cancel</DialogClose>
              <button type="submit" mix={button()}>
                Save changes
              </button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </form>
    )
  }
})

/** Your own close button in the footer, below a link to copy. */
export const DialogCustomCloseButton = clientEntry(import.meta.url, function DialogCustomCloseButton(handle: Handle) {
  return () => {
    let link = `${handle.id}-link`

    return (
      <Dialog>
        <DialogTrigger mix={outline}>Share</DialogTrigger>
        <DialogContent mix={mediumDialog}>
          <DialogHeader>
            <DialogTitle>Share link</DialogTitle>
            <DialogDescription>Anyone who has this link will be able to view this.</DialogDescription>
          </DialogHeader>
          <div mix={linkRowStyles}>
            <div mix={linkFieldStyles}>
              <label for={link} mix={[label(), hiddenLabel]}>
                Link
              </label>
              <input id={link} defaultValue="https://remixcn.com/docs/installation/" readOnly mix={input()} />
            </div>
          </div>
          <DialogFooter mix={startFooter}>
            <DialogClose mix={button()}>Close</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  }
})

/** No close button in the corner: Escape and a press outside close it. */
export const DialogNoCloseButton = clientEntry(import.meta.url, function DialogNoCloseButton() {
  return () => (
    <Dialog>
      <DialogTrigger mix={outline}>No Close Button</DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>No Close Button</DialogTitle>
          <DialogDescription>This dialog doesn't have a close button in the top-right corner.</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
})

/** Long content with a footer that stays in view while the content scrolls. */
export const DialogWithStickyFooter = clientEntry(import.meta.url, function DialogWithStickyFooter() {
  return () => (
    <Dialog>
      <DialogTrigger mix={outline}>Sticky Footer</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Sticky Footer</DialogTitle>
          <DialogDescription>
            This dialog has a sticky footer that stays visible while the content scrolls.
          </DialogDescription>
        </DialogHeader>
        <div mix={scrollStyles} tabIndex={0} role="region" aria-label="Content">
          {paragraphs.map((index) => (
            <p key={index}>{lorem}</p>
          ))}
        </div>
        <DialogFooter showCloseButton />
      </DialogContent>
    </Dialog>
  )
})

/** Long content in a scroll region of its own, so the title stays in view. */
export const DialogScrollableContent = clientEntry(import.meta.url, function DialogScrollableContent() {
  return () => (
    <Dialog>
      <DialogTrigger mix={outline}>Scrollable Content</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Scrollable Content</DialogTitle>
          <DialogDescription>This is a dialog with scrollable content.</DialogDescription>
        </DialogHeader>
        <div mix={scrollStyles} tabIndex={0} role="region" aria-label="Content">
          {paragraphs.map((index) => (
            <p key={index}>{lorem}</p>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
})

/**
 * The form dialog in Arabic, right to left. The dialog stays where you render
 * it, so it takes its direction and language from the form's dir and lang.
 */
export const DialogRtl = clientEntry(import.meta.url, function DialogRtl(handle: Handle) {
  return () => {
    let id = handle.id

    return (
      <form method="post" dir="rtl" lang="ar" mix={triggerForm}>
        <Dialog>
          <DialogTrigger mix={outline}>فتح الحوار</DialogTrigger>
          <DialogContent mix={smallDialog}>
            <DialogHeader>
              <DialogTitle>تعديل الملف الشخصي</DialogTitle>
              <DialogDescription>قم بإجراء تغييرات على ملفك الشخصي هنا. انقر فوق حفظ عند الانتهاء.</DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <Field>
                <label for={`${id}-name`} mix={label()}>
                  الاسم
                </label>
                <input id={`${id}-name`} name="name" defaultValue="Pedro Duarte" mix={input()} />
              </Field>
              <Field>
                <label for={`${id}-username`} mix={label()}>
                  اسم المستخدم
                </label>
                <input id={`${id}-username`} name="username" defaultValue="@peduarte" mix={input()} />
              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose mix={outline}>إلغاء</DialogClose>
              <button type="submit" mix={button()}>
                حفظ التغييرات
              </button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </form>
    )
  }
})

const choicesStyles = css({
  display: 'grid',
  gap: space(2),
  margin: 0,
  padding: 0,
  border: 0,
  '& legend': { marginBottom: space(2), padding: 0, fontWeight: 500 },
  '& label': { display: 'flex', alignItems: 'center', gap: space(2) },
})

const schedules = [
  { value: 'weekly', label: 'Every week' },
  { value: 'biweekly', label: 'Every two weeks' },
  { value: 'monthly', label: 'Every month' },
]

/**
 * Native radios as the first controls. The group is one Tab stop, the
 * checked radio, and the arrow keys move between its radios, so Tab and
 * Shift+Tab still wrap around inside the dialog from it.
 */
export const DialogWithChoices = clientEntry(import.meta.url, function DialogWithChoices() {
  return () => (
    <Dialog>
      <DialogTrigger mix={outline}>Reminder schedule</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Reminder schedule</DialogTitle>
          <DialogDescription>How often Acme Labs hears about late invoices.</DialogDescription>
        </DialogHeader>
        <fieldset mix={choicesStyles}>
          <legend>Send reminders</legend>
          {schedules.map(({ value, label }) => (
            <label key={value}>
              <input type="radio" name="schedule" value={value} defaultChecked={value === 'biweekly'} />
              {label}
            </label>
          ))}
        </fieldset>
        <DialogFooter>
          <DialogClose mix={outline}>Cancel</DialogClose>
          <DialogClose mix={button()}>Save</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
})

/**
 * A dialog that isn't modal: the page stays usable beside it and keeps
 * scrolling, and the dialog closes when focus leaves it or on a press outside.
 */
export const DialogNonModal = clientEntry(import.meta.url, function DialogNonModal() {
  return () => (
    <Dialog modal={false}>
      <DialogTrigger mix={outline}>Keyboard shortcuts</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Keyboard shortcuts</DialogTitle>
          <DialogDescription>N creates an invoice, R sends a reminder, and / searches.</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
})

/**
 * A dialog its owner controls, with two triggers. The owner renders the open
 * state from onOpenChange, and shows why it changed.
 */
export const DialogControlled = clientEntry(import.meta.url, function DialogControlled(handle: Handle) {
  let open = false
  let reason: DialogChangeReason | 'none yet' = 'none yet'

  return () => (
    <div mix={stackStyles}>
      <Dialog
        open={open}
        onOpenChange={(next, details) => {
          open = next
          reason = details.reason
          void handle.update()
        }}
      >
        <div mix={rowStyles}>
          <DialogTrigger mix={outline}>Open from the list</DialogTrigger>
          <DialogTrigger mix={outline}>Open from the toolbar</DialogTrigger>
        </div>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invoice INV-0042</DialogTitle>
            <DialogDescription>CHF 1,250.00, due on 30 November.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose mix={outline}>Close</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <p mix={statusStyles} data-reason={reason}>
        Last change: {reason}
      </p>
    </div>
  )
})

/**
 * A dialog that starts open, such as a notice on a page. The server renders
 * it open, so it reads before any script runs. Once the browser runs it, it
 * becomes modal.
 */
export const DialogStartsOpen = clientEntry(import.meta.url, function DialogStartsOpen() {
  return () => (
    <Dialog defaultOpen>
      <DialogTrigger mix={outline}>Show notice</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New payment terms</DialogTitle>
          <DialogDescription>From 1 January, invoices are due 30 days after they are sent.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose mix={outline}>Got it</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
})
