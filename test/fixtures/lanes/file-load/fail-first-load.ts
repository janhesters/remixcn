// Preloaded into the installed runner: its server fails Pagination's test file in the first run only.
// In WebKit it drops the connection, as in the failed job of #1562. In the other engines, a dropped
// script ends the runner's whole run, so there the file loads but throws, which the runner reports
// under the same name.
import { existsSync, writeFileSync } from 'node:fs'
import http from 'node:http'
import { join } from 'node:path'

const file = '/scripts/registry/ui/pagination.test.browser.tsx'
const marker = join(process.env.RETRY_STATE!, 'failed-to-load')
const firstRun = !existsSync(marker)
const emit = http.Server.prototype.emit

http.Server.prototype.emit = function (this: http.Server, event: string | symbol, ...args: unknown[]) {
  let [request, response] = args as [http.IncomingMessage, http.ServerResponse]
  if (event !== 'request' || !firstRun || request.url !== file) return emit.call(this, event, ...args)
  writeFileSync(marker, '')
  if (process.argv.includes('webkit')) request.socket.destroy()
  else {
    response.writeHead(200, { 'Content-Type': 'application/javascript' })
    response.end("throw new Error('the first load fails')")
  }
  return true
} as typeof emit
