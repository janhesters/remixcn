// Direction's lead on the static build, as GitHub Pages serves it (#243).
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { href } from '../apps/docs/app/site.ts'
import type { Page } from './site.ts'
import { example, exampleStatus, open, useSiteBuild, waitForText } from './site.ts'

useSiteBuild()

const direction = href('docs/components/direction/')
const password = 'synthetic-password-243'

/** The footer's room below its last button and below its message, and the message's place under that button. */
function readFooter(page: Page) {
  return example(page, 'DirectionDemo')
    .locator('[data-slot="card-footer"]')
    .evaluate((footer) => {
      let buttons = [...footer.querySelectorAll('button')]
      let status = footer.querySelector('[role="status"]')!
      let bottom = footer.getBoundingClientRect().bottom - parseFloat(getComputedStyle(footer).paddingBlockEnd)
      let message = status.getBoundingClientRect()
      let lastButton = buttons.at(-1)!.getBoundingClientRect()
      // Firefox leaves a hair below zero, which rounds to -0.
      let px = (value: number) => Math.round(value) || 0
      return {
        belowButtons: px(bottom - lastButton.bottom),
        belowMessage: px(bottom - message.bottom),
        gap: px(message.top - lastButton.bottom),
        buttonGap: px(lastButton.top - buttons[0]!.getBoundingClientRect().bottom),
        lines: px(message.height / parseFloat(getComputedStyle(status).lineHeight)),
        overflow: status.scrollWidth - status.clientWidth,
      }
    })
}

describe("Direction's login card", () => {
  it('keeps no space for its empty status, then shows the message below the buttons', async (t) => {
    let { page, problems } = await open(t, direction)
    let demo = example(page, 'DirectionDemo')
    let email = demo.getByLabel('البريد الإلكتروني')
    let secret = demo.getByLabel('كلمة المرور')
    let status = demo.locator('[data-slot="card-footer"]').getByRole('status')
    let mounted = await status.elementHandle()

    assert.equal(await status.textContent(), '')
    assert.equal((await readFooter(page)).belowButtons, 0)

    // The browser refuses the empty form, so nothing is announced.
    await demo.getByRole('button', { name: 'تسجيل الدخول', exact: true }).click()
    assert.equal(await email.evaluate((input) => input === document.activeElement), true)
    assert.equal(await status.textContent(), '')
    assert.equal((await readFooter(page)).belowButtons, 0)

    await email.fill('reader@example.com')
    await secret.fill(password)
    await secret.press('Enter')
    await waitForText(status, 'هذا مثال، فلم يُرسَل شيء.')

    // The live region that was there from the start took the message, so it's announced.
    assert.equal(await status.evaluate((element, first) => element === first, mounted), true)
    let shown = await readFooter(page)
    assert.equal(shown.gap, shown.buttonGap)
    assert.equal(shown.belowMessage, 0)
    assert.equal(await email.inputValue(), 'reader@example.com')
    assert.equal(await secret.inputValue(), password)
    assert.deepEqual(problems, [])
  })

  it('wraps its message inside the card on a narrow touch screen with text at 200%', async (t) => {
    let { page } = await open(t, direction, { width: 320, height: 640, touch: true })
    await page.addStyleTag({ content: ':root { font-size: 200% }' })
    let demo = example(page, 'DirectionDemo')

    await demo.getByLabel('البريد الإلكتروني').fill('reader@example.com')
    await demo.getByLabel('كلمة المرور').fill(password)
    await demo.getByRole('button', { name: 'تسجيل الدخول', exact: true }).tap()
    await waitForText(demo.getByRole('status'), 'هذا مثال، فلم يُرسَل شيء.')
    // Regression: Chromium may keep a tapped button pressed for a moment, 1px lower, so the gap below it read 15px instead of 16px; https://github.com/janhesters/remixcn/actions/runs/51682082707/job/159759727492
    await demo.locator('button:active').waitFor({ state: 'detached' })

    let shown = await readFooter(page)
    assert.ok(shown.lines > 1, `the message takes ${shown.lines} lines`)
    assert.equal(shown.overflow, 0)
    assert.equal(shown.gap, shown.buttonGap)
    assert.equal(shown.belowMessage, 0)
  })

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
