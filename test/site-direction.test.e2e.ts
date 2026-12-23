// Direction's lead on the static build, as GitHub Pages serves it (#243).
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { href } from '../apps/docs/app/site.ts'
import { example, exampleStatus, open, useSiteBuild, waitForText } from './site.ts'

useSiteBuild()

const direction = href('docs/components/direction/')
const password = 'synthetic-password-243'

describe("Direction's login card", () => {
  it('keeps a typed password out of the page, its status and every request when it signs in', async (t) => {
    let { page, problems, departures } = await open(t, direction)
    let sent: string[] = []
    page.on('request', (request) => sent.push(`${request.url()} ${request.postData() ?? ''}`))
    let demo = example(page, 'DirectionDemo')

    await demo.getByLabel('البريد الإلكتروني').fill('reader@example.com')
    await demo.getByLabel('كلمة المرور').fill(password)
    await demo.getByRole('button', { name: 'تسجيل الدخول', exact: true }).click()

    await waitForText(demo.getByRole('status'), 'هذا مثال، فلم يُرسَل شيء.')
    assert.equal(await exampleStatus(page, 'DirectionDemo').textContent(), '')
    assert.equal((await page.evaluate(() => document.body.innerText)).includes(password), false)
    assert.deepEqual(
      sent.filter((request) => request.includes(password)),
      [],
    )
    assert.deepEqual(departures, [])
    assert.equal(new URL(page.url()).pathname, direction)
    assert.deepEqual(problems, [])
  })

  it("takes no text and no press while the card's own script hasn't loaded", async (t) => {
    let { page } = await open(t, direction, { block: '**/direction-example.tsx.js' })
    let sent: string[] = []
    page.on('request', (request) => sent.push(request.url()))
    let demo = example(page, 'DirectionDemo')
    let field = demo.getByLabel('كلمة المرور')
    await demo.scrollIntoViewIfNeeded()

    // The card stays inert, so neither the keyboard nor a real press reaches it.
    for (let target of [field, demo.locator('button[type="submit"]')]) {
      let box = (await target.boundingBox())!
      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
      await page.keyboard.type(password)
      await page.keyboard.press('Enter')
    }

    assert.equal(await field.inputValue(), '')
    assert.deepEqual(
      sent.filter((request) => request.includes(password) || new URL(request).search !== ''),
      [],
    )
    assert.equal(new URL(page.url()).pathname, direction)
  })
})
