// Accordion, Alert, Alert Dialog and Aspect Ratio on the static build, as GitHub Pages serves them (#235).
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { href } from '../apps/docs/app/site.ts'
import { example, open, useSiteBuild, visit } from './site.ts'
import type { Page } from './site.ts'

useSiteBuild()

const pages = {
  accordion: href('docs/components/accordion/'),
  alert: href('docs/components/alert/'),
  alertDialog: href('docs/components/alert-dialog/'),
  aspectRatio: href('docs/components/aspect-ratio/'),
}

// shadcn's lead and examples in its order, then RemixCN's own.
const sequences: [string, string[]][] = [
  [
    pages.accordion,
    [
      'AccordionDemo',
      'AccordionBasic',
      'AccordionMultiple',
      'AccordionWithDisabled',
      'AccordionWithBorders',
      'AccordionCard',
      'AccordionRtl',
      'AccordionRichContent',
      'AccordionControlled',
      'AccordionHiddenUntilFound',
      'AccordionDetails',
    ],
  ],
  [
    pages.alert,
    [
      'AlertDemo',
      'AlertBasic',
      'AlertDestructive',
      'AlertWithActions',
      'AlertCustomColors',
      'AlertRtl',
      'AlertWithIcons',
      'AlertLiveStatus',
    ],
  ],
  [
    pages.alertDialog,
    [
      'AlertDialogDemo',
      'AlertDialogBasic',
      'AlertDialogSmall',
      'AlertDialogWithMedia',
      'AlertDialogSmallWithMedia',
      'AlertDialogDestructive',
      'AlertDialogRtl',
      'AlertDialogWithForm',
      'AlertDialogInDialog',
    ],
  ],
  [
    pages.aspectRatio,
    [
      'AspectRatioDemo',
      'AspectRatioSquare',
      'AspectRatioPortrait',
      'AspectRatioRtl',
      'AspectRatioRatios',
      'AspectRatioVideo',
    ],
  ],
]

// Fragments the published pages had before #235, which must still land on their example.
const publishedFragments: [string, string][] = [
  [pages.accordion, 'example-basic'],
  [pages.accordion, 'example-with-borders'],
  [pages.accordion, 'example-hidden-until-found'],
  [pages.alert, 'example-basic'],
  [pages.alert, 'example-with-actions'],
  [pages.alert, 'example-live-status'],
  [pages.alertDialog, 'example-basic'],
  [pages.alertDialog, 'example-with-form'],
  [pages.alertDialog, 'example-in-dialog'],
  [pages.aspectRatio, 'example-ratios'],
  [pages.aspectRatio, 'example-video'],
]

async function shownExamples(page: Page) {
  return page
    .locator('main [data-docs-example]')
    .evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-docs-example')))
}

async function inView(page: Page, id: string) {
  return page.evaluate((id) => {
    let box = document.getElementById(id)!.getBoundingClientRect()
    return box.top >= 0 && box.top < innerHeight
  }, id)
}

describe('the #235 component pages', () => {
  it("lead with shadcn's demo and show its examples in its order, before RemixCN's own", async (t) => {
    let { page, problems } = await open(t, pages.accordion)
    for (let [path, names] of sequences) {
      if (new URL(page.url()).pathname !== path) await visit(page, path)
      assert.deepEqual(await shownExamples(page), names, path)
      assert.equal(await page.locator('[data-docs-lead]').getAttribute('data-docs-example'), names[0], path)
    }
    assert.deepEqual(problems, [])
  })

  it('land a direct link on each example, and keep the links the pages published before', async (t) => {
    let { page } = await open(t, pages.accordion)
    for (let [path, names] of sequences) {
      if (new URL(page.url()).pathname !== path) await visit(page, path)
      let ids = await page.evaluate(
        (names) =>
          names.map((name) =>
            document.querySelector(`[data-docs-example="${name}"]`)!.getAttribute('aria-labelledby')!,
          ),
        names.slice(1),
      )
      // Following a link within the page.
      for (let id of ids) {
        await page.evaluate((id) => (location.hash = id), id)
        await page.waitForFunction((id) => location.hash === `#${id}`, id)
        assert.ok(await inView(page, id), `${path}#${id} lands on its example`)
      }
      // The links the page published before still name an example, and the deepest one lands on it afresh.
      let published = publishedFragments.filter(([owner]) => owner === path).map(([, fragment]) => fragment)
      for (let fragment of published) assert.ok(ids.includes(fragment), `${path}#${fragment} still names an example`)
      let deepest = published.at(-1)!
      await page.goto('about:blank')
      await visit(page, `${path}#${deepest}`)
      assert.ok(await inView(page, deepest), `${path}#${deepest} lands on its example`)
    }
  })
})

describe("Alert Dialog's Show Dialog", () => {
  it('opens from the keyboard on Cancel, cancels with Escape and with Cancel, and gives focus back to its trigger', async (t) => {
    let { page, problems } = await open(t, pages.alertDialog)
    let demo = example(page, 'AlertDialogDemo')
    let trigger = demo.getByRole('button', { name: 'Show Dialog' })
    let dialog = page.getByRole('alertdialog', { name: 'Are you absolutely sure?' })
    let focused = () => page.evaluate(() => document.activeElement?.textContent?.trim())

    for (let close of ['Escape', 'Cancel', 'Continue'] as const) {
      await trigger.focus()
      await page.keyboard.press('Enter')
      await dialog.waitFor()
      await page.waitForFunction(() => document.activeElement?.closest('dialog[open]'))
      assert.equal(await focused(), 'Cancel', `focus starts on Cancel before ${close}`)
      if (close === 'Escape') await page.keyboard.press('Escape')
      else {
        if (close === 'Continue') await page.keyboard.press('Tab')
        assert.equal(await focused(), close)
        await page.keyboard.press('Enter')
      }
      await dialog.waitFor({ state: 'hidden' })
      await page.waitForFunction(() => document.activeElement?.textContent?.trim() === 'Show Dialog')
      assert.equal(await trigger.evaluate((element) => element === document.activeElement), true, close)
    }
    assert.deepEqual(problems, [])
  })
})
