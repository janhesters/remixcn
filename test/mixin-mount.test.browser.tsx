import * as assert from 'remix/assert'
import { createMixin, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { describe, it } from 'remix/test'

import { focusScope } from '#remixcn/lib/focus-scope.ts'

import { mountMixins, serverHtml } from './mixin-mount.tsx'

/** A Context component as the registry writes one: it holds a value its parts share and renders nothing of its own. */
function Tone(handle: Handle<{ tone: string; children?: RemixNode }, { tone: string }>) {
  return () => {
    handle.context.set({ tone: handle.props.tone })
    return handle.props.children
  }
}

/** Marks its host, as a role's mixin gives the element its slot. */
const slot = createMixin<HTMLElement, [name: string]>((handle) => (name) => <handle.element data-slot={name} />)

/** Names its host from the slot the mixins before it gave, so their order shows. */
const label = createMixin<HTMLElement>((handle) => (props) => (
  <handle.element aria-label={`${String(props['data-slot'])} control`} />
))

/** Reads the nearest Tone, as a part reads its widget's Context. */
const toned = createMixin<HTMLElement>((handle) => () => {
  let context = handle.context.get(Tone)
  return <handle.element data-tone={context?.tone ?? 'none'} />
})

/** Records its life on its host: setup, insert, each option it rendered and its removal. */
function lifeLog() {
  let log: string[] = []
  let mixin = createMixin<HTMLElement, [step: string]>((handle) => {
    log.push('setup')
    handle.addEventListener('insert', ({ node }) => log.push(`insert ${node.tagName.toLowerCase()}`))
    handle.addEventListener('remove', () => log.push('remove'))
    handle.signal.addEventListener('abort', () => log.push('abort'))
    return (step) => {
      log.push(`render ${step}`)
      return handle.element
    }
  })
  return { log, mixin }
}

/** Adds an attribute only in the browser, which the server must leave out. */
const browserOnly = createMixin<HTMLElement>(
  (handle) => {
    handle.addEventListener('insert', ({ node }) => node.setAttribute('data-browser', ''))
  },
  { ssr: false },
)

describe('mountMixins', () => {
  it('stacks several mixins on one bare element in the order the caller lists them', async (t) => {
    let clicks = 0
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button type="button" mix={[slot('save'), label(), on('click', () => void clicks++), browserOnly()]}>
        Save
      </button>,
    )

    assert.equal(mount.element.tagName, 'BUTTON')
    assert.equal(mount.element.getAttribute('type'), 'button')
    assert.equal(mount.element.getAttribute('data-slot'), 'save')
    assert.equal(mount.element.getAttribute('aria-label'), 'save control')
    assert.equal(mount.element.hasAttribute('data-browser'), true)

    await mount.act(() => mount.element.click())
    assert.equal(clicks, 1)
  })

  it('reads the Context it sits in, and follows that Context as it changes', async (t) => {
    let within = (tone: string) => (element: RemixNode) => <Tone tone={tone}>{element}</Tone>
    let mount = await mountMixins(t, <div mix={toned()} />, { within: within('calm') })
    assert.equal(mount.element.getAttribute('data-tone'), 'calm')

    await mount.update({ within: within('loud') })
    assert.equal(mount.element.getAttribute('data-tone'), 'loud')

    let bare = await mountMixins(t, <div mix={toned()} />)
    assert.equal(bare.element.getAttribute('data-tone'), 'none')
  })

  it('keeps each mixin through a change of its options, and cleans it up once the element unmounts', async (t) => {
    let { log, mixin } = lifeLog()
    let mount = await mountMixins(t, <section mix={mixin('first')} />, {
      within: (element) => (
        <Tone tone="calm">
          <article>{element}</article>
        </Tone>
      ),
    })
    let element = mount.element

    await mount.update({ element: <section mix={mixin('second')} /> })
    assert.equal(mount.element, element, 'the same element stays')
    assert.deepEqual(log, ['setup', 'render first', 'insert section', 'render second'])

    await mount.unmount()
    assert.deepEqual(log.slice(4).sort(), ['abort', 'remove'])
    assert.equal(element.isConnected, false)
    assert.ok(mount.$('article'), 'what it sat in stays until the test ends')
    assert.throws(() => mount.element)
  })

  it("runs a registry mixin on the caller's element and undoes it on unmount", async (t) => {
    let opener = document.createElement('button')
    opener.textContent = 'Open'
    document.body.append(opener)
    t.after(() => opener.remove())
    opener.focus()

    let mount = await mountMixins(
      t,
      <div mix={[slot('panel'), focusScope({ open: true })]}>
        <button type="button">Inside</button>
      </div>,
    )
    await nextFrame()
    assert.equal(document.activeElement?.textContent, 'Inside')

    await mount.unmount()
    await new Promise((resolve) => setTimeout(resolve))
    assert.equal(document.activeElement, opener)
  })
})

describe('serverHtml', () => {
  it("writes what server-rendered mixins give the element, without a browser-only mixin's work", async () => {
    let html = await serverHtml(
      <button type="button" mix={[slot('save'), label(), toned(), browserOnly()]}>
        Save
      </button>,
      (element) => <Tone tone="calm">{element}</Tone>,
    )
    let parsed = new DOMParser().parseFromString(html, 'text/html').querySelector('button')!

    assert.equal(parsed.getAttribute('data-slot'), 'save')
    assert.equal(parsed.getAttribute('aria-label'), 'save control')
    assert.equal(parsed.getAttribute('data-tone'), 'calm')
    assert.equal(parsed.hasAttribute('data-browser'), false)
    assert.equal(parsed.textContent, 'Save')
  })
})

describe('mountMixins from the server', () => {
  it("hydrates the server's element in place and wires its mixins", async (t) => {
    let clicks = 0
    let mount = await mountMixins(
      t,
      <button type="button" mix={[slot('save'), on('click', () => void clicks++), browserOnly()]}>
        Save
      </button>,
      { server: true },
    )

    assert.equal(mount.container.innerHTML.match(/<button/g)?.length, 1, 'one button after hydration')
    assert.equal(mount.element.textContent, 'Save')
    assert.equal(mount.element.getAttribute('data-slot'), 'save')
    assert.equal(mount.element.hasAttribute('data-browser'), true)
    await mount.act(() => mount.element.click())
    assert.equal(clicks, 1)
  })
})

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}
