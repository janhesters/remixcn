// RemixCN Alert Dialog examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon, XIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { destructiveText, disabledState, invalidState, mergeStyles, transition } from '#remixcn/lib/styles.ts'
import { alertDialog } from '#remixcn/ui/alert-dialog.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { dialog, onDialogChange } from '#remixcn/ui/dialog.tsx'

// Every example handles events, so each is a client entry. Before the
// browser runs it, the trigger and the cancel button still open and close
// the native dialog in browsers with invoker commands. The action is a plain
// button, as in Base UI, so each example controls `open` and closes the
// alert dialog itself once its action ran.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const outline = button({ variant: 'outline' })
const stackStyles = css({ display: 'grid', justifyItems: 'start', gap: space(2) })
const statusStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})
const fieldStyles = css({
  display: 'grid',
  gap: space(2),
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  fontWeight: 500,
})
const inputStyles = css(
  mergeStyles(
    {
      height: space(9),
      minWidth: 0,
      paddingInline: space(2.5),
      border: '1px solid var(--input)',
      borderRadius: 'var(--radius-md)',
      backgroundColor: 'transparent',
      boxShadow: 'var(--shadow-xs)',
      fontSize: 'var(--text-sm)',
      fontWeight: 400,
    },
    transition('border-color'),
    invalidState,
    disabledState,
  ),
)
// shadcn's bg-destructive/10 text-destructive, with the destructive Button's text color.
const destructiveMediaStyles = css({
  backgroundColor:
    'light-dark(color-mix(in oklab, var(--destructive) 10%, transparent), color-mix(in oklab, var(--destructive) 20%, transparent))',
  ...destructiveText,
})

function CircleFadingPlusIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 2a10 10 0 0 1 7.38 16.75" />
      <path d="M12 8v8" />
      <path d="M16 12H8" />
      <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
      <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
      <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
      <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
    </Icon>
  )
}

function BluetoothIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m7 7 10 10-5 5V2l5 5L7 17" />
    </Icon>
  )
}

function TrashIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
      <line x1="10" x2="10" y1="11" y2="17" />
      <line x1="14" x2="14" y1="11" y2="17" />
    </Icon>
  )
}

/** The alert dialog's own changes, not a nested dialog's. */
function follow(setOpen: (open: boolean) => void) {
  return onDialogChange((event) => {
    if (event.target === event.currentTarget) setOpen(event.open)
  })
}

/**
 * A title, a description, and the two answers, opened from Show Dialog. The
 * action is a plain button, as in Base UI, so the example closes the alert
 * dialog itself: it controls `open` and sets it to `false` on Continue.
 */
export const AlertDialogDemo = clientEntry(import.meta.url, function AlertDialogDemo(handle: Handle) {
  let open = false
  let setOpen = (next: boolean) => void ((open = next), handle.update())

  return () => (
    <dialog.Context role="alertdialog" open={open}>
      <button mix={[outline, dialog.trigger()]}>Show Dialog</button>
      <dialog mix={[alertDialog.content(), follow(setOpen)]}>
        <div mix={alertDialog.header()}>
          <h2 mix={dialog.title()}>Are you absolutely sure?</h2>
          <p mix={dialog.description()}>
            This action cannot be undone. This will permanently delete your account from our servers.
          </p>
        </div>
        <div mix={alertDialog.footer()}>
          <button autofocus mix={[outline, dialog.close()]}>
            Cancel
          </button>
          <button mix={[button(), alertDialog.action(), on('click', () => setOpen(false))]}>Continue</button>
        </div>
      </dialog>
    </dialog.Context>
  )
})

/** A title, a description, and the two answers. Focus starts on Cancel, and returns to the trigger. */
export const AlertDialogBasic = clientEntry(import.meta.url, function AlertDialogBasic(handle: Handle) {
  let open = false
  let setOpen = (next: boolean) => void ((open = next), handle.update())

  return () => (
    <dialog.Context role="alertdialog" open={open}>
      <button mix={[outline, dialog.trigger()]}>Show Dialog</button>
      <dialog mix={[alertDialog.content(), follow(setOpen)]}>
        <div mix={alertDialog.header()}>
          <h2 mix={dialog.title()}>Are you absolutely sure?</h2>
          <p mix={dialog.description()}>
            This action cannot be undone. This will permanently delete your account and remove your data from our
            servers.
          </p>
        </div>
        <div mix={alertDialog.footer()}>
          <button autofocus mix={[outline, dialog.close()]}>
            Cancel
          </button>
          <button mix={[button(), alertDialog.action(), on('click', () => setOpen(false))]}>Continue</button>
        </div>
      </dialog>
    </dialog.Context>
  )
})

/** `size: 'sm'`: narrow at every width, with the answers side by side. */
export const AlertDialogSmall = clientEntry(import.meta.url, function AlertDialogSmall(handle: Handle) {
  let open = false
  let setOpen = (next: boolean) => void ((open = next), handle.update())

  return () => (
    <dialog.Context role="alertdialog" open={open}>
      <button mix={[outline, dialog.trigger()]}>Show Dialog</button>
      <dialog mix={[alertDialog.content({ size: 'sm' }), follow(setOpen)]}>
        <div mix={alertDialog.header()}>
          <h2 mix={dialog.title()}>Allow accessory to connect?</h2>
          <p mix={dialog.description()}>Do you want to allow the USB accessory to connect to this device?</p>
        </div>
        <div mix={alertDialog.footer()}>
          <button autofocus mix={[outline, dialog.close()]}>
            Don't allow
          </button>
          <button mix={[button(), alertDialog.action(), on('click', () => setOpen(false))]}>Allow</button>
        </div>
      </dialog>
    </dialog.Context>
  )
})

/** An icon in `alertDialog.media()`, beside the text in a wide alert dialog. */
export const AlertDialogWithMedia = clientEntry(import.meta.url, function AlertDialogWithMedia(handle: Handle) {
  let open = false
  let setOpen = (next: boolean) => void ((open = next), handle.update())

  return () => (
    <dialog.Context role="alertdialog" open={open}>
      <button mix={[outline, dialog.trigger()]}>Share Project</button>
      <dialog mix={[alertDialog.content(), follow(setOpen)]}>
        <div mix={alertDialog.header()}>
          <div mix={alertDialog.media()}>
            <CircleFadingPlusIcon />
          </div>
          <h2 mix={dialog.title()}>Share this project?</h2>
          <p mix={dialog.description()}>Anyone with the link will be able to view and edit this project.</p>
        </div>
        <div mix={alertDialog.footer()}>
          <button autofocus mix={[outline, dialog.close()]}>
            Cancel
          </button>
          <button mix={[button(), alertDialog.action(), on('click', () => setOpen(false))]}>Share</button>
        </div>
      </dialog>
    </dialog.Context>
  )
})

/** A small alert dialog with media above its text. */
export const AlertDialogSmallWithMedia = clientEntry(
  import.meta.url,
  function AlertDialogSmallWithMedia(handle: Handle) {
    let open = false
    let setOpen = (next: boolean) => void ((open = next), handle.update())

    return () => (
      <dialog.Context role="alertdialog" open={open}>
        <button mix={[outline, dialog.trigger()]}>Show Dialog</button>
        <dialog mix={[alertDialog.content({ size: 'sm' }), follow(setOpen)]}>
          <div mix={alertDialog.header()}>
            <div mix={alertDialog.media()}>
              <BluetoothIcon />
            </div>
            <h2 mix={dialog.title()}>Allow accessory to connect?</h2>
            <p mix={dialog.description()}>Do you want to allow the USB accessory to connect to this device?</p>
          </div>
          <div mix={alertDialog.footer()}>
            <button autofocus mix={[outline, dialog.close()]}>
              Don't allow
            </button>
            <button mix={[button(), alertDialog.action(), on('click', () => setOpen(false))]}>Allow</button>
          </div>
        </dialog>
      </dialog.Context>
    )
  },
)

/**
 * A destructive answer that confirms: the action's click handler deletes and
 * closes the alert dialog, and a status says what happened. Cancel, Escape
 * and closing never delete.
 */
export const AlertDialogDestructive = clientEntry(import.meta.url, function AlertDialogDestructive(handle: Handle) {
  let open = false
  let status = ''

  return () => (
    <div mix={stackStyles}>
      <dialog.Context role="alertdialog" open={open}>
        <button mix={[button({ variant: 'destructive' }), dialog.trigger()]}>Delete Chat</button>
        <dialog
          mix={[
            alertDialog.content({ size: 'sm' }),
            follow((next) => {
              open = next
              if (!next) status = 'The chat was kept.'
              void handle.update()
            }),
          ]}
        >
          <div mix={alertDialog.header()}>
            <div mix={[alertDialog.media(), destructiveMediaStyles]}>
              <TrashIcon />
            </div>
            <h2 mix={dialog.title()}>Delete chat?</h2>
            <p mix={dialog.description()}>
              This will permanently delete this chat conversation. View <a href="#settings">Settings</a> delete any
              memories saved during this chat.
            </p>
          </div>
          <div mix={alertDialog.footer()}>
            <button autofocus mix={[outline, dialog.close()]}>
              Cancel
            </button>
            <button
              mix={[
                button({ variant: 'destructive' }),
                alertDialog.action(),
                on('click', () => {
                  open = false
                  status = 'The chat was deleted.'
                  void handle.update()
                }),
              ]}
            >
              Delete
            </button>
          </div>
        </dialog>
      </dialog.Context>
      <p role="status" mix={statusStyles}>
        {status}
      </p>
    </div>
  )
})

const rowStyles = css({ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: space(4) })

/** Arabic, right to left: the alert dialogs read from the right, and their answers start there. */
export const AlertDialogRtl = clientEntry(
  import.meta.url,
  function AlertDialogRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: {
        showDialog: 'إظهار الحوار',
        title: 'هل أنت متأكد تمامًا؟',
        description: 'لا يمكن التراجع عن هذا الإجراء. سيؤدي هذا إلى حذف حسابك نهائيًا من خوادمنا.',
        cancel: 'إلغاء',
        continue: 'متابعة',
        showDialogSm: 'إظهار الحوار (صغير)',
        smallTitle: 'السماح للملحق بالاتصال؟',
        smallDescription: 'هل تريد السماح لملحق USB بالاتصال بهذا الجهاز؟',
        dontAllow: 'عدم السماح',
        allow: 'السماح',
      },
      he: {
        showDialog: 'הצג דיאלוג',
        title: 'האם אתה בטוח לחלוטין?',
        description: 'פעולה זו לא ניתנת לביטול. זה ימחק לצמיתות את החשבון שלך מהשרתים שלנו.',
        cancel: 'ביטול',
        continue: 'המשך',
        showDialogSm: 'הצג דיאלוג (קטן)',
        smallTitle: 'לאפשר להתקן להתחבר?',
        smallDescription: 'האם אתה רוצה לאפשר להתקן USB להתחבר למכשיר זה?',
        dontAllow: 'אל תאפשר',
        allow: 'אפשר',
      },
      en: {
        showDialog: 'Show Dialog',
        title: 'Are you absolutely sure?',
        description: 'This action cannot be undone. This will permanently delete your account from our servers.',
        cancel: 'Cancel',
        continue: 'Continue',
        showDialogSm: 'Show Dialog (sm)',
        smallTitle: 'Allow accessory to connect?',
        smallDescription: 'Do you want to allow the USB accessory to connect to this device?',
        dontAllow: "Don't allow",
        allow: 'Allow',
      },
    }
    let open = false
    let smallOpen = false
    let setOpen = (next: boolean) => void ((open = next), handle.update())
    let setSmallOpen = (next: boolean) => void ((smallOpen = next), handle.update())

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]

      return (
        <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={rowStyles}>
          <dialog.Context role="alertdialog" open={open}>
            <button mix={[outline, dialog.trigger()]}>{text.showDialog}</button>
            <dialog mix={[alertDialog.content(), follow(setOpen)]}>
              <div mix={alertDialog.header()}>
                <h2 mix={dialog.title()}>{text.title}</h2>
                <p mix={dialog.description()}>{text.description}</p>
              </div>
              <div mix={alertDialog.footer()}>
                <button autofocus mix={[outline, dialog.close()]}>
                  {text.cancel}
                </button>
                <button mix={[button(), alertDialog.action(), on('click', () => setOpen(false))]}>
                  {text.continue}
                </button>
              </div>
            </dialog>
          </dialog.Context>
          <dialog.Context role="alertdialog" open={smallOpen}>
            <button mix={[outline, dialog.trigger()]}>{text.showDialogSm}</button>
            <dialog mix={[alertDialog.content({ size: 'sm' }), follow(setSmallOpen)]}>
              <div mix={alertDialog.header()}>
                <div mix={alertDialog.media()}>
                  <BluetoothIcon />
                </div>
                <h2 mix={dialog.title()}>{text.smallTitle}</h2>
                <p mix={dialog.description()}>{text.smallDescription}</p>
              </div>
              <div mix={alertDialog.footer()}>
                <button autofocus mix={[outline, dialog.close()]}>
                  {text.dontAllow}
                </button>
                <button mix={[button(), alertDialog.action(), on('click', () => setSmallOpen(false))]}>
                  {text.allow}
                </button>
              </div>
            </dialog>
          </dialog.Context>
        </div>
      )
    }
  },
)

/**
 * An answer that posts a form: the action is its submit button, and the
 * server receives the reason with it. Enter in the field doesn't confirm: a
 * hidden, disabled submit button right before the action is the form's
 * default button, and by the HTML standard it submits nothing, also before
 * any script runs. Only pressing Write off confirms, and the form's submit
 * closes the alert dialog.
 */
export const AlertDialogWithForm = clientEntry(
  import.meta.url,
  function AlertDialogWithForm(handle: Handle<{ action: string }>) {
    let open = false
    let setOpen = (next: boolean) => void ((open = next), handle.update())

    return () => {
      let reason = `${handle.id}-reason`

      return (
        <form action={handle.props.action} method="post" mix={on('submit', () => setOpen(false))}>
          <dialog.Context role="alertdialog" open={open}>
            <button mix={[outline, dialog.trigger()]}>Write off invoice</button>
            <dialog mix={[alertDialog.content(), follow(setOpen)]}>
              <div mix={alertDialog.header()}>
                <h2 mix={dialog.title()}>Write off INV-0042?</h2>
                <p mix={dialog.description()}>Acme Labs no longer owes CHF 650.00. Say why, for the audit log.</p>
              </div>
              <label for={reason} mix={fieldStyles}>
                Reason
                <input id={reason} name="reason" mix={inputStyles} />
              </label>
              <div mix={alertDialog.footer()}>
                <button autofocus mix={[outline, dialog.close()]}>
                  Cancel
                </button>
                <button type="submit" disabled hidden />
                <button
                  type="submit"
                  name="intent"
                  value="write-off"
                  mix={[button({ variant: 'destructive' }), alertDialog.action()]}
                >
                  Write off
                </button>
              </div>
            </dialog>
          </dialog.Context>
        </form>
      )
    }
  },
)

/** An alert dialog opened from a dialog. Escape closes the alert dialog first, and Void closes only it. */
export const AlertDialogInDialog = clientEntry(import.meta.url, function AlertDialogInDialog(handle: Handle) {
  let open = false
  let setOpen = (next: boolean) => void ((open = next), handle.update())

  return () => (
    <dialog.Context>
      <button mix={[outline, dialog.trigger()]}>Open dialog</button>
      <dialog mix={dialog.content()}>
        <div mix={dialog.header()}>
          <h2 mix={dialog.title()}>Invoice INV-0042</h2>
          <p mix={dialog.description()}>Void the invoice from here, after you confirm.</p>
        </div>
        <div mix={dialog.footer()}>
          <dialog.Context role="alertdialog" open={open}>
            <button mix={[button(), dialog.trigger()]}>Void invoice</button>
            <dialog mix={[alertDialog.content({ size: 'sm' }), follow(setOpen)]}>
              <div mix={alertDialog.header()}>
                <h2 mix={dialog.title()}>Void INV-0042?</h2>
                <p mix={dialog.description()}>Acme Labs no longer owes this invoice.</p>
              </div>
              <div mix={alertDialog.footer()}>
                <button autofocus mix={[outline, dialog.close()]}>
                  Cancel
                </button>
                <button mix={[button(), alertDialog.action(), on('click', () => setOpen(false))]}>Void</button>
              </div>
            </dialog>
          </dialog.Context>
        </div>
        <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), dialog.close({ corner: true })]}>
          <XIcon label="Close" />
        </button>
      </dialog>
    </dialog.Context>
  )
})
