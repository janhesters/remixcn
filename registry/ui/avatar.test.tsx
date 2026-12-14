import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import { avatar } from './avatar.tsx'

describe('avatar', () => {
  it('renders the image with its alt text over the fallback, which names the avatar, with no status yet', async () => {
    let html = await renderToString(
      <span mix={avatar()}>
        <img src="/avatars/ada.png" alt="Ada Lovelace" mix={avatar.image()} />
        <span mix={avatar.fallback()}>AL</span>
      </span>,
    )
    let root = attributes(html, 'slot:avatar')
    let image = attributes(html, 'img')

    assert.equal(root.get('data-size'), 'default')
    assert.equal(root.get('data-image-root'), '')
    assert.equal(root.has('data-image-status'), false)
    assert.equal(image.get('data-slot'), 'avatar-image')
    assert.equal(image.get('src'), '/avatars/ada.png')
    // The alt text stays the caller's, and the browser paints the image over the fallback without JavaScript.
    // Until a script reads that it loaded, the fallback names the avatar, so it reads one name.
    assert.equal(image.get('alt'), 'Ada Lovelace')
    assert.equal(image.get('aria-hidden'), 'true')
    assert.equal(image.has('hidden'), false)
    assert.equal(image.has('data-image-status'), false)
    assert.equal(attributes(html, 'slot:avatar-fallback').has('hidden'), false)
    assert.equal(text(html), 'AL')
  })

  it('renders the small and large sizes', async () => {
    for (let size of ['sm', 'lg'] as const) {
      let root = attributes(await renderToString(<span mix={avatar({ size })} />), 'span')

      assert.equal(root.get('data-size'), size)
    }
  })

  it('delays the fallback with a CSS rule, so the wait holds without JavaScript and your style stays', async () => {
    let delayed = attributes(
      await renderToString(
        <span style="color: red" mix={avatar.fallback({ delay: 600 })}>
          AL
        </span>,
      ),
      'span',
    )
    let plain = attributes(await renderToString(<span mix={avatar.fallback()}>AL</span>), 'span')

    assert.equal(delayed.get('data-delayed'), '')
    assert.equal(delayed.get('style'), 'color: red')
    assert.notEqual(delayed.get('class'), plain.get('class'))
    assert.equal(plain.has('data-delayed'), false)
  })

  it('renders the badge, group and count parts on the elements you choose', async () => {
    let html = await renderToString(
      <div mix={avatar.group()}>
        <span mix={avatar()}>
          <span mix={avatar.fallback()}>AL</span>
          <span role="img" aria-label="Online" mix={avatar.badge()} />
        </span>
        <div mix={avatar.groupCount()}>+3</div>
      </div>,
    )

    assert.deepEqual(
      tags(html).map((tag) => `${tag.name} ${tag.attributes.get('data-slot')}`),
      ['div avatar-group', 'span avatar', 'span avatar-fallback', 'span avatar-badge', 'div avatar-group-count'],
    )
    assert.equal(attributes(html, 'slot:avatar-badge').get('aria-label'), 'Online')
  })

  it('keeps a data-slot you set yourself', async () => {
    let html = await renderToString(<span data-slot="profile-photo" mix={avatar()} />)

    assert.equal(attributes(html, 'span').get('data-slot'), 'profile-photo')
  })
})
