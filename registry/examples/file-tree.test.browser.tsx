import * as assert from 'remix/assert'
import type { RemixNode } from 'remix/component'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'

import {
  FileTreeExpandedChangeEvent,
  FileTreeItems,
  FileTreeSelectEvent,
  fileTree,
  onFileTreeExpandedChange,
  onFileTreeSelect,
} from './file-tree.tsx'
import type { FileTreeContextProps, FileTreeNode } from './file-tree.tsx'

// Browser tests run without theme.css. Without --duration-normal a group
// opens and closes in 0s, as with reduced motion.

const nodes: FileTreeNode[] = [
  {
    type: 'folder',
    name: 'app',
    path: 'app',
    children: [
      {
        type: 'folder',
        name: 'routes',
        path: 'app/routes',
        children: [{ type: 'file', name: 'home.tsx', path: 'app/routes/home.tsx' }],
      },
      { type: 'file', name: 'page.tsx', path: 'app/page.tsx' },
    ],
  },
  { type: 'file', name: 'README.md', path: 'README.md' },
]

type Props = Omit<FileTreeContextProps, 'children'>

/** A tree from data, as FileTreeItems renders it, in the tree you render. */
function tree(props: Props = {}, items: FileTreeNode[] = nodes, dir?: 'rtl') {
  return (
    <fileTree.Context id="files" {...props}>
      <ul aria-label="Changed files" dir={dir} mix={fileTree.root()}>
        <FileTreeItems nodes={items} />
      </ul>
    </fileTree.Context>
  )
}

/** Puts a part in a tree's root, for the roles of a single item. */
function inTree(props: Props = {}) {
  return (element: RemixNode) => (
    <fileTree.Context id="plain" {...props}>
      <ul aria-label="Files" mix={fileTree.root()}>
        {element}
      </ul>
    </fileTree.Context>
  )
}

function press(target: Element, key: string) {
  let event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })
  target.dispatchEvent(event)
  return event
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(resolve))
}

/** Lets a group's motion end, then the render that hides it. */
async function settle(act: (fn: () => unknown) => Promise<void>) {
  for (let i = 0; i < 3; i++) await act(() => nextFrame())
}

function focusedPath() {
  return (document.activeElement as HTMLElement | null)?.dataset.path
}

function item(root: HTMLElement, path: string) {
  let found = [...root.querySelectorAll<HTMLElement>('[role="treeitem"]')].find((node) => node.dataset.path === path)
  if (!found) throw new Error(`No item ${path}`)
  return found
}

function row(root: HTMLElement, path: string) {
  return item(root, path).querySelector<HTMLElement>(':scope > [data-slot="file-tree-row"]')!
}

describe('fileTree.file() on a plain li', () => {
  it('makes it a treeitem, and announces each press on its row and each Enter as a select event', async (t) => {
    let seen: string[] = []
    let mount = await mountMixins(
      t,
      <li mix={[fileTree.file({ path: 'a.ts' }), onFileTreeSelect((event) => void seen.push(event.path))]}>
        <span mix={fileTree.row()}>a.ts</span>
        <span mix={fileTree.actions()}>
          <button type="button">Diff</button>
        </span>
      </li>,
      { within: inTree() },
    )
    let li = mount.element
    assert.equal(li.getAttribute('role'), 'treeitem')
    assert.equal(li.id, 'plain-a.ts')
    assert.equal(li.getAttribute('aria-selected'), 'false')
    assert.equal(li.querySelector('[data-slot="file-tree-actions"]')!.getAttribute('role'), 'group')

    await mount.act(() => li.querySelector('button')!.click())
    assert.deepEqual(seen, [], 'an action beside the row selects nothing')

    await mount.act(() => li.querySelector<HTMLElement>('[data-slot="file-tree-row"]')!.click())
    assert.deepEqual(seen, ['a.ts'])
    assert.equal(li.getAttribute('aria-selected'), 'true')

    await mount.act(() => li.querySelector<HTMLElement>('[data-slot="file-tree-row"]')!.click())
    await mount.act(() => void press(li, 'Enter'))
    assert.deepEqual(seen, ['a.ts', 'a.ts', 'a.ts'], 'the selected file announces again, so it can open again')
    assert.equal(li.getAttribute('aria-selected'), 'true')

    await mount.act(() => void press(li.querySelector('button')!, 'Enter'))
    assert.equal(seen.length, 3, "Enter on an action is the action's own")
  })

  it('takes a press on a plain li without a row, and shows its focus ring', async (t) => {
    let seen: string[] = []
    let mount = await mountMixins(
      t,
      <li mix={[fileTree.file({ path: 'root.tsx' }), onFileTreeSelect((event) => void seen.push(event.path))]}>
        root.tsx
      </li>,
      { within: inTree() },
    )
    let li = mount.element
    await mount.act(() => li.click())
    assert.deepEqual(seen, ['root.tsx'])
    assert.equal(li.getAttribute('aria-selected'), 'true')

    li.focus()
    assert.ok(li.matches(':focus-visible'))
    assert.notEqual(getComputedStyle(li).outlineStyle, 'none', "the item draws the browser's or the theme's ring")
  })

  it('keeps the selection when a listener cancels the event, and follows a new path', async (t) => {
    let veto = onFileTreeSelect((event) => event.preventDefault())
    let file = (path: string) => (
      <li mix={[fileTree.file({ path }), veto]}>
        <span mix={fileTree.row()}>{path}</span>
      </li>
    )
    let mount = await mountMixins(t, file('a.ts'), { within: inTree({ defaultSelected: 'b.ts' }) })
    await mount.act(() => mount.element.querySelector<HTMLElement>('[data-slot="file-tree-row"]')!.click())
    assert.equal(mount.element.getAttribute('aria-selected'), 'false')

    await mount.update({ element: file('b.ts') })
    assert.equal(mount.element.id, 'plain-b.ts')
    assert.equal(mount.element.getAttribute('aria-selected'), 'true')
  })
})

describe('fileTree.folder() and fileTree.group() on plain elements', () => {
  it('open and close a plain li folder by a press on its own text, and leave presses in its group to its items', async (t) => {
    let mount = await mountMixins(
      t,
      <li mix={fileTree.folder({ path: 'app' })}>
        app
        <ul mix={fileTree.group({ path: 'app' })}>
          <li mix={fileTree.file({ path: 'app/root.tsx' })}>root.tsx</li>
        </ul>
      </li>,
      { within: inTree({ defaultExpanded: ['app'] }) },
    )
    let folder = mount.element
    let group = folder.querySelector<HTMLElement>('[role="group"]')!
    let file = item(folder, 'app/root.tsx')

    await mount.act(() => group.click())
    assert.equal(folder.getAttribute('aria-expanded'), 'true', "a press on the group's indent changes nothing")

    await mount.act(() => file.click())
    assert.equal(file.getAttribute('aria-selected'), 'true')
    assert.equal(folder.getAttribute('aria-expanded'), 'true', 'a press on a file inside leaves the folder open')

    folder.focus()
    assert.ok(folder.matches(':focus-visible'))
    assert.notEqual(getComputedStyle(folder).outlineStyle, 'none', 'a folder without a row draws its own ring')

    await mount.act(() => folder.click())
    await settle(mount.act)
    assert.equal(folder.getAttribute('aria-expanded'), 'false')
    assert.equal(group.hidden, true)
  })

  it('open and close the group from the row, with the folder, its path and the open paths on the event', async (t) => {
    let seen: string[] = []
    let mount = await mountMixins(
      t,
      <li
        mix={[
          fileTree.folder({ path: 'src' }),
          onFileTreeExpandedChange((event) => void seen.push(`${event.path} ${event.open} [${event.expanded}]`)),
        ]}
      >
        <span mix={fileTree.row()}>src</span>
        <ul mix={fileTree.group({ path: 'src' })}>
          <li mix={fileTree.file({ path: 'src/a.ts' })}>
            <span mix={fileTree.row()}>a.ts</span>
          </li>
        </ul>
      </li>,
      { within: inTree({ defaultExpanded: ['lib'] }) },
    )
    let folder = mount.element
    let group = folder.querySelector<HTMLElement>('[role="group"]')!
    assert.equal(folder.getAttribute('aria-expanded'), 'false')
    assert.equal(group.id, 'plain-src-group')
    assert.equal(group.hidden, true)

    folder.focus()
    assert.ok(folder.matches(':focus-visible'))
    assert.equal(getComputedStyle(folder).outlineStyle, 'none', 'the row draws the ring, not the whole branch')

    await mount.act(() => folder.querySelector<HTMLElement>('[data-slot="file-tree-row"]')!.click())
    await settle(mount.act)
    assert.deepEqual(seen, ['src true [lib,src]'])
    assert.equal(folder.getAttribute('aria-expanded'), 'true')
    assert.equal(group.hidden, false)

    // A press inside the group, on its indent, is no press on the folder's row.
    await mount.act(() => group.click())
    assert.equal(folder.getAttribute('aria-expanded'), 'true')

    await mount.act(() => folder.querySelector<HTMLElement>('[data-slot="file-tree-row"]')!.click())
    await settle(mount.act)
    assert.deepEqual(seen, ['src true [lib,src]', 'src false [lib]'])
    assert.equal(group.hidden, true)
  })

  it('stays closed when a listener cancels, and leaves the open folders to an owner that keeps them', async (t) => {
    let veto = true
    let element = (
      <li
        mix={[
          fileTree.folder({ path: 'src' }),
          onFileTreeExpandedChange((event) => {
            if (veto) event.preventDefault()
          }),
        ]}
      >
        <span mix={fileTree.row()}>src</span>
        <ul mix={fileTree.group({ path: 'src' })} />
      </li>
    )
    let mount = await mountMixins(t, element, { within: inTree({ expanded: [] }) })
    let rowOf = () => mount.element.querySelector<HTMLElement>('[data-slot="file-tree-row"]')!

    await mount.act(() => rowOf().click())
    assert.equal(mount.element.getAttribute('aria-expanded'), 'false')

    veto = false
    await mount.act(() => rowOf().click())
    assert.equal(mount.element.getAttribute('aria-expanded'), 'false', 'the owner passed no new paths')

    await mount.update({ within: inTree({ expanded: ['src'] }) })
    assert.equal(mount.element.getAttribute('aria-expanded'), 'true')
  })
})

describe('fileTree.root() on a plain ul', () => {
  it('is one tab stop on the selected file, and moves between visible items with the arrows, Home, End and typing', async (t) => {
    let mount = await mountMixins(t, <div>{tree({ defaultExpanded: ['app'], defaultSelected: 'app/page.tsx' })}</div>)
    let root = mount.element.querySelector<HTMLElement>('[role="tree"]')!
    assert.deepEqual(
      [...root.querySelectorAll<HTMLElement>('[role="treeitem"]')].map(
        (node) => `${node.dataset.path} ${node.tabIndex}`,
      ),
      ['app -1', 'app/routes -1', 'app/routes/home.tsx -1', 'app/page.tsx 0', 'README.md -1'],
    )

    item(root, 'app/page.tsx').focus()
    press(document.activeElement!, 'ArrowUp')
    assert.equal(focusedPath(), 'app/routes')
    press(document.activeElement!, 'ArrowDown')
    press(document.activeElement!, 'ArrowDown')
    assert.equal(focusedPath(), 'README.md', 'skips the closed folder home.tsx is in')
    press(document.activeElement!, 'Home')
    assert.equal(focusedPath(), 'app')
    press(document.activeElement!, 'End')
    assert.equal(focusedPath(), 'README.md')
    press(document.activeElement!, 'p')
    assert.equal(focusedPath(), 'app/page.tsx')
    await new Promise((resolve) => setTimeout(resolve, 600))
    for (let key of 'ro') press(document.activeElement!, key)
    assert.equal(focusedPath(), 'app/routes', 'matches the name, not the text of the folder it holds')
  })

  it('opens, enters, closes and leaves folders with Right and Left', async (t) => {
    let mount = await mountMixins(t, <div>{tree({ defaultExpanded: ['app'] })}</div>)
    let root = mount.element.querySelector<HTMLElement>('[role="tree"]')!
    let routes = item(root, 'app/routes')

    routes.focus()
    await mount.act(() => press(routes, 'ArrowRight'))
    await settle(mount.act)
    assert.equal(routes.getAttribute('aria-expanded'), 'true')
    press(routes, 'ArrowRight')
    assert.equal(focusedPath(), 'app/routes/home.tsx')
    press(document.activeElement!, 'ArrowRight')
    assert.equal(focusedPath(), 'app/routes/home.tsx', 'a file has nothing to open')
    press(document.activeElement!, 'ArrowLeft')
    assert.equal(focusedPath(), 'app/routes')
    await mount.act(() => press(routes, 'ArrowLeft'))
    await settle(mount.act)
    assert.equal(routes.getAttribute('aria-expanded'), 'false')
    press(routes, 'ArrowLeft')
    assert.equal(focusedPath(), 'app')
    press(document.activeElement!, 'ArrowLeft')
    await settle(mount.act)
    assert.equal(item(root, 'app').getAttribute('aria-expanded'), 'false')
    press(document.activeElement!, 'ArrowLeft')
    assert.equal(focusedPath(), 'app', 'a closed folder at the root has no parent')
  })

  it('swaps Right and Left in right-to-left text', async (t) => {
    let mount = await mountMixins(t, <div>{tree({ defaultExpanded: ['app'] }, nodes, 'rtl')}</div>)
    let routes = item(mount.element, 'app/routes')

    routes.focus()
    await mount.act(() => press(routes, 'ArrowLeft'))
    assert.equal(routes.getAttribute('aria-expanded'), 'true')
    await mount.act(() => press(routes, 'ArrowRight'))
    assert.equal(routes.getAttribute('aria-expanded'), 'false')
  })

  it('opens a folder or selects a file with Enter and Space, and keeps Space from scrolling', async (t) => {
    let events: string[] = []
    let mount = await mountMixins(
      t,
      <div
        mix={[
          onFileTreeSelect((event) => void events.push(`select ${event.path}`)),
          onFileTreeExpandedChange((event) => void events.push(`open ${event.expanded}`)),
        ]}
      >
        {tree({ defaultExpanded: ['app'] })}
      </div>,
    )
    let root = mount.element

    let space = await (async () => {
      let event: KeyboardEvent | undefined
      await mount.act(() => void (event = press(item(root, 'README.md'), ' ')))
      return event!
    })()
    assert.equal(space.defaultPrevented, true)
    await mount.act(() => press(item(root, 'app/routes'), 'Enter'))
    assert.deepEqual(events, ['select README.md', 'open app,app/routes'])
    assert.equal(item(root, 'README.md').getAttribute('aria-selected'), 'true')

    // A key on a control inside an item is the control's own.
    let enter = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })
    await mount.act(() => row(root, 'app/page.tsx').dispatchEvent(enter))
    assert.equal(enter.defaultPrevented, false)
  })

  it('announces its events as the classes it exports', async (t) => {
    let seen: Event[] = []
    let mount = await mountMixins(
      t,
      <div
        mix={[
          onFileTreeSelect((event) => void seen.push(event)),
          onFileTreeExpandedChange((event) => void seen.push(event)),
        ]}
      >
        {tree()}
      </div>,
    )
    await mount.act(() => row(mount.element, 'README.md').click())
    await mount.act(() => row(mount.element, 'app').click())
    assert.ok(seen[0] instanceof FileTreeSelectEvent)
    assert.ok(seen[1] instanceof FileTreeExpandedChangeEvent)
    assert.equal(seen[0].bubbles && seen[0].cancelable, true)
    assert.equal(seen[0].target, item(mount.element, 'README.md'))
  })

  it("keeps the server's HTML when it hydrates, then takes keys", async (t) => {
    let mount = await mountMixins(t, <div>{tree({ defaultExpanded: ['app'], defaultSelected: 'README.md' })}</div>, {
      server: true,
    })
    let root = mount.element
    assert.equal(item(root, 'app').getAttribute('aria-expanded'), 'true')
    assert.equal(item(root, 'app/routes').querySelector('[role="group"]')!.hasAttribute('hidden'), true)
    assert.equal(item(root, 'README.md').tabIndex, 0)

    await mount.act(() => row(root, 'app/routes').click())
    await settle(mount.act)
    assert.equal(item(root, 'app/routes').getAttribute('aria-expanded'), 'true')
  })

  it('gives focus back to the folder when it closes around the focused item, and to the first item when that item goes', async (t) => {
    let items = nodes
    let mount = await mountMixins(t, <div>{tree({ defaultExpanded: ['app', 'app/routes'] }, items)}</div>)
    let root = mount.element

    item(root, 'app/routes/home.tsx').focus()
    await mount.act(() => row(root, 'app/routes').click())
    await settle(mount.act)
    assert.equal(focusedPath(), 'app/routes')

    await mount.update({ element: <div>{tree({ defaultExpanded: ['app', 'app/routes'] }, items.slice(0, 1))}</div> })
    item(root, 'app/page.tsx').focus()
    await mount.update({
      element: (
        <div>
          {tree({ defaultExpanded: ['app', 'app/routes'] }, [
            { type: 'folder', name: 'app', path: 'app', children: [] },
          ])}
        </div>
      ),
    })
    await mount.act(() => nextFrame())
    assert.equal(focusedPath(), 'app')
  })

  it('stops taking keys once it is removed', async (t) => {
    let mount = await mountMixins(t, <div>{tree({ defaultExpanded: ['app'] })}</div>)
    let routes = item(mount.element, 'app/routes')
    await mount.unmount()
    let event = press(routes, 'ArrowRight')
    assert.equal(event.defaultPrevented, false)
    assert.equal(routes.getAttribute('aria-expanded'), 'false')
  })
})
