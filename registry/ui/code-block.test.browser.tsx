import { css, on, ref } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'
import { button } from './button.tsx'
import { codeBlock, CodeBlockContent, CodeBlockLine, codeBlockCopiedDuration } from './code-block.tsx'

// Browser tests run without theme.css, so the tokens the layout reads are set here.
const tokens = css({
  '--spacing': '0.25rem',
  '--text-sm': '0.875rem',
  '--text-sm--line-height': '1.4285',
  '--text-xs': '0.75rem',
  '--text-xs--line-height': '1.3333',
  '--font-mono': 'monospace',
})

function mount(t: TestContext, node: RemixNode) {
  let errors: unknown[] = []
  let result = render(<div mix={tokens}>{node}</div>)
  result.root.addEventListener('error', (event) => errors.push(event.error))
  t.after(result.cleanup)
  return { ...result, errors }
}

interface Write {
  text: string
  resolve: () => void
  reject: (error: unknown) => void
}

/** Replaces the clipboard's writeText with one whose answer the test gives. */
function holdClipboard(t: TestContext) {
  let writes: Write[] = []
  t.mock.method(
    navigator.clipboard,
    'writeText',
    (text: string) => new Promise<void>((resolve, reject) => writes.push({ text, resolve, reject })),
  )
  return writes
}

// The clipboard answers in a promise, and the button updates after it.
async function settle(act: (fn: () => unknown) => Promise<void>, answer?: () => void) {
  await act(async () => {
    answer?.()
    for (let turn = 0; turn < 10; turn++) await Promise.resolve()
  })
}

function copyOf(container: HTMLElement, index = 0) {
  let button = container.querySelectorAll<HTMLButtonElement>('[data-slot="code-block-copy-button"]')[index]
  assert.ok(button, `no copy button ${index}`)
  return button
}

/** The one live region every copy button says its result in. */
function statusRegion() {
  return document.querySelector<HTMLElement>('[data-slot="copy-status"]')
}

function statusOf() {
  return statusRegion()?.textContent
}

const source = 'line one\r\n\r\n\tindented\n\n\nlast line\n'

describe('codeBlock.copy in the browser', () => {
  it('runs once it is in the browser, then copies the exact value', async (t) => {
    let writes = holdClipboard(t)
    let { container, act } = mount(
      t,
      <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy(source)]} />,
    )
    await settle(act)
    let host = copyOf(container)

    assert.equal(host.disabled, false)
    await act(() => host.click())

    assert.deepEqual(
      writes.map((write) => write.text),
      [source],
    )
  })

  it('shows that it copied only after the clipboard confirms the write', async (t) => {
    let writes = holdClipboard(t)
    let { container, act } = mount(
      t,
      <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('bun install')]} />,
    )
    await settle(act)
    let host = copyOf(container)

    await act(() => host.click())
    assert.equal(host.getAttribute('aria-label'), 'Copy')
    assert.equal(host.hasAttribute('data-copied'), false)
    assert.equal(statusOf(), '')

    await settle(act, () => writes[0].resolve())
    assert.equal(host.getAttribute('aria-label'), 'Copied')
    assert.ok(host.hasAttribute('data-copied'))
    assert.equal(statusOf(), 'Copied')
  })

  it('says so when the browser refuses the copy', async (t) => {
    let writes = holdClipboard(t)
    let { container, act } = mount(
      t,
      <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('bun install')]} />,
    )
    await settle(act)
    let host = copyOf(container)

    await act(() => host.click())
    await settle(act, () => writes[0].reject(new DOMException('Write permission denied.', 'NotAllowedError')))

    assert.equal(host.getAttribute('aria-label'), "Couldn't copy")
    assert.ok(host.hasAttribute('data-copy-failed'))
    assert.equal(host.hasAttribute('data-copied'), false)
    assert.equal(statusOf(), "Couldn't copy")
  })

  it('says so when the page has no clipboard, such as on plain http', async (t) => {
    t.mock.method(navigator.clipboard, 'writeText', () => {
      throw new TypeError('navigator.clipboard is undefined')
    })
    let { container, act, errors } = mount(
      t,
      <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('bun install')]} />,
    )
    await settle(act)

    await act(() => copyOf(container).click())
    await settle(act)

    assert.equal(statusOf(), "Couldn't copy")
    assert.deepEqual(errors, [])
  })

  it('takes its own labels', async (t) => {
    let writes = holdClipboard(t)
    let { container, act } = mount(
      t,
      <button
        aria-label="نسخ"
        mix={[
          button({ variant: 'ghost', size: 'icon-xs' }),
          codeBlock.copy('x', { copiedLabel: 'تم النسخ', failedLabel: 'تعذّر النسخ' }),
        ]}
      />,
    )
    await settle(act)
    let host = copyOf(container)
    assert.equal(host.getAttribute('aria-label'), 'نسخ')

    await act(() => host.click())
    await settle(act, () => writes[0].resolve())
    assert.equal(statusOf(), 'تم النسخ')

    await act(() => host.click())
    await settle(act, () => writes[1].reject(new Error('denied')))
    assert.equal(statusOf(), 'تعذّر النسخ')
  })

  it('goes back to Copy after two seconds', async (t) => {
    let writes = holdClipboard(t)
    let { container, act } = mount(
      t,
      <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('x')]} />,
    )
    await settle(act)
    let timers = t.useFakeTimers()
    let host = copyOf(container)

    await act(() => host.click())
    await settle(act, () => writes[0].resolve())
    await act(() => timers.advance(codeBlockCopiedDuration - 1))
    assert.equal(statusOf(), 'Copied')

    await act(() => timers.advance(1))
    assert.equal(host.getAttribute('aria-label'), 'Copy')
    assert.equal(host.hasAttribute('data-copied'), false)
    assert.equal(statusOf(), '')
  })

  it('clears the last status before each copy, so a second copy is announced again', async (t) => {
    let writes = holdClipboard(t)
    let { container, act } = mount(
      t,
      <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('x')]} />,
    )
    await settle(act)
    let status = statusRegion()!
    let seen: string[] = []
    new MutationObserver(() => seen.push(status.textContent ?? '')).observe(status, {
      childList: true,
      characterData: true,
      subtree: true,
    })

    await act(() => copyOf(container).click())
    await settle(act, () => writes[0].resolve())
    await act(() => copyOf(container).click())
    await settle(act, () => writes[1].resolve())

    assert.deepEqual(
      seen.filter((text, index) => text !== seen[index - 1]),
      ['Copied', '', 'Copied'],
    )
  })

  it('copies the value it has when clicked, and drops a copied state when the value changes', async (t) => {
    let writes = holdClipboard(t)
    let { container, act, root } = mount(
      t,
      <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('first')]} />,
    )
    await settle(act)
    let timers = t.useFakeTimers()

    await act(() => copyOf(container).click())
    await settle(act, () => writes[0].resolve())
    assert.equal(statusOf(), 'Copied')

    root.render(
      <div mix={tokens}>
        <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('second')]} />
      </div>,
    )
    root.flush()
    assert.equal(statusOf(), '')
    assert.equal(copyOf(container).getAttribute('aria-label'), 'Copy')

    // The old timer no longer runs, so it can't end the next copied state early.
    await act(() => copyOf(container).click())
    await settle(act, () => writes[1].resolve())
    await act(() => timers.advance(codeBlockCopiedDuration - 1))
    assert.equal(statusOf(), 'Copied')
    assert.deepEqual(
      writes.map((write) => write.text),
      ['first', 'second'],
    )
  })

  it('keeps its status while the value changes under one resetKey, and clears it for a new one', async (t) => {
    let writes = holdClipboard(t)
    let { container, act, root } = mount(
      t,
      <button
        aria-label="Copy"
        mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('Install', { resetKey: 0 })]}
      />,
    )
    await settle(act)

    await act(() => copyOf(container).click())
    await settle(act, () => writes[0].resolve())
    root.render(
      <div mix={tokens}>
        <button
          aria-label="Copy"
          mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('Install Dialog', { resetKey: 0 })]}
        />
      </div>,
    )
    root.flush()
    assert.equal(statusOf(), 'Copied')

    root.render(
      <div mix={tokens}>
        <button
          aria-label="Copy"
          mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('', { resetKey: 1 })]}
        />
      </div>,
    )
    root.flush()
    assert.equal(statusOf(), '')
    assert.equal(copyOf(container).getAttribute('aria-label'), 'Copy')
  })

  it('ignores a late answer for a value that changed while it waited', async (t) => {
    let writes = holdClipboard(t)
    let { container, act, root } = mount(
      t,
      <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('first')]} />,
    )
    await settle(act)

    await act(() => copyOf(container).click())
    root.render(
      <div mix={tokens}>
        <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('second')]} />
      </div>,
    )
    root.flush()
    await settle(act, () => writes[0].resolve())

    assert.equal(statusOf(), '')
    assert.equal(copyOf(container).hasAttribute('data-copied'), false)
  })

  it('ignores a late answer for an earlier click', async (t) => {
    let writes = holdClipboard(t)
    let { container, act } = mount(
      t,
      <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('x')]} />,
    )
    await settle(act)

    await act(() => copyOf(container).click())
    await act(() => copyOf(container).click())
    await settle(act, () => writes[1].reject(new Error('denied')))
    await settle(act, () => writes[0].resolve())

    assert.equal(statusOf(), "Couldn't copy")
  })

  it('cancels its timer when it is removed, and a late answer changes nothing', async (t) => {
    let writes = holdClipboard(t)
    let { container, act, root, errors } = mount(
      t,
      <>
        <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('a')]} />
        <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('b')]} />
      </>,
    )
    await settle(act)
    let timers = t.useFakeTimers()
    let cleared: unknown[] = []
    let clearTimeout = window.clearTimeout
    t.mock.method(window, 'clearTimeout', (id: number) => {
      cleared.push(id)
      clearTimeout(id)
    })
    let started: unknown[] = []
    let setTimeout = window.setTimeout
    t.mock.method(window, 'setTimeout', (callback: () => void, delay: number) => {
      let id = setTimeout(callback, delay)
      if (delay === codeBlockCopiedDuration) started.push(id)
      return id
    })

    await act(() => copyOf(container, 0).click())
    await act(() => copyOf(container, 1).click())
    await settle(act, () => writes[0].resolve())
    assert.equal(started.length, 1)

    root.render(<div mix={tokens} />)
    root.flush()
    assert.ok(cleared.includes(started[0]), 'the copied timer was not cleared')

    await settle(act, () => writes[1].resolve())
    await act(() => timers.advance(codeBlockCopiedDuration))
    assert.equal(started.length, 1)
    assert.deepEqual(errors, [])
  })

  it('keeps its state apart from another copy button', async (t) => {
    let writes = holdClipboard(t)
    let { container, act } = mount(
      t,
      <>
        <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('install')]} />
        <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('build')]} />
      </>,
    )
    await settle(act)

    await act(() => copyOf(container, 1).click())
    await settle(act, () => writes[0].resolve())

    assert.deepEqual(
      writes.map((write) => write.text),
      ['build'],
    )
    assert.equal(copyOf(container, 0).hasAttribute('data-copied'), false)
    assert.ok(copyOf(container, 1).hasAttribute('data-copied'))
    assert.equal(statusOf(), 'Copied')
  })

  it('never submits or resets the form it sits in', async (t) => {
    holdClipboard(t)
    let submits = 0
    let resets = 0
    let { container, act } = mount(
      t,
      <form
        mix={[
          on('submit', (event) => {
            event.preventDefault()
            submits++
          }),
          on('reset', () => void resets++),
        ]}
      >
        <input name="customer" defaultValue="Acme Labs" />
        <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('x')]} />
      </form>,
    )
    await settle(act)

    await act(() => copyOf(container).click())

    assert.equal(submits, 0)
    assert.equal(resets, 0)
    assert.equal(copyOf(container).type, 'button')
  })

  it("runs the caller's mixins on the native button first, so a click handler can cancel the copy", async (t) => {
    let writes = holdClipboard(t)
    let node: HTMLButtonElement | undefined
    let cancel = true
    let { container, act } = mount(
      t,
      <button
        aria-label="Copy"
        mix={[
          button({ variant: 'ghost', size: 'icon-xs' }),
          [
            ref((element) => (node = element)),
            on('click', (event) => {
              if (cancel) event.preventDefault()
            }),
          ],
          codeBlock.copy('x'),
        ]}
      />,
    )
    await settle(act)

    await act(() => copyOf(container).click())
    assert.equal(node, copyOf(container))
    assert.equal(writes.length, 0)

    cancel = false
    await act(() => copyOf(container).click())
    assert.equal(writes.length, 1)
  })

  it('copies nothing while disabled', async (t) => {
    let writes = holdClipboard(t)
    let { container, act } = mount(
      t,
      <button aria-label="Copy" disabled mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('x')]} />,
    )
    await settle(act)

    await act(() => copyOf(container).click())

    assert.ok(copyOf(container).disabled)
    assert.equal(writes.length, 0)
  })
})

describe('codeBlock.copy on a plain button', () => {
  it("is disabled in the server's HTML, and copies once hydration wires it, with one status region", async (t) => {
    let writes = holdClipboard(t)
    let element = <button aria-label="Copy" mix={codeBlock.copy('bun install')} />
    let parsed = new DOMParser().parseFromString(await serverHtml(element), 'text/html').querySelector('button')!

    assert.ok(parsed.disabled)
    assert.equal(parsed.type, 'button')
    assert.equal(parsed.childNodes.length, 0)

    let mount = await mountMixins<HTMLButtonElement>(t, element, { server: true })
    await settle(mount.act)
    let region = statusRegion()!

    assert.equal(mount.container.querySelectorAll('button').length, 1)
    assert.equal(mount.element.disabled, false)
    assert.equal(document.querySelectorAll('[data-slot="copy-status"]').length, 1)
    assert.deepEqual(
      ['role', 'aria-live', 'aria-atomic'].map((name) => region.getAttribute(name)),
      ['status', 'polite', 'true'],
    )
    assert.ok(region.getBoundingClientRect().width <= 1, 'the region is visually hidden')

    await mount.act(() => mount.element.click())
    await settle(mount.act, () => writes[0].resolve())
    assert.equal(region.textContent, 'Copied')
    assert.equal(mount.element.childNodes.length, 0, 'the result is no swapped child')
  })

  it('keeps the status region while a copy button stays, and removes it with the last one', async (t) => {
    let first = await mountMixins(t, <button aria-label="Copy" mix={codeBlock.copy('a')} />)
    let second = await mountMixins(t, <button aria-label="Copy" mix={codeBlock.copy('b')} />)
    let region = statusRegion()!

    await first.unmount()
    assert.equal(statusRegion(), region)

    await second.unmount()
    assert.equal(statusRegion(), null)
    assert.equal(region.isConnected, false)
  })

  it('brings the status region back when something else removed it', async (t) => {
    let writes = holdClipboard(t)
    let mount = await mountMixins(t, <button aria-label="Copy" mix={codeBlock.copy('a')} />)
    await settle(mount.act)
    statusRegion()!.remove()

    await mount.act(() => mount.element.click())
    await settle(mount.act, () => writes[0].resolve())

    assert.equal(statusOf(), 'Copied')
  })

  it('copies the text its owner read after mounting, also when the owner updates while the button wakes up', async (t) => {
    let writes = holdClipboard(t)
    // Like a pane that reads the code the server rendered beside its button.
    function ShownCode(handle: Handle) {
      let value = ''
      let read = ref<HTMLButtonElement>((node) => {
        value = node.parentElement?.querySelector('code')?.textContent ?? ''
        void handle.update()
      })
      return () => <button aria-label="Copy" mix={[read, codeBlock.copy(value)]} />
    }
    let { container, act } = mount(
      t,
      <div>
        <code>bun test</code>
        <ShownCode />
      </div>,
    )
    await settle(act)
    let copy = container.querySelector('button')!

    await act(() => copy.click())
    await settle(act, () => writes[0].resolve())

    assert.deepEqual(
      writes.map((write) => write.text),
      ['bun test'],
    )
    assert.equal(copy.getAttribute('aria-label'), 'Copied')
  })

  it('speaks from inside a modal dialog, whose open state makes the rest of the page inert', async (t) => {
    let writes = holdClipboard(t)
    let mount = await mountMixins(
      t,
      <dialog>
        <button aria-label="Copy" mix={codeBlock.copy('npm test')} />
      </dialog>,
    )
    await settle(mount.act)
    let dialog = mount.element as unknown as HTMLDialogElement
    dialog.showModal()
    t.after(() => dialog.close())
    let copy = dialog.querySelector('button')!

    await mount.act(() => copy.click())
    await settle(mount.act, () => writes[0].resolve())

    let region = dialog.querySelector('[data-slot="copy-status"]')
    assert.equal(region?.getAttribute('role'), 'status')
    assert.equal(region?.textContent, 'Copied')
  })

  it('draws the copy, check and alert icons on an empty button, and nothing on one with content', async (t) => {
    let writes = holdClipboard(t)
    let empty = await mountMixins(t, <button aria-label="Copy" mix={codeBlock.copy('a')} />)
    let labelled = await mountMixins(t, <button mix={codeBlock.copy('b')}>Copy code</button>)
    await settle(empty.act)
    let icon = () => getComputedStyle(empty.element, '::after')
    let mask = () => icon().maskImage || icon().getPropertyValue('-webkit-mask-image')
    let copy = mask()

    assert.equal(icon().content, '""')
    assert.match(copy, /^url\(/)
    assert.equal(getComputedStyle(labelled.element, '::after').content, 'none')

    await empty.act(() => empty.element.click())
    await settle(empty.act, () => writes[0].resolve())
    let check = mask()
    assert.notEqual(check, copy)

    await empty.act(() => empty.element.click())
    await settle(empty.act, () => writes[1].reject(new Error('denied')))
    assert.notEqual(mask(), copy)
    assert.notEqual(mask(), check)
  })
})

describe('codeBlock roles on plain elements', () => {
  it("give the caller's elements their data-slot defaults and look, which a later css() overrides", async (t) => {
    let flush = css({ paddingInline: '0px' })
    let mount = await mountMixins(
      t,
      <section data-test="frame" mix={[tokens, codeBlock({ size: 'sm' })]}>
        <div mix={[codeBlock.header(), flush]}>
          <h3 mix={codeBlock.title()}>app.ts</h3>
          <div mix={codeBlock.actions()} />
        </div>
        <CodeBlockContent>x</CodeBlockContent>
        <footer data-slot="own-footer" mix={codeBlock.footer()} />
      </section>,
      { server: true },
    )
    let frame = mount.element
    let header = mount.$('[data-slot="code-block-header"]') as HTMLElement

    assert.equal(frame.dataset.slot, 'code-block')
    assert.equal(frame.dataset.size, 'sm')
    assert.equal(frame.dataset.variant, 'default')
    assert.equal(getComputedStyle(frame).overflow, 'hidden')
    assert.equal(getComputedStyle(header).display, 'flex')
    assert.equal(getComputedStyle(header).paddingInlineStart, '0px')
    assert.ok(mount.$('h3[data-slot="code-block-title"]'))
    assert.ok(mount.$('div[data-slot="code-block-actions"]'))
    assert.ok(mount.$('footer[data-slot="own-footer"]'), "the caller's own data-slot stays")
  })

  it("takes Nova's room around the header, code, marked lines, footer and floating actions in both sizes", async (t) => {
    let read = async (size: 'default' | 'sm') => {
      let framed = await mountMixins(
        t,
        <section mix={[tokens, codeBlock({ size })]}>
          <div mix={codeBlock.header()}>
            <span mix={codeBlock.title()}>
              <svg viewBox="0 0 24 24" aria-hidden="true" />
              app.ts
            </span>
          </div>
          <CodeBlockContent>
            <CodeBlockLine variant="added">x</CodeBlockLine>
          </CodeBlockContent>
          <div mix={codeBlock.footer()} />
        </section>,
      )
      let bare = await mountMixins(
        t,
        <section mix={[tokens, codeBlock({ size })]}>
          <div mix={codeBlock.actions()} />
          <CodeBlockContent>x</CodeBlockContent>
        </section>,
      )
      let style = (mount: typeof framed, selector: string) => getComputedStyle(mount.$(selector) as Element)
      let line = style(framed, '[data-slot="code-block-line"]')
      let actions = style(bare, '[data-slot="code-block-actions"]')

      return {
        header: style(framed, '[data-slot="code-block-header"]').padding,
        icon: style(framed, 'svg').width,
        framed: style(framed, 'pre').padding,
        line: [line.marginLeft, line.paddingLeft],
        footer: style(framed, '[data-slot="code-block-footer"]').padding,
        bare: style(bare, 'pre').padding,
        actions: [actions.top, actions.right],
      }
    }

    assert.deepEqual(await read('default'), {
      header: '12px 12px 0px',
      icon: '14px',
      framed: '8px 12px',
      line: ['-12px', '12px'],
      footer: '0px 12px 12px',
      bare: '12px',
      actions: ['8px', '8px'],
    })
    assert.deepEqual(await read('sm'), {
      header: '10px 10px 0px',
      icon: '14px',
      framed: '6px 10px 10px',
      line: ['-10px', '10px'],
      footer: '0px 10px 10px',
      bare: '10px',
      actions: ['6px', '6px'],
    })
  })
})

/** Returns what a reader gets when they select the code and copy it. */
function selectedText(element: Element) {
  let selection = getSelection()!
  selection.selectAllChildren(element)
  let text = selection.toString()
  selection.removeAllRanges()
  return text
}

describe('CodeBlockContent in the browser', () => {
  it('keeps line numbers and diff markers out of a selection, and keeps blank lines in it', async (t) => {
    let { container } = mount(
      t,
      <div mix={codeBlock()}>
        <CodeBlockContent lineNumbers>
          <CodeBlockLine>const total = 1</CodeBlockLine>
          <CodeBlockLine />
          <CodeBlockLine variant="removed">const tax = 0</CodeBlockLine>
          <CodeBlockLine variant="added">const tax = 0.2</CodeBlockLine>
        </CodeBlockContent>
      </div>,
    )
    let code = container.querySelector('[data-slot="code-block-code"]')!

    assert.equal(selectedText(code).replace(/\n+$/, ''), 'const total = 1\n\nconst tax = 0\nconst tax = 0.2')
  })

  it('numbers lines with a counter that starts at startLine', async (t) => {
    let { container } = mount(
      t,
      <CodeBlockContent lineNumbers startLine={995}>
        {'a\nb'}
      </CodeBlockContent>,
    )
    let pre = container.querySelector('pre')!
    let line = container.querySelector('[data-slot="code-block-line"]')!

    assert.equal(getComputedStyle(pre).counterReset, 'line 994')
    assert.match(getComputedStyle(line, '::before').content, /^counter\(line\)/)
    assert.equal(getComputedStyle(line).counterIncrement, 'line 1')
  })

  it('scrolls long code inside the block without widening the page', async (t) => {
    let long = `export const invoices = [${Array.from({ length: 40 }, (_, index) => `"INV-${index}"`).join(', ')}]`
    let { container } = mount(
      t,
      <div data-frame style={{ width: '320px' }}>
        <div mix={codeBlock()}>
          <CodeBlockContent>{long}</CodeBlockContent>
        </div>
        <div mix={codeBlock()}>
          <CodeBlockContent lineNumbers>{`${long}\n${long}`}</CodeBlockContent>
        </div>
      </div>,
    )
    let frame = container.querySelector<HTMLElement>('[data-frame]')!

    for (let block of frame.querySelectorAll<HTMLElement>('[data-slot="code-block"]')) {
      let pre = block.querySelector('pre')!
      assert.ok(pre.scrollWidth > pre.clientWidth, 'the code does not scroll')
      assert.ok(block.getBoundingClientRect().width <= 320, 'the block grew past its container')
    }
    assert.ok(frame.scrollWidth <= 320, `the frame scrolls sideways: ${frame.scrollWidth}`)
  })

  it('wraps long code instead when asked', async (t) => {
    let long = `curl https://api.example/v1/invoices?status=open&customer=acme-labs&expand=lines,payments,${'x'.repeat(60)}`
    let { container } = mount(
      t,
      <div style={{ width: '320px' }}>
        <div mix={codeBlock()}>
          <CodeBlockContent wrap lineNumbers>
            {long}
          </CodeBlockContent>
        </div>
      </div>,
    )
    let pre = container.querySelector('pre')!

    assert.ok(pre.scrollWidth <= pre.clientWidth, `the code still scrolls: ${pre.scrollWidth} > ${pre.clientWidth}`)
    assert.ok(container.querySelector('[data-slot="code-block-line"]')!.getBoundingClientRect().height > 40)
  })

  it('is a tab stop, so keyboard users can scroll it', async (t) => {
    let { container } = mount(t, <CodeBlockContent>x</CodeBlockContent>)
    let pre = container.querySelector('pre')!

    pre.focus()

    assert.equal(document.activeElement, pre)
    assert.equal(pre.tabIndex, 0)
  })

  it('reads changing props on every render and keeps its elements', async (t) => {
    let { container, root } = mount(
      t,
      <div mix={codeBlock()}>
        <CodeBlockContent>{'a\nb'}</CodeBlockContent>
      </div>,
    )
    let block = container.querySelector<HTMLElement>('[data-slot="code-block"]')!
    let pre = container.querySelector('pre')!

    root.render(
      <div mix={tokens}>
        <div mix={codeBlock({ variant: 'destructive', size: 'sm' })}>
          <CodeBlockContent wrap lineNumbers startLine={10}>
            {'a\nb\nc'}
          </CodeBlockContent>
        </div>
      </div>,
    )
    root.flush()

    assert.equal(container.querySelector('[data-slot="code-block"]'), block)
    assert.equal(container.querySelector('pre'), pre)
    assert.equal(block.dataset.variant, 'destructive')
    assert.equal(block.dataset.size, 'sm')
    assert.ok(pre.hasAttribute('data-wrap'))
    assert.ok(pre.hasAttribute('data-numbered'))
    assert.equal(getComputedStyle(pre).counterReset, 'line 9')
    assert.equal(container.querySelectorAll('[data-slot="code-block-line"]').length, 3)

    root.render(
      <div mix={tokens}>
        <div mix={codeBlock()}>
          <CodeBlockContent>{'a\nb'}</CodeBlockContent>
        </div>
      </div>,
    )
    root.flush()

    assert.equal(pre.hasAttribute('data-wrap'), false)
    assert.equal(pre.hasAttribute('data-numbered'), false)
    assert.equal(container.querySelectorAll('[data-slot="code-block-line"]').length, 0)
    assert.equal(pre.textContent, 'a\nb')
  })

  it('shows changing code, line by line, as it streams', async (t) => {
    let { container, root } = mount(t, <CodeBlockContent lineNumbers>{'const a'}</CodeBlockContent>)
    let first = container.querySelector('[data-slot="code-block-line"]')

    for (let code of ['const a = 1', 'const a = 1\n', 'const a = 1\nconst b']) {
      root.render(
        <div mix={tokens}>
          <CodeBlockContent lineNumbers>{code}</CodeBlockContent>
        </div>,
      )
      root.flush()
    }

    let lines = [...container.querySelectorAll('[data-slot="code-block-line"]')]
    assert.equal(lines[0], first)
    assert.deepEqual(
      lines.map((line) => line.textContent),
      ['const a = 1\n', 'const b\n'],
    )
  })
})

describe('codeBlock.actions() in the browser', () => {
  it('float at the top end without a header, and show while focus is inside the block', async (t) => {
    let { container, act } = mount(
      t,
      <div mix={codeBlock()}>
        <div mix={codeBlock.actions()}>
          <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('x')]} />
        </div>
        <CodeBlockContent>x</CodeBlockContent>
      </div>,
    )
    await settle(act)
    let actions = container.querySelector<HTMLElement>('[data-slot="code-block-actions"]')!

    assert.equal(getComputedStyle(actions).position, 'absolute')
    assert.equal(getComputedStyle(actions).opacity, '0')

    copyOf(container).focus()

    assert.equal(getComputedStyle(actions).opacity, '1')
  })

  it('stay in the header row when there is one', async (t) => {
    let { container } = mount(
      t,
      <div mix={codeBlock()}>
        <div mix={codeBlock.header()}>
          <span mix={codeBlock.title()}>Terminal</span>
          <div mix={codeBlock.actions()}>
            <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('x')]} />
          </div>
        </div>
        <CodeBlockContent>x</CodeBlockContent>
      </div>,
    )
    let actions = container.querySelector<HTMLElement>('[data-slot="code-block-actions"]')!

    assert.equal(getComputedStyle(actions).position, 'static')
    assert.equal(getComputedStyle(actions).opacity, '1')
  })

  it('stay visible after a failed copy, so the alert is seen', async (t) => {
    let writes = holdClipboard(t)
    let { container, act } = mount(
      t,
      <div mix={codeBlock()}>
        <div mix={codeBlock.actions()}>
          <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('x')]} />
        </div>
        <CodeBlockContent>x</CodeBlockContent>
      </div>,
    )
    await settle(act)
    let actions = container.querySelector<HTMLElement>('[data-slot="code-block-actions"]')!

    await act(() => copyOf(container).click())
    await settle(act, () => writes[0].reject(new Error('denied')))
    copyOf(container).blur()

    assert.equal(getComputedStyle(actions).opacity, '1')
  })
})
