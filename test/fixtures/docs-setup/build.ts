// A controlled stand-in for build:site's process, which
// test/docs-setup.test.ts starts through the docs setup with a site folder and
// a folder for its records. It records its start, writes into the site folder
// until it's stopped, and takes a second to shut down after SIGTERM, so a
// setup that returns before the process exits shows it. It ends itself after
// 30 seconds, so a setup that never stops it leaves nothing behind.
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'

const [site, records] = process.argv.slice(2) as [string, string]

let writes = 0
let writing = setInterval(() => writeFileSync(join(site, 'page.html'), `write ${++writes}\n`), 50)
setTimeout(() => process.exit(0), 30_000)

process.on('SIGTERM', () => {
  setTimeout(() => {
    clearInterval(writing)
    writeFileSync(join(records, 'exited'), 'SIGTERM')
    process.exit(0)
  }, 1000)
})

writeFileSync(join(records, 'started'), '')
