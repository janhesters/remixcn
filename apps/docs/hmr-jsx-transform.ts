// A Bun HMR transform that compiles JSX before remix/bun-hmr rewrites a
// module's imports. Left to Bun, the JSX import appears only after that
// rewrite, so it loads a second copy of remix/component, whose Fragment the
// renderer doesn't know, and every <>...</> renders empty. It returns a source
// map, so the runner's stack traces still point at the source.
import { fileURLToPath } from 'node:url'

import { transformSync } from 'oxc-transform'
import type { HmrTransform } from 'remix/bun-hmr'

const compileJsx: HmrTransform = (source, { moduleUrl }) => {
  if (!moduleUrl.startsWith('file:') || !/\.[jt]sx$/.test(moduleUrl)) return
  let file = fileURLToPath(moduleUrl)
  let { code, map, errors } = transformSync(file, source, {
    jsx: { runtime: 'automatic', importSource: 'remix/component' },
    typescript: { onlyRemoveTypeImports: true },
    sourcemap: true,
  })
  if (errors.length > 0) throw new SyntaxError(`${file}: ${errors[0]!.message}`)
  return { code, map: JSON.stringify(map) }
}

export default compileJsx
