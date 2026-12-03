// Keeps a component example on its page. The examples' forms and links point
// at an app's routes, which a static site doesn't have, and Remix's runtime
// would navigate the whole page in place, resetting every other example. The
// guard catches every submit and link click in its own preview that the
// example left to the browser, says where it would have gone, and leaves the
// other examples and the page alone. It listens as the event bubbles out of
// the example, so the example's own handlers run first: a submit its callback
// takes or a tap that opens a card is the example's, and the guard stays out
// of it. Remix's runtime navigates only for an event nobody canceled. The
// server renders the example inert, so nothing in it acts before the guard
// listens; the guard lets go of it once it does. A Ctrl or ⌘ press inside
// the preview stays the example's and the browser's, not the page's.
import { clientEntry, css, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { keepShortcutFromPage } from './page-keys.ts'

const statusStyles = css({
  margin: 0,
  minHeight: 'var(--text-sm--line-height)',
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  overflowWrap: 'anywhere',
  // Empty, it takes no room but stays a live region, so its first message is announced.
  '&:empty': {
    position: 'absolute',
    width: '1px',
    height: '1px',
    minHeight: 0,
    overflow: 'hidden',
    clipPath: 'inset(50%)',
  },
})

/** The names of a form's password fields, whose values the page never shows. */
function passwordNames(form: HTMLFormElement): Set<string> {
  let names = [...form.elements].flatMap((control) =>
    control instanceof HTMLInputElement && control.type === 'password' && control.name ? [control.name] : [],
  )
  return new Set(names)
}

/** Describes what a form sends: its fields as name=value, files by their name, and a password as hidden. */
function describeSubmission(data: FormData, hidden: Set<string>): string {
  let fields = [...data].map(([name, value]) => {
    if (hidden.has(name)) return `${name}=(hidden)`
    return `${name}=${typeof value === 'string' ? value : value.name}`
  })
  return fields.length === 0 ? 'no fields' : fields.join(', ')
}

export const ExampleGuard = clientEntry(import.meta.url, function ExampleGuard(handle: Handle) {
  let message = ''

  let say = (next: string) => {
    // Clears first, so the same message twice is announced twice.
    message = ''
    void handle.update().then(() => {
      message = next
      void handle.update()
    })
  }

  let guard = ref((node, signal) => {
    let preview = node.closest<HTMLElement>('[data-docs-preview]')
    if (!preview) return

    preview.addEventListener('keydown', keepShortcutFromPage, { signal })

    preview.addEventListener(
      'submit',
      (event) => {
        if (event.defaultPrevented) return
        let form = event.target as HTMLFormElement
        event.preventDefault()
        let submitter = (event as SubmitEvent).submitter
        say(
          `The example's form stayed on this page. It would send ${describeSubmission(new FormData(form, submitter), passwordNames(form))}.`,
        )
      },
      { signal },
    )

    preview.addEventListener(
      'click',
      (event) => {
        if (event.defaultPrevented) return
        let link = event.target instanceof Element ? event.target.closest('a[href]') : null
        if (!(link instanceof HTMLAnchorElement)) return
        event.preventDefault()
        say(`The example's link stayed on this page. It goes to ${link.getAttribute('href')}.`)
      },
      { signal },
    )

    // An in-place navigation to a page with the same example brings the
    // server's inert example back while this guard keeps running, so it lets
    // go again whenever that happens.
    let release = () => {
      preview.removeAttribute('data-pending')
      preview.querySelector(':scope > [data-docs-canvas]')?.removeAttribute('inert')
    }
    release()
    let observer = new MutationObserver(release)
    observer.observe(preview, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['inert', 'data-pending'],
    })
    signal.addEventListener('abort', () => observer.disconnect(), { once: true })
  })

  return () => (
    <p role="status" data-docs-example-status="" mix={[statusStyles, guard]}>
      {message}
    </p>
  )
})
