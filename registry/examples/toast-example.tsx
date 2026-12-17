// RemixCN Toast examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { CircleCheckIcon, XIcon } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { createToastManager, toast, toastManager } from '#remixcn/ui/toast.tsx'

// Most examples show toasts in the page's <Toaster />, through toastManager.
// Render <Toaster /> once, at the end of <body>. The last two render their
// own viewport and toasts with the toast mixins.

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
          let id = toastManager.add({
            title: 'Event created',
            description: 'Sunday, December 3 at 9:00 AM',
            actionProps: { children: 'Undo', mix: [on('click', () => toastManager.close(id))] },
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
        <button
          key={label}
          mix={[button({ variant: 'outline' }), on('click', () => void toastManager.add({ ...options }))]}
        >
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
            toastManager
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
          let id = toastManager.add({
            title: 'Invoice archived',
            description: 'INV-0042 moved to the archive.',
            actionProps: {
              children: 'Undo',
              mix: [
                on('click', () => {
                  toastManager.close(id)
                  toastManager.add({ description: 'INV-0042 is back in your invoices.' })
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
          let id = toastManager.add({
            type: 'error',
            priority: 'high',
            timeout: 0,
            title: 'Card declined',
            description: 'The payment for INV-0040 failed. Nothing was charged.',
            actionProps: { children: 'Retry', mix: [on('click', () => toastManager.close(id))] },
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
          toastManager.add({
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
  return () => (
    <button mix={[button({ variant: 'ghost' }), on('click', () => toastManager.close())]}>Dismiss all</button>
  )
})

const ownStyles = {
  text: css({ display: 'flex', flex: '1 1 7rem', minWidth: 0, flexDirection: 'column', gap: space(1) }),
  buttons: css({ display: 'flex', alignItems: 'center', gap: space(2), marginInlineStart: 'auto' }),
}

/**
 * A viewport of its own at the bottom start, with its own manager: its toasts
 * stay apart from the page's Toaster. The component subscribes to the
 * manager, and renders its toasts on its own elements with the toast mixins.
 */
export const ToastOwnViewport = clientEntry(import.meta.url, function ToastOwnViewport(handle: Handle) {
  let toasts = createToastManager({ timeout: 4000 })
  handle.queueTask(() => {
    toasts.addEventListener('change', () => void handle.update(), { signal: handle.signal })
  })

  return () => (
    <div>
      <button
        mix={[
          button({ variant: 'outline' }),
          on('click', () => {
            toasts.add({ type: 'success', title: 'Draft saved', description: 'Only this editor shows it.' })
          }),
        ]}
      >
        Save draft
      </button>
      <section
        mix={toast.viewport({
          manager: toasts,
          position: 'bottom-start',
          label: 'Editor notifications',
          hotkey: ['altKey', 'KeyE'],
        })}
      >
        {toasts.items.map((item) => (
          <article key={item.id} mix={toast.item(item)}>
            <div mix={toast.content()}>
              <span mix={toast.icon({ type: item.type })}>
                <CircleCheckIcon />
              </span>
              <div mix={ownStyles.text}>
                <h2 mix={toast.title({ type: item.type })}>{item.title}</h2>
                <p mix={toast.description({ type: item.type })}>{item.description}</p>
              </div>
              <button
                aria-label="Close toast"
                mix={[button({ variant: 'ghost', size: 'icon-sm' }), toast.close({ type: item.type })]}
              >
                <XIcon />
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
})

/** In right-to-left text the viewport's start is on the right, and the parts mirror. */
export const ToastRightToLeft = clientEntry(import.meta.url, function ToastRightToLeft(handle: Handle) {
  let toasts = createToastManager()
  handle.queueTask(() => {
    toasts.addEventListener('change', () => void handle.update(), { signal: handle.signal })
  })

  return () => (
    <div dir="rtl" lang="ar">
      <button
        mix={[
          button({ variant: 'outline' }),
          on('click', () => {
            toasts.add({
              type: 'success',
              title: 'تم إرسال الفاتورة',
              description: 'أُرسلت الفاتورة INV-0042 إلى Acme Labs.',
            })
          }),
        ]}
      >
        إظهار إشعار
      </button>
      <section
        mix={toast.viewport({ manager: toasts, position: 'top-start', label: 'الإشعارات', hotkey: ['altKey', 'KeyR'] })}
      >
        {toasts.items.map((item) => (
          <article key={item.id} mix={toast.item(item)}>
            <div mix={toast.content()}>
              <span mix={toast.icon({ type: item.type })}>
                <CircleCheckIcon />
              </span>
              <div mix={ownStyles.text}>
                <h2 mix={toast.title({ type: item.type })}>{item.title}</h2>
                <p mix={toast.description({ type: item.type })}>{item.description}</p>
              </div>
              <div mix={ownStyles.buttons}>
                <button
                  mix={[
                    button({ variant: 'outline', size: 'sm' }),
                    toast.action({ type: item.type }),
                    on('click', () => toasts.close()),
                  ]}
                >
                  تراجع
                </button>
                <button
                  aria-label="إغلاق"
                  mix={[button({ variant: 'ghost', size: 'icon-sm' }), toast.close({ type: item.type })]}
                >
                  <XIcon />
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
})
