import * as assert from 'remix/assert'
import { clientEntry, Frame, navigate, on, Portal, run } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { renderToStream } from 'remix/component/server'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { modal } from '#remixcn/lib/modal.ts'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './alert-dialog.tsx'
import { dialog } from './dialog.tsx'

// After Remix UI's dialog-frame-reload.test.tsx (remix-run/remix#12260): a modal stays protected while a Remix
// frame behind it reloads, the top frame's reload replaces <html>'s attributes, or a navigation resets focus.

const App = clientEntry('/js/app.js#App', function App(handle: Handle<{ label: string }>) {
  return () => (
    <dialog.Context>
      <button id="trigger" mix={dialog.trigger()}>
        {handle.props.label}
      </button>
      <dialog mix={dialog.content()}>
        <h2 mix={dialog.title()}>Edit invoice</h2>
        <input id="field" aria-label="Field" />
        <dialog.Context>
          <button id="child-trigger" mix={dialog.trigger()}>
            Open child
          </button>
          <dialog mix={dialog.content()}>
            <h2 mix={dialog.title()}>Child</h2>
            <input id="child-field" aria-label="Child field" />
            <button id="child-close" mix={dialog.close()}>
              Close child
            </button>
          </dialog>
        </dialog.Context>
        <button id="close" mix={dialog.close()}>
          Close
        </button>
      </dialog>
    </dialog.Context>
  )
})

const Confirm = clientEntry('/js/app.js#Confirm', function Confirm() {
  return () => (
    <AlertDialog>
      <AlertDialogTrigger id="confirm-trigger">Delete invoice</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Delete INV-0042?</AlertDialogTitle>
        <AlertDialogFooter>
          <AlertDialogCancel id="cancel">Cancel</AlertDialogCancel>
          <AlertDialogAction id="delete">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
})

// A modal panel that isn't a native dialog, such as a select's list: modal.ts makes the page around it inert.
const Panel = clientEntry('/js/app.js#Panel', function Panel(handle: Handle) {
  let open = false
  let toggle = (next: boolean) => () => {
    open = next
    void handle.update()
  }
  return () => (
    <>
      <button id="panel-trigger" mix={on('click', toggle(true))}>
        Choose a customer
      </button>
      {open ? (
        <Portal>
          <section id="panel" aria-label="Customers" mix={modal({ open: true })}>
            <button id="panel-close" mix={on('click', toggle(false))}>
              Done
            </button>
          </section>
        </Portal>
      ) : null}
    </>
  )
})

const entries: Record<string, unknown> = { App, Confirm, Panel }

function get(selector: string) {
  let node = document.querySelector<HTMLElement>(selector)
  if (!node) throw new Error(`Missing ${selector}`)
  return node
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

async function waitFor(check: () => boolean, message: string) {
  for (let start = performance.now(); performance.now() - start < 3000;) {
    if (check()) return
    await new Promise((resolve) => setTimeout(resolve, 10))
  }
  assert.fail(message)
}

function supportsFrameNavigation() {
  return 'navigation' in window && typeof NavigateEvent !== 'undefined' && 'sourceElement' in NavigateEvent.prototype
}

function Body(handle: Handle<{ label: string; framed?: boolean }>) {
  return () => (
    <body>
      <header id="header">{handle.props.label}</header>
      <button id="outside" style={{ position: 'fixed', insetBlockEnd: '1rem', insetInlineStart: '1rem' }}>
        Outside
      </button>
      {handle.props.framed ? (
        <Frame name="content" src="/frame" />
      ) : (
        <main id="main">
          <App label={handle.props.label} />
          <Confirm />
          <Panel />
        </main>
      )}
      <div id="spacer" style={{ height: '3000px' }} />
      <footer id="footer">{handle.props.label}</footer>
    </body>
  )
}

function Document(handle: Handle<{ label: string; framed?: boolean; padding: string; overflow?: string }>) {
  return () => (
    <html
      lang="en"
      style={`${handle.props.overflow ? `overflow-y: ${handle.props.overflow}; ` : ''}scroll-padding-top: ${handle.props.padding}`}
      data-page={handle.props.label}
    >
      <head />
      <Body label={handle.props.label} framed={handle.props.framed} />
    </html>
  )
}

function FrameContent() {
  return () => (
    <>
      <section id="frame-sibling">
        Frame sibling{' '}
        <button id="frame-button" style={{ position: 'fixed', insetBlockEnd: '1rem', insetInlineEnd: '1rem' }}>
          In the frame
        </button>
      </section>
      <App label="Frame" />
      <Panel />
    </>
  )
}

async function toHtml(node: RemixNode): Promise<string> {
  let stream = renderToStream(node, { resolveFrame: async () => await toHtml(<FrameContent />) })
  return await new Response(stream).text()
}

/** Renders the page on the server, hydrates it with Remix's runtime, and scrolls it. */
async function start(t: TestContext, { framed = false, overflow = '' } = {}) {
  let root = document.documentElement
  let original = root.innerHTML
  let attributes = root.getAttributeNames().map((name) => [name, root.getAttribute(name)!] as const)
  let url = location.href
  let historyState = history.state
  let parsed = new DOMParser().parseFromString(
    await toHtml(<Document label="Initial" framed={framed} padding="1rem" />),
    'text/html',
  )
  root.innerHTML = parsed.documentElement.innerHTML
  root.setAttribute('style', `${overflow ? `overflow-y: ${overflow}; ` : ''}scroll-padding-top: 1rem`)

  let app = run({
    loadModule: (_url, name) => entries[name] as never,
    async resolveFrame(src) {
      let { pathname, search } = new URL(src, location.href)
      if (pathname === '/frame') return await toHtml(<FrameContent />)
      if (pathname === '/next') {
        let served = search === '?hidden' ? 'hidden !important' : undefined
        return await toHtml(<Document label={`Reloaded${search}`} framed={framed} padding="2rem" overflow={served} />)
      }
      throw new Error(`Unexpected frame source ${src}`)
    },
  })
  t.after(() => {
    app.dispose()
    history.replaceState(historyState, '', url)
    root.innerHTML = original
    for (let name of root.getAttributeNames()) root.removeAttribute(name)
    for (let [name, value] of attributes) root.setAttribute(name, value)
    scrollTo(0, 0)
  })
  await app.ready()
  scrollTo(0, 120)
  return app
}

async function open(app: Awaited<ReturnType<typeof start>>, trigger: string, focus: string) {
  get(trigger).click()
  app.flush()
  await waitFor(() => document.activeElement === get(focus), `focus moves to ${focus}`)
}

interface PressPoint {
  selector: string
  x: number
  y: number
}

/** The middle of each control, which shows in the window, and where a press reaches it while nothing is open. */
function pressPoints(selectors: string[]): PressPoint[] {
  return selectors.map((selector) => {
    let box = get(selector).getBoundingClientRect()
    let point = { selector, x: box.left + box.width / 2, y: box.top + box.height / 2 }
    assert.ok(point.x > 0 && point.x < innerWidth && point.y > 0 && point.y < innerHeight, `${selector} shows`)
    let hit = document.elementFromPoint(point.x, point.y)
    assert.ok(hit && get(selector).contains(hit), `a press reaches ${selector} with nothing open`)
    return point
  })
}

/** The page behind a modal dialog takes no pointer, keyboard or scroll, and focus stays on `focus`. */
function assertProtected(points: PressPoint[], focus: string) {
  let root = document.documentElement
  assert.ok(document.querySelector(':modal'), 'a modal dialog is open')
  assert.equal(getComputedStyle(root).overflowY, 'hidden', 'the page stops scrolling')
  assert.equal(getComputedStyle(root).overscrollBehaviorY, 'contain')
  for (let { selector, x, y } of points) {
    let element = get(selector)
    let box = element.getBoundingClientRect()
    assert.ok(box.left < x && x < box.right && box.top < y && y < box.bottom, `${selector} still lies under the press`)
    let hit = document.elementFromPoint(x, y)
    assert.ok(hit && !element.contains(hit), `a press on ${selector} lands on ${hit?.id || hit?.tagName}, not on it`)
  }
  get('#outside').focus()
  assert.equal(document.activeElement, get(focus), 'the keyboard stays in the modal')
}

async function assertReleased(scrollYBefore: number, padding: string) {
  let root = document.documentElement
  await waitFor(() => getComputedStyle(root).overflowY === 'visible', 'the page scrolls again')
  assert.equal(root.style.scrollPaddingTop, padding, 'the page keeps its own styles')
  assert.equal(root.style.overflowY, '', 'no lock stays inline')
  assert.equal(scrollY, scrollYBefore, 'the page keeps its scroll position')
  assert.equal(document.querySelector('[inert]'), null, 'nothing stays inert')
}

describe('modal dialogs during Remix frame reloads and navigation', () => {
  it("keeps the lock, the shielding and focus through the top frame's reload of <html>, then releases with the last of two nested dialogs", async (t) => {
    let app = await start(t)
    let points = pressPoints(['#outside'])
    await open(app, '#trigger', '#field')
    await open(app, '#child-trigger', '#child-field')
    let field = get('#child-field')

    app.frames.top.src = '/next'
    await app.frames.top.reload()
    app.flush()
    await nextFrame()

    assert.equal(get('#header').textContent?.startsWith('Reloaded'), true, 'the top frame reloaded')
    assert.equal(document.documentElement.style.scrollPaddingTop, '2rem', "the reload replaced <html>'s style")
    assert.equal(get('#child-field'), field)
    assertProtected(points, '#child-field')

    get('#child-close').click()
    app.flush()
    await waitFor(() => document.activeElement === get('#child-trigger'), 'focus returns to the child trigger')
    assertProtected(points, '#child-trigger')

    get('#close').click()
    app.flush()
    await waitFor(() => document.activeElement === get('#trigger'), 'focus returns to the trigger')
    await assertReleased(120, '2rem')
  })

  it("keeps the page's own important overflow through a reload, and gives back the one the reload served", async (t) => {
    let app = await start(t, { overflow: 'scroll !important' })
    let root = document.documentElement
    await open(app, '#trigger', '#field')
    assert.equal(getComputedStyle(root).overflowY, 'hidden', 'the lock holds over the important declaration')

    app.frames.top.src = '/next?hidden'
    await app.frames.top.reload()
    app.flush()
    await nextFrame()
    assert.equal(root.style.scrollPaddingTop, '2rem', "the reload replaced <html>'s style")
    assert.equal(get('#field').closest('dialog')?.matches(':modal'), true, 'the dialog stays open')

    get('#close').click()
    app.flush()
    await waitFor(() => document.activeElement === get('#trigger'), 'focus returns to the trigger')
    assert.equal(root.style.getPropertyValue('overflow-y'), 'hidden')
    assert.equal(root.style.getPropertyPriority('overflow-y'), 'important', 'the served declaration stays')
    assert.equal(getComputedStyle(root).overflowY, 'hidden')
    assert.equal(root.style.scrollPaddingTop, '2rem')
  })

  it('keeps the dialog and a modal panel shielding the page while a named frame behind them reloads', async (t) => {
    let app = await start(t, { framed: true })
    let frame = app.frames.get('content')
    if (!frame) throw new Error('Missing content frame')

    let points = pressPoints(['#outside', '#frame-button'])
    await open(app, '#trigger', '#field')
    await frame.reload()
    app.flush()
    await nextFrame()
    assertProtected(points, '#field')
    get('#close').click()
    app.flush()
    await waitFor(() => document.activeElement === get('#trigger'), 'focus returns to the trigger')
    await assertReleased(120, '1rem')

    get('#panel-trigger').click()
    app.flush()
    await waitFor(() => get('#frame-sibling').hasAttribute('inert'), 'the panel shields the frame')
    get('#panel-close').focus()
    await frame.reload()
    app.flush()
    await waitFor(() => get('#frame-sibling').hasAttribute('inert'), 'the reloaded frame content is shielded again')
    assert.equal(get('#frame-button').closest('[inert]') !== null, true)
    assert.equal(getComputedStyle(document.documentElement).overflowY, 'hidden')

    get('#panel-close').click()
    app.flush()
    await waitFor(() => document.querySelector('#panel') === null, 'the panel closes')
    await assertReleased(120, '1rem')
  })

  it('takes focus back to the last control of the modal after a navigation resets it, and to the least destructive one of an alert dialog', async (t) => {
    if (!supportsFrameNavigation()) return
    let app = await start(t)
    let points = pressPoints(['#outside'])

    await open(app, '#confirm-trigger', '#cancel')
    await navigate('/next?confirm')
    await nextFrame()
    assert.equal(document.activeElement, get('#cancel'), 'Cancel, where the alert dialog started, keeps focus')
    get('#cancel').click()
    app.flush()
    await waitFor(() => document.activeElement === get('#confirm-trigger'), 'focus returns to its trigger')

    await open(app, '#trigger', '#field')
    await open(app, '#child-trigger', '#child-field')
    await navigate('/next?nested')
    await nextFrame()
    assert.equal(document.activeElement, get('#child-field'), 'the innermost modal gets focus back')
    assertProtected(points, '#child-field')
  })
})
