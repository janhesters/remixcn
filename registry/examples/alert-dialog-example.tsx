// RemixCN Alert Dialog examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon, XIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { disabledState, invalidState, mergeStyles, transition } from '#remixcn/lib/styles.ts'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '#remixcn/ui/alert-dialog.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { dialog } from '#remixcn/ui/dialog.tsx'

// Every example handles events, so each is a client entry. Before the
// browser runs it, the trigger and the cancel button still open and close
// the native dialog in browsers with invoker commands. The action is a plain
// Button, as in Base UI, so each example controls `open` and closes the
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
// shadcn's bg-destructive/10 text-destructive. The red mixes in a quarter of
// the text color, as the destructive Button's does, so the icon keeps 3:1.
const destructiveMediaStyles = css({
  backgroundColor:
    'light-dark(color-mix(in oklab, var(--destructive) 10%, transparent), color-mix(in oklab, var(--destructive) 20%, transparent))',
  color: 'color-mix(in oklab, var(--destructive) 75%, var(--foreground))',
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

/**
 * A title, a description, and the two answers, opened from Show Dialog. The
 * action is a plain Button, as in Base UI, so the example closes the alert
 * dialog itself: it controls `open` and sets it to `false` on Continue.
 */
export const AlertDialogDemo = clientEntry(import.meta.url, function AlertDialogDemo(handle: Handle) {
  let open = false
  let setOpen = (next: boolean) => void ((open = next), handle.update())

  return () => (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger mix={outline}>Show Dialog</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your account from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction mix={on('click', () => setOpen(false))}>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
})

/** A title, a description, and the two answers. Focus starts on Cancel, and returns to the trigger. */
export const AlertDialogBasic = clientEntry(import.meta.url, function AlertDialogBasic(handle: Handle) {
  let open = false
  let setOpen = (next: boolean) => void ((open = next), handle.update())

  return () => (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger mix={outline}>Show Dialog</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your account and remove your data from our
            servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction mix={on('click', () => setOpen(false))}>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
})

/** `size="sm"`: narrow at every width, with the answers side by side. */
export const AlertDialogSmall = clientEntry(import.meta.url, function AlertDialogSmall(handle: Handle) {
  let open = false
  let setOpen = (next: boolean) => void ((open = next), handle.update())

  return () => (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger mix={outline}>Show Dialog</AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>Allow accessory to connect?</AlertDialogTitle>
          <AlertDialogDescription>
            Do you want to allow the USB accessory to connect to this device?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Don't allow</AlertDialogCancel>
          <AlertDialogAction mix={on('click', () => setOpen(false))}>Allow</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
})

/** An icon in AlertDialogMedia, beside the text in a wide alert dialog. */
export const AlertDialogWithMedia = clientEntry(import.meta.url, function AlertDialogWithMedia(handle: Handle) {
  let open = false
  let setOpen = (next: boolean) => void ((open = next), handle.update())

  return () => (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger mix={outline}>Share Project</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia>
            <CircleFadingPlusIcon />
          </AlertDialogMedia>
          <AlertDialogTitle>Share this project?</AlertDialogTitle>
          <AlertDialogDescription>
            Anyone with the link will be able to view and edit this project.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction mix={on('click', () => setOpen(false))}>Share</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
})

/** A small alert dialog with media above its text. */
export const AlertDialogSmallWithMedia = clientEntry(
  import.meta.url,
  function AlertDialogSmallWithMedia(handle: Handle) {
    let open = false
    let setOpen = (next: boolean) => void ((open = next), handle.update())

    return () => (
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogTrigger mix={outline}>Show Dialog</AlertDialogTrigger>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia>
              <BluetoothIcon />
            </AlertDialogMedia>
            <AlertDialogTitle>Allow accessory to connect?</AlertDialogTitle>
            <AlertDialogDescription>
              Do you want to allow the USB accessory to connect to this device?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Don't allow</AlertDialogCancel>
            <AlertDialogAction mix={on('click', () => setOpen(false))}>Allow</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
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
      <AlertDialog
        open={open}
        onOpenChange={(next) => {
          open = next
          if (!next) status = 'The chat was kept.'
          void handle.update()
        }}
      >
        <AlertDialogTrigger mix={button({ variant: 'destructive' })}>Delete Chat</AlertDialogTrigger>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia mix={destructiveMediaStyles}>
              <TrashIcon />
            </AlertDialogMedia>
            <AlertDialogTitle>Delete chat?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this chat conversation. View <a href="#settings">Settings</a> delete any
              memories saved during this chat.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              mix={on('click', () => {
                open = false
                status = 'The chat was deleted.'
                void handle.update()
              })}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <p role="status" mix={statusStyles}>
        {status}
      </p>
    </div>
  )
})

const rowStyles = css({ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: space(4) })

/** Arabic, right to left: the alert dialogs read from the right, and their answers start there. */
export const AlertDialogRtl = clientEntry(import.meta.url, function AlertDialogRtl(handle: Handle) {
  let open = false
  let smallOpen = false
  let setOpen = (next: boolean) => void ((open = next), handle.update())
  let setSmallOpen = (next: boolean) => void ((smallOpen = next), handle.update())

  return () => (
    <div dir="rtl" lang="ar" mix={rowStyles}>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogTrigger mix={outline}>إظهار الحوار</AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>هل أنت متأكد تمامًا؟</AlertDialogTitle>
            <AlertDialogDescription>
              لا يمكن التراجع عن هذا الإجراء. سيؤدي هذا إلى حذف حسابك نهائيًا من خوادمنا.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>إلغاء</AlertDialogCancel>
            <AlertDialogAction mix={on('click', () => setOpen(false))}>متابعة</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <AlertDialog open={smallOpen} onOpenChange={setSmallOpen}>
        <AlertDialogTrigger mix={outline}>إظهار الحوار (صغير)</AlertDialogTrigger>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia>
              <BluetoothIcon />
            </AlertDialogMedia>
            <AlertDialogTitle>السماح للملحق بالاتصال؟</AlertDialogTitle>
            <AlertDialogDescription>هل تريد السماح لملحق USB بالاتصال بهذا الجهاز؟</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>عدم السماح</AlertDialogCancel>
            <AlertDialogAction mix={on('click', () => setSmallOpen(false))}>السماح</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
})

/**
 * An answer that posts a form: the action is its submit button, and the
 * server receives the reason with it. Enter in the field doesn't confirm;
 * only pressing Write off does, and the form's submit closes the alert dialog.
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
          <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger mix={outline}>Write off invoice</AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Write off INV-0042?</AlertDialogTitle>
                <AlertDialogDescription>
                  Acme Labs no longer owes CHF 650.00. Say why, for the audit log.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <label for={reason} mix={fieldStyles}>
                Reason
                <input id={reason} name="reason" mix={inputStyles} />
              </label>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction type="submit" name="intent" value="write-off" variant="destructive">
                  Write off
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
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
          <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger mix={button()}>Void invoice</AlertDialogTrigger>
            <AlertDialogContent size="sm">
              <AlertDialogHeader>
                <AlertDialogTitle>Void INV-0042?</AlertDialogTitle>
                <AlertDialogDescription>Acme Labs no longer owes this invoice.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction mix={on('click', () => setOpen(false))}>Void</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
        <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), dialog.close({ corner: true })]}>
          <XIcon label="Close" />
        </button>
      </dialog>
    </dialog.Context>
  )
})
