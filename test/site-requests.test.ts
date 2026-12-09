import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { departure } from './site-requests.ts'

const built = new Set(['index.html', 'docs/components/button/index.html', 'assets/entry.ts.js', 'r/registry.json'])
const site = { origin: 'http://127.0.0.1:4441', basePath: '/', holds: (file: string) => built.has(file) }
const get = (url: string) => departure({ method: 'GET', url }, site)

describe('a request of a page on the static site', () => {
  it('stays on the site for a page, a folder without its slash, a module and a registry file the build holds', () => {
    for (let path of [
      '/',
      '/docs/components/button/',
      '/docs/components/button',
      '/assets/entry.ts.js?v=1',
      '/r/registry.json',
    ])
      assert.equal(get(`http://127.0.0.1:4441${path}`), undefined, path)
  })

  it("leaves it for a route the build doesn't hold, also at the root", () => {
    assert.equal(get('http://127.0.0.1:4441/invoices'), 'GET /invoices')
    assert.equal(get('http://127.0.0.1:4441/docs/components/button/echo'), 'GET /docs/components/button/echo')
  })

  it('leaves it for a form that posts, even to a page the build holds', () => {
    assert.equal(departure({ method: 'POST', url: 'http://127.0.0.1:4441/' }, site), 'POST /')
  })

  it('leaves it for another origin, with the same path or another port', () => {
    assert.equal(get('https://remixcn.com/r/registry.json'), 'GET https://remixcn.com/r/registry.json')
    assert.equal(get('http://127.0.0.1:4442/'), 'GET http://127.0.0.1:4442/')
  })

  it('leaves it under another base path, and for a path no file can have', () => {
    let nested = { ...site, basePath: '/remixcn/', holds: (file: string) => file === 'index.html' }
    assert.equal(departure({ method: 'GET', url: 'http://127.0.0.1:4441/remixcn/' }, nested), undefined)
    assert.equal(departure({ method: 'GET', url: 'http://127.0.0.1:4441/' }, nested), 'GET /')
    assert.equal(get('http://127.0.0.1:4441/.git/config'), 'GET /.git/config')
  })

  it('stays for data and blob URLs, which never leave the page', () => {
    assert.equal(get('data:text/plain,hi'), undefined)
    assert.equal(get('blob:http://127.0.0.1:4441/0f1e'), undefined)
  })
})
