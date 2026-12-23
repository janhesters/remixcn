import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'

import { onToggleGroupChange, toggleGroup, ToggleGroupChangeEvent } from './toggle-group.tsx'
import type { ToggleGroupContextProps } from './toggle-group.tsx'

function pressedValues(container: ParentNode) {
  return [...container.querySelectorAll('[data-slot="toggle-group-item"]')]
    .filter((item) => item.getAttribute('aria-pressed') === 'true')
    .map((item) => item.getAttribute('value'))
}

function tabStops(container: ParentNode) {
  return [...container.querySelectorAll('button')]
    .filter((button) => button.tabIndex === 0)
    .map((button) => button.value)
}

function press(key: string) {
  let target = document.activeElement as HTMLElement
  target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
}

function focused() {
  return (document.activeElement as HTMLButtonElement | null)?.value
}

// theme.css's rule, so a hidden item stays hidden over its own display.
const hiddenRule = '[hidden] { display: none !important }'

// The group watches its items for changes that don't render it, and syncs in a later task.
function settle() {
  return new Promise((resolve) => setTimeout(resolve, 0))
}

/** A group as a caller writes one: the Context, its root and the items inside. */
function Group(handle: Handle<Omit<ToggleGroupContextProps, 'children'> & { label: string; children?: RemixNode }>) {
  return () => {
    let { label, children, ...props } = handle.props
    return (
      <toggleGroup.Context {...props}>
        <div aria-label={label} mix={toggleGroup.root()}>
          {children}
        </div>
      </toggleGroup.Context>
    )
  }
}

function Item(handle: Handle<{ value: string; hidden?: boolean; style?: string; disabled?: boolean }>) {
  return () => {
    let { value, ...props } = handle.props
    return <button {...props} mix={toggleGroup.item({ value })} />
  }
}

interface ItemSpec {
  value: string
  hidden?: boolean
}

/** Items that a component below the group renders and updates on its own. */
function OwnItems(handle: Handle<{ items: ItemSpec[]; control: { set?: (items: ItemSpec[]) => void } }>) {
  let items = handle.props.items
  handle.props.control.set = (next) => {
    items = next
    void handle.update()
  }

  return () => (
    <>
      {items.map((item) => (
        <Item key={item.value} value={item.value} hidden={item.hidden} />
      ))}
    </>
  )
}

function Alignment(handle: Handle<Omit<ToggleGroupContextProps, 'children'> & { disabledItem?: string }>) {
  return () => {
    let { disabledItem, ...props } = handle.props
    return (
      <Group label="Alignment" {...props}>
        {['left', 'center', 'right', 'justify'].map((value) => (
          <button key={value} aria-label={value} disabled={value === disabledItem} mix={toggleGroup.item({ value })} />
        ))}
      </Group>
    )
  }
}

describe('toggleGroup in the browser', () => {
  it('presses one item at a time by default, and lets the pressed item be released', async (t) => {
    let changes: string[][] = []
    let { $, act, container, cleanup } = render(
      <div mix={onToggleGroupChange((event) => void changes.push(event.value))}>
        <Alignment />
      </div>,
    )
    t.after(cleanup)
    let item = (value: string) => $(`[value="${value}"]`) as HTMLButtonElement

    await act(() => item('left').click())
    await act(() => item('right').click())
    assert.deepEqual(pressedValues(container), ['right'])

    await act(() => item('right').click())
    assert.deepEqual(pressedValues(container), [])
    assert.deepEqual(changes, [['left'], ['right'], []])
  })

  it('presses several items in multiple mode', async (t) => {
    let { $, act, container, cleanup } = render(<Alignment type="multiple" defaultValue={['center']} />)
    t.after(cleanup)
    let item = (value: string) => $(`[value="${value}"]`) as HTMLButtonElement

    await act(() => item('left').click())
    await act(() => item('justify').click())
    await act(() => item('center').click())

    assert.deepEqual(pressedValues(container), ['left', 'justify'])
  })

  it("starts from the server's pressed items and presses others once it hydrates", async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button aria-label="Italic" mix={toggleGroup.item({ value: 'italic' })} />,
      {
        server: true,
        within: (element) => (
          <toggleGroup.Context type="multiple" defaultValue={['bold']}>
            <div aria-label="Text style" mix={toggleGroup.root()}>
              <button aria-label="Bold" mix={toggleGroup.item({ value: 'bold' })} />
              {element}
            </div>
          </toggleGroup.Context>
        ),
      },
    )
    let group = mount.element.parentElement as HTMLElement

    assert.deepEqual(pressedValues(group), ['bold'])

    await mount.act(() => mount.element.click())
    assert.deepEqual(pressedValues(group), ['bold', 'italic'])
  })

  it('keeps its value when a listener cancels the change, or a click handler earlier in mix cancels the press', async (t) => {
    let { $, act, container, cleanup } = render(
      <div mix={onToggleGroupChange((event) => event.preventDefault())}>
        <Alignment defaultValue={['left']} />
      </div>,
    )
    t.after(cleanup)
    let guarded = render(
      <Group label="Guarded">
        <button value="a" mix={[on('click', (event) => event.preventDefault()), toggleGroup.item({ value: 'a' })]} />
      </Group>,
    )
    t.after(guarded.cleanup)

    await act(() => ($('[value="right"]') as HTMLButtonElement).click())
    await guarded.act(() => (guarded.$('button') as HTMLButtonElement).click())

    assert.deepEqual(pressedValues(container), ['left'])
    assert.deepEqual(pressedValues(guarded.container), [])
  })

  it('announces the change from the pressed item, so a listener knows which one it was', async (t) => {
    let targets: string[] = []
    let { $, act, cleanup } = render(
      <div mix={onToggleGroupChange((event) => void targets.push((event.target as HTMLButtonElement).value))}>
        <Alignment />
      </div>,
    )
    t.after(cleanup)

    await act(() => ($('[value="center"]') as HTMLButtonElement).click())

    assert.deepEqual(targets, ['center'])
  })

  it('follows a controlled value, and an owner that keeps it updates from change events', async (t) => {
    function Filter(handle: Handle) {
      let value = ['all']
      return () => (
        <toggleGroup.Context value={value}>
          <div
            aria-label="Filter"
            mix={[
              toggleGroup.root(),
              onToggleGroupChange((event) => {
                value = event.value.length > 0 ? event.value : ['all']
                void handle.update()
              }),
            ]}
          >
            <button mix={toggleGroup.item({ value: 'all' })}>All</button>
            <button mix={toggleGroup.item({ value: 'active' })}>Active</button>
          </div>
        </toggleGroup.Context>
      )
    }
    let { $, act, container, cleanup } = render(<Filter />)
    t.after(cleanup)
    let item = (value: string) => $(`[value="${value}"]`) as HTMLButtonElement

    await act(() => item('active').click())
    assert.deepEqual(pressedValues(container), ['active'])

    await act(() => item('active').click())
    assert.deepEqual(pressedValues(container), ['all'])
  })

  it('updates its root and items when the Context changes, without a new setup', async (t) => {
    let { root, container, cleanup } = render(<Alignment value={['left']} />)
    t.after(cleanup)
    let first = container.querySelector('button')

    root.render(<Alignment value={['center', 'right']} type="multiple" variant="outline" size="lg" disabled />)
    root.flush()

    let items = [...container.querySelectorAll('button')]
    assert.equal(items[0], first)
    assert.deepEqual(pressedValues(container), ['center', 'right'])
    assert.ok(items.every((item) => item.disabled && item.dataset.variant === 'outline' && item.dataset.size === 'lg'))
    assert.equal((container.querySelector('[role="group"]') as HTMLElement).dataset.multiple, '')
  })

  it('ignores clicks while disabled or aria-disabled, and never submits a surrounding form', async (t) => {
    let submits = 0
    let { $, $$, act, cleanup } = render(
      <form
        mix={on('submit', (event) => {
          event.preventDefault()
          submits++
        })}
      >
        <Alignment disabled />
        <Alignment />
        <Group label="Marked">
          <button aria-disabled="true" mix={toggleGroup.item({ value: 'left' })} />
        </Group>
      </form>,
    )
    t.after(cleanup)
    let [disabled, enabled, marked] = [...$$('[role="group"]')]

    await act(() => {
      ;(disabled.querySelector('[value="left"]') as HTMLButtonElement).click()
      ;(enabled.querySelector('[value="left"]') as HTMLButtonElement).click()
      ;(marked.querySelector('[value="left"]') as HTMLButtonElement).click()
    })

    assert.deepEqual(
      [pressedValues(disabled), pressedValues(enabled), pressedValues(marked), submits],
      [[], ['left'], [], 0],
    )
    assert.deepEqual([...new FormData($('form') as HTMLFormElement)], [])
  })

  it('stops handling presses once an item leaves, or its mixin leaves a button that stays', async (t) => {
    let changes = 0
    let mount = await mountMixins<HTMLButtonElement>(t, <button mix={toggleGroup.item({ value: 'a' })} />, {
      within: (element) => <Group label="Letters">{element}</Group>,
    })
    let button = mount.element
    button.addEventListener(ToggleGroupChangeEvent.type, () => changes++)

    await mount.update({ element: <button value="a" /> })
    await mount.act(() => button.click())

    assert.equal(changes, 0)
    assert.equal(button.hasAttribute('aria-pressed'), false)
  })

  it('gives the group one tab stop: the first pressed item, or else the first enabled one', async (t) => {
    let pressed = render(<Alignment defaultValue={['right']} />)
    t.after(pressed.cleanup)
    let none = render(<Alignment disabledItem="left" />)
    t.after(none.cleanup)

    assert.deepEqual(tabStops(pressed.container), ['right'])
    assert.deepEqual(tabStops(none.container), ['center'])
  })

  it('moves focus with the arrow keys, skips disabled items and wraps around', async (t) => {
    let { $, container, cleanup } = render(<Alignment disabledItem="right" />)
    t.after(cleanup)
    ;($('[value="left"]') as HTMLButtonElement).focus()

    press('ArrowRight')
    assert.equal(focused(), 'center')
    press('ArrowRight')
    assert.equal(focused(), 'justify')
    press('ArrowRight')
    assert.equal(focused(), 'left')
    press('ArrowLeft')
    assert.equal(focused(), 'justify')
    press('ArrowDown')
    assert.equal(focused(), 'justify')

    assert.deepEqual(tabStops(container), ['justify'])
  })

  it('jumps to the ends with Home and End, and stops there without wrapping when asked', async (t) => {
    let { $, cleanup } = render(<Alignment loopFocus={false} />)
    t.after(cleanup)
    ;($('[value="center"]') as HTMLButtonElement).focus()

    press('End')
    assert.equal(focused(), 'justify')
    press('ArrowRight')
    assert.equal(focused(), 'justify')
    press('Home')
    assert.equal(focused(), 'left')
    press('ArrowLeft')
    assert.equal(focused(), 'left')
  })

  it('mirrors the arrow keys in right-to-left text, and takes all four in a column', async (t) => {
    let rtl = render(
      <div dir="rtl">
        <Alignment />
      </div>,
    )
    t.after(rtl.cleanup)
    ;(rtl.$('[value="left"]') as HTMLButtonElement).focus()
    press('ArrowLeft')
    assert.equal(focused(), 'center')

    let vertical = render(<Alignment orientation="vertical" />)
    t.after(vertical.cleanup)
    ;(vertical.$('[value="left"]') as HTMLButtonElement).focus()
    press('ArrowRight')
    assert.equal(focused(), 'center')
    press('ArrowLeft')
    assert.equal(focused(), 'left')
    press('ArrowDown')
    assert.equal(focused(), 'center')
    press('ArrowUp')
    assert.equal(focused(), 'left')
  })

  it("keeps up and down for the page in a row, and doesn't move focus with them", async (t) => {
    let { $, cleanup } = render(<Alignment />)
    t.after(cleanup)
    ;($('[value="left"]') as HTMLButtonElement).focus()
    for (let key of ['ArrowDown', 'ArrowUp']) {
      let event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })
      document.activeElement!.dispatchEvent(event)
      assert.equal(event.defaultPrevented, false, key)
      assert.equal(focused(), 'left', key)
    }
  })

  // The item's own rule used to come last, so the Custom example's 64px items drew 40px tall (#1498).
  it("lets a caller's css() win over an item's look in every variant and size", async (t) => {
    let square = css({ width: '64px', height: '64px', paddingInline: '4px', borderRadius: '14px' })
    for (let variant of ['default', 'outline'] as const) {
      for (let size of ['sm', 'default', 'lg'] as const) {
        let { element, unmount } = await mountMixins<HTMLButtonElement>(
          t,
          <button mix={[toggleGroup.item({ value: 'bold' }), square]}>Bold</button>,
          {
            within: (item) => (
              <toggleGroup.Context variant={variant} size={size}>
                <div mix={toggleGroup.root()}>{item}</div>
              </toggleGroup.Context>
            ),
          },
        )
        let { width, height, paddingInlineStart, borderTopLeftRadius } = getComputedStyle(element)
        assert.deepEqual(
          [width, height, paddingInlineStart, borderTopLeftRadius],
          ['64px', '64px', '4px', '14px'],
          `${variant} ${size}`,
        )
        await unmount()
      }
    }
  })

  it('keeps one tab stop as items come and go', async (t) => {
    function Growing(handle: Handle<{ count: number }>) {
      return () => (
        <Group label="Pages">
          {Array.from({ length: handle.props.count }, (_, index) => (
            <Item key={index} value={String(index + 1)} />
          ))}
        </Group>
      )
    }
    let { root, container, cleanup } = render(<Growing count={2} />)
    t.after(cleanup)
    ;(container.querySelector('[value="2"]') as HTMLButtonElement).focus()

    root.render(<Growing count={4} />)
    root.flush()
    assert.deepEqual(tabStops(container), ['2'])

    root.render(<Growing count={1} />)
    root.flush()
    assert.deepEqual(tabStops(container), ['1'])
  })

  it('keeps one tab stop when a component below the group adds or removes items', async (t) => {
    let control: { set?: (items: ItemSpec[]) => void } = {}
    let { act, container, cleanup } = render(
      <Group label="Pages">
        <OwnItems items={[{ value: 'a' }, { value: 'b' }]} control={control} />
      </Group>,
    )
    t.after(cleanup)
    assert.deepEqual(tabStops(container), ['a'])

    await act(async () => {
      control.set?.([{ value: 'b' }])
      await settle()
    })
    assert.deepEqual(tabStops(container), ['b'])

    await act(async () => {
      control.set?.([{ value: 'a' }, { value: 'b' }, { value: 'c' }])
      await settle()
    })
    assert.deepEqual(tabStops(container), ['b'])
  })

  it('skips hidden items for the tab stop and the arrow keys', async (t) => {
    let { $, cleanup } = render(
      <div>
        <style>{hiddenRule}</style>
        <Group label="Hidden first">
          <Item value="a" style="display: none" />
          <Item value="b" />
        </Group>
        <Group label="Hidden middle">
          <Item value="c" />
          <Item value="d" style="display: none" />
          <Item value="e" hidden />
          <Item value="f" style="visibility: hidden" />
          <Item value="g" />
        </Group>
      </div>,
    )
    t.after(cleanup)

    assert.deepEqual(tabStops($('[aria-label="Hidden first"]') as HTMLElement), ['b'])

    ;($('[value="c"]') as HTMLButtonElement).focus()
    press('ArrowRight')
    assert.equal(focused(), 'g')
    press('ArrowRight')
    assert.equal(focused(), 'c')
    press('End')
    assert.equal(focused(), 'g')
  })

  it('moves the tab stop off an item that a component below the group hides', async (t) => {
    let control: { set?: (items: ItemSpec[]) => void } = {}
    let { act, container, cleanup } = render(
      <div>
        <style>{hiddenRule}</style>
        <Group label="Views">
          <OwnItems items={[{ value: 'grid' }, { value: 'list' }]} control={control} />
        </Group>
      </div>,
    )
    t.after(cleanup)

    await act(async () => {
      control.set?.([{ value: 'grid', hidden: true }, { value: 'list' }])
      await settle()
    })

    assert.deepEqual(tabStops(container), ['list'])
  })

  it('moves the tab stop off an item that a style sheet outside the group hides, before Tab moves focus', async (t) => {
    let { $, container, cleanup } = render(
      <div>
        <style>{'.no-grid [value="grid"] { visibility: hidden } .no-list [value="list"] { display: none }'}</style>
        <Group label="Views">
          <Item value="grid" />
          <Item value="list" />
          <Item value="table" />
        </Group>
      </div>,
    )
    t.after(cleanup)
    let wrapper = $('div') as HTMLElement
    let pressTab = () => document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }))
    assert.deepEqual(tabStops(container), ['grid'])

    // A class on an ancestor changes nothing inside the group, and visibility
    // changes no size, so the group checks its items when Tab is pressed.
    wrapper.classList.add('no-grid')
    pressTab()
    assert.deepEqual(tabStops(container), ['list'])

    wrapper.classList.add('no-list')
    pressTab()
    assert.deepEqual(tabStops(container), ['table'])
  })

  it('leaves nested groups to themselves, each with its own Context', async (t) => {
    let { $, act, cleanup } = render(
      <Group label="Outer">
        <Item value="a" />
        <Group label="Inner">
          <Item value="b" />
          <Item value="c" />
        </Group>
        <Item value="d" />
      </Group>,
    )
    t.after(cleanup)
    ;($('[value="a"]') as HTMLButtonElement).focus()

    press('ArrowRight')
    assert.equal(focused(), 'd')

    await act(() => {
      ;($('[value="a"]') as HTMLButtonElement).click()
      ;($('[value="b"]') as HTMLButtonElement).click()
    })
    assert.deepEqual(pressedValues($('[aria-label="Outer"]') as HTMLElement), ['a', 'b'])
    assert.deepEqual(pressedValues($('[aria-label="Inner"]') as HTMLElement), ['b'])
  })

  it('exposes its change event class for listeners that check the type', () => {
    let event = new ToggleGroupChangeEvent(['bold'])

    assert.deepEqual(
      [event.type, event.value, event.bubbles, event.cancelable],
      ['remixcn:toggle-group-change', ['bold'], true, true],
    )
  })
})
