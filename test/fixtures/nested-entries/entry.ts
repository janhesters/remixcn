import { run } from 'remix/component'

let app = run({
  async loadModule(moduleUrl, exportName) {
    let mod = (await import(moduleUrl)) as Record<string, unknown>
    return mod[exportName] as Function
  },
})

await app.ready()
document.documentElement.setAttribute('data-ready', '')
