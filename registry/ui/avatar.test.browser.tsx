import { on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { avatar, onAvatarStatus } from './avatar.tsx'
import type { AvatarSize, ImageStatus } from './avatar.tsx'

const photo = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8" fill="teal"/></svg>',
)}`
const broken = 'data:image/png;base64,AAAA'

/** A new URL each call, so no test finds it in the browser's image cache, and it loads a little later. */
function freshPhoto(t: TestContext) {
  let url = URL.createObjectURL(
    new Blob(['<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8"/></svg>'], {
      type: 'image/svg+xml',
    }),
  )
  t.after(() => URL.revokeObjectURL(url))
  return url
}

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

/** The time bound and polling pace this file's waits keep with `t.waitFor()`. */
const patience = { timeout: 3000, interval: 10 }

const shows = (element: Element | null) =>
  !!element && getComputedStyle(element).display !== 'none' && getComputedStyle(element).visibility !== 'hidden'

/** Reads what a user sees of one avatar: its image, and its fallback's text when it shows. */
function state(root: Element) {
  let image = root.querySelector('img')
  let fallback = root.querySelector('[data-slot="avatar-fallback"]')
  return {
    image: !image ? 'none' : shows(image) ? 'shown' : 'hidden',
    fallback: shows(fallback) ? fallback!.textContent : null,
  }
}

const statusOf = (root: Element) => root.getAttribute('data-image-status')

function avatarAt(container: HTMLElement, index = 0) {
  let root = container.querySelectorAll('[data-slot="avatar"]')[index]
  assert.ok(root, `no avatar ${index}`)
  return root
}

interface PickerProps {
  initial: string
  next: string
  keyed?: boolean
  statuses?: ImageStatus[]
}

// Swaps the image source with a button, as a profile form does after an upload.
function Picker(handle: Handle<PickerProps>) {
  let src = handle.props.initial
  let size: AvatarSize = 'default'

  return () => (
    <div>
      <button
        type="button"
        data-action="swap"
        mix={on('click', () => {
          src = src === handle.props.initial ? handle.props.next : handle.props.initial
          void handle.update()
        })}
      >
        Swap
      </button>
      <button
        type="button"
        data-action="resize"
        mix={on('click', () => {
          size = size === 'default' ? 'lg' : 'default'
          void handle.update()
        })}
      >
        Resize
      </button>
      <span mix={[avatar({ size }), onAvatarStatus((event) => void handle.props.statuses?.push(event.status))]}>
        <img key={handle.props.keyed ? src : undefined} src={src} alt="Ada Lovelace" mix={avatar.image()} />
        <span mix={avatar.fallback()}>AL</span>
      </span>
    </div>
  )
}

function click(container: HTMLElement, action: string) {
  ;(container.querySelector(`[data-action="${action}"]`) as HTMLButtonElement).click()
}

describe('avatar.image() on a plain image', () => {
  it('writes the status on the image alone and announces it from the image', async (t) => {
    let statuses: string[] = []
    let mount = await mountMixins<HTMLImageElement>(
      t,
      <img
        src={photo}
        alt="Ada Lovelace"
        mix={[avatar.image(), onAvatarStatus((event) => void statuses.push(event.status))]}
      />,
    )

    await t.waitFor(
      () => assert.ok(mount.element.getAttribute('data-image-status') === 'loaded', 'the image loads'),
      patience,
    )
    await t.waitFor(() => assert.ok(statuses.includes('loaded'), 'the event arrives'), patience)

    assert.equal(mount.element.getAttribute('data-slot'), 'avatar-image')
    assert.equal(mount.element.getAttribute('alt'), 'Ada Lovelace')
    assert.equal(statuses.at(-1), 'loaded')
    await t.waitFor(
      () => assert.ok(!mount.element.hasAttribute('aria-hidden'), 'the loaded image takes over the name'),
      patience,
    )
  })

  it('keeps an image that is loading or failed out of the accessibility tree, so the fallback names the avatar', async (t) => {
    let mount = await mountMixins<HTMLImageElement>(t, <img src={broken} alt="Ada Lovelace" mix={avatar.image()} />)

    assert.equal(mount.element.getAttribute('aria-hidden'), 'true')
    await t.waitFor(
      () => assert.ok(mount.element.getAttribute('data-image-status') === 'error', 'the image fails'),
      patience,
    )
    assert.equal(mount.element.getAttribute('aria-hidden'), 'true')
    assert.equal(mount.element.getAttribute('alt'), 'Ada Lovelace')
  })

  it('sends a bubbling event that carries the status', async (t) => {
    let seen: Array<{ status: string; bubbles: boolean; target: EventTarget | null }> = []
    let { container } = mount(
      t,
      <div
        mix={onAvatarStatus(
          (event) => void seen.push({ status: event.status, bubbles: event.bubbles, target: event.target }),
        )}
      >
        <img src={broken} alt="" mix={avatar.image()} />
      </div>,
    )

    await t.waitFor(
      () =>
        assert.ok(
          seen.some((event) => event.status === 'error'),
          'the failure is announced',
        ),
      patience,
    )

    let failure = seen.find((event) => event.status === 'error')!
    assert.equal(failure.bubbles, true)
    assert.equal(failure.target, container.querySelector('img'))
  })

  it('takes the status off the image and the avatar when it is removed', async (t) => {
    let mount = await mountMixins<HTMLImageElement>(t, <img src={photo} alt="" mix={avatar.image()} />, {
      within: (element) => <span mix={avatar()}>{element}</span>,
    })
    let root = mount.element.parentElement!
    await t.waitFor(() => assert.ok(statusOf(root) === 'loaded', 'the image loads'), patience)

    await mount.update({ element: <img src={photo} alt="" /> })

    assert.equal(mount.element.hasAttribute('data-image-status'), false)
    assert.equal(statusOf(root), null)
  })
})

describe('avatar in the browser', () => {
  it('shows a loaded image with its alt text and hides the fallback', async (t) => {
    let statuses: ImageStatus[] = []
    let { container } = mount(t, <Picker initial={photo} next={broken} statuses={statuses} />)

    await t.waitFor(() => assert.ok(statusOf(avatarAt(container)) === 'loaded', 'the image loads'), patience)

    assert.deepEqual(state(avatarAt(container)), { image: 'shown', fallback: null })
    await t.waitFor(() => assert.ok(statuses.at(-1) === 'loaded', 'the event arrives'), patience)
  })

  it('shows the fallback while a new image loads, so the avatar never shows a blank', async (t) => {
    let { container } = mount(t, <Picker initial={freshPhoto(t)} next={broken} />)
    let root = avatarAt(container)

    assert.equal(statusOf(root), 'loading')
    assert.deepEqual(state(root), { image: 'hidden', fallback: 'AL' })
    await t.waitFor(() => assert.ok(statusOf(root) === 'loaded', 'the image loads'), patience)
    assert.deepEqual(state(root), { image: 'shown', fallback: null })
  })

  it('swaps a failed image for the fallback, so no broken image or alt text shows', async (t) => {
    let statuses: ImageStatus[] = []
    let { container } = mount(t, <Picker initial={broken} next={photo} statuses={statuses} />)

    await t.waitFor(() => assert.ok(statusOf(avatarAt(container)) === 'error', 'the image fails'), patience)

    assert.deepEqual(state(avatarAt(container)), { image: 'hidden', fallback: 'AL' })
    await t.waitFor(() => assert.ok(statuses.at(-1) === 'error', 'the event arrives'), patience)
  })

  it('follows a changed source, both ways', async (t) => {
    let { container, act } = mount(t, <Picker initial={photo} next={broken} />)
    let root = avatarAt(container)
    await t.waitFor(() => assert.ok(statusOf(root) === 'loaded', 'the first image loads'), patience)

    await act(() => click(container, 'swap'))
    await t.waitFor(() => assert.ok(statusOf(root) === 'error', 'the new source fails'), patience)
    assert.deepEqual(state(root), { image: 'hidden', fallback: 'AL' })
    await t.waitFor(
      () => assert.ok(root.querySelector('img')!.getAttribute('aria-hidden') === 'true', 'the fallback names it again'),
      patience,
    )

    await act(() => click(container, 'swap'))
    await t.waitFor(() => assert.ok(statusOf(root) === 'loaded', 'the first source loads again'), patience)
    assert.deepEqual(state(root), { image: 'shown', fallback: null })
    await t.waitFor(
      () => assert.ok(!root.querySelector('img')!.hasAttribute('aria-hidden'), 'the image names it again'),
      patience,
    )
  })

  it('ignores a late load event for an image it has replaced', async (t) => {
    let { container, act } = mount(t, <Picker initial={photo} next={broken} keyed />)
    let root = avatarAt(container)
    await t.waitFor(() => assert.ok(statusOf(root) === 'loaded', 'the first image loads'), patience)
    let replaced = root.querySelector('img')!

    await act(() => click(container, 'swap'))
    await t.waitFor(() => assert.ok(statusOf(root) === 'error', 'the new image fails'), patience)
    assert.notEqual(root.querySelector('img'), replaced)

    await act(() => replaced.dispatchEvent(new Event('load')))

    assert.deepEqual(state(root), { image: 'hidden', fallback: 'AL' })
  })

  it('ignores a late load event for the source it had before on the same image', async (t) => {
    let { container, act } = mount(t, <Picker initial={photo} next={broken} />)
    let root = avatarAt(container)
    await t.waitFor(() => assert.ok(statusOf(root) === 'loaded', 'the first image loads'), patience)
    let image = root.querySelector('img')!

    await act(() => click(container, 'swap'))
    await t.waitFor(() => assert.ok(statusOf(root) === 'error', 'the new source fails'), patience)
    await act(() => image.dispatchEvent(new Event('load')))

    assert.deepEqual(state(root), { image: 'hidden', fallback: 'AL' })
  })

  it('keeps its status when the avatar renders again, and keeps its box size while the image loads or fails', async (t) => {
    let { container, act } = mount(
      t,
      <div>
        <Picker initial={photo} next={broken} />
        <Picker initial={broken} next={photo} />
      </div>,
    )
    let [loaded, failed] = [avatarAt(container, 0), avatarAt(container, 1)]
    let before = failed.getBoundingClientRect()
    await t.waitFor(
      () => assert.ok(statusOf(loaded) === 'loaded' && statusOf(failed) === 'error', 'both settle'),
      patience,
    )

    assert.deepEqual(
      [state(loaded), state(failed)],
      [
        { image: 'shown', fallback: null },
        { image: 'hidden', fallback: 'AL' },
      ],
    )
    let after = failed.getBoundingClientRect()
    assert.deepEqual([after.width, after.height], [before.width, before.height])
    assert.equal(loaded.getBoundingClientRect().width, after.width)

    await act(() => (container.querySelector('[data-action="resize"]') as HTMLButtonElement).click())

    assert.equal(loaded.getAttribute('data-size'), 'lg')
    assert.equal(statusOf(loaded), 'loaded')
    assert.deepEqual(state(loaded), { image: 'shown', fallback: null })
  })

  it('shows the fallback again when the image is removed', async (t) => {
    function Removable(handle: Handle) {
      let showImage = true
      return () => (
        <div>
          <button
            type="button"
            data-action="remove"
            mix={on('click', () => {
              showImage = false
              void handle.update()
            })}
          >
            Remove photo
          </button>
          <span mix={avatar()}>
            {showImage ? <img src={photo} alt="Ada Lovelace" mix={avatar.image()} /> : null}
            <span mix={avatar.fallback()}>AL</span>
          </span>
        </div>
      )
    }
    let { container, act } = mount(t, <Removable />)
    await t.waitFor(() => assert.ok(statusOf(avatarAt(container)) === 'loaded', 'the image loads'), patience)

    await act(() => click(container, 'remove'))

    assert.deepEqual(state(avatarAt(container)), { image: 'none', fallback: 'AL' })
    assert.equal(statusOf(avatarAt(container)), null)
  })

  it('hides the fallback of a loaded image in an avatar with a data-slot of your own', async (t) => {
    let { container } = mount(
      t,
      <span data-slot="profile-avatar" mix={avatar()}>
        <img src={photo} alt="Ada Lovelace" mix={avatar.image()} />
        <span mix={avatar.fallback()}>AL</span>
      </span>,
    )
    let root = container.querySelector('[data-slot="profile-avatar"]')!
    await t.waitFor(() => assert.ok(statusOf(root) === 'loaded', 'the image loads'), patience)

    assert.deepEqual(state(root), { image: 'shown', fallback: null })
  })

  it('shows the fallback of an avatar without an image', async (t) => {
    let { container } = mount(
      t,
      <span mix={avatar()}>
        <span mix={avatar.fallback()}>AL</span>
      </span>,
    )

    assert.deepEqual(state(avatarAt(container)), { image: 'none', fallback: 'AL' })
  })

  it('waits the fallback delay with CSS, beside a style you pass', async (t) => {
    let { container } = mount(
      t,
      <span mix={avatar()}>
        <span style="color: rgb(255, 0, 0)" mix={avatar.fallback({ delay: 600 })}>
          AL
        </span>
      </span>,
    )
    let fallback = container.querySelector('[data-slot="avatar-fallback"]')!

    assert.equal(getComputedStyle(fallback).animationDuration, '0.6s')
    assert.equal(getComputedStyle(fallback).color, 'rgb(255, 0, 0)')
  })

  it('stacks the image over the fallback in a box of a fixed size', async (t) => {
    let { container } = mount(
      t,
      <span style={{ '--spacing': '4px' }} mix={avatar()}>
        <img src={photo} alt="Ada Lovelace" mix={avatar.image()} />
        <span mix={avatar.fallback()}>AL</span>
      </span>,
    )
    let root = avatarAt(container)
    let image = root.querySelector('img')!

    assert.equal(getComputedStyle(image).position, 'absolute')
    assert.deepEqual([root.getBoundingClientRect().width, root.getBoundingClientRect().height], [32, 32])
    await t.waitFor(() => assert.ok(statusOf(root) === 'loaded', 'the image loads'), patience)
    assert.deepEqual([image.getBoundingClientRect().width, image.getBoundingClientRect().height], [32, 32])
  })
})

describe('avatar from the server HTML', () => {
  it('hydrates the server HTML of an image that loaded or failed, and shows the right part', async (t) => {
    for (let [src, expected] of [
      [photo, { image: 'shown', fallback: null }],
      [broken, { image: 'hidden', fallback: 'AL' }],
    ] as const) {
      let element = <img src={src} alt="Ada Lovelace" mix={avatar.image()} />
      let within = (node: RemixNode) => (
        <span mix={avatar()}>
          {node}
          <span mix={avatar.fallback()}>AL</span>
        </span>
      )
      let preview = document.createElement('div')
      document.body.append(preview)
      preview.innerHTML = `<img src="${src}" alt="">`
      await t.waitFor(
        () => assert.ok((preview.querySelector('img') as HTMLImageElement).complete, 'the browser settles the image'),
        patience,
      )
      preview.remove()

      let mount = await mountMixins<HTMLImageElement>(t, element, { within, server: true })
      let root = mount.element.parentElement!
      assert.equal(mount.element.getAttribute('aria-hidden'), 'true', 'the server HTML names it by its fallback')
      await t.waitFor(
        () => assert.ok(statusOf(root) === (src === photo ? 'loaded' : 'error'), 'the status is read'),
        patience,
      )

      assert.deepEqual(state(root), expected)
      await t.waitFor(
        () =>
          assert.ok(
            mount.element.hasAttribute('aria-hidden') === (src !== photo),
            'a loaded image takes over the name, and a failed one leaves it to the fallback',
          ),
        patience,
      )
    }
  })
})
