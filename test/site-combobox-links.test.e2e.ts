import * as assert from 'remix/assert'
import { describe } from 'remix/test'

import { href } from '../apps/docs/app/site.ts'
import { open, useSiteBuild } from './site.ts'
import { probe } from './phases.ts'

// Each test records its phases, so one that fails or never finishes says where it was (#219).
const it = probe('site-combobox-links')

useSiteBuild()

const combobox = href('docs/components/combobox/')

describe("the Combobox page's Groups links (#249)", () => {
  for (let javaScript of [false, true]) {
    it(`land both the current and the earlier Groups link on Groups ${javaScript ? 'with' : 'without'} JavaScript`, async (t) => {
      for (let hash of ['#example-with-groups', '#example-with-groups-and-separator']) {
        let { page } = await open(t, `${combobox}${hash}`, { javaScript })
        let groups = page.locator('[data-docs-example="ComboboxWithGroups"]')
        assert.equal(await groups.count(), 1, `${hash}: one Groups section`)
        assert.deepEqual(
          await page.evaluate(() =>
            ['example-with-groups', 'example-with-groups-and-separator'].map((id) =>
              document.getElementById(id)?.closest('[data-docs-example]')?.getAttribute('data-docs-example'),
            ),
          ),
          ['ComboboxWithGroups', 'ComboboxWithGroups'],
          `${hash}: both ids are in the Groups section`,
        )
        assert.equal(
          await page.evaluate(() =>
            document.querySelector(':target')?.closest('[data-docs-example]')?.getAttribute('data-docs-example'),
          ),
          'ComboboxWithGroups',
          `${hash} targets Groups`,
        )
        let header = await page.locator('[data-docs-header]').boundingBox()
        let heading = await groups.locator('#example-with-groups').boundingBox()
        assert.ok(header && heading, `${hash}: the header and the heading render`)
        assert.ok(
          heading.y >= header.y + header.height && heading.y < 800,
          `${hash} scrolls the heading below the sticky header (heading at ${heading.y}, header ends at ${header.y + header.height})`,
        )
      }
    })
  }
})
