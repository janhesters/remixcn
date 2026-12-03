import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { ExampleGuard } from './example-guard.tsx'

async function statusText(status: Element, includes: string) {
  for (let attempt = 0; attempt < 50; attempt++) {
    if (status.textContent?.includes(includes)) return status.textContent
    await new Promise((resolve) => setTimeout(resolve, 20))
  }
  return status.textContent ?? ''
}

describe('ExampleGuard in the browser', () => {
  it('says what a form would send, without showing a password', async (t) => {
    let { container, cleanup } = render(
      <div data-docs-preview="">
        <div data-docs-canvas="">
          <form action="/login">
            <input name="email" defaultValue="m@example.com" />
            <input name="password" type="password" defaultValue="correct horse battery" />
            <button type="submit">Login</button>
          </form>
        </div>
        <ExampleGuard />
      </div>,
    )
    t.after(cleanup)

    container.querySelector('form')!.requestSubmit()
    let status = container.querySelector('[data-docs-example-status]')!
    let text = await statusText(status, 'would send')

    assert.ok(text.includes('email=m@example.com'), text)
    assert.ok(text.includes('password=(hidden)'), text)
    assert.ok(!text.includes('correct horse battery'), text)
  })
})
