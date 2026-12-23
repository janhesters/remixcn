// RemixCN Sheet examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { XIcon } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { dialog } from '#remixcn/ui/dialog.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { label } from '#remixcn/ui/label.tsx'
import { sheet } from '#remixcn/ui/sheet.tsx'
import type { SheetSide } from '#remixcn/ui/sheet.tsx'

// Every example handles events, so each is a client entry. Before the
// browser runs it, the trigger and the close buttons still open and close
// the native dialog in browsers with invoker commands. The close button in
// the corner comes last, so Tab reaches it after the content.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const outline = button({ variant: 'outline' })
const ghostIcon = button({ variant: 'ghost', size: 'icon-sm' })
// A form around a trigger keeps it centered where its container is wider, as the docs' preview of a field group is.
const triggerForm = css({ display: 'flex', justifyContent: 'center' })
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', gap: space(2) })
// shadcn's grid flex-1 auto-rows-min gap-6 px-4, with a grid gap-3 per field.
const fieldsStyles = css({
  display: 'grid',
  flex: '1 1 auto',
  gridAutoRows: 'min-content',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: space(6),
  paddingInline: space(4),
})
const fieldStyles = css({ display: 'grid', gap: space(3) })
const paddedGroup = css({ paddingInline: space(4) })
// A scroll region between the header and the footer. It shrinks in the
// panel's column, so the header and the footer stay in view, and hides its
// scroll bar, as shadcn's no-scrollbar does; it still scrolls by wheel, touch
// and, since it takes focus, the keyboard.
const scrollStyles = css({
  flex: '1 1 auto',
  minHeight: 0,
  overflowY: 'auto',
  scrollbarWidth: 'none',
  '&::-webkit-scrollbar': { display: 'none' },
  paddingInline: space(4),
  '& p': { margin: `0 0 ${space(2)}`, lineHeight: 1.625 },
})
const notesStyles = css({ paddingInline: space(4), '& p': { margin: `0 0 ${space(4)}` } })
// Top and bottom sheets take half the screen at most. Each side gets a rule of its own, which first renders with its
// sheet, so it comes after the sheet's own rule for that side and wins (see Layers and overrides in AGENTS.md).
const shortSideStyles: Partial<Record<SheetSide, ReturnType<typeof css>>> = {
  top: css({ '&[data-side="top"]': { maxHeight: '50vh' } }),
  bottom: css({ '&[data-side="bottom"]': { maxHeight: '50vh' } }),
}

const lorem =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
const paragraphs = Array.from({ length: 10 }, (_, index) => index)

const notes = [
  'INV-0042 was sent on 31 October to billing@acme.example.',
  'A reminder went out on 27 November, 3 days before the due date.',
  'Acme Labs paid CHF 600.00 on 2 December, with reference INV-0042.',
  'The open amount of CHF 650.00 is due on 30 December.',
  'A second reminder goes out on 6 January if the invoice stays open.',
  'Disputes stop the reminders until the dispute is closed.',
  'The invoice is archived 10 years after it is paid.',
  'Statements list every open invoice, credit note and payment of the past 12 months.',
]

/** A form in a sheet on the right. The sheet stays where you render it, so its fields submit with the form. */
export const SheetWithForm = clientEntry(import.meta.url, function SheetWithForm(handle: Handle<{ action: string }>) {
  return () => {
    let id = handle.id

    return (
      <form action={handle.props.action} method="post">
        <dialog.Context>
          <button mix={[outline, dialog.trigger()]}>Open</button>
          <dialog mix={sheet.content()}>
            <div mix={sheet.header()}>
              <h2 mix={dialog.title()}>Edit profile</h2>
              <p mix={dialog.description()}>Make changes to your profile here. Click save when you're done.</p>
            </div>
            <div mix={fieldsStyles}>
              <div mix={fieldStyles}>
                <label for={`${id}-name`} mix={label()}>
                  Name
                </label>
                <input id={`${id}-name`} name="name" defaultValue="Pedro Duarte" mix={input()} />
              </div>
              <div mix={fieldStyles}>
                <label for={`${id}-username`} mix={label()}>
                  Username
                </label>
                <input id={`${id}-username`} name="username" defaultValue="@peduarte" mix={input()} />
              </div>
            </div>
            <div mix={sheet.footer()}>
              <button type="submit" mix={button()}>
                Save changes
              </button>
              <button mix={[outline, dialog.close()]}>Close</button>
            </div>
            <button mix={[ghostIcon, sheet.close()]}>
              <XIcon label="Close" />
            </button>
          </dialog>
        </dialog.Context>
      </form>
    )
  }
})

const sides: SheetSide[] = ['top', 'right', 'bottom', 'left']
const sideNames: Record<SheetSide, string> = { top: 'Top', right: 'Right', bottom: 'Bottom', left: 'Left' }

/**
 * A sheet on each edge, with long content in a scroll region, which Tab
 * reaches. Focus starts on Save changes, or on the sheet after a tap. Top and
 * bottom sheets take half the screen at most.
 */
export const SheetSides = clientEntry(import.meta.url, function SheetSides() {
  return () => (
    <div mix={rowStyles}>
      {sides.map((side) => (
        <dialog.Context key={side}>
          <button mix={[outline, dialog.trigger()]}>{sideNames[side]}</button>
          <dialog mix={[sheet.content({ side }), shortSideStyles[side]]}>
            <div mix={sheet.header()}>
              <h2 mix={dialog.title()}>Edit profile</h2>
              <p mix={dialog.description()}>Make changes to your profile here. Click save when you're done.</p>
            </div>
            <div mix={scrollStyles} tabIndex={0} role="region" aria-label="Content">
              {paragraphs.map((index) => (
                <p key={index}>{lorem}</p>
              ))}
            </div>
            <div mix={sheet.footer()}>
              <button type="submit" autofocus mix={button()}>
                Save changes
              </button>
              <button mix={[outline, dialog.close()]}>Cancel</button>
            </div>
            <button mix={[ghostIcon, sheet.close()]}>
              <XIcon label="Close" />
            </button>
          </dialog>
        </dialog.Context>
      ))}
    </div>
  )
})

/** No close button in the corner: Escape and a press outside close it. */
export const SheetNoCloseButton = clientEntry(import.meta.url, function SheetNoCloseButton() {
  return () => (
    <dialog.Context>
      <button mix={[outline, dialog.trigger()]}>Open Sheet</button>
      <dialog mix={sheet.content()}>
        <div mix={sheet.header()}>
          <h2 mix={dialog.title()}>No Close Button</h2>
          <p mix={dialog.description()}>
            This sheet doesn't have a close button in the top-right corner. Click outside to close.
          </p>
        </div>
      </dialog>
    </dialog.Context>
  )
})

/**
 * The profile sheet in Arabic, right to left. It opens from the left, the
 * end of a right-to-left line, and takes its direction and language from the
 * form's dir and lang. It stays inside the form, so Save sends the fields.
 */
export const SheetRtl = clientEntry(
  import.meta.url,
  function SheetRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: {
        open: 'فتح',
        editProfile: 'تعديل الملف الشخصي',
        description: 'قم بإجراء تغييرات على ملفك الشخصي هنا. انقر حفظ عند الانتهاء.',
        name: 'الاسم',
        username: 'اسم المستخدم',
        save: 'حفظ التغييرات',
        close: 'إغلاق',
      },
      he: {
        open: 'פתח',
        editProfile: 'עריכת פרופיל',
        description: 'בצע שינויים בפרופיל שלך כאן. לחץ שמור כשתסיים.',
        name: 'שם',
        username: 'שם משתמש',
        save: 'שמור שינויים',
        close: 'סגור',
      },
      en: {
        open: 'Open',
        editProfile: 'Edit profile',
        description: "Make changes to your profile here. Click save when you're done.",
        name: 'Name',
        username: 'Username',
        save: 'Save changes',
        close: 'Close',
      },
    }

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]
      let id = handle.id

      return (
        <form method="post" dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={triggerForm}>
          <dialog.Context>
            <button mix={[outline, dialog.trigger()]}>{text.open}</button>
            <dialog mix={sheet.content({ side: language === 'en' ? 'right' : 'left' })}>
              <div mix={sheet.header()}>
                <h2 mix={dialog.title()}>{text.editProfile}</h2>
                <p mix={dialog.description()}>{text.description}</p>
              </div>
              <div mix={[field.group(), paddedGroup]}>
                <div mix={field()}>
                  <label for={`${id}-name`} mix={field.label()}>
                    {text.name}
                  </label>
                  <input id={`${id}-name`} name="name" defaultValue="Pedro Duarte" mix={input()} />
                </div>
                <div mix={field()}>
                  <label for={`${id}-username`} mix={field.label()}>
                    {text.username}
                  </label>
                  <input id={`${id}-username`} name="username" defaultValue="peduarte" mix={input()} />
                </div>
              </div>
              <div mix={sheet.footer()}>
                <button type="submit" mix={button()}>
                  {text.save}
                </button>
                <button mix={[outline, dialog.close()]}>{text.close}</button>
              </div>
              <button mix={[ghostIcon, sheet.close()]}>
                <XIcon label={text.close} />
              </button>
            </dialog>
          </dialog.Context>
        </form>
      )
    }
  },
)

/** Content longer than the screen, without a scroll region: the whole sheet scrolls, and its close button stays in the corner. */
export const SheetLongContent = clientEntry(import.meta.url, function SheetLongContent() {
  return () => (
    <dialog.Context>
      <button mix={[outline, dialog.trigger()]}>Long content</button>
      <dialog mix={sheet.content()}>
        <div mix={sheet.header()}>
          <h2 mix={dialog.title()}>All notes</h2>
          <p mix={dialog.description()}>Every note on every invoice of Acme Labs.</p>
        </div>
        <div mix={notesStyles}>
          {[...notes, ...notes, ...notes].map((note, index) => (
            <p key={index}>{note}</p>
          ))}
        </div>
        <button mix={[ghostIcon, sheet.close()]}>
          <XIcon label="Close" />
        </button>
      </dialog>
    </dialog.Context>
  )
})
