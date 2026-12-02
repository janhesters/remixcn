import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { createAssetServer } from 'remix/assets'

const rootDir = fileURLToPath(new URL('..', import.meta.url))

// The fixture installs nothing itself: it uses the workspace's packages, or,
// in a copy a test installs into, the node_modules it links to them.
export const assets = createAssetServer({
  basePath: '/assets',
  rootDir,
  mounts: {
    app: 'app',
    npm: existsSync(new URL('../node_modules', import.meta.url)) ? 'node_modules' : '../../../node_modules',
  },
  allowFiles: ['app/**/public/**'],
  allowPackages: ['remix'],
})

export const scriptEntry = await assets.getScriptEntry('app/public/entry.ts')
