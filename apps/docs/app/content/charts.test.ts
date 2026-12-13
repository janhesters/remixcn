import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { chartCategories } from '../charts.ts'
import { aliasImports, installedFiles } from '../reference.ts'
import { chartInstalls } from './charts.tsx'

/** The registry file an alias import names, such as `registry/lib/icons.tsx` for `#remixcn/lib/icons.tsx`. */
function registryFile(specifier: string) {
  return specifier
    .replace(/^#remixcn\/(ui|lib)\//, 'registry/$1/')
    .replace(/^#remixcn\/components\//, 'registry/examples/')
}

describe('the charts gallery’s add commands', () => {
  it('install every file each category’s charts import', () => {
    for (let category of chartCategories) {
      let installed = new Set(
        installedFiles(chartInstalls(category.charts.map((chart) => chart.code))).map((file) => file.path),
      )
      for (let chart of category.charts) {
        let missing = aliasImports(chart.code)
          .map(registryFile)
          .filter((file) => !installed.has(file))
        assert.deepEqual(missing, [], `${category.title}: ${chart.name}`)
      }
    }
  })

  it('names an item once, without one that another named item installs', () => {
    assert.deepEqual(
      chartInstalls([
        "import { select } from '#remixcn/ui/select.tsx'\nimport { indicator } from '#remixcn/lib/styles.ts'",
      ]),
      ['select'],
    )
    assert.deepEqual(
      chartInstalls([
        "import { card } from '#remixcn/ui/card.tsx'",
        "import { card } from '#remixcn/ui/card.tsx'\nimport { addDays } from '#remixcn/lib/civil-date.ts'",
      ]),
      ['card', 'civil-date'],
    )
  })
})
