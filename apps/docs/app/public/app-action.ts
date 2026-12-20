// How the header's project action reaches the app that offers it. The chrome
// renders the button, such as the Create editor's Get Code, and the app runs
// it, but the two hydrate as separate client entries and share no Context. So
// the button sends a bubbling, cancelable event naming its action, and the app
// listens on the document while its entry runs and cancels the event once it
// takes it. The event's target is the button that asked, so the app can give
// focus back to it.

/** The event the header's project action button sends when it's pressed. */
export const appActionType = 'docs:app-action'

/** The header's request that the app run its project action, such as `get-code`. */
export class AppActionEvent extends Event {
  readonly action: string

  constructor(action: string) {
    super(appActionType, { bubbles: true, cancelable: true })
    this.action = action
  }
}

declare global {
  interface DocumentEventMap {
    [appActionType]: AppActionEvent
  }
}

/** Asks the app to run `action` from `invoker`, and says whether an app took it. */
export function requestAppAction(invoker: EventTarget, action: string) {
  let event = new AppActionEvent(action)
  invoker.dispatchEvent(event)
  return event.defaultPrevented
}
