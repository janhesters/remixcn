import * as assert from 'remix/assert'
import { createMixin, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { controllable, createRegistry, defineChangeEvent, registerPart } from '#remixcn/lib/state.ts'
import type { ChangeEventOf, Controllable, Registry } from '#remixcn/lib/state.ts'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

function settle() {
  return new Promise((resolve) => setTimeout(resolve))
}

const PressChangeEvent = defineChangeEvent('remixcn-test:press-change', (pressed: boolean) => ({ pressed }))
type PressChangeEvent = ChangeEventOf<typeof PressChangeEvent>
const onPressChange = PressChangeEvent.on

interface PressProps {
  pressed?: boolean
  defaultPressed?: boolean
  children?: RemixNode
}

/** A Context that holds a pressed state its trigger parts share, as a widget built on state.ts would. */
function Press(handle: Handle<PressProps, { state: Controllable<boolean> }>) {
  let state = controllable({
    value: () => handle.props.pressed,
    defaultValue: handle.props.defaultPressed ?? false,
    change: (pressed) => new PressChangeEvent(pressed),
    update: () => void handle.update(),
  })
  handle.context.set({ state })
  return () => handle.props.children
}

const pressTrigger = createMixin<HTMLElement>((handle) => () => {
  let { state } = handle.context.get(Press)
  return (
    <handle.element
      aria-pressed={state.value ? 'true' : 'false'}
      mix={on('click', (event) => {
        state.set(!state.value, event.currentTarget)
      })}
    />
  )
})

function pressed(button: HTMLElement | null) {
  return button?.getAttribute('aria-pressed')
}

describe('controllable', () => {
  it('commits an uncontrolled change once, after one event', async (t) => {
    let events: boolean[] = []
    let { $, act } = mount(
      t,
      <div mix={onPressChange((event) => void events.push(event.pressed))}>
        <Press>
          <button type="button" mix={pressTrigger()}>
            Bold
          </button>
        </Press>
      </div>,
    )

    assert.equal(pressed($('button')), 'false')
    await act(() => $('button')!.click())
    assert.equal(pressed($('button')), 'true')
    assert.deepEqual(events, [true])

    await act(() => $('button')!.click())
    assert.equal(pressed($('button')), 'false')
    assert.deepEqual(events, [true, false])
  })

  it('starts from defaultValue and leaves later default changes alone', async (t) => {
    function App(handle: Handle) {
      let initial = true
      return () => (
        <div>
          <button
            type="button"
            id="default"
            mix={on('click', () => {
              initial = false
              void handle.update()
            })}
          >
            Change the default
          </button>
          <Press defaultPressed={initial}>
            <button type="button" id="trigger" mix={pressTrigger()}>
              Bold
            </button>
          </Press>
        </div>
      )
    }
    let { $, act } = mount(t, <App />)

    assert.equal(pressed($('#trigger')), 'true')
    await act(() => $('#default')!.click())
    assert.equal(pressed($('#trigger')), 'true')
  })

  it('leaves a controlled value to its caller, who commits it from the event', async (t) => {
    let events: boolean[] = []
    function App(handle: Handle<{ follow: boolean }>) {
      let value = false
      return () => (
        <div
          mix={onPressChange((event) => {
            events.push(event.pressed)
            if (!handle.props.follow) return
            value = event.pressed
            void handle.update()
          })}
        >
          <Press pressed={value}>
            <button type="button" mix={pressTrigger()}>
              Bold
            </button>
          </Press>
        </div>
      )
    }

    let ignoring = mount(t, <App follow={false} />)
    await ignoring.act(() => ignoring.$('button')!.click())
    assert.equal(pressed(ignoring.$('button')), 'false')
    await ignoring.act(() => ignoring.$('button')!.click())
    assert.equal(pressed(ignoring.$('button')), 'false')
    assert.deepEqual(events, [true, true])

    events = []
    let following = mount(t, <App follow />)
    await following.act(() => following.$('button')!.click())
    assert.equal(pressed(following.$('button')), 'true')
    assert.deepEqual(events, [true])
  })

  it('announces nothing when the caller changes a controlled value itself', async (t) => {
    let events: boolean[] = []
    function App(handle: Handle) {
      let value = false
      return () => (
        <div mix={onPressChange((event) => void events.push(event.pressed))}>
          <button
            type="button"
            id="external"
            mix={on('click', () => {
              value = !value
              void handle.update()
            })}
          >
            Toggle from outside
          </button>
          <Press pressed={value}>
            <button type="button" id="trigger" mix={pressTrigger()}>
              Bold
            </button>
          </Press>
        </div>
      )
    }
    let { $, act } = mount(t, <App />)

    await act(() => $('#external')!.click())
    assert.equal(pressed($('#trigger')), 'true')
    assert.deepEqual(events, [])
  })

  it('keeps the current value when a listener cancels, and says so', async (t) => {
    let results: boolean[] = []
    let state: Controllable<boolean> | undefined
    function Capture(handle: Handle) {
      state = handle.context.get(Press).state
      return () => null
    }
    let { $, act } = mount(
      t,
      <div mix={onPressChange((event) => event.preventDefault())}>
        <Press>
          <Capture />
          <button type="button" mix={pressTrigger()}>
            Bold
          </button>
        </Press>
      </div>,
    )

    await act(() => $('button')!.click())
    assert.equal(pressed($('button')), 'false')
    await act(() => void results.push(state!.set(true, $('button')!)))
    assert.deepEqual(results, [false])
    assert.equal(state!.value, false)
  })

  it('announces nothing for the current value', () => {
    let events = 0
    let updates = 0
    let state = controllable({
      value: () => undefined,
      defaultValue: 'a',
      change: (value: string) => new PressChangeEvent(value === 'b'),
      update: () => void updates++,
    })
    let target = document.createElement('button')
    target.addEventListener(PressChangeEvent.type, () => void events++)

    assert.equal(state.set('a', target), false)
    assert.equal(state.set('b', target), true)
    assert.equal(state.set('b', target), false)
    assert.deepEqual({ events, updates, value: state.value }, { events: 1, updates: 1, value: 'b' })
  })

  it('compares values with equal', () => {
    let events = 0
    let state = controllable<string[]>({
      value: () => undefined,
      defaultValue: ['a'],
      change: () => new PressChangeEvent(true),
      update() {},
      equal: (a, b) => a.length === b.length && a.every((value, index) => value === b[index]),
    })
    let target = document.createElement('div')
    target.addEventListener(PressChangeEvent.type, () => void events++)

    assert.equal(state.set(['a'], target), false)
    assert.equal(state.set(['a', 'b'], target), true)
    assert.equal(events, 1)
  })
})

describe('defineChangeEvent', () => {
  it('makes a bubbling, cancelable event with read-only detail fields', () => {
    let event = new PressChangeEvent(true)

    assert.equal(event.type, 'remixcn-test:press-change')
    assert.equal(PressChangeEvent.type, 'remixcn-test:press-change')
    assert.ok(event instanceof Event)
    assert.ok(event instanceof PressChangeEvent)
    assert.equal(event.bubbles, true)
    assert.equal(event.cancelable, true)
    assert.equal(event.pressed, true)
    assert.throws(() => {
      ;(event as { pressed: boolean }).pressed = false
    }, TypeError)
  })

  it("refuses a detail that would hide one of Event's own fields", () => {
    const Clash = defineChangeEvent('remixcn-test:clash', (type: string) => ({ type }) as never)
    assert.throws(() => new Clash('other'), TypeError)
  })

  it('bubbles through nested native elements to its on() mixin, in capture and bubble order', async (t) => {
    let seen: string[] = []
    let { $, act } = mount(
      t,
      <section
        id="outer"
        mix={[
          onPressChange((event) => void seen.push(`capture ${event.currentTarget.id}`), true),
          onPressChange((event) => void seen.push(`bubble ${event.currentTarget.id} ${event.pressed}`)),
        ]}
      >
        <Press>
          <fieldset id="middle" mix={onPressChange((event) => void seen.push(`bubble ${event.currentTarget.id}`))}>
            <label>
              <span>
                <button type="button" mix={pressTrigger()}>
                  Bold
                </button>
              </span>
            </label>
          </fieldset>
        </Press>
      </section>,
    )

    await act(() => $('button')!.click())
    assert.deepEqual(seen, ['capture outer', 'bubble middle', 'bubble outer true'])
  })

  it('lets a listener near the part cancel before an outer one commits it', async (t) => {
    let outer: boolean[] = []
    let { $, act } = mount(
      t,
      <div mix={onPressChange((event) => void outer.push(event.defaultPrevented))}>
        <Press>
          <p mix={onPressChange((event) => event.preventDefault())}>
            <button type="button" mix={pressTrigger()}>
              Bold
            </button>
          </p>
        </Press>
      </div>,
    )

    await act(() => $('button')!.click())
    assert.deepEqual(outer, [true])
    assert.equal(pressed($('button')), 'false')
  })
})

interface Part {
  value: string
  disabled?: boolean
}

/** A Context whose parts register through registerPart(), as a tab list's tabs would. */
function List(
  handle: Handle<{ name: string; registries: Map<string, Registry<Part>>; children?: RemixNode }, Registry<Part>>,
) {
  let registry = createRegistry<Part>({ signal: handle.signal })
  handle.props.registries.set(handle.props.name, registry)
  handle.context.set(registry)
  return () => handle.props.children
}

const listItem = createMixin<HTMLElement, [part: Part]>(
  (handle) => (part) => registerPart(handle.context.get(List), part),
)

function values(registry: Registry<Part> | undefined) {
  return registry?.entries().map(({ node, item }) => `${item.value}${item.disabled ? ' (disabled)' : ''} ${node.id}`)
}

describe('createRegistry and registerPart', () => {
  it('registers parts in document order as they mount, and removes them as they leave', async (t) => {
    let registries = new Map<string, Registry<Part>>()
    let changes = 0
    function App(handle: Handle) {
      let parts = ['b', 'c']
      return () => (
        <List name="list" registries={registries}>
          <button
            type="button"
            id="add"
            mix={on('click', () => {
              parts = ['a', ...parts]
              void handle.update()
            })}
          >
            Add
          </button>
          <button
            type="button"
            id="remove"
            mix={on('click', () => {
              parts = parts.filter((part) => part !== 'b')
              void handle.update()
            })}
          >
            Remove
          </button>
          {parts.map((value) => (
            <div key={value} id={`part-${value}`} mix={listItem({ value })} />
          ))}
        </List>
      )
    }
    let { $, act } = mount(t, <App />)
    await settle()
    registries.get('list')!.subscribe(() => void changes++)

    assert.deepEqual(values(registries.get('list')), ['b part-b', 'c part-c'])

    await act(() => $('#add')!.click())
    await settle()
    assert.deepEqual(values(registries.get('list')), ['a part-a', 'b part-b', 'c part-c'])

    await act(() => $('#remove')!.click())
    await settle()
    assert.deepEqual(values(registries.get('list')), ['a part-a', 'c part-c'])
    assert.equal(changes, 2)
  })

  it('replaces a part’s item, and its host, without a change for an equal item', async (t) => {
    let registries = new Map<string, Registry<Part>>()
    let changes = 0
    function App(handle: Handle) {
      let disabled = false
      let tag: 'button' | 'a' = 'button'
      let renders = 0
      return () => {
        renders++
        return (
          <List name="list" registries={registries}>
            <button
              type="button"
              id="disable"
              mix={on('click', () => {
                disabled = true
                void handle.update()
              })}
            >
              Disable
            </button>
            <button type="button" id="rerender" mix={on('click', () => void handle.update())}>
              Render {renders}
            </button>
            <button
              type="button"
              id="swap"
              mix={on('click', () => {
                tag = 'a'
                void handle.update()
              })}
            >
              Swap
            </button>
            {tag === 'button' ? (
              <button type="button" id="button" mix={listItem({ value: 'one', disabled })} />
            ) : (
              <a id="a" mix={listItem({ value: 'one', disabled })} />
            )}
          </List>
        )
      }
    }
    let { $, act } = mount(t, <App />)
    await settle()
    let registry = registries.get('list')!
    registry.subscribe(() => void changes++)
    let first = $('#button')!

    await act(() => $('#rerender')!.click())
    await settle()
    assert.equal(changes, 0)

    await act(() => $('#disable')!.click())
    await settle()
    assert.deepEqual(values(registry), ['one (disabled) button'])
    assert.equal(changes, 1)

    await act(() => $('#swap')!.click())
    await settle()
    assert.deepEqual(values(registry), ['one (disabled) a'])
    assert.equal(registry.get(first), undefined)
  })

  it('removes a part when its mixin leaves a host that stays', async (t) => {
    let registries = new Map<string, Registry<Part>>()
    function App(handle: Handle) {
      let joined = true
      return () => (
        <List name="list" registries={registries}>
          <button
            type="button"
            id="leave"
            mix={[
              joined && listItem({ value: 'one' }),
              on('click', () => {
                joined = false
                void handle.update()
              }),
            ]}
          >
            Leave
          </button>
        </List>
      )
    }
    let { $, act } = mount(t, <App />)
    await settle()
    assert.deepEqual(values(registries.get('list')), ['one leave'])

    await act(() => $('#leave')!.click())
    await settle()
    assert.deepEqual(values(registries.get('list')), [])
  })

  it('forgets every part and listener once its Context unmounts', async (t) => {
    let registries = new Map<string, Registry<Part>>()
    let changes = 0
    function App(handle: Handle) {
      let shown = true
      return () => (
        <div>
          <button
            type="button"
            id="hide"
            mix={on('click', () => {
              shown = false
              void handle.update()
            })}
          >
            Hide
          </button>
          {shown && (
            <List name="list" registries={registries}>
              <div id="part" mix={listItem({ value: 'one' })} />
            </List>
          )}
        </div>
      )
    }
    let { $, act } = mount(t, <App />)
    await settle()
    let registry = registries.get('list')!
    registry.subscribe(() => void changes++)
    let part = $('#part')!

    await act(() => $('#hide')!.click())
    await settle()
    assert.deepEqual(values(registry), [])
    registry.set(part, { value: 'late' })
    assert.deepEqual(values(registry), [])
    assert.equal(changes, 0)
  })

  it('keeps the parts of nested Contexts apart', async (t) => {
    let registries = new Map<string, Registry<Part>>()
    mount(
      t,
      <List name="outer" registries={registries}>
        <div id="outer-1" mix={listItem({ value: 'outer 1' })}>
          <List name="inner" registries={registries}>
            <div id="inner-1" mix={listItem({ value: 'inner 1' })} />
            <div id="inner-2" mix={listItem({ value: 'inner 2' })} />
          </List>
        </div>
        <div id="outer-2" mix={listItem({ value: 'outer 2' })} />
      </List>,
    )
    await settle()

    assert.deepEqual(values(registries.get('outer')), ['outer 1 outer-1', 'outer 2 outer-2'])
    assert.deepEqual(values(registries.get('inner')), ['inner 1 inner-1', 'inner 2 inner-2'])
  })

  it('stops calling a listener once its signal aborts', () => {
    let registry = createRegistry<Part>()
    let controller = new AbortController()
    let calls = 0
    registry.subscribe(() => void calls++, controller.signal)
    let node = document.createElement('div')

    registry.set(node, { value: 'one' })
    controller.abort()
    registry.set(node, { value: 'two' })
    registry.delete(node)
    assert.equal(calls, 1)
  })
})
