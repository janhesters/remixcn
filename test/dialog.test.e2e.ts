import * as assert from 'remix/assert'
import { describe } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { checkClosing } from './closing.ts'
import { createDialogExamples } from './fixtures/dialog/server.tsx'
import { createHold } from './held-entry.ts'
import { phase, probe } from './phases.ts'
import { serveExamples } from './serve-examples.ts'

// Each test records its phases, so one that fails or never finishes says where it was (#423).
const it = probe('dialog')

// Pages open with reduced motion, so transitions take 0s and every read sees
// the final style. The motion test opts back in.
async function open(
  t: TestContext,
  { reducedMotion = 'reduce' as 'reduce' | 'no-preference', path = '/', hydrate = true } = {},
) {
  let { page, newPage } = await serveExamples(t, 'dialog', createDialogExamples)
  await page.emulateMedia({ colorScheme: 'light', reducedMotion })
  await page.goto(path)
  phase(t, 'open: navigated')
  if (hydrate) {
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    phase(t, 'open: hydrated')
  }
  return { page, newPage }
}

type Page = Awaited<ReturnType<typeof open>>['page']

type Section = 'dialog' | 'alert-dialog' | 'sheet'

/** The example titled `title` in a section of the page. Dialog and Sheet both have a "With form" and a "No close button". */
function example(page: Page, section: Section, title: string) {
  return page.locator(`section[aria-labelledby="${section}"] [data-example="${title}"]`)
}

const openDialog = (page: Page) => page.locator('dialog[open]').last()

/** Whether the engine runs invoker commands (commandfor and command), which open and close dialogs without a script. */
function hasInvokerCommands(page: Page) {
  return page.evaluate(() => 'command' in HTMLButtonElement.prototype)
}

/** The page's module scripts, which a held test keeps back so it can act before hydration. */
const isModule = (url: URL) => /\.(ts|tsx|js)$/.test(url.pathname)

/**
 * Opens a dialog from the trigger named `name` in an example, waits until
 * focus moved inside, and checks it opened the section's own kind of dialog,
 * or `slot` when the example opens another kind first.
 */
async function openFrom(
  page: Page,
  section: Section,
  title: string,
  name: string,
  { keyboard = false, slot = `${section}-content` } = {},
) {
  let trigger = example(page, section, title).getByRole('button', { name, exact: true })
  if (keyboard) {
    await trigger.focus()
    await page.keyboard.press('Enter')
  } else {
    await trigger.click()
  }
  await page.waitForFunction(() => document.activeElement?.closest('dialog[open]'))
  // The focus scope moves focus on the dialog's first frame, which WebKit
  // delays on a page it throttles. Wait for it, so each test starts from the
  // dialog's initial focus, not from where the browser put focus first.
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  assert.equal(await openDialog(page).getAttribute('data-slot'), slot, `${section} › ${title} › ${name}`)
  return trigger
}

/** Where focus is: the accessible text of the focused element and whether it sits in the open dialog. */
function focus(page: Page) {
  return page.evaluate(() => {
    let active = document.activeElement
    let dialog = [...document.querySelectorAll('dialog[open]')].at(-1)
    return {
      name:
        active?.getAttribute('aria-label') ??
        (active?.textContent?.trim() || active?.querySelector('[aria-label]')?.getAttribute('aria-label')) ??
        '',
      tag: active?.localName ?? '',
      inside: Boolean(dialog && active && dialog.contains(active)),
    }
  })
}

describe('Dialog examples', () => {
  it('keep Tab and Shift+Tab inside a modal dialog, then return focus to the trigger on Escape', async (t) => {
    let { page } = await open(t)
    let trigger = await openFrom(page, 'dialog', 'With form', 'Open Dialog', { keyboard: true })
    assert.deepEqual(await focus(page), { name: '', tag: 'input', inside: true })

    let forward: string[] = []
    for (let step = 0; step < 10; step++) {
      await page.keyboard.press('Tab')
      let { name, tag, inside } = await focus(page)
      assert.ok(inside, `Tab ${step + 1} left the dialog for ${tag} ${name}`)
      forward.push(name || tag)
    }
    // Username, Cancel, Save changes and the corner Close, then around to the Name field, never to the browser's toolbar.
    assert.deepEqual(forward.slice(0, 6), ['input', 'Cancel', 'Save changes', 'Close', 'input', 'input'])

    let backward: string[] = []
    for (let step = 0; step < 6; step++) {
      await page.keyboard.press('Shift+Tab')
      let { name, tag, inside } = await focus(page)
      assert.ok(inside, `Shift+Tab ${step + 1} left the dialog for ${tag} ${name}`)
      backward.push(name || tag)
    }
    // Ten Tabs end on the Name field. From there, around to Close and back through the dialog to Close again.
    assert.deepEqual(backward, ['Close', 'Save changes', 'Cancel', 'input', 'input', 'Close'])

    await page.keyboard.press('Escape')
    await openDialog(page)
      .waitFor({ state: 'detached' })
      .catch(() => {})
    assert.equal(await page.locator('dialog[open]').count(), 0)
    assert.equal(await trigger.evaluate((element) => element === document.activeElement), true)
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
  })

  it('keep Tab and Shift+Tab inside when a native radio group comes first', async (t) => {
    let { page } = await open(t)
    await openFrom(page, 'dialog', 'With choices', 'Reminder schedule', { keyboard: true })
    let radio = () => page.evaluate(() => (document.activeElement as HTMLInputElement).value)
    assert.equal(await radio(), 'biweekly', 'focus starts on the checked radio, the one stop of its group')

    await page.keyboard.press('Shift+Tab')
    assert.deepEqual(await focus(page), { name: 'Close', tag: 'button', inside: true })
    await page.keyboard.press('Tab')
    assert.equal(await radio(), 'biweekly')

    // The arrow keys move the check, and the group's stop with it.
    await page.keyboard.press('ArrowDown')
    assert.equal(await radio(), 'monthly')
    await page.keyboard.press('Shift+Tab')
    assert.deepEqual(await focus(page), { name: 'Close', tag: 'button', inside: true })
    await page.keyboard.press('Tab')
    assert.equal(await radio(), 'monthly')
  })

  it('make the page behind inert and stop it from scrolling while modal', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 800, height: 500 })
    await openFrom(page, 'dialog', 'With form', 'Open Dialog')

    await page.mouse.move(5, 5)
    await page.mouse.wheel(0, 400)
    await page.evaluate(() => new Promise(requestAnimationFrame))
    assert.equal(await page.evaluate(() => scrollY), 0, 'the wheel scrolls nothing behind the dialog')
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).overflowY), 'hidden')

    // A real click on the page behind lands on the backdrop and closes the dialog.
    await page.mouse.click(5, 5)
    assert.equal(await page.locator('dialog[open]').count(), 0)
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).overflowY), 'visible')
  })

  it('submit the fields of a dialog with the form around it', async (t) => {
    let { page } = await open(t)
    await openFrom(page, 'dialog', 'With form', 'Open Dialog')
    await openDialog(page).getByLabel('Name', { exact: true }).fill('Acme Labs AG')
    await openDialog(page).getByRole('button', { name: 'Save changes' }).click()

    await page.locator('[data-echo="fields"]').waitFor()
    assert.deepEqual(await page.locator('[data-echo="fields"] dd').allInnerTexts(), ['Acme Labs AG', '@peduarte'])
  })

  it('open and close natively without JavaScript, with Escape and the close buttons, and still submit', async (t) => {
    let { page, newPage } = await open(t, { hydrate: false })
    // A page without JavaScript never answers the watchdog's checks.
    let static_ = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await static_.goto('/')
    assert.equal(await static_.locator('dialog[open]').count(), 0)

    let trigger = example(static_, 'dialog', 'With form').getByRole('button', { name: 'Open Dialog' })
    await trigger.click()
    if (!(await hasInvokerCommands(page))) {
      // Without invoker commands, the trigger waits for the script, and nothing hidden becomes reachable.
      assert.equal(await static_.locator('dialog[open]').count(), 0)
      return
    }
    assert.equal(await openDialog(static_).evaluate((dialog) => dialog.matches(':modal')), true)
    await static_.keyboard.press('Escape')
    assert.equal(await static_.locator('dialog[open]').count(), 0)

    await trigger.click()
    await openDialog(static_).getByRole('button', { name: 'Close' }).click()
    assert.equal(await static_.locator('dialog[open]').count(), 0)

    await trigger.click()
    await openDialog(static_).getByRole('button', { name: 'Save changes' }).click()
    await static_.locator('[data-echo="fields"]').waitFor()
    assert.deepEqual(await static_.locator('[data-echo="fields"] dt').allInnerTexts(), ['name', 'username'])
  })

  it('run natively when the page renders them outside a client entry', async (t) => {
    let { page } = await open(t)
    let serverOnly = example(page, 'dialog', 'Server only')

    await serverOnly.getByRole('button', { name: 'Open native dialog' }).click()
    if (!(await hasInvokerCommands(page))) return assert.equal(await page.locator('dialog[open]').count(), 0)
    assert.equal(await openDialog(page).evaluate((dialog) => dialog.matches(':modal')), true)
    await openDialog(page).getByRole('button', { name: 'Close', exact: true }).first().click()
    assert.equal(await page.locator('dialog[open]').count(), 0)
  })

  it('read a dialog that starts open before any script runs, and make it modal once hydrated', async (t) => {
    let { page, newPage } = await open(t, { path: '/starts-open' })
    // A page without JavaScript never answers the watchdog's checks.
    let static_ = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await static_.goto('/starts-open')
    assert.equal(await static_.getByRole('heading', { name: 'New payment terms' }).isVisible(), true)
    assert.equal(await openDialog(static_).evaluate((dialog) => dialog.matches(':modal')), false)

    assert.equal(await openDialog(page).evaluate((dialog) => dialog.matches(':modal')), true)
    await page.waitForFunction(() => document.activeElement?.textContent === 'Got it')
    await page.keyboard.press('Escape')
    assert.equal(await page.locator('dialog[open]').count(), 0)
    await page.waitForFunction(() => document.activeElement?.textContent === 'Show notice')
  })

  it('render through the portal once hydrated, with the theme, direction and form around them', async (t) => {
    let { page } = await open(t)
    /** Where the dialog a trigger opens sits, and what it carries. */
    let placement = (section: string, title: string, name: string) =>
      page
        .locator(`section[aria-labelledby="${section}"] [data-example="${title}"], [data-panel="${title}"]`)
        .getByRole('button', { name, exact: true })
        .first()
        .evaluate((trigger) => {
          let dialog = document.getElementById(trigger.getAttribute('aria-controls') ?? '')!
          return {
            parent: dialog.parentElement === document.body ? 'body' : dialog.parentElement!.localName,
            beside: Boolean(trigger.closest('[data-example], [data-panel]')?.contains(dialog)),
            theme: dialog.getAttribute('data-theme'),
            dir: dialog.getAttribute('dir'),
            lang: dialog.getAttribute('lang'),
          }
        })

    assert.deepEqual(await placement('dialog', 'Not modal', 'Keyboard shortcuts'), {
      parent: 'body',
      beside: false,
      theme: null,
      dir: null,
      lang: null,
    })
    // A form around it keeps owning its fields, so it renders at the end of the form.
    assert.deepEqual(await placement('dialog', 'With form', 'Open Dialog'), {
      parent: 'form',
      beside: true,
      theme: null,
      dir: null,
      lang: null,
    })
    /** The theme, direction and language a dialog takes from where it sits. */
    let around = (section: string, title: string, name: string) =>
      page
        .locator(`section[aria-labelledby="${section}"] [data-example="${title}"], [data-panel="${title}"]`)
        .getByRole('button', { name, exact: true })
        .first()
        .evaluate((trigger) => {
          let dialog = document.getElementById(trigger.getAttribute('aria-controls') ?? '')!
          return {
            theme: dialog.closest('[data-theme]')?.getAttribute('data-theme') ?? null,
            dir: getComputedStyle(dialog).direction,
            lang: dialog.closest('[lang]')?.getAttribute('lang') ?? null,
          }
        })
    // A modal alert dialog stays where it's rendered, as a modal dialog does, so the theme and direction around it
    // reach it without a copy.
    let alert = await placement('alert-dialog', 'dark', 'Delete Chat')
    assert.deepEqual([alert.beside, alert.theme, alert.dir, alert.lang], [true, null, null, null])
    assert.deepEqual(await around('alert-dialog', 'dark', 'Delete Chat'), { theme: 'dark', dir: 'ltr', lang: 'en' })
    assert.equal((await placement('direction', 'تنبيه', 'Share Project')).beside, true)
    assert.deepEqual(await around('direction', 'تنبيه', 'Share Project'), { theme: null, dir: 'rtl', lang: 'ar' })

    await openFrom(page, 'alert-dialog', 'In a dialog', 'Open dialog', { slot: 'dialog-content' })
    await openDialog(page).getByRole('button', { name: 'Void invoice' }).click()
    await page.waitForFunction(() => document.querySelectorAll('dialog[open]').length === 2)
    // A modal dialog stays where it's rendered, and the alert dialog opened from it renders inside it, so the modal
    // dialog's subtree holds it.
    assert.deepEqual(
      await page.evaluate(() => {
        let [outer, inner] = [...document.querySelectorAll('dialog[open]')]
        return {
          outerInExample: Boolean(outer!.closest('[data-example]')),
          innerInOuter: outer!.contains(inner!),
        }
      }),
      { outerInExample: true, innerInOuter: true },
    )
  })

  it('keep a dialog the browser opened before the script ran open and in place, with focus and what was typed', async (t) => {
    let hold = createHold(t, { record: (step) => phase(t, step) })
    let { page } = await serveExamples(t, 'dialog', createDialogExamples)
    await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
    await hold.attach(page, isModule)
    // The module scripts wait, so the page never reaches DOMContentLoaded until they're released.
    await page.goto('/', { waitUntil: 'commit' })
    if (!(await hasInvokerCommands(page))) return hold.release()

    let form = example(page, 'dialog', 'With form')
    await form.getByRole('button', { name: 'Open Dialog' }).click()
    await openDialog(page).getByLabel('Name', { exact: true }).fill('Acme Labs AG')
    // Focus ends on the second field, with two characters selected.
    let username = openDialog(page).getByLabel('Username')
    await username.fill('@acme')
    await username.evaluate((field: HTMLInputElement) => field.setSelectionRange(1, 3))
    let field = await username.evaluateHandle((element) => element)

    hold.release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))

    assert.deepEqual(
      await field.evaluate((element: HTMLInputElement) => {
        let dialog = element.closest('dialog')!
        return {
          connected: element.isConnected,
          focused: element === document.activeElement,
          value: element.value,
          selection: [element.selectionStart, element.selectionEnd],
          modal: dialog.matches(':modal'),
          inExample: Boolean(element.closest('[data-example="With form"]')),
        }
      }),
      { connected: true, focused: true, value: '@acme', selection: [1, 3], modal: true, inExample: true },
    )
    await page.keyboard.type('x')
    assert.equal(await field.evaluate((element: HTMLInputElement) => element.value), '@xme')
    assert.equal(await form.getByRole('button', { name: 'Open Dialog' }).getAttribute('aria-expanded'), 'true')

    // The root owns it now: Escape closes it, and it opens again with what was typed.
    await page.keyboard.press('Escape')
    assert.equal(await page.locator('dialog[open]').count(), 0)
    await openFrom(page, 'dialog', 'With form', 'Open Dialog')
    assert.equal(await openDialog(page).getByLabel('Name', { exact: true }).inputValue(), 'Acme Labs AG')
    await openDialog(page).getByRole('button', { name: 'Save changes' }).click()
    await page.locator('[data-echo="fields"]').waitFor()
    assert.deepEqual(await page.locator('[data-echo="fields"] dd').allInnerTexts(), ['Acme Labs AG', '@xme'])
  })

  it('keep a field edited before the script ran in a dialog the browser closed again', async (t) => {
    let hold = createHold(t, { record: (step) => phase(t, step) })
    let { page } = await serveExamples(t, 'dialog', createDialogExamples)
    await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
    await hold.attach(page, isModule)
    await page.goto('/', { waitUntil: 'commit' })
    if (!(await hasInvokerCommands(page))) return hold.release()

    await example(page, 'dialog', 'With form').getByRole('button', { name: 'Open Dialog' }).click()
    await openDialog(page).getByLabel('Username').fill('@acme')
    await page.keyboard.press('Escape')
    assert.equal(await page.locator('dialog[open]').count(), 0)

    hold.release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await openFrom(page, 'dialog', 'With form', 'Open Dialog')
    assert.equal(await openDialog(page).getByLabel('Username').inputValue(), '@acme')
    await openDialog(page).getByRole('button', { name: 'Save changes' }).click()
    await page.locator('[data-echo="fields"]').waitFor()
    assert.deepEqual(await page.locator('[data-echo="fields"] dd').allInnerTexts(), ['Pedro Duarte', '@acme'])
  })

  it('keep a controlled dialog the browser opened before the script ran open, and tell its owner', async (t) => {
    let hold = createHold(t, { record: (step) => phase(t, step) })
    let { page } = await serveExamples(t, 'dialog', createDialogExamples)
    await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
    await hold.attach(page, isModule)
    await page.goto('/', { waitUntil: 'commit' })
    if (!(await hasInvokerCommands(page))) return hold.release()

    let controlled = example(page, 'dialog', 'Controlled')
    let toolbar = controlled.getByRole('button', { name: 'Open from the toolbar' })
    await toolbar.click()
    await openDialog(page).waitFor()

    hold.release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))

    assert.equal(await page.locator('dialog[open]').count(), 1)
    assert.ok(await openDialog(page).evaluate((element) => element.matches(':modal')))
    assert.equal(await toolbar.getAttribute('aria-expanded'), 'true')
    assert.equal(await controlled.locator('[data-reason]').getAttribute('data-reason'), 'none', 'its owner heard of it')
    assert.ok(await page.evaluate(() => Boolean(document.activeElement?.closest('dialog[open]'))))

    // The owner holds it now: Escape closes it through the owner.
    await page.keyboard.press('Escape')
    await page.locator('dialog[open]').waitFor({ state: 'detached' })
    assert.equal(await controlled.locator('[data-reason]').getAttribute('data-reason'), 'escape-key')
    assert.equal(await toolbar.getAttribute('aria-expanded'), 'false')
  })

  it('work beside the page when not modal, and close when focus leaves them', async (t) => {
    let { page } = await open(t)
    await openFrom(page, 'dialog', 'Not modal', 'Keyboard shortcuts', { keyboard: true })
    assert.equal(await openDialog(page).evaluate((dialog) => dialog.matches(':modal')), false)
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).overflowY), 'visible')

    // From the last element inside, Tab moves on into the page.
    await openDialog(page).getByRole('button', { name: 'Close' }).focus()
    await page.keyboard.press('Tab')
    assert.equal(await page.locator('dialog[open]').count(), 0)
  })

  it('report why a controlled dialog changed, from either trigger', async (t) => {
    let { page } = await open(t)
    let controlled = example(page, 'dialog', 'Controlled')

    await openFrom(page, 'dialog', 'Controlled', 'Open from the toolbar')
    await page.keyboard.press('Escape')
    await controlled.getByText('Last change: escape-key').waitFor()
    await page.waitForFunction(() => document.activeElement?.textContent === 'Open from the toolbar')

    await openFrom(page, 'dialog', 'Controlled', 'Open from the list')
    await controlled.getByText('Last change: trigger-press').waitFor()
    await page.mouse.click(5, 5)
    await controlled.getByText('Last change: outside-press').waitFor()
  })

  it('reach long content in their own scroll region with the keyboard', async (t) => {
    let { page } = await open(t)
    await openFrom(page, 'dialog', 'Scrollable content', 'Scrollable Content', { keyboard: true })
    let region = openDialog(page).getByRole('region', { name: 'Content' })

    assert.equal(await region.evaluate((element) => element === document.activeElement), true)
    await page.keyboard.press('End')
    await page.waitForFunction(() => {
      let element = document.querySelector('dialog[open] [role="region"]')!
      return element.scrollTop > 0
    })
  })
})

describe('Alert Dialog examples', () => {
  it('start on the cancel button, and never confirm from a held Enter or from closing', async (t) => {
    let { page } = await open(t)
    let destructive = example(page, 'alert-dialog', 'Destructive')
    let trigger = destructive.getByRole('button', { name: 'Delete Chat' })

    // Enter held down on the trigger opens the alert dialog and keeps repeating.
    await trigger.focus()
    await page.keyboard.down('Enter')
    await page.waitForFunction(() => document.activeElement?.closest('dialog[open]'))
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    assert.deepEqual(await focus(page), { name: 'Cancel', tag: 'button', inside: true })
    await page.keyboard.down('Enter')
    await page.keyboard.down('Enter')
    await page.keyboard.up('Enter')
    assert.notEqual(await destructive.getByRole('status').innerText(), 'The chat was deleted.')

    // Outside presses don't close it; Escape cancels.
    if (await page.locator('dialog[open]').count()) {
      await page.mouse.click(5, 5)
      assert.equal(await page.locator('dialog[open]').count(), 1)
      await page.keyboard.press('Escape')
    }
    await destructive.getByRole('status').getByText('The chat was kept.').waitFor()

    await trigger.click()
    await openDialog(page).getByRole('button', { name: 'Delete' }).click()
    await destructive.getByRole('status').getByText('The chat was deleted.').waitFor()
    assert.equal(await page.locator('dialog[open]').count(), 0)
  })

  it('confirm a form only from the action, never from Enter in its field', async (t) => {
    let { page } = await open(t)
    await openFrom(page, 'alert-dialog', 'With form', 'Write off invoice')
    let field = openDialog(page).getByLabel('Reason')

    await field.fill('Paid by credit note')
    await field.press('Enter')
    assert.equal(await page.locator('dialog[open]').count(), 1)
    assert.equal(await field.evaluate((element) => element === document.activeElement), true)
    assert.equal(new URL(page.url()).pathname, '/')

    await openDialog(page).getByRole('button', { name: 'Write off' }).press('Enter')
    await page.locator('[data-echo="fields"]').waitFor()
    assert.deepEqual(await page.locator('[data-echo="fields"] dd').allInnerTexts(), [
      'Paid by credit note',
      'write-off',
    ])
  })

  it('confirm a form only from the action without JavaScript too, never from Enter in its field', async (t) => {
    let { page, newPage } = await open(t, { hydrate: false })
    if (!(await hasInvokerCommands(page))) return
    // A page without JavaScript never answers the watchdog's checks.
    let static_ = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await static_.goto('/')

    await example(static_, 'alert-dialog', 'With form').getByRole('button', { name: 'Write off invoice' }).click()
    let field = openDialog(static_).getByLabel('Reason')
    await field.fill('Paid by credit note')
    await field.press('Enter')
    assert.equal(new URL(static_.url()).pathname, '/', 'Enter in the field submitted nothing')
    assert.equal(await static_.locator('dialog[open]').count(), 1)

    await openDialog(static_).getByRole('button', { name: 'Write off' }).click()
    await static_.locator('[data-echo="fields"]').waitFor()
    assert.deepEqual(await static_.locator('[data-echo="fields"] dd').allInnerTexts(), [
      'Paid by credit note',
      'write-off',
    ])
  })

  it('start on Cancel without JavaScript too, from its autofocus, also when the action comes first', async (t) => {
    let { page, newPage } = await open(t, { hydrate: false })
    if (!(await hasInvokerCommands(page))) return
    // A page without JavaScript never answers the watchdog's checks.
    let static_ = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await static_.goto('/')
    assert.equal(await static_.evaluate(() => document.activeElement === document.body), true)

    for (let [title, name] of [
      ['Destructive', 'Delete Chat'],
      ['With form', 'Write off invoice'],
      ['Server only', 'Remove member'],
    ]) {
      await example(static_, 'alert-dialog', title!).getByRole('button', { name, exact: true }).focus()
      await static_.keyboard.press('Enter')
      assert.equal(await openDialog(static_).evaluate((dialog) => dialog.matches(':modal')), true, title)
      assert.deepEqual(await focus(static_), { name: 'Cancel', tag: 'button', inside: true }, title)
      await static_.keyboard.press('Escape')
      assert.equal(await static_.locator('dialog[open]').count(), 0, title)
    }
  })

  it('close only the alert dialog on Escape when it opened from a dialog', async (t) => {
    let { page } = await open(t)
    await openFrom(page, 'alert-dialog', 'In a dialog', 'Open dialog', { keyboard: true, slot: 'dialog-content' })
    await openDialog(page).getByRole('button', { name: 'Void invoice' }).press('Enter')
    await page.waitForFunction(() => document.activeElement?.textContent === 'Cancel')
    assert.equal(await page.locator('dialog[open]').count(), 2)

    await page.keyboard.press('Escape')
    assert.equal(await page.locator('dialog[open]').count(), 1)
    await page.waitForFunction(() => document.activeElement?.textContent === 'Void invoice')
    await page.keyboard.press('Escape')
    assert.equal(await page.locator('dialog[open]').count(), 0)
  })

  it('put the media beside the text in a wide default alert dialog, and above it in a small one', async (t) => {
    let { page } = await open(t)

    for (let [title, name, beside] of [
      ['With media', 'Share Project', true],
      ['Small with media', 'Show Dialog', false],
    ] as const) {
      await openFrom(page, 'alert-dialog', title, name)
      let { media, heading } = await openDialog(page).evaluate((dialog) => ({
        media: dialog.querySelector('[data-slot="alert-dialog-media"]')!.getBoundingClientRect().toJSON(),
        heading: dialog.querySelector('h2')!.getBoundingClientRect().toJSON(),
      }))
      assert.equal(heading.left >= media.right, beside, `${title}: ${JSON.stringify({ media, heading })}`)
      await page.keyboard.press('Escape')
    }
  })
})

describe('Sheet examples', () => {
  for (let width of [1280, 320]) {
    it(`open on each edge at ${width}px, inside the screen, with the title and the close button in view`, async (t) => {
      let { page } = await open(t)
      await page.setViewportSize({ width, height: 640 })

      for (let side of ['Top', 'Right', 'Bottom', 'Left']) {
        await openFrom(page, 'sheet', 'Sides', side)
        let layout = await openDialog(page).evaluate((dialog) => {
          let inView = (element: Element) => {
            let rect = element.getBoundingClientRect()
            return rect.top >= 0 && rect.left >= 0 && rect.bottom <= innerHeight && rect.right <= innerWidth
          }
          let close = dialog.querySelector('button[data-corner]')!
          return {
            side: dialog.dataset.side,
            sheet: inView(dialog),
            title: inView(dialog.querySelector('h2')!),
            close: inView(close),
            name: document.getElementById(dialog.getAttribute('aria-labelledby')!)?.textContent,
          }
        })
        assert.deepEqual(layout, {
          side: side.toLowerCase(),
          sheet: true,
          title: true,
          close: true,
          name: 'Edit profile',
        })
        await page.keyboard.press('Escape')
      }
    })
  }

  for (let width of [1280, 390]) {
    it(`place the close button 12px from the corner at ${width}px, clear of the header`, async (t) => {
      let { page } = await open(t)
      await page.setViewportSize({ width, height: 800 })
      await openFrom(page, 'sheet', 'With form', 'Open')

      let measure = () =>
        openDialog(page).evaluate((dialog) => {
          let box = (selector: string) => dialog.querySelector(selector)!.getBoundingClientRect()
          let panel = dialog.getBoundingClientRect()
          let [header, title, description] = ['[data-slot="sheet-header"]', 'h2', 'p'].map(box)
          let close = box('button[data-corner]')
          return {
            inset: [close.top - panel.top, panel.right - close.right],
            header: header.top - panel.top,
            gap: description.top - title.bottom,
            descriptionEnd: panel.right - description.right,
            clear: title.right <= close.left && description.top >= close.bottom,
          }
        })
      let nova = { inset: [12, 12], header: 0, gap: 2, descriptionEnd: 16, clear: true }
      assert.deepEqual(await measure(), nova)

      await openDialog(page)
        .getByRole('heading')
        .evaluate((title) => (title.textContent = 'Edit the profile of every member of the team in Zurich'))
      assert.deepEqual(await measure(), nova, 'a title of several lines wraps before the close button')
    })
  }

  it('fade their backdrop in 150ms, slower than a dialog, and not at all for reduced motion', async (t) => {
    let { page } = await open(t, { reducedMotion: 'no-preference' })
    let duration = () => openDialog(page).evaluate((e) => getComputedStyle(e, '::backdrop').transitionDuration)
    await openFrom(page, 'sheet', 'With form', 'Open')
    assert.deepEqual([...new Set((await duration()).split(', '))], ['0.15s'])
    await page.emulateMedia({ reducedMotion: 'reduce' })
    assert.deepEqual([...new Set((await duration()).split(', '))], ['0s'])
  })

  it('open, close from the corner and submit their form without JavaScript', async (t) => {
    let { page, newPage } = await open(t, { hydrate: false })
    if (!(await hasInvokerCommands(page))) return
    // A page without JavaScript never answers the watchdog's checks.
    let static_ = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await static_.goto('/')

    let trigger = example(static_, 'sheet', 'With form').getByRole('button', { name: 'Open', exact: true })
    await trigger.focus()
    await static_.keyboard.press('Enter')
    assert.equal(await openDialog(static_).getAttribute('data-side'), 'right')
    assert.equal(await openDialog(static_).evaluate((dialog) => dialog.matches(':modal')), true)
    await openDialog(static_).locator('button[data-corner]').click()
    assert.equal(await static_.locator('dialog[open]').count(), 0)
    assert.equal(new URL(static_.url()).pathname, '/', 'the corner close submitted nothing')

    await trigger.click()
    await openDialog(static_).getByLabel('Name', { exact: true }).fill('Ada Example')
    await openDialog(static_).getByRole('button', { name: 'Save changes' }).click()
    await static_.locator('[data-echo="fields"]').waitFor()
    assert.deepEqual(await static_.locator('[data-echo="fields"] dd').allInnerTexts(), ['Ada Example', '@peduarte'])
  })

  it('start on Save changes beside a scroll region that the keyboard reaches and scrolls', async (t) => {
    let { page } = await open(t)
    await openFrom(page, 'sheet', 'Sides', 'Right', { keyboard: true })
    let focused = () => page.evaluate(() => document.activeElement?.ariaLabel ?? document.activeElement?.textContent)
    assert.equal(await focused(), 'Save changes')

    await page.keyboard.press('Shift+Tab')
    assert.equal(await focused(), 'Content')
    await page.keyboard.press('PageDown')
    let region = openDialog(page).getByRole('region', { name: 'Content' })
    await region.evaluate(
      (element) =>
        new Promise<void>((resolve) => {
          if (element.scrollTop > 0) resolve()
          else element.addEventListener('scroll', () => resolve(), { once: true })
        }),
    )
  })

  it('keep the close button in the corner while long content scrolls on a narrow screen', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 640 })
    await openFrom(page, 'sheet', 'Long content', 'Long content')

    await openDialog(page).evaluate((dialog) => (dialog.scrollTop = dialog.scrollHeight))
    let close = openDialog(page).getByRole('button', { name: 'Close' })
    let box = (await close.boundingBox())!
    assert.equal(box.y, 12, 'as far from the top edge as before the scroll')
    await close.click()
    assert.equal(await page.locator('dialog[open]').count(), 0)
  })
})

describe('Dialog, Alert Dialog and Sheet styles', () => {
  it('pass axe-core while open, in both themes', async (t) => {
    let { page } = await open(t)

    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme })
      for (let [section, title, name] of [
        ['dialog', 'With form', 'Open Dialog'],
        ['alert-dialog', 'Destructive', 'Delete Chat'],
        ['alert-dialog', 'With media', 'Share Project'],
        ['sheet', 'Sides', 'Right'],
      ] as const) {
        await openFrom(page, section, title, name)
        assert.deepEqual(await findAccessibilityViolations(page), [], `${colorScheme}: ${title}`)
        await page.keyboard.press('Escape')
      }
    }
  })

  it('show the focus ring, also in forced colors', async (t) => {
    let { page } = await open(t)
    await openFrom(page, 'dialog', 'With form', 'Open Dialog', { keyboard: true })
    let close = openDialog(page).getByRole('button', { name: 'Close' })
    await close.focus()
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('Tab')

    for (let forcedColors of ['none', 'active'] as const) {
      await page.emulateMedia({ forcedColors })
      assert.deepEqual(
        await close.evaluate((e) => [getComputedStyle(e).outlineStyle, getComputedStyle(e).outlineWidth]),
        ['solid', '2px'],
      )
    }
  })

  it("draw Dialog's edge around the panel without taking room, also when the panel has focus", async (t) => {
    let { page } = await open(t)
    // Forced colors drop shadows, so an outline stands in for the ring there.
    let edge = () =>
      openDialog(page).evaluate((element: HTMLElement) => {
        let { boxShadow, outlineStyle, outlineWidth } = getComputedStyle(element)
        return {
          room: [element.offsetWidth - element.clientWidth, element.offsetHeight - element.clientHeight],
          ring: boxShadow.endsWith(' 0px 0px 0px 1px'),
          outline: outlineStyle === 'none' ? 'none' : `${outlineStyle} ${outlineWidth}`,
        }
      })

    await openFrom(page, 'dialog', 'With form', 'Open Dialog')
    assert.equal(await openDialog(page).evaluate((element: HTMLElement) => element.offsetWidth), 384)
    for (let focused of ['a field', 'the panel']) {
      if (focused === 'the panel') {
        await openDialog(page).evaluate((element) => {
          element.tabIndex = -1
          element.focus()
        })
        // A key press, so the browser shows the focus it would show a keyboard's reader.
        await page.keyboard.press('Shift')
      }
      await page.emulateMedia({ forcedColors: 'none' })
      assert.deepEqual(await edge(), { room: [0, 0], ring: true, outline: 'none' }, focused)
      await page.emulateMedia({ forcedColors: 'active' })
      let forced = await edge()
      assert.deepEqual([forced.room, forced.outline], [[0, 0], 'solid 1px'], `forced colors, ${focused}`)
    }
  })

  it("wrap Dialog's long title before the close button, and give the description the whole width", async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 390, height: 844 })
    await openFrom(page, 'dialog', 'With form', 'Open Dialog')
    let boxes = await openDialog(page).evaluate((dialog) => {
      let title = dialog.querySelector('h2')!
      title.textContent = 'Edit the profile of every member of the Zurich team'
      let words = document.createRange()
      words.selectNodeContents(title)
      let close = dialog.querySelector('button[data-corner]')!.getBoundingClientRect()
      let description = dialog.querySelector('p')!.getBoundingClientRect()
      return {
        lines: words.getClientRects().length,
        clear: [...words.getClientRects()].every((line) => line.right <= close.left || line.top >= close.bottom),
        below: description.top >= close.bottom,
        ends: dialog.getBoundingClientRect().right - description.right,
      }
    })
    assert.ok(boxes.lines > 1, 'the title wraps')
    assert.deepEqual([boxes.clear, boxes.below, boxes.ends], [true, true, 16])
  })

  for (let [section, title, name] of [
    ['dialog', 'With form', 'Open Dialog'],
    ['alert-dialog', 'Basic', 'Show Dialog'],
  ] as const) {
    it(`fade and zoom ${section} and its backdrop as shadcn's does, on an app's own curve, and not at all for reduced motion`, async (t) => {
      let { page } = await open(t, { reducedMotion: 'no-preference' })
      await openFrom(page, section, title, name)
      let motion = () =>
        openDialog(page).evaluate((dialog) =>
          [undefined, '::backdrop'].map((part) => {
            let { transitionDuration, transitionTimingFunction } = getComputedStyle(dialog, part)
            return [transitionDuration, transitionTimingFunction]
          }),
        )

      assert.deepEqual(await motion(), [
        ['0.1s', 'ease'],
        ['0.1s', 'ease'],
      ])
      let setCurve = (selector: string, curve: string) =>
        page
          .locator(selector)
          .evaluate((host: HTMLElement, curve) => host.style.setProperty('--ease-out', curve), curve)
      for (let host of ['html', 'body']) {
        await setCurve(host, 'linear')
        assert.deepEqual(
          await motion(),
          [
            ['0.1s', 'linear'],
            ['0.1s', 'linear'],
          ],
          `an app's --ease-out on ${host} reaches both`,
        )
        await setCurve(host, '')
      }
      await page.emulateMedia({ reducedMotion: 'reduce' })
      assert.deepEqual(await motion(), [
        ['0s', 'ease'],
        ['0s', 'ease'],
      ])
    })
  }

  for (let [section, title, name, outside] of [
    ['dialog', 'With form', 'Open Dialog', [5, 5]],
    ['alert-dialog', 'With media', 'Share Project', null],
    ['sheet', 'Sides', 'Top', [640, 715]],
    ['sheet', 'Sides', 'Right', [5, 360]],
    ['sheet', 'Sides', 'Bottom', [640, 5]],
    ['sheet', 'Sides', 'Left', [1275, 360]],
  ] as const) {
    it(`keep the parts of ${section} › ${name} in place while it closes, and leave nothing behind`, async (t) => {
      let { page } = await open(t)
      await openFrom(page, section, title, name, { keyboard: true })
      await checkClosing(page, `${name} on Escape`, name, () => page.keyboard.press('Escape'))

      // An alert dialog stays open on a press outside, so its Cancel button closes it.
      await openFrom(page, section, title, name)
      await checkClosing(page, `${name} on a press`, name, () =>
        outside
          ? page.mouse.click(...(outside as [number, number]))
          : openDialog(page).getByRole('button', { name: 'Cancel' }).click(),
      )
    })
  }

  it('mirror the close button and the text in right-to-left text', async (t) => {
    let { page } = await open(t)
    await page.locator('#direction ~ div [data-example]').first().getByRole('button', { name: 'Open Dialog' }).click()
    let { dialog, close } = await openDialog(page).evaluate((element) => ({
      dialog: element.getBoundingClientRect().toJSON(),
      close: element.querySelector(':scope > [data-corner]')!.getBoundingClientRect().toJSON(),
    }))
    assert.ok(close.left - dialog.left < dialog.right - close.right, 'the close button sits at the left edge')
  })

  it('reflow to a 320px wide viewport without scrolling sideways, also with text at 200%', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 640 })

    for (let fontSize of ['', '32px']) {
      await page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize)
      for (let [section, title, name] of [
        ['dialog', 'With form', 'Open Dialog'],
        ['alert-dialog', 'Small with media', 'Show Dialog'],
        ['alert-dialog', 'Destructive', 'Delete Chat'],
        ['sheet', 'Sides', 'Left'],
      ] as const) {
        await openFrom(page, section, title, name)
        let overflow = await openDialog(page).evaluate((dialog) => ({
          page: document.documentElement.scrollWidth,
          dialog: dialog.scrollWidth - dialog.clientWidth,
          right: dialog.getBoundingClientRect().right,
        }))
        assert.deepEqual(overflow.page, 320, `${title} at ${fontSize || 'default'}: ${JSON.stringify(overflow)}`)
        assert.ok(
          overflow.dialog <= 0 && overflow.right <= 320,
          `${title} at ${fontSize || 'default'}: ${JSON.stringify(overflow)}`,
        )
        await page.keyboard.press('Escape')
      }
    }
  })
})
