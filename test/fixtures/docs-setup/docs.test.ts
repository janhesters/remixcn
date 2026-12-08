// The docs setup of apps/docs/build.test.ts, with a build that runs
// build.ts instead of build:site and the limit test/docs-setup.test.ts gives.
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { it } from 'remix/test'

import { beforeDocsSiteBuild } from '../../docs-setup.ts'
import { runNode } from '../../run-node.ts'

const build = fileURLToPath(new URL('build.ts', import.meta.url))
let site = ''

beforeDocsSiteBuild(
  (folder, signal) => runNode([build, folder, process.env.REMIXCN_DOCS_SETUP_RECORDS!], { cwd: process.cwd(), signal }),
  (folder) => (site = folder),
  Number(process.env.REMIXCN_DOCS_SETUP_MS),
)

it('reads the build', () => {
  assert.ok(site)
})
