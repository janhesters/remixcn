// RemixCN Dialog examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { XIcon } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import { dialog, onDialogChange } from '#remixcn/ui/dialog.tsx'
import type { DialogChangeReason } from '#remixcn/ui/dialog.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { label } from '#remixcn/ui/label.tsx'

// Every example handles events, so each is a client entry: its dialog parts
// run in the browser inside it. Before the browser runs them, triggers and
// close buttons still open and close the native dialog in browsers with
// invoker commands.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const outline = button({ variant: 'outline' })
const ghostIcon = button({ variant: 'ghost', size: 'icon-sm' })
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
        <dialog.Context>
          <button mix={[outline, dialog.trigger()]}>Open Dialog</button>
          <dialog mix={[dialog.content(), smallDialog]}>
            <div mix={dialog.header()}>
              <h2 mix={dialog.title()}>Edit profile</h2>
              <p mix={dialog.description()}>Make changes to your profile here. Click save when you're done.</p>
            </div>
            <div mix={field.group()}>
              <div mix={field()}>
                <label for={`${id}-name`} mix={label()}>
                  Name
                </label>
                <input id={`${id}-name`} name="name" defaultValue="Pedro Duarte" mix={input()} />
              </div>
              <div mix={field()}>
                <label for={`${id}-username`} mix={label()}>
                  Username
                </label>
                <input id={`${id}-username`} name="username" defaultValue="@peduarte" mix={input()} />
              </div>
            </div>
            <div mix={dialog.footer()}>
              <button mix={[outline, dialog.close()]}>Cancel</button>
              <button type="submit" mix={button()}>
                Save changes
              </button>
            </div>
            <button mix={[ghostIcon, dialog.close({ corner: true })]}>
              <XIcon label="Close" />
            </button>
          </dialog>
        </dialog.Context>
      </form>
    )
  }
})

/** Your own close button in the footer, below a link to copy. */
export const DialogCustomCloseButton = clientEntry(import.meta.url, function DialogCustomCloseButton(handle: Handle) {
  return () => {
    let link = `${handle.id}-link`

    return (
      <dialog.Context>
        <button mix={[outline, dialog.trigger()]}>Share</button>
        <dialog mix={[dialog.content(), mediumDialog]}>
          <div mix={dialog.header()}>
            <h2 mix={dialog.title()}>Share link</h2>
            <p mix={dialog.description()}>Anyone who has this link will be able to view this.</p>
          </div>
          <div mix={linkRowStyles}>
            <div mix={linkFieldStyles}>
              <label for={link} mix={[label(), hiddenLabel]}>
                Link
              </label>
              <input id={link} defaultValue="https://remixcn.com/docs/installation/" readOnly mix={input()} />
            </div>
          </div>
          <div mix={[dialog.footer(), startFooter]}>
            <button mix={[button(), dialog.close()]}>Close</button>
          </div>
          <button mix={[ghostIcon, dialog.close({ corner: true })]}>
            <XIcon label="Close" />
          </button>
        </dialog>
      </dialog.Context>
    )
  }
})

/** No close button in the corner: Escape and a press outside close it. */
export const DialogNoCloseButton = clientEntry(import.meta.url, function DialogNoCloseButton() {
  return () => (
    <dialog.Context>
      <button mix={[outline, dialog.trigger()]}>No Close Button</button>
      <dialog mix={dialog.content()}>
        <div mix={dialog.header()}>
          <h2 mix={dialog.title()}>No Close Button</h2>
          <p mix={dialog.description()}>This dialog doesn't have a close button in the top-right corner.</p>
        </div>
      </dialog>
    </dialog.Context>
  )
})

/** Long content with a footer that stays in view while the content scrolls. */
export const DialogWithStickyFooter = clientEntry(import.meta.url, function DialogWithStickyFooter() {
  return () => (
    <dialog.Context>
      <button mix={[outline, dialog.trigger()]}>Sticky Footer</button>
      <dialog mix={dialog.content()}>
        <div mix={dialog.header()}>
          <h2 mix={dialog.title()}>Sticky Footer</h2>
          <p mix={dialog.description()}>
            This dialog has a sticky footer that stays visible while the content scrolls.
          </p>
        </div>
        <div mix={scrollStyles} tabIndex={0} role="region" aria-label="Content">
          {paragraphs.map((index) => (
            <p key={index}>{lorem}</p>
          ))}
        </div>
        <div mix={dialog.footer()}>
          <button mix={[outline, dialog.close()]}>Close</button>
        </div>
        <button mix={[ghostIcon, dialog.close({ corner: true })]}>
          <XIcon label="Close" />
        </button>
      </dialog>
    </dialog.Context>
  )
})

/** Long content in a scroll region of its own, so the title stays in view. */
export const DialogScrollableContent = clientEntry(import.meta.url, function DialogScrollableContent() {
  return () => (
    <dialog.Context>
      <button mix={[outline, dialog.trigger()]}>Scrollable Content</button>
      <dialog mix={dialog.content()}>
        <div mix={dialog.header()}>
          <h2 mix={dialog.title()}>Scrollable Content</h2>
          <p mix={dialog.description()}>This is a dialog with scrollable content.</p>
        </div>
        <div mix={scrollStyles} tabIndex={0} role="region" aria-label="Content">
          {paragraphs.map((index) => (
            <p key={index}>{lorem}</p>
          ))}
        </div>
        <button mix={[ghostIcon, dialog.close({ corner: true })]}>
          <XIcon label="Close" />
        </button>
      </dialog>
    </dialog.Context>
  )
})

/**
 * The form dialog in Arabic, right to left. The dialog stays where you render
 * it, so it takes its direction and language from the form's dir and lang.
 */
export const DialogRtl = clientEntry(
  import.meta.url,
  function DialogRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: {
        close: 'إغلاق',
        openDialog: 'فتح الحوار',
        editProfile: 'تعديل الملف الشخصي',
        description: 'قم بإجراء تغييرات على ملفك الشخصي هنا. انقر فوق حفظ عند الانتهاء.',
        name: 'الاسم',
        username: 'اسم المستخدم',
        cancel: 'إلغاء',
        saveChanges: 'حفظ التغييرات',
      },
      he: {
        close: 'סגור',
        openDialog: 'פתח דיאלוג',
        editProfile: 'ערוך פרופיל',
        description: 'בצע שינויים בפרופיל שלך כאן. לחץ על שמור כשתסיים.',
        name: 'שם',
        username: 'שם משתמש',
        cancel: 'בטל',
        saveChanges: 'שמור שינויים',
      },
      en: {
        close: 'Close',
        openDialog: 'Open Dialog',
        editProfile: 'Edit profile',
        description: "Make changes to your profile here. Click save when you're done.",
        name: 'Name',
        username: 'Username',
        cancel: 'Cancel',
        saveChanges: 'Save changes',
      },
    }

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]
      let id = handle.id

      return (
        <form method="post" dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={triggerForm}>
          <dialog.Context>
            <button mix={[outline, dialog.trigger()]}>{text.openDialog}</button>
            <dialog mix={[dialog.content(), smallDialog]}>
              <div mix={dialog.header()}>
                <h2 mix={dialog.title()}>{text.editProfile}</h2>
                <p mix={dialog.description()}>{text.description}</p>
              </div>
              <div mix={field.group()}>
                <div mix={field()}>
                  <label for={`${id}-name`} mix={label()}>
                    {text.name}
                  </label>
                  <input id={`${id}-name`} name="name" defaultValue="Pedro Duarte" mix={input()} />
                </div>
                <div mix={field()}>
                  <label for={`${id}-username`} mix={label()}>
                    {text.username}
                  </label>
                  <input id={`${id}-username`} name="username" defaultValue="@peduarte" mix={input()} />
                </div>
              </div>
              <div mix={dialog.footer()}>
                <button mix={[outline, dialog.close()]}>{text.cancel}</button>
                <button type="submit" mix={button()}>
                  {text.saveChanges}
                </button>
              </div>
              <button mix={[ghostIcon, dialog.close({ corner: true })]}>
                <XIcon label={text.close} />
              </button>
            </dialog>
          </dialog.Context>
        </form>
      )
    }
  },
)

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
    <dialog.Context>
      <button mix={[outline, dialog.trigger()]}>Reminder schedule</button>
      <dialog mix={dialog.content()}>
        <div mix={dialog.header()}>
          <h2 mix={dialog.title()}>Reminder schedule</h2>
          <p mix={dialog.description()}>How often Acme Labs hears about late invoices.</p>
        </div>
        <fieldset mix={choicesStyles}>
          <legend>Send reminders</legend>
          {schedules.map(({ value, label }) => (
            <label key={value}>
              <input type="radio" name="schedule" value={value} defaultChecked={value === 'biweekly'} />
              {label}
            </label>
          ))}
        </fieldset>
        <div mix={dialog.footer()}>
          <button mix={[outline, dialog.close()]}>Cancel</button>
          <button mix={[button(), dialog.close()]}>Save</button>
        </div>
        <button mix={[ghostIcon, dialog.close({ corner: true })]}>
          <XIcon label="Close" />
        </button>
      </dialog>
    </dialog.Context>
  )
})

/**
 * A dialog that isn't modal: the page stays usable beside it and keeps
 * scrolling, and the dialog closes when focus leaves it or on a press outside.
 * It shows in the page rather than the top layer, so dialog.Portal renders it
 * at the end of the page, where no box around it cuts it off.
 */
export const DialogNonModal = clientEntry(import.meta.url, function DialogNonModal() {
  return () => (
    <dialog.Context modal={false}>
      <button mix={[outline, dialog.trigger()]}>Keyboard shortcuts</button>
      <dialog.Portal>
        <dialog mix={dialog.content()}>
          <div mix={dialog.header()}>
            <h2 mix={dialog.title()}>Keyboard shortcuts</h2>
            <p mix={dialog.description()}>N creates an invoice, R sends a reminder, and / searches.</p>
          </div>
          <button mix={[ghostIcon, dialog.close({ corner: true })]}>
            <XIcon label="Close" />
          </button>
        </dialog>
      </dialog.Portal>
    </dialog.Context>
  )
})

/**
 * A dialog its owner controls, with two triggers. The owner renders the open
 * state from each DialogChangeEvent, and shows why it changed.
 */
export const DialogControlled = clientEntry(import.meta.url, function DialogControlled(handle: Handle) {
  let open = false
  let reason: DialogChangeReason | 'none yet' = 'none yet'

  return () => (
    <div mix={stackStyles}>
      <dialog.Context open={open}>
        <div mix={rowStyles}>
          <button mix={[outline, dialog.trigger()]}>Open from the list</button>
          <button mix={[outline, dialog.trigger()]}>Open from the toolbar</button>
        </div>
        <dialog
          mix={[
            dialog.content(),
            onDialogChange((event) => {
              open = event.open
              reason = event.reason
              void handle.update()
            }),
          ]}
        >
          <div mix={dialog.header()}>
            <h2 mix={dialog.title()}>Invoice INV-0042</h2>
            <p mix={dialog.description()}>CHF 1,250.00, due on 30 November.</p>
          </div>
          <div mix={dialog.footer()}>
            <button mix={[outline, dialog.close()]}>Close</button>
          </div>
          <button mix={[ghostIcon, dialog.close({ corner: true })]}>
            <XIcon label="Close" />
          </button>
        </dialog>
      </dialog.Context>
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
    <dialog.Context defaultOpen>
      <button mix={[outline, dialog.trigger()]}>Show notice</button>
      <dialog mix={dialog.content()}>
        <div mix={dialog.header()}>
          <h2 mix={dialog.title()}>New payment terms</h2>
          <p mix={dialog.description()}>From 1 January, invoices are due 30 days after they are sent.</p>
        </div>
        <div mix={dialog.footer()}>
          <button mix={[outline, dialog.close()]}>Got it</button>
        </div>
        <button mix={[ghostIcon, dialog.close({ corner: true })]}>
          <XIcon label="Close" />
        </button>
      </dialog>
    </dialog.Context>
  )
})
