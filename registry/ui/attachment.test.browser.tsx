import { on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { attachment, onAttachmentStatus } from './attachment.tsx'
import type { ImageStatus } from './attachment.tsx'

const square =
  '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8" fill="teal"/></svg>'
const photo = `data:image/svg+xml,${encodeURIComponent(square)}`
const broken = 'data:image/png;base64,AAAA'

function mount(t: TestContext, node: RemixNode) {
  // theme.css sizes boxes by their border, as every RemixCN app does.
  let reset = document.createElement('style')
  reset.textContent = '*, ::before, ::after { box-sizing: border-box; }'
  document.head.append(reset)
  let result = render(node)
  t.after(() => {
    result.cleanup()
    reset.remove()
  })
  return result
}

/** The time bound and polling pace this file's waits keep with `t.waitFor()`. */
const patience = { timeout: 3000, interval: 10 }

async function frames(count: number) {
  for (let index = 0; index < count; index++) await new Promise((resolve) => requestAnimationFrame(resolve))
}

/** Records the object URLs the page creates and releases, and restores the real functions after the test. */
function trackObjectUrls(t: TestContext) {
  let created: string[] = []
  let revoked: string[] = []
  let { createObjectURL, revokeObjectURL } = URL
  URL.createObjectURL = (object: Blob | MediaSource) => {
    let url = createObjectURL(object)
    created.push(url)
    return url
  }
  URL.revokeObjectURL = (url: string) => {
    revoked.push(url)
    revokeObjectURL(url)
  }
  t.after(() => Object.assign(URL, { createObjectURL, revokeObjectURL }))
  return { created, revoked }
}

// Browser tests run without theme.css, so the container sets the tokens they measure.
const tokens = {
  '--spacing': '4px',
  '--radius-xl': '12px',
  '--radius-lg': '8px',
  '--radius-md': '6px',
  '--text-sm': '14px',
  '--text-sm--line-height': '20px',
  '--text-xs': '12px',
  '--text-xs--line-height': '16px',
  '--border': 'rgb(220, 220, 220)',
  '--card': 'rgb(255, 255, 255)',
  '--ring': 'rgb(120, 120, 120)',
  '--muted': 'rgb(241, 241, 241)',
  '--destructive': 'rgb(220, 40, 40)',
  '--foreground': 'rgb(10, 10, 10)',
}

function image(container: HTMLElement) {
  return container.querySelector<HTMLImageElement>('[data-slot="attachment-image"]')
}

interface PreviewProps {
  initial: { src?: string; file?: Blob }
  next: { src?: string; file?: Blob }
  statuses: ImageStatus[]
}

// Swaps the preview and removes the attachment, as a composer does.
function Preview(handle: Handle<PreviewProps>) {
  let current = handle.props.initial
  let removed = false

  return () => (
    <div style={tokens}>
      <button
        type="button"
        data-action="swap"
        mix={on('click', () => {
          current = current === handle.props.initial ? handle.props.next : handle.props.initial
          void handle.update()
        })}
      >
        Swap
      </button>
      <button
        type="button"
        data-action="remove"
        mix={on('click', () => {
          removed = true
          void handle.update()
        })}
      >
        Remove
      </button>
      <button
        type="button"
        data-action="swap-and-remove"
        mix={on('click', () => {
          current = current === handle.props.initial ? handle.props.next : handle.props.initial
          void handle.update()
          // Removed before the swap's update is on the page.
          queueMicrotask(() => {
            removed = true
            void handle.update()
          })
        })}
      >
        Swap and remove
      </button>
      {removed ? null : (
        <div mix={[attachment(), onAttachmentStatus((event) => void handle.props.statuses.push(event.status))]}>
          <div mix={attachment.media({ variant: 'image' })}>
            <svg data-fallback="" />
            <img
              src={current.src}
              alt="Screenshot of the invoice list"
              mix={attachment.image({ file: current.file })}
            />
          </div>
          <div mix={attachment.content()}>
            <span mix={attachment.title()}>invoice-list.png</span>
          </div>
        </div>
      )}
    </div>
  )
}

function click(container: HTMLElement, action: string) {
  ;(container.querySelector(`[data-action="${action}"]`) as HTMLButtonElement).click()
}

describe('attachment roles on plain elements', () => {
  it('writes the image status on a bare image, announces it, and takes it off when the mixin goes', async (t) => {
    let statuses: string[] = []
    let mount = await mountMixins<HTMLImageElement>(
      t,
      <img
        src={broken}
        alt=""
        mix={[attachment.image(), onAttachmentStatus((event) => void statuses.push(event.status))]}
      />,
    )

    await t.waitFor(() => assert.ok(mount.element.dataset.imageStatus === 'error', 'the image fails'), patience)
    await t.waitFor(() => assert.ok(statuses.at(-1) === 'error', 'the failure is announced'), patience)
    assert.equal(getComputedStyle(mount.element).display, 'none')

    await mount.update({ element: <img src={broken} alt="" /> })
    assert.equal(mount.element.hasAttribute('data-image-status'), false)
  })

  it('swaps the object URL of a bare image when its file changes, and releases both', async (t) => {
    let urls = trackObjectUrls(t)
    let first = new Blob([square], { type: 'image/svg+xml' })
    let second = new Blob([square.replace('teal', 'navy')], { type: 'image/svg+xml' })
    let mount = await mountMixins<HTMLImageElement>(t, <img alt="" mix={attachment.image({ file: first })} />)

    await t.waitFor(() => assert.ok(mount.element.dataset.imageStatus === 'loaded', 'the first file shows'), patience)
    assert.equal(mount.element.src, urls.created[0])

    await mount.update({ element: <img alt="" mix={attachment.image({ file: second })} /> })
    await t.waitFor(
      () =>
        assert.ok(
          mount.element.dataset.imageStatus === 'loaded' && mount.element.src === urls.created[1],
          'the second file shows',
        ),
      patience,
    )
    await t.waitFor(() => assert.ok(urls.revoked.length === 1, 'the first URL is released'), patience)

    await mount.unmount()
    assert.deepEqual([...urls.revoked].sort(), [...urls.created].sort())
  })

  it('makes a plain link a trigger that keeps its href and takes keyboard focus', async (t) => {
    let mount = await mountMixins<HTMLAnchorElement>(
      t,
      <a href="#report" aria-label="Open report.pdf" mix={attachment.trigger()} />,
    )

    assert.equal(mount.element.getAttribute('data-slot'), 'attachment-trigger')
    assert.equal(mount.element.getAttribute('href'), '#report')
    assert.equal(mount.element.hasAttribute('type'), false)
    mount.element.focus()
    assert.equal(document.activeElement, mount.element)
  })
})

describe('attachment in the browser', () => {
  it('shows a loaded image over the icon, and hides a failed one so the icon shows', async (t) => {
    let statuses: ImageStatus[] = []
    let { container } = mount(t, <Preview initial={{ src: photo }} next={{ src: broken }} statuses={statuses} />)

    await t.waitFor(() => assert.ok(image(container)?.dataset.imageStatus === 'loaded', 'the image loads'), patience)
    let media = container.querySelector('[data-slot="attachment-media"]')!.getBoundingClientRect()
    let shown = image(container)!.getBoundingClientRect()
    assert.deepEqual([shown.width, shown.height], [media.width, media.height])
    assert.equal(getComputedStyle(image(container)!).display, 'block')

    click(container, 'swap')
    await t.waitFor(
      () => assert.ok(image(container)?.dataset.imageStatus === 'error', 'the replaced image fails'),
      patience,
    )
    assert.equal(getComputedStyle(image(container)!).display, 'none')
    assert.equal(image(container)!.alt, 'Screenshot of the invoice list')

    click(container, 'swap')
    await t.waitFor(
      () => assert.ok(image(container)?.dataset.imageStatus === 'loaded', 'the image loads again'),
      patience,
    )
    assert.equal(getComputedStyle(image(container)!).display, 'block')
    assert.equal(statuses.at(-1), 'loaded')
    assert.ok(statuses.includes('error'))
  })

  it('previews a local file through an object URL, and releases it when the file is replaced or removed', async (t) => {
    let urls = trackObjectUrls(t)
    let first = new Blob([square], { type: 'image/svg+xml' })
    let second = new Blob([square.replace('teal', 'navy')], { type: 'image/svg+xml' })
    let statuses: ImageStatus[] = []
    let { container } = mount(t, <Preview initial={{ file: first }} next={{ file: second }} statuses={statuses} />)

    await t.waitFor(
      () => assert.ok(image(container)?.dataset.imageStatus === 'loaded', 'the local file shows'),
      patience,
    )
    assert.equal(urls.created.length, 1)
    assert.equal(image(container)!.src, urls.created[0])
    assert.deepEqual(urls.revoked, [])

    click(container, 'swap')
    await t.waitFor(
      () => assert.ok(urls.created.length === 2 && image(container)?.src === urls.created[1], 'the new file shows'),
      patience,
    )
    await t.waitFor(() => assert.ok(urls.revoked.length === 1, 'the first URL is released'), patience)
    assert.deepEqual(urls.revoked, [urls.created[0]])

    click(container, 'remove')
    await t.waitFor(() => assert.ok(urls.revoked.length === 2, 'the second URL is released'), patience)
    assert.deepEqual(urls.revoked, urls.created)
  })

  it('releases every object URL when it is removed right after its file changed', async (t) => {
    let urls = trackObjectUrls(t)
    let first = new Blob([square], { type: 'image/svg+xml' })
    let second = new Blob([square.replace('teal', 'navy')], { type: 'image/svg+xml' })
    let { container } = mount(t, <Preview initial={{ file: first }} next={{ file: second }} statuses={[]} />)

    await t.waitFor(
      () => assert.ok(image(container)?.dataset.imageStatus === 'loaded', 'the local file shows'),
      patience,
    )
    click(container, 'swap-and-remove')
    await t.waitFor(() => assert.ok(image(container) === null, 'the preview is removed'), patience)
    await frames(5)

    assert.ok(urls.created.length >= 1)
    assert.deepEqual([...urls.revoked].sort(), [...urls.created].sort())
  })

  it('reports nothing after it is removed, even when the image finishes loading later', async (t) => {
    let statuses: ImageStatus[] = []
    let file = new Blob([square], { type: 'image/svg+xml' })
    let { container } = mount(t, <Preview initial={{ file }} next={{ file }} statuses={statuses} />)

    // Remove it as soon as its image exists, before it has loaded.
    await t.waitFor(() => assert.ok(image(container) !== null, 'the preview renders'), patience)
    click(container, 'remove')
    let seen = statuses.length
    await frames(10)

    assert.equal(image(container), null)
    assert.equal(statuses.length, seen, `reported ${statuses.slice(seen).join(', ')} after removal`)
  })

  it('treats a file that is not an image as a failed preview', async (t) => {
    let statuses: ImageStatus[] = []
    let file = new Blob(['not an image'], { type: 'image/png' })
    let { container } = mount(t, <Preview initial={{ file }} next={{ file }} statuses={statuses} />)

    await t.waitFor(() => assert.ok(image(container)?.dataset.imageStatus === 'error', 'the preview fails'), patience)
    assert.equal(getComputedStyle(image(container)!).display, 'none')
  })

  it('wraps a long name on a narrow screen and keeps the remove action in view', async (t) => {
    let name = 'quarterly-revenue-reconciliation-for-every-region-and-every-currency-final-v12.xlsx'
    let { container } = mount(
      t,
      <div style={{ ...tokens, width: '320px' }}>
        <div style={{ width: '100%' }} mix={attachment()}>
          <div mix={attachment.media()}>
            <svg />
          </div>
          <div mix={attachment.content()}>
            <span mix={attachment.title()}>{name}</span>
            <span mix={attachment.description()}>Spreadsheet · 48 KB</span>
          </div>
          <div mix={attachment.actions()}>
            <button aria-label={`Remove ${name}`} mix={attachment.action()}>
              <svg />
            </button>
          </div>
        </div>
      </div>,
    )
    let card = container.querySelector('[data-slot="attachment"]') as HTMLElement
    let title = container.querySelector('[data-slot="attachment-title"]')!.getBoundingClientRect()
    let action = container.querySelector('[data-slot="attachment-action"]')!.getBoundingClientRect()
    let bounds = card.getBoundingClientRect()

    assert.ok(title.height > 20, 'the name wraps')
    assert.ok(action.right <= bounds.right && action.left >= title.right, 'the action stays beside the name')
    assert.ok(card.scrollWidth <= card.clientWidth + 2, `card content is ${card.scrollWidth}px wide`)
    assert.ok(bounds.width <= 320)
  })

  it('moves the content onto its own line when the card is too narrow for it beside the media', async (t) => {
    let { container } = mount(
      t,
      <div style={{ ...tokens, width: '150px' }}>
        <div style={{ width: '100%' }} mix={attachment()}>
          <div mix={attachment.media()}>
            <svg />
          </div>
          <div mix={attachment.content()}>
            <span mix={attachment.title()}>sales-dashboard.pdf</span>
          </div>
          <div mix={attachment.actions()}>
            <button aria-label="Remove sales-dashboard.pdf" mix={attachment.action()}>
              <svg />
            </button>
          </div>
        </div>
      </div>,
    )
    let media = container.querySelector('[data-slot="attachment-media"]')!.getBoundingClientRect()
    let content = container.querySelector('[data-slot="attachment-content"]')!.getBoundingClientRect()
    let card = container.querySelector('[data-slot="attachment"]')!.getBoundingClientRect()

    assert.ok(content.top >= media.bottom, 'the content wraps below the media')
    assert.ok(content.width >= 96, `the content is ${content.width}px wide`)
    assert.ok(content.right <= card.right)
  })

  it('keeps the remove action beside a short name at the natural width, in each size', async (t) => {
    let { container } = mount(
      t,
      <div style={{ ...tokens, width: '640px' }}>
        {(['default', 'sm', 'xs'] as const).map((size) => (
          <div key={size} mix={attachment({ size })}>
            <div mix={attachment.media()}>
              <svg />
            </div>
            <div mix={attachment.content()}>
              <span mix={attachment.title()}>a.txt</span>
            </div>
            <div mix={attachment.actions()}>
              <button aria-label="Remove a.txt" mix={attachment.action()}>
                <svg />
              </button>
            </div>
          </div>
        ))}
      </div>,
    )

    for (let card of container.querySelectorAll<HTMLElement>('[data-slot="attachment"]')) {
      let size = card.dataset.size
      let box = (slot: string) => card.querySelector(`[data-slot="${slot}"]`)!.getBoundingClientRect()
      let media = box('attachment-media')
      let content = box('attachment-content')
      let action = box('attachment-action')
      assert.ok(content.top < media.bottom, `${size}: the name sits beside the media`)
      assert.ok(action.top < content.bottom, `${size}: the action sits beside the name, not below it`)
      assert.ok(action.left >= content.right, `${size}: the action follows the name`)
      assert.ok(content.width >= 96, `${size}: the content keeps its 6rem, ${content.width}px`)
      assert.ok(card.getBoundingClientRect().width < 640, `${size}: the card keeps its natural width`)
    }
  })

  it('keeps the actions above the trigger, so a click on an action never activates the card', async (t) => {
    let opened = 0
    let removed = 0
    let { container } = mount(
      t,
      <div style={tokens}>
        <div mix={attachment()}>
          <div mix={attachment.media()}>
            <svg />
          </div>
          <div mix={attachment.content()}>
            <span mix={attachment.title()}>research-summary.pdf</span>
          </div>
          <div mix={attachment.actions()}>
            <button
              aria-label="Remove research-summary.pdf"
              mix={[attachment.action(), on('click', () => void removed++)]}
            >
              <svg />
            </button>
          </div>
          <button
            aria-label="Preview research-summary.pdf"
            mix={[attachment.trigger(), on('click', () => void opened++)]}
          />
        </div>
      </div>,
    )
    let card = container.querySelector('[data-slot="attachment"]')!.getBoundingClientRect()
    let trigger = container.querySelector('[data-slot="attachment-trigger"]')!.getBoundingClientRect()
    let action = container.querySelector('[data-slot="attachment-action"]')!
    let title = container.querySelector('[data-slot="attachment-title"]')!.getBoundingClientRect()
    let center = (box: DOMRect) => [box.left + box.width / 2, box.top + box.height / 2] as const

    // The trigger fills the card inside its 1px border.
    assert.deepEqual([trigger.width, trigger.height], [card.width - 2, card.height - 2])
    let triggerButton = container.querySelector('[data-slot="attachment-trigger"]')!
    assert.notEqual(getComputedStyle(triggerButton).cursor, 'pointer')
    // Its corners take a press too, also where the card's own are round.
    assert.equal(document.elementFromPoint(trigger.left + 1, trigger.top + 1), triggerButton)
    let atAction = document.elementFromPoint(...center(action.getBoundingClientRect()))
    let atTitle = document.elementFromPoint(...center(title))
    assert.ok(action.contains(atAction), `found ${atAction?.outerHTML}`)
    ;(atAction as HTMLElement).click()
    ;(atTitle as HTMLElement).click()
    assert.deepEqual([removed, opened], [1, 1])
  })

  it("pads a card like shadcn's, evenly around its media and wider beside content alone, in each size", async (t) => {
    let { container } = mount(
      t,
      <div style={tokens}>
        {(['default', 'sm', 'xs'] as const).flatMap((size) =>
          [true, false].map((withMedia) => (
            <div key={`${size} ${withMedia}`} mix={attachment({ size })}>
              {withMedia ? <div mix={attachment.media()} /> : null}
              <div mix={attachment.content()}>
                <span mix={attachment.title()}>a.txt</span>
              </div>
            </div>
          )),
        )}
      </div>,
    )

    assert.deepEqual(
      [...container.querySelectorAll('[data-slot="attachment"]')].map((card) => getComputedStyle(card).padding),
      ['8px', '8px 10px', '6px', '6px 8px', '4px', '4px 6px'],
    )
  })

  it('gives vertical actions a surface of their own only over an image', async (t) => {
    let { container } = mount(
      t,
      <div style={tokens}>
        {(['image', 'icon'] as const).map((variant) => (
          <div key={variant} mix={attachment({ orientation: 'vertical' })}>
            <div mix={attachment.media({ variant })} />
            <div mix={attachment.actions()} />
          </div>
        ))}
      </div>,
    )
    let [image, icon] = [...container.querySelectorAll('[data-slot="attachment-actions"]')].map(
      (actions) => getComputedStyle(actions).backgroundColor,
    )

    assert.notEqual(image, 'rgba(0, 0, 0, 0)')
    assert.equal(icon, 'rgba(0, 0, 0, 0)')
  })

  it('puts the actions over the top end of a vertical attachment, mirrored in right-to-left text', async (t) => {
    let { container } = mount(
      t,
      <div style={tokens}>
        {(['ltr', 'rtl'] as const).map((dir) => (
          <div key={dir} dir={dir} mix={attachment({ orientation: 'vertical' })}>
            <div mix={attachment.media({ variant: 'image' })}>
              <img src={photo} alt="" mix={attachment.image()} />
            </div>
            <div mix={attachment.content()}>
              <span mix={attachment.title()}>desk.png</span>
            </div>
            <div mix={attachment.actions()}>
              <button aria-label="Remove desk.png" mix={attachment.action()}>
                <svg />
              </button>
            </div>
          </div>
        ))}
      </div>,
    )
    let [ltr, rtl] = [...container.querySelectorAll('[data-slot="attachment"]')]
    let place = (root: Element) => {
      let card = root.getBoundingClientRect()
      let actions = root.querySelector('[data-slot="attachment-actions"]')!.getBoundingClientRect()
      return { top: Math.round(actions.top - card.top), start: Math.round(card.right - actions.right) }
    }

    assert.equal(Math.round(ltr.getBoundingClientRect().width), 120)
    // 12px inside the card's 1px border.
    assert.deepEqual(place(ltr), { top: 13, start: 13 })
    let mirrored = rtl.getBoundingClientRect()
    let rtlActions = rtl.querySelector('[data-slot="attachment-actions"]')!.getBoundingClientRect()
    assert.equal(Math.round(rtlActions.left - mirrored.left), 13)
  })

  it('marks idle with a dashed border and error in red, and dims an image until it is done', async (t) => {
    let { container } = mount(
      t,
      <div style={tokens}>
        {(['idle', 'uploading', 'error', 'done'] as const).map((state) => (
          <div key={state} mix={attachment({ state })}>
            <div mix={attachment.media({ variant: 'image' })} />
            <div mix={attachment.content()}>
              <span mix={attachment.title()}>{state}</span>
              <span mix={attachment.description()}>{state}</span>
            </div>
          </div>
        ))}
      </div>,
    )
    let [idle, uploading, error, done] = [...container.querySelectorAll('[data-slot="attachment"]')]
    let style = (root: Element, slot: string) => getComputedStyle(root.querySelector(`[data-slot="${slot}"]`)!)

    assert.equal(getComputedStyle(idle).borderTopStyle, 'dashed')
    assert.equal(getComputedStyle(done).borderTopStyle, 'solid')
    assert.notEqual(getComputedStyle(error).borderTopColor, getComputedStyle(done).borderTopColor)
    assert.notEqual(style(error, 'attachment-description').color, style(done, 'attachment-description').color)
    assert.equal(style(uploading, 'attachment-media').opacity, '0.6')
    assert.equal(style(done, 'attachment-media').opacity, '1')
    assert.equal(style(idle, 'attachment-media').opacity, '1')
    // The title shimmers only while the file uploads or processes.
    assert.equal(style(uploading, 'attachment-title').backgroundClip, 'text')
    assert.notEqual(style(done, 'attachment-title').backgroundClip, 'text')
  })

  it('keeps each attachment in a group at its width, as a snap point in a row that scrolls', async (t) => {
    let { container } = mount(
      t,
      <div style={{ ...tokens, width: '320px' }}>
        <div mix={attachment.group()}>
          {['a.pdf', 'b.pdf', 'c.pdf'].map((name) => (
            <div key={name} style={{ width: '16rem' }} mix={attachment()}>
              <div mix={attachment.content()}>
                <span mix={attachment.title()}>{name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>,
    )
    let group = container.querySelector('[data-slot="attachment-group"]') as HTMLElement
    let first = container.querySelector('[data-slot="attachment"]') as HTMLElement

    assert.equal(Math.round(first.getBoundingClientRect().width), 256)
    assert.ok(group.scrollWidth > group.clientWidth, 'the row scrolls')
    assert.equal(group.getBoundingClientRect().width, 320)
    assert.equal(getComputedStyle(first).scrollSnapAlign, 'start')
  })

  it("lines a group's first card up with the group's edge, and keeps its focus ring inside the row", async (t) => {
    let { container } = mount(
      t,
      <div style={{ ...tokens, width: '320px' }}>
        <div mix={attachment.group()}>
          <div mix={attachment()}>
            <div mix={attachment.content()}>
              <span mix={attachment.title()}>a.pdf</span>
            </div>
            <a href="#a" aria-label="Open a.pdf" mix={attachment.trigger()} />
          </div>
        </div>
      </div>,
    )
    let group = container.querySelector('[data-slot="attachment-group"]')!.getBoundingClientRect()
    let card = container.querySelector('[data-slot="attachment"]')!
    assert.equal(card.getBoundingClientRect().left, group.left)

    container.querySelector('a')!.focus({ focusVisible: true } as FocusOptions)
    let { outlineStyle, outlineWidth, outlineOffset } = getComputedStyle(card)
    assert.equal(outlineStyle, 'solid')
    assert.ok(Number.parseFloat(outlineWidth) + Number.parseFloat(outlineOffset) <= 0, `drawn at ${outlineOffset}`)
  })
})
