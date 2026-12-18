import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'
import { matchFields } from './match-fields.tsx'

const mismatch = "Passwords don't match."

/** Waits until check passes, since a changed option takes effect in a queued task. */
async function until(check: () => void, timeout = 1000) {
  let started = performance.now()
  for (;;) {
    try {
      return check()
    } catch (error) {
      if (performance.now() - started > timeout) throw error
      await new Promise((resolve) => setTimeout(resolve, 10))
    }
  }
}

const fields = (password: string, confirmation: string) => [
  <input type="password" name="password" defaultValue={password} />,
  <input type="password" name="confirm-password" defaultValue={confirmation} />,
  <input type="password" name="repeat" defaultValue={confirmation} />,
]

const inputs = (form: HTMLFormElement) => ({
  password: form.elements.namedItem('password') as HTMLInputElement,
  confirmation: form.elements.namedItem('confirm-password') as HTMLInputElement,
  repeat: form.elements.namedItem('repeat') as HTMLInputElement,
})

function type(input: HTMLInputElement, value: string) {
  input.value = value
  input.dispatchEvent(new Event('input', { bubbles: true }))
}

describe('matchFields() on a plain form', () => {
  it('adds nothing to the server HTML, so the browser validates the fields as written until the script runs', async () => {
    let html = await serverHtml(
      <form method="post" mix={matchFields({ field: 'password', confirmation: 'confirm-password' })}>
        {fields('secret-one', 'secret-two')}
      </form>,
    )
    let form = new DOMParser().parseFromString(html, 'text/html').querySelector('form')!
    assert.deepEqual(form.getAttributeNames(), ['method'])
  })

  it('refuses a hydrated confirmation that already differs, and follows what the reader types', async (t) => {
    let mount = await mountMixins<HTMLFormElement>(
      t,
      <form method="post" mix={matchFields({ field: 'password', confirmation: 'confirm-password' })}>
        {fields('secret-one', 'secret-two')}
      </form>,
      { server: true },
    )
    let { password, confirmation } = inputs(mount.element)
    assert.equal(confirmation.validationMessage, mismatch)
    assert.equal(mount.element.checkValidity(), false)

    await mount.act(() => type(confirmation, 'secret-one'))
    assert.equal(confirmation.validationMessage, '')
    assert.equal(mount.element.checkValidity(), true)

    await mount.act(() => type(password, 'secret-three'))
    assert.equal(confirmation.validationMessage, mismatch)
    assert.equal(password.validationMessage, '', 'only the confirmation is refused')
  })

  it('takes a new message and a new confirmation, and clears what it set on the one it left', async (t) => {
    let form = (options: { confirmation: string; message?: string }) => (
      <form method="post" mix={matchFields({ field: 'password', ...options })}>
        {fields('secret-one', 'secret-two')}
      </form>
    )
    let mount = await mountMixins<HTMLFormElement>(t, form({ confirmation: 'confirm-password' }))
    let { confirmation, repeat } = inputs(mount.element)
    assert.equal(confirmation.validationMessage, mismatch)

    await mount.update({ element: form({ confirmation: 'confirm-password', message: 'Type the same password.' }) })
    await until(() => assert.equal(confirmation.validationMessage, 'Type the same password.'))

    await mount.update({ element: form({ confirmation: 'repeat' }) })
    await until(() => assert.equal(repeat.validationMessage, mismatch))
    assert.equal(confirmation.validationMessage, '', 'the confirmation it left is valid again')
  })

  it('clears the message it set once removed, while the form and its fields stay', async (t) => {
    let mount = await mountMixins<HTMLFormElement>(
      t,
      <form method="post" mix={matchFields({ field: 'password', confirmation: 'confirm-password' })}>
        {fields('secret-one', 'secret-two')}
      </form>,
    )
    let element = mount.element
    let { confirmation } = inputs(element)
    assert.equal(confirmation.validationMessage, mismatch)

    await mount.update({ element: <form method="post">{fields('secret-one', 'secret-two')}</form> })
    assert.equal(mount.element, element)
    assert.equal(confirmation.validationMessage, '')
    await mount.act(() => type(confirmation, 'secret-four'))
    assert.equal(confirmation.validationMessage, '', 'typing no longer sets it')
  })

  it("leaves a caller's own message on a confirmation that matches", async (t) => {
    let mount = await mountMixins<HTMLFormElement>(
      t,
      <form method="post" mix={matchFields({ field: 'password', confirmation: 'confirm-password' })}>
        {fields('secret-one', 'secret-one')}
      </form>,
    )
    let { confirmation } = inputs(mount.element)
    confirmation.setCustomValidity('Choose a password you have not used before.')

    await mount.act(() => type(confirmation, 'secret-one'))
    assert.equal(confirmation.validationMessage, 'Choose a password you have not used before.')
  })

  it('refuses nothing while the field it repeats is missing', async (t) => {
    let mount = await mountMixins<HTMLFormElement>(
      t,
      <form method="post" mix={matchFields({ field: 'missing', confirmation: 'confirm-password' })}>
        {fields('secret-one', 'secret-two')}
      </form>,
    )
    assert.equal(inputs(mount.element).confirmation.validationMessage, '')
    assert.equal(mount.element.checkValidity(), true)
  })
})
