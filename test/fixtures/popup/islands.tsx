// Popups built on registry/lib/popup.tsx with plain elements, as a family's
// Context and parts would build them: client entries of the fixture, not
// examples to copy.
import { clientEntry, css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { createPopup, definePopupOpenChange, popupClose, popupSurface, popupTrigger } from '#remixcn/lib/popup.tsx'
import type { Popup, PopupSurfaceOptions } from '#remixcn/lib/popup.tsx'
import { PopupPortal } from '#remixcn/lib/portal.tsx'

const FixtureOpenChange = definePopupOpenChange('remixcn-fixture:popup-open-change')

function Pop(handle: Handle<{ id: string; render(popup: Popup): RemixNode }>) {
  let popup = createPopup(handle, { open: () => undefined, event: FixtureOpenChange, id: () => handle.props.id })
  return () => handle.props.render(popup)
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const buttonStyles = css({
  minHeight: space(8),
  paddingInline: space(3),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)',
  backgroundColor: 'var(--background)',
  color: 'var(--foreground)',
})
const surfaceStyles = css({
  boxSizing: 'border-box',
  width: '16rem',
  padding: space(4),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-lg)',
  backgroundColor: 'var(--popover)',
  color: 'var(--popover-foreground)',
  '&:popover-open': { display: 'grid', gap: space(3) },
  '& h2': { margin: 0, fontSize: 'var(--text-sm)' },
})

function surface(popup: Popup, name: string, options: PopupSurfaceOptions = {}) {
  let title = `${popup.surfaceId}-title`
  return (
    <PopupPortal target={popup.portal} surface={() => popup.surface} tabOrder={popup.open && !options.modal}>
      <div
        role="dialog"
        aria-labelledby={title}
        data-surface={name}
        mix={[surfaceStyles, popupSurface(popup, options)]}
      >
        <h2 id={title}>Reminder schedule</h2>
        <label>
          Days after due <input name="days" defaultValue="3" />
        </label>
        <button type="button" mix={[buttonStyles, popupClose(popup)]}>
          Close
        </button>
      </div>
    </PopupPortal>
  )
}

export const PopupBasic = clientEntry(import.meta.url, function PopupBasic() {
  return () => (
    <Pop
      id="reminder-popup"
      render={(popup) => (
        <div>
          <button type="button" mix={[buttonStyles, popupTrigger(popup)]}>
            Reminders
          </button>
          {surface(popup, 'basic')}
        </div>
      )}
    />
  )
})

export const PopupModal = clientEntry(import.meta.url, function PopupModal() {
  return () => (
    <Pop
      id="modal-reminder-popup"
      render={(popup) => (
        <div>
          <button type="button" mix={[buttonStyles, popupTrigger(popup)]}>
            Modal reminders
          </button>
          {surface(popup, 'modal', { modal: true })}
        </div>
      )}
    />
  )
})

// A popup whose own popup renders in a portal to the body, outside its
// parent's surface, as an app's portal container may put it.
export const PopupNested = clientEntry(import.meta.url, function PopupNested() {
  return () => (
    <Pop
      id="nested-parent-popup"
      render={(parent) => (
        <div>
          <button type="button" mix={[buttonStyles, popupTrigger(parent)]}>
            Reminder settings
          </button>
          <PopupPortal target={parent.portal} surface={() => parent.surface} tabOrder={parent.open}>
            <div
              role="dialog"
              aria-labelledby="nested-parent-title"
              data-surface="nested-parent"
              mix={[surfaceStyles, popupSurface(parent)]}
            >
              <h2 id="nested-parent-title">Reminder settings</h2>
              <label>
                Days after due <input name="days" defaultValue="3" />
              </label>
              <Pop
                id="nested-child-popup"
                render={(child) => (
                  <div>
                    <button type="button" mix={[buttonStyles, popupTrigger(child)]}>
                      Channel
                    </button>
                    <PopupPortal
                      target={child.portal && { ...child.portal, container: child.portal.container.ownerDocument.body }}
                      surface={() => child.surface}
                      tabOrder={child.open}
                    >
                      <div
                        role="dialog"
                        aria-labelledby="nested-child-title"
                        data-surface="nested-child"
                        mix={[surfaceStyles, popupSurface(child, { side: 'right', align: 'start' })]}
                      >
                        <h2 id="nested-child-title">Channel</h2>
                        <label>
                          Email <input name="email" defaultValue="billing@example.com" />
                        </label>
                        <button type="button" mix={[buttonStyles, popupClose(child)]}>
                          Done
                        </button>
                      </div>
                    </PopupPortal>
                  </div>
                )}
              />
            </div>
          </PopupPortal>
        </div>
      )}
    />
  )
})
