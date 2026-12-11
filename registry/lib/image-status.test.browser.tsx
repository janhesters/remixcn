import * as assert from 'remix/assert'
import { render } from 'remix/component/test'
import type { RemixNode } from 'remix/component'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { imageStatus } from '#remixcn/lib/image-status.ts'
import type { ImageStatus } from '#remixcn/lib/image-status.ts'

/** A new PNG URL each call, so no test finds it in the browser's image cache. */
async function pngUrl(t: TestContext) {
  let canvas = document.createElement('canvas')
  canvas.width = 4
  canvas.height = 4
  canvas.getContext('2d')!.fillRect(0, 0, 4, 4)
  let blob = await new Promise<Blob>((resolve) => canvas.toBlob((png) => resolve(png!), 'image/png'))
  let url = URL.createObjectURL(blob)
  t.after(() => URL.revokeObjectURL(url))
  return url
}

/** A URL whose bytes no browser decodes as an image. */
function brokenUrl(t: TestContext) {
  let url = URL.createObjectURL(new Blob(['not an image'], { type: 'image/png' }))
  t.after(() => URL.revokeObjectURL(url))
  return url
}

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  let rerender = (next: RemixNode) => {
    result.root.render(next)
    result.root.flush()
  }
  return { ...result, rerender }
}

async function until(read: () => boolean, label: string) {
  let deadline = performance.now() + 3000
  while (!read()) {
    if (performance.now() > deadline) throw new Error(`Timed out waiting until ${label}`)
    await new Promise((resolve) => setTimeout(resolve, 10))
  }
}

/** Lets the mutation observer see a source a render just changed. */
const observed = () => new Promise<void>((resolve) => queueMicrotask(resolve))

const statusOf = (element: Element | null) => element?.getAttribute('data-image-status') ?? null

function recorder() {
  let seen: ImageStatus[] = []
  return { seen, onStatusChange: (status: ImageStatus) => void seen.push(status) }
}

describe('imageStatus', () => {
  it('marks an ordinary load loading, then loaded, on the image and its marked parent', async (t) => {
    let src = await pngUrl(t)
    let log = recorder()
    let { $ } = mount(
      t,
      <span data-image-root>
        <img src={src} alt="Ada Lovelace" mix={imageStatus(log)} />
      </span>,
    )
    let image = $('img')!
    let root = $('[data-image-root]')!

    assert.equal(statusOf(image), 'loading')
    assert.equal(statusOf(root), 'loading')
    await until(() => statusOf(root) === 'loaded', 'the image loads')
    assert.equal(statusOf(image), 'loaded')
    assert.deepEqual(log.seen, ['loading', 'loaded'])
    assert.equal(image.getAttribute('alt'), 'Ada Lovelace')
    assert.equal(image.hasAttribute('aria-hidden'), false)
  })

  it('reads an image that loaded or failed before it started, as before hydration, at once', async (t) => {
    let loaded = await pngUrl(t)
    let failed = brokenUrl(t)
    let log = recorder()
    let view = (mixed: boolean) => (
      <div>
        <span data-image-root data-testid="loaded">
          <img src={loaded} alt="" mix={mixed ? imageStatus(log) : undefined} />
        </span>
        <span data-image-root data-testid="failed">
          <img src={failed} alt="" mix={mixed ? imageStatus() : undefined} />
        </span>
      </div>
    )
    let { $, rerender } = mount(t, view(false))
    let images = [...document.querySelectorAll<HTMLImageElement>('[data-testid] img')]
    await until(() => images.every((image) => image.complete), 'both images settle')

    rerender(view(true))
    assert.equal(statusOf($('[data-testid="loaded"]')), 'loaded')
    assert.equal(statusOf($('[data-testid="failed"]')), 'error')
    assert.deepEqual(log.seen, ['loaded'])
  })

  it('ends a cached load as loaded', async (t) => {
    let src = await pngUrl(t)
    let warm = new Image()
    warm.src = src
    await warm.decode()

    let log = recorder()
    let { $ } = mount(
      t,
      <span data-image-root>
        <img src={src} alt="" mix={imageStatus(log)} />
      </span>,
    )

    await until(() => statusOf($('[data-image-root]')) === 'loaded', 'the cached image shows')
    assert.equal(log.seen.at(-1), 'loaded')
    assert.equal(log.seen.includes('error'), false)
  })

  it('marks a failed URL and an image without a source as error', async (t) => {
    let src = brokenUrl(t)
    let log = recorder()
    let { $ } = mount(
      t,
      <div>
        <span data-image-root data-testid="broken">
          <img src={src} alt="Broken" mix={imageStatus(log)} />
        </span>
        <span data-image-root data-testid="empty">
          <img alt="" mix={imageStatus()} />
        </span>
      </div>,
    )

    await until(() => statusOf($('[data-testid="broken"]')) === 'error', 'the image fails')
    assert.deepEqual(log.seen, ['loading', 'error'])
    assert.equal(statusOf($('[data-testid="broken"] img')), 'error')
    assert.equal(statusOf($('[data-testid="empty"]')), 'error')
  })

  it('follows a new source after a failure, and ignores a source it replaced before it loaded', async (t) => {
    let broken = brokenUrl(t)
    let good = await pngUrl(t)
    let replaced = await pngUrl(t)
    let log = recorder()
    let view = (src: string) => (
      <span data-image-root>
        <img src={src} alt="Invoice preview" mix={imageStatus(log)} />
      </span>
    )
    let { $, rerender } = mount(t, view(broken))
    let root = $('[data-image-root]')!
    await until(() => statusOf(root) === 'error', 'the first source fails')

    rerender(view(replaced))
    rerender(view(broken))
    await until(() => log.seen.length >= 4, 'both changes settle')
    await new Promise((resolve) => setTimeout(resolve, 50))
    assert.equal(statusOf(root), 'error')
    assert.equal(log.seen.includes('loaded'), false)

    rerender(view(good))
    await observed()
    assert.equal(statusOf(root), 'loading')
    await until(() => statusOf(root) === 'loaded', 'the new source loads')
    assert.equal(log.seen.at(-1), 'loaded')

    // A source a script sets, without a render, counts too.
    ;($('img') as HTMLImageElement).src = brokenUrl(t)
    await until(() => statusOf(root) === 'error', 'the scripted source fails')
  })

  it('takes the status off when the image or the mixin goes, and reports nothing after', async (t) => {
    let src = await pngUrl(t)
    let log = recorder()
    let view = (state: 'mixed' | 'plain' | 'gone') => (
      <span data-image-root>
        {state === 'gone' ? null : <img src={src} alt="" mix={state === 'mixed' ? imageStatus(log) : undefined} />}
      </span>
    )
    let { $, rerender } = mount(t, view('mixed'))
    let root = $('[data-image-root]')!
    await until(() => statusOf(root) === 'loaded', 'the image loads')

    rerender(view('plain'))
    let image = $('img') as HTMLImageElement
    assert.equal(statusOf(image), null)
    assert.equal(statusOf(root), null)

    let count = log.seen.length
    image.src = brokenUrl(t)
    await new Promise((resolve) => setTimeout(resolve, 100))
    assert.equal(statusOf(root), null)
    assert.equal(log.seen.length, count)

    rerender(view('mixed'))
    await until(() => statusOf(root) !== null, 'the mixin reads the image again')
    rerender(view('gone'))
    assert.equal(statusOf(root), null)
  })

  it('leaves another image’s status on the parent when one goes', async (t) => {
    let first = await pngUrl(t)
    let view = (images: { first: boolean; second?: string }) => (
      <span data-image-root>
        {images.first ? <img key="first" data-testid="first" src={first} alt="" mix={imageStatus()} /> : null}
        {images.second ? (
          <img key="second" data-testid="second" src={images.second} alt="" mix={imageStatus()} />
        ) : null}
      </span>
    )
    let { $, rerender } = mount(t, view({ first: true }))
    let root = $('[data-image-root]')!
    await until(() => statusOf(root) === 'loaded', 'the first image loads')

    rerender(view({ first: true, second: brokenUrl(t) }))
    await until(() => statusOf(root) === 'error', 'the second image fails')
    assert.equal(statusOf($('[data-testid="first"]')), 'loaded')

    rerender(view({ first: false, second: brokenUrl(t) }))
    await observed()
    assert.equal(statusOf(root), 'loading')
    await until(() => statusOf($('[data-testid="second"]')) === 'error', 'the second image fails again')
    assert.equal(statusOf(root), 'error')

    rerender(view({ first: false }))
    assert.equal(statusOf(root), null)
  })

  it('writes to the parent of a picture, and to no parent that isn’t marked', async (t) => {
    let src = await pngUrl(t)
    let { $ } = mount(
      t,
      <div>
        <span data-image-root data-testid="picture">
          <picture>
            <img src={src} alt="" mix={imageStatus()} />
          </picture>
        </span>
        <span data-testid="unmarked">
          <img src={src} alt="" mix={imageStatus()} />
        </span>
      </div>,
    )

    await until(() => statusOf($('[data-testid="picture"]')) === 'loaded', 'the picture loads')
    assert.equal(statusOf($('picture')), null)
    await until(() => statusOf($('[data-testid="unmarked"] img')) === 'loaded', 'the unmarked image loads')
    assert.equal(statusOf($('[data-testid="unmarked"]')), null)
  })
})
