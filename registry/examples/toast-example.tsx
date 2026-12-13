// RemixCN Toast examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { ToastList, ToastProvider, ToastViewport, toast } from '#remixcn/ui/toast.tsx'
import type { ToastStore } from '#remixcn/ui/toast.tsx'

// Each example shows toasts in the page's <Toaster />, through the shared
// toast manager. Render <Toaster /> once, at the end of <body>.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })

function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms))
}

/** A title, a description and an Undo action that closes it. It closes by itself after five seconds. */
export const ToastBasic = clientEntry(import.meta.url, function ToastBasic() {
  return () => (
    <button
      mix={[
        button({ variant: 'outline' }),
        on('click', () => {
          let id = toast.add({
            title: 'Event created',
            description: 'Sunday, December 3 at 9:00 AM',
            actionProps: { children: 'Undo', mix: [on('click', () => toast.close(id))] },
          })
        }),
      ]}
    >
      Show Toast
    </button>
  )
})

const typeExamples = [
  { label: 'Default', options: { description: 'Event has been created.' } },
  { label: 'Success', options: { type: 'success', description: 'Event has been created.' } },
  { label: 'Info', options: { type: 'info', description: 'Arrive 10 minutes before the event.' } },
  { label: 'Warning', options: { type: 'warning', description: 'The event cannot start before 8:00 AM.' } },
  {
    label: 'Error',
    options: { type: 'error', description: 'The event could not be created.', priority: 'high' },
  },
] as const

/** The type sets the status icon. An error is announced at once. */
export const ToastTypes = clientEntry(import.meta.url, function ToastTypes() {
  return () => (
    <div mix={rowStyles}>
      {typeExamples.map(({ label, options }) => (
        <button key={label} mix={[button({ variant: 'outline' }), on('click', () => void toast.add({ ...options }))]}>
          {label}
        </button>
      ))}
    </div>
  )
})

/** One toast follows a task: loading while it runs, then success or error. */
export const ToastPromise = clientEntry(
  import.meta.url,
  function ToastPromise(handle: Handle<{ duration?: number; fail?: boolean }>) {
    return () => (
      <button
        mix={[
          button({ variant: 'outline' }),
          on('click', () => {
            let { duration = 2000, fail = false } = handle.props
            let task = wait(duration).then(() => {
              if (fail) throw new Error('The calendar did not answer.')
              return { name: 'Event' }
            })
            toast
              .promise(task, {
                loading: 'Creating event…',
                success: (data) => `${data.name} created.`,
                error: 'Could not create event.',
              })
              // The toast already shows the failure.
              .catch(() => {})
          }),
        ]}
      >
        Create Event
      </button>
    )
  },
)

/** An Undo action. It runs only when someone activates it, and closes the toast itself. */
export const ToastWithAction = clientEntry(import.meta.url, function ToastWithAction() {
  return () => (
    <button
      mix={[
        button({ variant: 'outline' }),
        on('click', () => {
          let id = toast.add({
            title: 'Invoice archived',
            description: 'INV-0042 moved to the archive.',
            actionProps: {
              children: 'Undo',
              mix: [
                on('click', () => {
                  toast.close(id)
                  toast.add({ description: 'INV-0042 is back in your invoices.' })
                }),
              ],
            },
          })
        }),
      ]}
    >
      Archive invoice
    </button>
  )
})

/**
 * An urgent message that stays: high priority is announced at once, as an
 * alert, and timeout 0 keeps it until someone closes it or retries.
 */
export const ToastPersistent = clientEntry(import.meta.url, function ToastPersistent() {
  return () => (
    <button
      mix={[
        button({ variant: 'outline' }),
        on('click', () => {
          let id = toast.add({
            type: 'error',
            priority: 'high',
            timeout: 0,
            title: 'Card declined',
            description: 'The payment for INV-0040 failed. Nothing was charged.',
            actionProps: { children: 'Retry', mix: [on('click', () => toast.close(id))] },
          })
        }),
      ]}
    >
      Decline payment
    </button>
  )
})

/** The same id updates one toast instead of stacking copies, and restarts its timer. */
export const ToastDeduplicated = clientEntry(import.meta.url, function ToastDeduplicated(handle: Handle) {
  let copies = 0
  return () => (
    <button
      mix={[
        button({ variant: 'outline' }),
        on('click', () => {
          copies++
          toast.add({
            id: `${handle.id}-copied`,
            title: 'Payment link copied',
            description: `Copied ${copies === 1 ? 'once' : `${copies} times`}.`,
          })
        }),
      ]}
    >
      Copy payment link
    </button>
  )
})

/** Closes every open toast. */
export const ToastCloseAll = clientEntry(import.meta.url, function ToastCloseAll() {
  return () => <button mix={[button({ variant: 'ghost' }), on('click', () => toast.close())]}>Dismiss all</button>
})

/**
 * A provider of its own, with a viewport at the bottom start: its toasts stay
 * apart from the page's Toaster. Its descendants reach it through context,
 * without a manager.
 */
export const ToastOwnProvider = clientEntry(import.meta.url, function ToastOwnProvider() {
  return () => (
    <ToastProvider timeout={4000}>
      <AddDraftSaved />
      <ToastViewport position="bottom-start" label="Editor notifications" hotkey={['altKey', 'KeyE']}>
        <ToastList />
      </ToastViewport>
    </ToastProvider>
  )
})

function AddDraftSaved(handle: Handle) {
  return () => (
    <button
      mix={[
        button({ variant: 'outline' }),
        on('click', () => {
          let store = handle.context.get(ToastProvider) as ToastStore
          store.add({ type: 'success', title: 'Draft saved', description: 'Only this editor shows it.' })
        }),
      ]}
    >
      Save draft
    </button>
  )
}

/** In right-to-left text the viewport's start is on the right, and the parts mirror. */
export const ToastRightToLeft = clientEntry(import.meta.url, function ToastRightToLeft() {
  return () => (
    <div dir="rtl" lang="ar">
      <ToastProvider>
        <AddArabicToast />
        <ToastViewport position="top-start" label="الإشعارات" hotkey={['altKey', 'KeyR']}>
          <ToastList closeLabel="إغلاق" />
        </ToastViewport>
      </ToastProvider>
    </div>
  )
})

function AddArabicToast(handle: Handle) {
  return () => (
    <button
      mix={[
        button({ variant: 'outline' }),
        on('click', () => {
          let store = handle.context.get(ToastProvider) as ToastStore
          store.add({
            type: 'success',
            title: 'تم إرسال الفاتورة',
            description: 'أُرسلت الفاتورة INV-0042 إلى Acme Labs.',
            actionProps: { children: 'تراجع', mix: [on('click', () => store.close())] },
          })
        }),
      ]}
    >
      إظهار إشعار
    </button>
  )
}
