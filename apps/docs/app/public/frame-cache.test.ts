import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { createDocsRequestManager } from './frame-cache.ts'
import type { FetchLike } from './frame-cache.ts'

function htmlResponse(body: string, init: ResponseInit = {}, url = 'https://remixcn.com/docs/components/button/') {
  let response = new Response(body, {
    status: 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8', ...(init.headers as Record<string, string> | undefined) },
    ...init,
  })
  Object.defineProperty(response, 'url', { value: url })
  return response
}

function deferred<T>() {
  let resolve!: (value: T) => void
  let reject!: (reason?: unknown) => void
  let promise = new Promise<T>((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, resolve, reject }
}

describe('createDocsRequestManager', () => {
  it('joins an in-flight prefetch when a click navigates to the same eligible docs URL with implicit referrer', async () => {
    let calls: Array<{ url: string; init: RequestInit | undefined }> = []
    let gate = deferred<Response>()
    let fakeFetch: FetchLike = (url, init) => {
      calls.push({ url, init })
      return gate.promise
    }

    let appController = new AbortController()
    let manager = createDocsRequestManager(appController.signal, fakeFetch, {
      href: 'https://remixcn.com/docs/',
    })

    let target = 'https://remixcn.com/docs/components/button/'
    let prefetchPromise = manager.fetch(target, {
      method: 'GET',
      headers: { 'X-Remix-Frame': 'true', 'X-Remix-Prefetch': 'true' },
      priority: 'low',
    } as RequestInit)

    let joinedPromise = manager.get(target, {
      method: 'GET',
      headers: { 'X-Remix-Frame': 'true' },
      referrer: 'https://remixcn.com/docs/',
    })
    assert.ok(joinedPromise, 'navigation joins matching in-flight prefetch')
    assert.equal(calls.length, 1, 'only one network fetch starts')

    gate.resolve(htmlResponse('<html><body><h1>Button</h1></body></html>', {}, target))
    let [prefetched, navigated] = await Promise.all([prefetchPromise, joinedPromise])

    assert.equal(await prefetched.text(), '<html><body><h1>Button</h1></body></html>')
    assert.equal(await navigated.text(), '<html><body><h1>Button</h1></body></html>')
    assert.equal(navigated.url, target)
  })

  it('keeps the shared fetch alive when only one caller cancels, and aborts when the last caller cancels', async () => {
    let abortedSignals: boolean[] = []
    let gate = deferred<Response>()
    let fakeFetch: FetchLike = (_url, init) => {
      init?.signal?.addEventListener('abort', () => abortedSignals.push(true), { once: true })
      return gate.promise
    }

    let appController = new AbortController()
    let manager = createDocsRequestManager(appController.signal, fakeFetch, { href: 'https://remixcn.com/docs/' })
    let target = 'https://remixcn.com/docs/components/dialog/'

    // Case 1: prefetch cancels after navigation joined -> underlying fetch continues.
    let prefetchAbort = new AbortController()
    let navAbort = new AbortController()
    let prefetchPromise = manager.fetch(target, {
      method: 'GET',
      headers: { 'X-Remix-Frame': 'true', 'X-Remix-Prefetch': 'true' },
      signal: prefetchAbort.signal,
    })
    let navPromise = manager.get(target, {
      method: 'GET',
      headers: { 'X-Remix-Frame': 'true' },
      signal: navAbort.signal,
    })!
    prefetchAbort.abort()
    await assert.rejects(() => prefetchPromise)
    assert.deepEqual(abortedSignals, [], 'underlying request stays active for remaining consumer')

    gate.resolve(htmlResponse('<html><body>Dialog</body></html>', {}, target))
    assert.equal(await (await navPromise).text(), '<html><body>Dialog</body></html>')

    // Case 2: sole prefetch cancels -> underlying fetch aborts immediately.
    let soloGate = deferred<Response>()
    let soloAborted = false
    let soloManager = createDocsRequestManager(
      appController.signal,
      (_url, init) => {
        init?.signal?.addEventListener('abort', () => (soloAborted = true), { once: true })
        return soloGate.promise
      },
      { href: 'https://remixcn.com/docs/' },
    )
    let soloAbort = new AbortController()
    let soloPromise = soloManager.fetch(target, { method: 'GET', signal: soloAbort.signal })
    soloAbort.abort()
    await assert.rejects(() => soloPromise)
    assert.equal(soloAborted, true, 'sole caller cancellation aborts the network request')
  })

  it('never shares across different frame targets, excluded routes, or failed prefetches', async () => {
    let calls = 0
    let failFirst = true
    let fakeFetch: FetchLike = (url) => {
      calls++
      if (failFirst && url.includes('/docs/components/alert/')) {
        failFirst = false
        return Promise.reject(new TypeError('network error'))
      }
      return Promise.resolve(htmlResponse(`<html><body>${url}</body></html>`, {}, url))
    }

    let appController = new AbortController()
    let manager = createDocsRequestManager(appController.signal, fakeFetch, { href: 'https://remixcn.com/docs/' })

    // Excluded route (/create/) bypasses sharing.
    let createUrl = 'https://remixcn.com/create/'
    let p1 = manager.fetch(createUrl, { method: 'GET' })
    assert.equal(manager.get(createUrl, { method: 'GET' }), undefined)
    await p1

    // Different frame target does not join.
    let gate = deferred<Response>()
    let targetManager = createDocsRequestManager(appController.signal, () => gate.promise, {
      href: 'https://remixcn.com/docs/',
    })
    let url = 'https://remixcn.com/docs/components/card/'
    let topFetch = targetManager.fetch(url, { method: 'GET', headers: { 'X-Remix-Frame': 'true' } })
    assert.equal(
      targetManager.get(url, { method: 'GET', headers: { 'X-Remix-Frame': 'true', 'X-Remix-Target': 'sidebar' } }),
      undefined,
    )
    gate.resolve(htmlResponse('<html><body>Card</body></html>', {}, url))
    await topFetch

    // Failed prefetch leaves subsequent navigation working.
    let alertUrl = 'https://remixcn.com/docs/components/alert/'
    await assert.rejects(() => manager.fetch(alertUrl, { method: 'GET' }))
    let retry = await manager.fetch(alertUrl, { method: 'GET' })
    assert.equal(retry.status, 200)
    assert.ok(calls >= 3)
  })
})
