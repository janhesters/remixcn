import { on } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'
import {
  onResizableLayoutChange,
  onResizableLayoutChanged,
  resizable,
  ResizableLayoutChangeEvent,
} from './resizable.tsx'
import type { ResizableContextProps, ResizableLayout, ResizablePanelOptions } from './resizable.tsx'

// A 1001px row: one 1px handle leaves 1000px to the panels, so 1% is 10px.
const frame = 'width: 1001px; height: 200px;'

function mount(t: TestContext, node: RemixNode, style = frame) {
  let result = render(<div style={style}>{node}</div>)
  t.after(result.cleanup)
  return result
}

// The panels and handles join their Context after the first commit, then the group measures.
async function settle(act: (fn: () => void) => Promise<void>) {
  for (let round = 0; round < 4; round++) await act(() => {})
}

function sizes(container: ParentNode) {
  return [...container.querySelectorAll<HTMLElement>('[data-slot="resizable-panel"]')].map(
    (panel) => Math.round(Number.parseFloat(panel.style.flexGrow) * 10) / 10,
  )
}

function separators(container: ParentNode) {
  return [...container.querySelectorAll<HTMLElement>('[data-slot="resizable-handle"]')]
}

function key(target: Element, name: string, init: KeyboardEventInit = {}) {
  target.dispatchEvent(new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true, ...init }))
}

function pointer(target: EventTarget, type: string, x: number, y = 100) {
  target.dispatchEvent(
    new PointerEvent(type, {
      pointerId: 1,
      pointerType: 'mouse',
      isPrimary: true,
      button: 0,
      buttons: 1,
      clientX: x,
      clientY: y,
      bubbles: true,
      cancelable: true,
    }),
  )
}

function doubleClick(target: Element) {
  target.dispatchEvent(new MouseEvent('dblclick', { bubbles: true, cancelable: true }))
}

function Workspace(
  handle: Handle<
    Omit<ResizableContextProps, 'children'> & { sidebar?: ResizablePanelOptions; listen?: MixInput<HTMLElement> }
  >,
) {
  return () => {
    let { sidebar, listen, ...context } = handle.props
    return (
      <resizable.Context {...context}>
        <div mix={[resizable.group(), listen]}>
          <div id="sidebar" mix={resizable.panel({ defaultSize: '30%', minSize: '20%', maxSize: '60%', ...sidebar })}>
            Sidebar
          </div>
          <div aria-label="Resize the sidebar" mix={resizable.handle()} />
          <div id="content" mix={resizable.panel({ minSize: '20%' })}>
            Content
          </div>
        </div>
      </resizable.Context>
    )
  }
}

describe('resizable mixins on plain elements', () => {
  let row = (
    <div style={frame} mix={resizable.group()}>
      <section id="list" mix={resizable.panel({ defaultSize: '40%' })}>
        List
      </section>
      <div aria-label="Resize the list" mix={resizable.handle({ withHandle: true })} />
      <section id="detail" mix={resizable.panel()}>
        Detail
      </section>
    </div>
  )
  let within = (element: RemixNode) => <resizable.Context>{element}</resizable.Context>

  it('hydrates the server HTML and turns its static separator into a focusable one', async (t) => {
    let served = new DOMParser().parseFromString(await serverHtml(row, within), 'text/html')
    assert.equal(served.querySelector('[role="separator"]')?.hasAttribute('tabindex'), false)
    assert.match(served.querySelector('#list')?.getAttribute('style') ?? '', / 1 40%/)

    let mount = await mountMixins(t, row, { within, server: true })
    let separator = mount.element.querySelector<HTMLElement>('[role="separator"]')!
    assert.equal(mount.element.getAttribute('data-slot'), 'resizable-panel-group')

    await settle(mount.act)
    assert.equal(mount.element.querySelector('[role="separator"]'), separator)
    assert.equal(separator.tabIndex, 0)
    assert.equal(separator.getAttribute('aria-valuenow'), '40')
    assert.equal(separator.getAttribute('aria-controls'), 'list')
    assert.equal(separator.hasAttribute('data-with-handle'), true)
    assert.deepEqual(sizes(mount.element), [40, 60])
  })

  it('follows new options on the same elements, and lets go of them once removed', async (t) => {
    let mount = await mountMixins(t, row, { within })
    await settle(mount.act)

    await mount.update({
      within: (element) => (
        <resizable.Context direction="vertical" disabled>
          {element}
        </resizable.Context>
      ),
    })
    await settle(mount.act)
    let separator = mount.element.querySelector<HTMLElement>('[role="separator"]')!
    assert.equal(mount.element.getAttribute('data-direction'), 'vertical')
    assert.equal(separator.getAttribute('aria-orientation'), 'horizontal')
    assert.equal(separator.getAttribute('aria-disabled'), 'true')
    assert.equal(separator.hasAttribute('tabindex'), false)

    let changes = 0
    let listener = () => void changes++
    document.addEventListener(ResizableLayoutChangeEvent.type, listener)
    t.after(() => document.removeEventListener(ResizableLayoutChangeEvent.type, listener))
    await mount.unmount()
    pointer(separator, 'pointerdown', 10)
    pointer(document, 'pointermove', 200)
    key(separator, 'ArrowDown')
    assert.equal(changes, 0)
  })
})

// The server's HTML with its style tags, laid out in a 1001px frame, without hydrating it, as a page without JavaScript shows it.
async function served(t: TestContext, node: RemixNode, style = frame) {
  let container = document.createElement('div')
  container.setAttribute('style', style)
  container.innerHTML = await renderToString(node)
  document.body.append(container)
  t.after(() => container.remove())
  return container
}

// Each panel's rendered share of the space its group leaves the panels, from the boxes the browser laid out.
function shares(group: Element) {
  let vertical = group.getAttribute('data-direction') === 'vertical'
  let panels = [...group.children].filter((child) => child.getAttribute('data-slot') === 'resizable-panel')
  let lengths = panels.map((panel) => {
    let box = panel.getBoundingClientRect()
    return vertical ? box.height : box.width
  })
  let total = lengths.reduce((sum, length) => sum + length, 0)
  return lengths.map((length) => Math.round((length / total) * 1000) / 10)
}

// The group's own length beside what its panels and handles take, which match once the panels fill it.
function filled(group: Element) {
  let vertical = group.getAttribute('data-direction') === 'vertical'
  let length = (element: Element) => {
    let box = element.getBoundingClientRect()
    return vertical ? box.height : box.width
  }
  return [Math.round(length(group)), Math.round([...group.children].reduce((sum, child) => sum + length(child), 0))]
}

// CSS counts a percentage of the whole group, handles included, so a share may differ from fitLayout's by about a
// handle's width: 1px is 0.1% of the 1000px row, and 0.5% of the 200px column.
function near(actual: number[], expected: number[], tolerance = 0.2) {
  assert.equal(actual.length, expected.length, JSON.stringify(actual))
  actual.forEach((share, index) =>
    assert.ok(Math.abs(share - (expected[index] ?? 0)) <= tolerance, JSON.stringify(actual)),
  )
}

function Row(
  handle: Handle<
    Omit<ResizableContextProps, 'children'> & { first?: ResizablePanelOptions; second?: ResizablePanelOptions }
  >,
) {
  return () => {
    let { first, second, ...context } = handle.props
    return (
      <resizable.Context {...context}>
        <div mix={resizable.group()}>
          <div id="first" mix={resizable.panel(first)}>
            <a href="#first">First</a>
          </div>
          <div aria-label="Resize the first panel" mix={resizable.handle()} />
          <div id="second" mix={resizable.panel(second)}>
            Second
          </div>
        </div>
      </resizable.Context>
    )
  }
}

describe('Resizable before its script runs', () => {
  let groupOf = (container: Element) => container.querySelector('[data-slot="resizable-panel-group"]')!

  it('fits a layout below a minimum or above a maximum within the bounds, as fitLayout does', async (t) => {
    let below = groupOf(await served(t, <Row layout={{ first: 10, second: 90 }} first={{ minSize: '20%' }} />))
    near(shares(below), [20, 80])
    assert.deepEqual(filled(below), [1001, 1001])

    let above = groupOf(await served(t, <Row defaultLayout={{ first: 80, second: 20 }} first={{ maxSize: '60%' }} />))
    near(shares(above), [60, 40])
  })

  it('scales default sizes that leave room or overfill the group in proportion, so the panels fill it', async (t) => {
    let room = groupOf(await served(t, <Row first={{ defaultSize: '25%' }} second={{ defaultSize: '50%' }} />))
    near(shares(room), [33.3, 66.7])
    assert.deepEqual(filled(room), [1001, 1001])

    let over = groupOf(await served(t, <Row first={{ defaultSize: '60%' }} second={{ defaultSize: '90%' }} />))
    near(shares(over), [40, 60])
    assert.deepEqual(filled(over), [1001, 1001])
  })

  it('gives a panel without a size what the default sizes leave, within its own bounds, in a row or a column', async (t) => {
    let row = groupOf(await served(t, <Row first={{ defaultSize: '25%' }} />))
    near(shares(row), [25, 75])
    assert.deepEqual(filled(row), [1001, 1001])

    let column = groupOf(
      await served(t, <Row direction="vertical" first={{ defaultSize: '30%' }} />, 'width: 300px; height: 201px;'),
    )
    near(shares(column), [30, 70], 0.5)
    assert.deepEqual(filled(column), [201, 201])

    let capped = groupOf(await served(t, <Row first={{ defaultSize: 50 }} second={{ maxSize: '60%' }} />))
    near(shares(capped), [40, 60])
    assert.deepEqual(filled(capped), [1001, 1001])

    let held = groupOf(await served(t, <Row first={{ defaultSize: '90%' }} second={{ minSize: '20%' }} />))
    near(shares(held), [80, 20])
    assert.deepEqual(filled(held), [1001, 1001])

    let bothWithout = groupOf(await served(t, <Row first={{ maxSize: '30%' }} />))
    near(shares(bothWithout), [30, 70])
    assert.deepEqual(filled(bothWithout), [1001, 1001])

    let pixels = groupOf(await served(t, <Row first={{ defaultSize: 240 }} />))
    assert.equal(Math.round(pixels.children[0]!.getBoundingClientRect().width), 240)
    assert.deepEqual(filled(pixels), [1001, 1001])
  })

  it('collapses a collapsible panel below halfway to its minimum and keeps its content out of reach', async (t) => {
    for (let defaultSize of ['0%', 0] as const) {
      let container = await served(t, <Row first={{ collapsible: true, minSize: '20%', defaultSize }} />)
      let first = container.querySelector('#first')!
      assert.equal(first.getBoundingClientRect().width, 0, String(defaultSize))
      assert.equal(first.hasAttribute('data-collapsed'), true, String(defaultSize))
      assert.equal(first.hasAttribute('inert'), true, String(defaultSize))
      assert.deepEqual(filled(groupOf(container)), [1001, 1001])
    }

    let opened = groupOf(
      await served(t, <Row layout={{ first: 15, second: 85 }} first={{ collapsible: true, minSize: '20%' }} />),
    )
    near(shares(opened), [20, 80])
  })
})

describe('Resizable in the browser', () => {
  it('turns each handle into a focusable separator that describes the panel before it', async (t) => {
    let { act, container } = mount(t, <Workspace />)
    await settle(act)

    let [separator] = separators(container)
    assert.equal(separator?.tabIndex, 0)
    assert.equal(separator?.getAttribute('aria-controls'), 'sidebar')
    assert.equal(separator?.getAttribute('aria-valuenow'), '30')
    assert.equal(separator?.getAttribute('aria-valuemin'), '20')
    assert.equal(separator?.getAttribute('aria-valuemax'), '60')
    assert.deepEqual(sizes(container), [30, 70])
  })

  it('gives a panel without an id one of its own, which its handle controls', async (t) => {
    let { act, container } = mount(
      t,
      <resizable.Context>
        <div mix={resizable.group()}>
          <div mix={resizable.panel()} />
          <div mix={resizable.handle()} />
          <div mix={resizable.panel()} />
        </div>
      </resizable.Context>,
    )
    await settle(act)
    let [first] = [...container.querySelectorAll('[data-slot="resizable-panel"]')]
    assert.notEqual(first?.id, '')
    assert.equal(separators(container)[0]?.getAttribute('aria-controls'), first?.id)
    assert.deepEqual(sizes(container), [50, 50])
  })

  it('moves by 5% with the arrow keys and to the bounds with Home and End', async (t) => {
    let { act, container } = mount(t, <Workspace />)
    await settle(act)
    let [separator] = separators(container) as [HTMLElement]
    separator.focus()

    await act(() => key(separator, 'ArrowRight'))
    assert.deepEqual(sizes(container), [35, 65])
    await act(() => key(separator, 'ArrowLeft'))
    await act(() => key(separator, 'ArrowLeft'))
    assert.deepEqual(sizes(container), [25, 75])
    await act(() => key(separator, 'End'))
    assert.deepEqual(sizes(container), [60, 40])
    await act(() => key(separator, 'Home'))
    assert.deepEqual(sizes(container), [20, 80])
    assert.equal(separator.getAttribute('aria-valuenow'), '20')
  })

  it('uses the up and down arrows in a vertical group, and ignores the others', async (t) => {
    let { act, container } = mount(t, <Workspace direction="vertical" />, 'width: 300px; height: 1001px;')
    await settle(act)
    let [separator] = separators(container) as [HTMLElement]
    assert.equal(separator.getAttribute('aria-orientation'), 'horizontal')

    await act(() => key(separator, 'ArrowRight'))
    assert.deepEqual(sizes(container), [30, 70])
    await act(() => key(separator, 'ArrowDown'))
    assert.deepEqual(sizes(container), [35, 65])
    await act(() => key(separator, 'ArrowUp'))
    assert.deepEqual(sizes(container), [30, 70])
  })

  it('mirrors the left and right arrows and the drag in right-to-left text', async (t) => {
    let { act, container } = mount(t, <Workspace />, `${frame} direction: rtl;`)
    await settle(act)
    let [separator] = separators(container) as [HTMLElement]

    // The sidebar is on the right, so moving the line left widens it.
    await act(() => key(separator, 'ArrowLeft'))
    assert.deepEqual(sizes(container), [35, 65])

    let x = separator.getBoundingClientRect().x
    await act(() => pointer(separator, 'pointerdown', x))
    await act(() => pointer(separator, 'pointermove', x - 100))
    await act(() => pointer(separator, 'pointerup', x - 100))
    assert.deepEqual(sizes(container), [45, 55])
  })

  it('collapses and restores a collapsible panel with Enter', async (t) => {
    let { act, container } = mount(t, <Workspace sidebar={{ collapsible: true, defaultSize: '40%' }} />)
    await settle(act)
    let [separator] = separators(container) as [HTMLElement]
    let sidebar = container.querySelector('#sidebar') as HTMLElement

    await act(() => key(separator, 'Enter'))
    assert.deepEqual(sizes(container), [0, 100])
    assert.equal(sidebar.hasAttribute('data-collapsed'), true)
    assert.equal(sidebar.inert, true)
    assert.equal(separator.getAttribute('aria-valuenow'), '0')

    await act(() => key(separator, 'Enter'))
    assert.deepEqual(sizes(container), [40, 60])
    assert.equal(sidebar.inert, false)
  })

  it('collapses the panel after the handle with Enter when only that one is collapsible', async (t) => {
    let { act, container } = mount(
      t,
      <resizable.Context>
        <div mix={resizable.group()}>
          <div id="editor" mix={resizable.panel()} />
          <div mix={resizable.handle()} />
          <div id="inspector" mix={resizable.panel({ collapsible: true, minSize: '20%', defaultSize: '35%' })} />
        </div>
      </resizable.Context>,
    )
    await settle(act)
    let [separator] = separators(container) as [HTMLElement]

    await act(() => key(separator, 'Enter'))
    assert.deepEqual(sizes(container), [100, 0])
    await act(() => key(separator, 'Enter'))
    assert.deepEqual(sizes(container), [65, 35])
  })

  it('collapses a collapsible panel dragged past halfway below its minimum', async (t) => {
    let { act, container } = mount(t, <Workspace sidebar={{ collapsible: true, collapsedSize: '4%' }} />)
    await settle(act)
    let [separator] = separators(container) as [HTMLElement]
    let x = separator.getBoundingClientRect().x

    await act(() => pointer(separator, 'pointerdown', x))
    await act(() => pointer(separator, 'pointermove', x - 150))
    assert.deepEqual(sizes(container), [20, 80])
    await act(() => pointer(separator, 'pointermove', x - 200))
    assert.deepEqual(sizes(container), [4, 96])
    await act(() => pointer(separator, 'pointerup', x - 200))
    assert.equal(container.querySelector('#sidebar')?.hasAttribute('data-collapsed'), true)
  })

  it('drags with the pointer, reporting the layout as it changes and once when done', async (t) => {
    let changes: ResizableLayout[] = []
    let done: ResizableLayout[] = []
    let { act, container } = mount(
      t,
      <div
        mix={[
          onResizableLayoutChange((event) => void changes.push(event.layout)),
          onResizableLayoutChanged((event) => void done.push(event.layout)),
        ]}
      >
        <Workspace />
      </div>,
    )
    await settle(act)
    let [separator] = separators(container) as [HTMLElement]
    let group = container.querySelector('[data-slot="resizable-panel-group"]') as HTMLElement
    let x = separator.getBoundingClientRect().x

    await act(() => pointer(separator, 'pointerdown', x))
    assert.equal(document.activeElement, separator)
    assert.equal(separator.hasAttribute('data-dragging'), true)
    assert.equal(group.hasAttribute('data-dragging'), true)
    await act(() => pointer(document, 'pointermove', x + 50))
    await act(() => pointer(document, 'pointermove', x + 100))
    // Past the sidebar's 60% maximum, the line stops.
    await act(() => pointer(document, 'pointermove', x + 900))
    await act(() => pointer(document, 'pointerup', x + 900))

    assert.deepEqual(sizes(container), [60, 40])
    assert.deepEqual(
      changes.map((layout) => Math.round(layout.sidebar ?? 0)),
      [35, 40, 60],
    )
    assert.equal(done.length, 1)
    assert.equal(Math.round(done[0]?.sidebar ?? 0), 60)
    assert.equal(separator.hasAttribute('data-dragging'), false)
    assert.equal(group.hasAttribute('data-dragging'), false)

    // Moves after the release do nothing.
    await act(() => pointer(document, 'pointermove', x))
    assert.deepEqual(sizes(container), [60, 40])
  })

  it('puts the layout back when the browser cancels the pointer or Escape is pressed', async (t) => {
    let done = 0
    let { act, container } = mount(
      t,
      <div mix={onResizableLayoutChanged(() => void done++)}>
        <Workspace />
      </div>,
    )
    await settle(act)
    let [separator] = separators(container) as [HTMLElement]
    let x = separator.getBoundingClientRect().x

    await act(() => pointer(separator, 'pointerdown', x))
    await act(() => pointer(document, 'pointermove', x + 100))
    assert.deepEqual(sizes(container), [40, 60])
    await act(() => pointer(document, 'pointercancel', x + 100))
    assert.deepEqual(sizes(container), [30, 70])

    await act(() => pointer(separator, 'pointerdown', x))
    await act(() => pointer(document, 'pointermove', x - 50))
    await act(() => key(separator, 'Escape'))
    assert.deepEqual(sizes(container), [30, 70])
    await act(() => pointer(document, 'pointermove', x - 100))
    assert.deepEqual(sizes(container), [30, 70])
    assert.equal(done, 0)
  })

  it('ignores other mouse buttons, a disabled Context and a disabled handle', async (t) => {
    function Groups() {
      return () => (
        <>
          <Workspace disabled />
          <resizable.Context>
            <div mix={resizable.group()}>
              <div mix={resizable.panel()} />
              <div mix={resizable.handle({ disabled: true })} />
              <div mix={resizable.panel()} />
            </div>
          </resizable.Context>
        </>
      )
    }
    let { act, container } = mount(t, <Groups />)
    await settle(act)
    let [first, second] = separators(container) as [HTMLElement, HTMLElement]

    for (let separator of [first, second]) {
      assert.equal(separator.hasAttribute('tabindex'), false)
      assert.equal(separator.getAttribute('aria-disabled'), 'true')
      await act(() => key(separator, 'ArrowRight'))
      let x = separator.getBoundingClientRect().x
      await act(() => pointer(separator, 'pointerdown', x))
      await act(() => pointer(document, 'pointermove', x + 100))
      await act(() => pointer(document, 'pointerup', x + 100))
    }
    assert.deepEqual(sizes(container), [30, 70, 50, 50])

    let { act: act2, container: other } = mount(t, <Workspace />)
    await settle(act2)
    let [separator] = separators(other) as [HTMLElement]
    let x = separator.getBoundingClientRect().x
    separator.dispatchEvent(
      new PointerEvent('pointerdown', {
        pointerId: 1,
        pointerType: 'mouse',
        isPrimary: true,
        button: 2,
        buttons: 2,
        clientX: x,
        bubbles: true,
      }),
    )
    await act2(() => pointer(document, 'pointermove', x + 100))
    assert.deepEqual(sizes(other), [30, 70])
  })

  it('keeps its layout when a listener cancels the change', async (t) => {
    let { act, container } = mount(
      t,
      <div mix={onResizableLayoutChange((event) => event.preventDefault())}>
        <Workspace />
      </div>,
    )
    await settle(act)
    let [separator] = separators(container) as [HTMLElement]

    await act(() => key(separator, 'ArrowRight'))
    assert.deepEqual(sizes(container), [30, 70])
  })

  it('follows a layout its owner controls and updates from the change events', async (t) => {
    function Controlled(handle: Handle<{ follow: boolean }>) {
      let layout: ResizableLayout = { sidebar: 25, content: 75 }
      return () => (
        <div>
          <output>{Math.round(layout.sidebar ?? 0)}%</output>
          <button
            type="button"
            mix={on('click', () => {
              layout = { sidebar: 50, content: 50 }
              void handle.update()
            })}
          >
            Half
          </button>
          <Workspace
            layout={layout}
            listen={onResizableLayoutChange((event) => {
              if (!handle.props.follow) return
              layout = event.layout
              void handle.update()
            })}
          />
        </div>
      )
    }

    let followed = mount(t, <Controlled follow />)
    await settle(followed.act)
    let [separator] = separators(followed.container) as [HTMLElement]
    await followed.act(() => key(separator, 'ArrowRight'))
    assert.deepEqual(sizes(followed.container), [30, 70])
    assert.equal(followed.container.querySelector('output')?.textContent, '30%')
    await followed.act(() => followed.container.querySelector('button')?.click())
    assert.deepEqual(sizes(followed.container), [50, 50])

    let fixed = mount(t, <Controlled follow={false} />)
    await settle(fixed.act)
    let [other] = separators(fixed.container) as [HTMLElement]
    await fixed.act(() => key(other, 'ArrowRight'))
    assert.deepEqual(sizes(fixed.container), [25, 75])
  })

  it('reports a finished key or double click once a controlled layout has rendered it, and not when it is ignored', async (t) => {
    function Owned(handle: Handle<{ follow: boolean; done: ResizableLayout[] }>) {
      let layout: ResizableLayout = { a: 30, b: 70 }
      return () => (
        <resizable.Context layout={layout}>
          <div
            mix={[
              resizable.group(),
              onResizableLayoutChange((event) => {
                if (!handle.props.follow) return
                layout = event.layout
                void handle.update()
              }),
              onResizableLayoutChanged((event) => void handle.props.done.push(event.layout)),
            ]}
          >
            <div id="a" mix={resizable.panel({ defaultSize: '30%' })} />
            <div mix={resizable.handle()} />
            <div id="b" mix={resizable.panel()} />
          </div>
        </resizable.Context>
      )
    }

    let done: ResizableLayout[] = []
    let followed = mount(t, <Owned follow done={done} />)
    await settle(followed.act)
    let [separator] = separators(followed.container) as [HTMLElement]

    await followed.act(() => key(separator, 'ArrowRight'))
    await settle(followed.act)
    assert.deepEqual(sizes(followed.container), [35, 65])
    assert.deepEqual(
      done.map((layout) => Math.round(layout.a ?? 0)),
      [35],
    )

    await followed.act(() => doubleClick(separator))
    await settle(followed.act)
    assert.deepEqual(sizes(followed.container), [30, 70])
    assert.deepEqual(
      done.map((layout) => Math.round(layout.a ?? 0)),
      [35, 30],
    )

    let ignored: ResizableLayout[] = []
    let fixed = mount(t, <Owned follow={false} done={ignored} />)
    await settle(fixed.act)
    let [other] = separators(fixed.container) as [HTMLElement]
    await fixed.act(() => key(other, 'ArrowRight'))
    await settle(fixed.act)
    assert.deepEqual(sizes(fixed.container), [30, 70])
    assert.deepEqual(ignored, [])
  })

  it("lets the caller's own handlers mixed in before the handle cancel a press, a key or a double click", async (t) => {
    let { act, container } = mount(
      t,
      <resizable.Context>
        <div mix={resizable.group()}>
          <div mix={resizable.panel({ defaultSize: '30%' })} />
          <div
            mix={[
              on('pointerdown', (event) => event.preventDefault()),
              on('keydown', (event) => {
                if (event.key === 'ArrowRight') event.preventDefault()
              }),
              on('dblclick', (event) => event.preventDefault()),
              resizable.handle(),
            ]}
          />
          <div mix={resizable.panel()} />
        </div>
      </resizable.Context>,
    )
    await settle(act)
    let [separator] = separators(container) as [HTMLElement]
    let x = separator.getBoundingClientRect().x

    await act(() => pointer(separator, 'pointerdown', x))
    await act(() => pointer(document, 'pointermove', x + 100))
    await act(() => pointer(document, 'pointerup', x + 100))
    assert.deepEqual(sizes(container), [30, 70])
    await act(() => key(separator, 'ArrowRight'))
    assert.deepEqual(sizes(container), [30, 70])
    await act(() => key(separator, 'ArrowLeft'))
    await act(() => doubleClick(separator))
    assert.deepEqual(sizes(container), [25, 75])
  })

  it('moves focus between the handles of a group with F6', async (t) => {
    let { act, container } = mount(
      t,
      <resizable.Context>
        <div mix={resizable.group()}>
          <div mix={resizable.panel()} />
          <div mix={resizable.handle()} />
          <div mix={resizable.panel()} />
          <div mix={resizable.handle()} />
          <div mix={resizable.panel()} />
        </div>
      </resizable.Context>,
    )
    await settle(act)
    let [first, second] = separators(container) as [HTMLElement, HTMLElement]
    first.focus()

    await act(() => key(first, 'F6'))
    assert.equal(document.activeElement, second)
    await act(() => key(second, 'F6'))
    assert.equal(document.activeElement, first)
    await act(() => key(first, 'F6', { shiftKey: true }))
    assert.equal(document.activeElement, second)
  })

  it('resets a panel to its default size on a double click', async (t) => {
    let { act, container } = mount(t, <Workspace />)
    await settle(act)
    let [separator] = separators(container) as [HTMLElement]

    await act(() => key(separator, 'End'))
    await act(() => doubleClick(separator))
    assert.deepEqual(sizes(container), [30, 70])
  })

  it('resizes nested groups on their own', async (t) => {
    let { act, container } = mount(
      t,
      <resizable.Context>
        <div mix={resizable.group()}>
          <div id="one" mix={resizable.panel()} />
          <div mix={resizable.handle()} />
          <div id="right" mix={resizable.panel()}>
            <resizable.Context direction="vertical">
              <div mix={resizable.group()}>
                <div id="two" mix={resizable.panel()} />
                <div mix={resizable.handle()} />
                <div id="three" mix={resizable.panel()} />
              </div>
            </resizable.Context>
          </div>
        </div>
      </resizable.Context>,
    )
    await settle(act)
    let [outer, inner] = separators(container) as [HTMLElement, HTMLElement]

    await act(() => key(inner, 'ArrowDown'))
    assert.deepEqual(sizes(container), [50, 50, 55, 45])
    assert.equal(inner.getAttribute('aria-controls'), 'two')
    await act(() => key(outer, 'ArrowLeft'))
    assert.deepEqual(sizes(container), [45, 55, 55, 45])
    assert.equal(outer.getAttribute('aria-controls'), 'one')
  })

  describe('where the lines of nested groups cross', () => {
    // One beside Two over Three. The outer line sits at 500px, and the inner one starts there, halfway down.
    async function nested(t: TestContext, mix?: MixInput<HTMLElement>, inner?: () => RemixNode) {
      let result = mount(
        t,
        <resizable.Context>
          <div mix={[resizable.group(), mix]}>
            <div id="one" mix={resizable.panel({ defaultSize: '50%' })} />
            <div mix={resizable.handle()} />
            <div id="right" mix={resizable.panel()}>
              {inner?.() ?? <Stack />}
            </div>
          </div>
        </resizable.Context>,
        `${frame} --spacing: 0.25rem;`,
      )
      await settle(result.act)
      let [outer, line] = separators(result.container) as [HTMLElement, HTMLElement]
      let corner = { x: outer.getBoundingClientRect().x + 3, y: line.getBoundingClientRect().y }
      return { ...result, outer, line, corner }
    }

    function Stack(handle: Handle<{ disabled?: boolean }>) {
      return () => (
        <resizable.Context direction="vertical" disabled={handle.props.disabled}>
          <div mix={resizable.group()}>
            <div id="two" mix={resizable.panel({ defaultSize: '50%' })} />
            <div mix={resizable.handle()} />
            <div id="three" mix={resizable.panel()} />
          </div>
        </resizable.Context>
      )
    }

    it('drags both lines from there, with one event for each group once done, and one line from elsewhere', async (t) => {
      let done = 0
      let { act, container, outer, line, corner } = await nested(
        t,
        onResizableLayoutChanged(() => void done++),
      )

      await act(() => pointer(line, 'pointerdown', corner.x, corner.y))
      assert.equal(getComputedStyle(line).cursor, 'move')
      assert.deepEqual(
        [outer, line].map((each) => each.hasAttribute('data-dragging')),
        [true, true],
      )
      await act(() => pointer(document, 'pointermove', corner.x + 100, corner.y + 40))
      await act(() => pointer(document, 'pointerup', corner.x + 100, corner.y + 40))
      assert.deepEqual(sizes(container), [60, 40, 70.1, 29.9])
      assert.equal(done, 2)
      assert.deepEqual(
        [outer, line].map((each) => each.hasAttribute('data-dragging')),
        [false, false],
      )

      let middle = line.getBoundingClientRect()
      await act(() => pointer(line, 'pointerdown', middle.x + 200, middle.y))
      await act(() => pointer(document, 'pointermove', middle.x + 100, middle.y - 40))
      await act(() => pointer(document, 'pointerup', middle.x + 100, middle.y - 40))
      assert.deepEqual(sizes(container).slice(0, 2), [60, 40])
      assert.deepEqual(sizes(container).slice(2), [50, 50])
    })

    it('puts both back when Escape is pressed, and resets both on a double click', async (t) => {
      let { act, container, outer, line, corner } = await nested(t)

      await act(() => pointer(line, 'pointerdown', corner.x, corner.y))
      await act(() => pointer(document, 'pointermove', corner.x - 100, corner.y - 40))
      await act(() => key(line, 'Escape'))
      assert.deepEqual(sizes(container), [50, 50, 50, 50])

      await act(() => key(outer, 'ArrowRight'))
      await act(() => key(line, 'ArrowDown'))
      let at = { clientX: outer.getBoundingClientRect().x + 3, clientY: line.getBoundingClientRect().y }
      await act(() => line.dispatchEvent(new MouseEvent('dblclick', { bubbles: true, cancelable: true, ...at })))
      assert.deepEqual(sizes(container), [50, 50, 50, 50])
    })

    it('leaves a disabled line where it is', async (t) => {
      let { act, container, outer, corner } = await nested(t, undefined, () => <Stack disabled />)

      await act(() => pointer(outer, 'pointerdown', corner.x, corner.y))
      assert.equal(getComputedStyle(outer).cursor, 'ew-resize')
      await act(() => pointer(document, 'pointermove', corner.x + 100, corner.y + 40))
      await act(() => pointer(document, 'pointerup', corner.x + 100, corner.y + 40))
      assert.deepEqual(sizes(container), [60, 40, 50, 50])
    })

    it('lets go of the outer line when the pressed inner group goes away', async (t) => {
      let close = () => {}
      function Closable(handle: Handle) {
        let open = true
        close = () => {
          open = false
          void handle.update()
        }
        return () => (open ? <Stack /> : <p>Closed</p>)
      }
      let { act, container, outer, line, corner } = await nested(t, undefined, () => <Closable />)

      await act(() => pointer(line, 'pointerdown', corner.x, corner.y))
      await act(() => pointer(document, 'pointermove', corner.x + 100, corner.y))
      await act(() => close())
      await settle(act)
      assert.equal(outer.hasAttribute('data-dragging'), false)
      await act(() => pointer(document, 'pointermove', corner.x + 200, corner.y))
      assert.deepEqual(sizes(container), [60, 40])

      await act(() => key(outer, 'ArrowLeft'))
      assert.deepEqual(sizes(container), [55, 45])
    })
  })

  it('shows the way back in its cursor once the pointer is past a bound', async (t) => {
    let { act, container } = mount(t, <Workspace />)
    await settle(act)
    let [separator] = separators(container) as [HTMLElement]
    let group = container.querySelector('[data-slot="resizable-panel-group"]') as HTMLElement
    let x = separator.getBoundingClientRect().x
    let cursors = () => [separator, group].map((element) => getComputedStyle(element).cursor)

    await act(() => pointer(separator, 'pointerdown', x))
    assert.deepEqual(cursors(), ['ew-resize', 'ew-resize'])
    await act(() => pointer(document, 'pointermove', x + 500))
    assert.deepEqual(cursors(), ['w-resize', 'w-resize'])
    await act(() => pointer(document, 'pointermove', x - 200))
    assert.deepEqual(cursors(), ['e-resize', 'e-resize'])
    await act(() => pointer(document, 'pointerup', x - 200))
    assert.equal(group.style.cursor, '')
  })

  it('applies a default size in pixels once the browser has measured the group', async (t) => {
    let { act, container } = mount(
      t,
      <resizable.Context>
        <div mix={resizable.group()}>
          <div id="nav" mix={resizable.panel({ defaultSize: 240 })} />
          <div mix={resizable.handle()} />
          <div id="main" mix={resizable.panel()} />
        </div>
      </resizable.Context>,
    )
    await settle(act)

    assert.deepEqual(sizes(container), [24, 76])
    assert.equal(separators(container)[0]?.getAttribute('aria-valuenow'), '24')
  })

  it('refits pixel bounds when the group changes size', async (t) => {
    let { act, container } = mount(
      t,
      <resizable.Context>
        <div mix={resizable.group()}>
          <div id="nav" mix={resizable.panel({ minSize: 300 })} />
          <div mix={resizable.handle()} />
          <div id="main" mix={resizable.panel()} />
        </div>
      </resizable.Context>,
    )
    await settle(act)
    assert.deepEqual(sizes(container), [50, 50])

    let frameElement = container.firstElementChild as HTMLElement
    frameElement.style.width = '501px'
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    await settle(act)

    assert.deepEqual(sizes(container), [60, 40])
    assert.equal(separators(container)[0]?.getAttribute('aria-valuemin'), '60')
  })

  it('keeps the other panels when one comes or goes', async (t) => {
    function Editor(handle: Handle) {
      let preview = false
      return () => (
        <div>
          <button
            type="button"
            mix={on('click', () => {
              preview = !preview
              void handle.update()
            })}
          >
            Toggle preview
          </button>
          <resizable.Context>
            <div mix={resizable.group()}>
              <div id="files" mix={resizable.panel({ defaultSize: '20%' })} />
              <div mix={resizable.handle()} />
              <div id="code" mix={resizable.panel()} />
              {preview ? <div mix={resizable.handle()} /> : null}
              {preview ? <div id="preview" mix={resizable.panel({ defaultSize: '30%' })} /> : null}
            </div>
          </resizable.Context>
        </div>
      )
    }

    let { act, container } = mount(t, <Editor />)
    await settle(act)
    let toggle = container.querySelector('button') as HTMLButtonElement
    let [separator] = separators(container) as [HTMLElement]
    await act(() => key(separator, 'ArrowRight'))
    assert.deepEqual(sizes(container), [25, 75])

    await act(() => toggle.click())
    await settle(act)
    // The preview takes its 30%, and files and code share the rest as 25 to 75.
    assert.deepEqual(sizes(container), [17.5, 52.5, 30])
    assert.equal(separators(container).length, 2)

    await act(() => toggle.click())
    await settle(act)
    assert.deepEqual(sizes(container), [25, 75])
  })

  it('stops a drag when its handle goes away while the group stays', async (t) => {
    function Editor(handle: Handle) {
      let preview = true
      return () => (
        <div>
          <button
            type="button"
            mix={on('click', () => {
              preview = false
              void handle.update()
            })}
          >
            Close preview
          </button>
          <resizable.Context>
            <div mix={resizable.group()}>
              <div id="code" mix={resizable.panel()} />
              {preview ? <div mix={resizable.handle()} /> : null}
              {preview ? <div id="preview" mix={resizable.panel()} /> : null}
            </div>
          </resizable.Context>
        </div>
      )
    }

    let changes = 0
    let { act, container } = mount(
      t,
      <div mix={onResizableLayoutChange(() => void changes++)}>
        <Editor />
      </div>,
    )
    await settle(act)
    let [separator] = separators(container) as [HTMLElement]
    let x = separator.getBoundingClientRect().x

    await act(() => pointer(separator, 'pointerdown', x))
    await act(() => (container.querySelector('button') as HTMLButtonElement).click())
    await settle(act)
    await act(() => pointer(document, 'pointermove', x - 300))
    await act(() => pointer(document, 'pointerup', x - 300))

    assert.deepEqual(sizes(container), [100])
    assert.equal(changes, 0)
    assert.equal(container.querySelector('[data-slot="resizable-panel-group"]')?.hasAttribute('data-dragging'), false)
  })

  it("keeps the first layout's proportions when a panel joins before any handle has moved", async (t) => {
    function Editor(handle: Handle) {
      let preview = false
      return () => (
        <div>
          <button
            type="button"
            mix={on('click', () => {
              preview = !preview
              void handle.update()
            })}
          >
            Toggle preview
          </button>
          <resizable.Context>
            <div mix={resizable.group()}>
              <div id="files" mix={resizable.panel({ defaultSize: '20%' })} />
              <div mix={resizable.handle()} />
              <div id="code" mix={resizable.panel()} />
              {preview ? <div mix={resizable.handle()} /> : null}
              {preview ? <div id="preview" mix={resizable.panel({ defaultSize: '30%' })} /> : null}
            </div>
          </resizable.Context>
        </div>
      )
    }

    let { act, container } = mount(t, <Editor />)
    await settle(act)
    let toggle = container.querySelector('button') as HTMLButtonElement
    assert.deepEqual(sizes(container), [20, 80])

    await act(() => toggle.click())
    await settle(act)
    assert.deepEqual(sizes(container), [14, 56, 30])

    await act(() => toggle.click())
    await settle(act)
    assert.deepEqual(sizes(container), [20, 80])
  })

  it('keeps the current proportions through successive panel changes', async (t) => {
    function Editor(handle: Handle) {
      let files = true
      let preview = false
      let toggle = (name: string, change: () => void) => (
        <button
          type="button"
          mix={on('click', () => {
            change()
            void handle.update()
          })}
        >
          {name}
        </button>
      )
      return () => (
        <div>
          {toggle('Toggle files', () => (files = !files))}
          {toggle('Toggle preview', () => (preview = !preview))}
          <resizable.Context>
            <div mix={resizable.group()}>
              {files ? <div key="files" id="files" mix={resizable.panel({ defaultSize: '20%' })} /> : null}
              {files ? <div key="files-handle" mix={resizable.handle()} /> : null}
              <div key="code" id="code" mix={resizable.panel()} />
              {preview ? <div key="preview-handle" mix={resizable.handle()} /> : null}
              {preview ? <div key="preview" id="preview" mix={resizable.panel({ defaultSize: '30%' })} /> : null}
            </div>
          </resizable.Context>
        </div>
      )
    }

    let { act, container } = mount(t, <Editor />)
    await settle(act)
    let [files, preview] = [...container.querySelectorAll('button')] as [HTMLButtonElement, HTMLButtonElement]

    await act(() => preview.click())
    await settle(act)
    assert.deepEqual(sizes(container), [14, 56, 30])

    // The preview isn't new any more: code and preview share the files' 14% as 56 to 30.
    await act(() => files.click())
    await settle(act)
    assert.deepEqual(sizes(container), [65.1, 34.9])
  })

  it('stops listening once the group is removed in the middle of a drag', async (t) => {
    let observers = { observed: 0, disconnected: 0 }
    let Original = window.ResizeObserver
    window.ResizeObserver = class extends Original {
      observe(target: Element, options?: ResizeObserverOptions) {
        observers.observed++
        super.observe(target, options)
      }
      disconnect() {
        observers.disconnected++
        super.disconnect()
      }
    }
    t.after(() => {
      window.ResizeObserver = Original
    })

    let changes = 0
    let listener = () => void changes++
    document.addEventListener(ResizableLayoutChangeEvent.type, listener)
    t.after(() => document.removeEventListener(ResizableLayoutChangeEvent.type, listener))

    let { act, container, cleanup } = render(
      <div style={frame}>
        <Workspace />
      </div>,
    )
    await settle(act)
    let [separator] = separators(container) as [HTMLElement]
    let x = separator.getBoundingClientRect().x
    await act(() => pointer(separator, 'pointerdown', x))
    cleanup()

    pointer(document, 'pointermove', x + 100)
    pointer(document, 'pointerup', x + 100)
    assert.equal(changes, 0)
    assert.equal(observers.observed, 1)
    assert.equal(observers.disconnected, 1)
  })
})
