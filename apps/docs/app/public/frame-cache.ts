// Request sharing and Back/Forward cache reuse for RemixCN docs navigation.
// Adapted from Remix's Record Store frame-request-manager.ts (MIT, Copyright (c) 2025 Shopify Inc.).
// Shares only in-flight, same-origin, cache-eligible read-only docs GETs by
// canonical URL, frame target, and representation-affecting request options,
// giving each caller an independent response body and per-caller cancellation.
// Uses force-cache only on Back/Forward traversals to eligible top-level docs
// pages previously visited in this runtime, with automatic network fallback.
import { defaultPrefetch, defaultResolveFrame } from 'remix/component'
import type { PrefetchFrameOptions, ResolveFrameOptions } from 'remix/component'

import { canonicalDocumentUrl, isEligibleDocsHref } from './docs-nav.ts'

export type FetchLike = (url: string, init?: RequestInit) => Promise<Response>

interface Consumer {
  resolve(response: Response): void
  reject(reason: unknown): void
  controller: ReadableStreamDefaultController<Uint8Array> | undefined
  signal: AbortSignal
  abort(): void
}

interface PendingRequest {
  subscribe(signal: AbortSignal | null | undefined): Promise<Response>
  clientUrl: string | undefined
  controller: AbortController
  consumers: Set<Consumer>
  response: Response | undefined
  chunks: Uint8Array[]
  finished: boolean
}

export interface FrameRequestManager {
  fetch(url: string, init: RequestInit): Promise<Response>
  get(url: string, init: RequestInit): Promise<Response> | undefined
}

/**
 * Matches requests for the same docs HTML representation and frame target.
 * `X-Remix-Prefetch` and fetch `priority` are omitted because eligible docs
 * routes return the exact same HTML whether prefetched or navigated.
 */
export function getDocsRequestKey(src: string, init: RequestInit, baseUrl: string): string {
  let url = new URL(src, baseUrl)
  url.hash = ''
  let headers = new Headers(init.headers)
  let target = headers.get('X-Remix-Target')
  headers.delete('X-Remix-Target')
  headers.delete('X-Remix-Prefetch')
  return JSON.stringify([
    url.href,
    target,
    [...headers].sort(([a], [b]) => a.localeCompare(b)),
    init.credentials ?? 'same-origin',
    init.mode ?? 'same-origin',
    init.cache ?? 'default',
    init.redirect ?? 'follow',
    init.referrer === 'about:client' ? undefined : init.referrer,
    init.referrerPolicy,
    init.integrity,
  ])
}

function isHtmlLike(response: Response): boolean {
  let type = response.headers.get('content-type')
  return type !== null && /\btext\/html\b/i.test(type)
}

// Replacing a response body loses the fetch metadata needed for redirects and relative assets.
class SharedFrameResponse extends Response {
  #url: string
  #redirected: boolean
  #type: ResponseType

  constructor(body: ReadableStream<Uint8Array> | null, source: Response) {
    super(body, { status: source.status, statusText: source.statusText, headers: source.headers })
    this.#url = source.url
    this.#redirected = source.redirected
    this.#type = source.type
  }

  override get url() {
    return this.#url
  }

  override get redirected() {
    return this.#redirected
  }

  override get type() {
    return this.#type
  }

  override clone(): Response {
    return new SharedFrameResponse(super.clone().body, this)
  }
}

export function createDocsRequestManager(
  signal: AbortSignal,
  fetchRequest: FetchLike = globalThis.fetch,
  location: Pick<Location, 'href'> | undefined = globalThis.location,
  base = '/',
): FrameRequestManager {
  let pending = new Map<string, PendingRequest>()
  let baseUrl = () => location?.href ?? 'https://remixcn.com/'

  function isShareableGet(src: string, init: RequestInit): boolean {
    if ((init.method ?? 'GET').toUpperCase() !== 'GET') return false
    if (init.cache && init.cache !== 'default') return false
    return isEligibleDocsHref(src, baseUrl(), base)
  }

  return {
    get(src, init) {
      if (pending.size === 0 || !isShareableGet(src, init)) return
      let currentBase = baseUrl()
      let request = pending.get(getDocsRequestKey(src, init, currentBase))
      if (!request && init.referrer) {
        // Navigation names the page being left; its prefetch used that page as the default referrer.
        let implicit = pending.get(getDocsRequestKey(src, { ...init, referrer: undefined }, currentBase))
        if (implicit?.clientUrl === init.referrer) request = implicit
      }
      return request?.subscribe(init.signal)
    },

    fetch(src, init) {
      if (!isShareableGet(src, init)) return fetchRequest(src, init)

      if (signal.aborted) return Promise.reject(signal.reason)
      if (init.signal?.aborted) return Promise.reject(init.signal.reason)

      let currentBase = baseUrl()
      let url = new URL(src, currentBase)
      url.hash = ''
      let key = getDocsRequestKey(url.href, init, currentBase)
      let entry = pending.get(key)
      let isNew = entry === undefined
      if (!entry) {
        entry = {
          subscribe,
          clientUrl: location?.href,
          controller: new AbortController(),
          consumers: new Set(),
          response: undefined,
          chunks: [],
          finished: false,
        }
        pending.set(key, entry)
      }
      let request = entry

      let response = request.subscribe(init.signal)
      if (isNew) void load(request)
      return response

      function subscribe(callerSignal: AbortSignal | null | undefined): Promise<Response> {
        let ownerSignal = callerSignal ? AbortSignal.any([signal, callerSignal]) : signal
        if (ownerSignal.aborted) return Promise.reject(ownerSignal.reason)
        return new Promise<Response>((resolve, reject) => {
          let consumer: Consumer = {
            resolve,
            reject,
            controller: undefined,
            signal: ownerSignal,
            abort() {
              consumer.controller?.error(ownerSignal.reason)
              reject(ownerSignal.reason)
              release(consumer)
            },
          }
          request.consumers.add(consumer)
          ownerSignal.addEventListener('abort', consumer.abort, { once: true })
          if (request.response) deliver(consumer, request.response)
        })
      }

      function release(consumer: Consumer) {
        consumer.signal.removeEventListener('abort', consumer.abort)
        request.consumers.delete(consumer)
        if (!request.finished && request.consumers.size === 0) {
          finish(request)
          request.controller.abort()
        }
      }

      function deliver(consumer: Consumer, response: Response) {
        if (!response.body) {
          consumer.resolve(response.clone())
          release(consumer)
          return
        }
        let body = new ReadableStream<Uint8Array>({
          start(controller) {
            consumer.controller = controller
            for (let chunk of request.chunks) controller.enqueue(chunk.slice())
          },
          cancel() {
            release(consumer)
          },
        })
        consumer.resolve(new SharedFrameResponse(body, response))
      }

      async function load(request: PendingRequest) {
        try {
          let response = await fetchRequest(url.href, {
            ...init,
            signal: request.controller.signal,
          })
          if (request.finished) {
            await response.body?.cancel()
            return
          }
          // Do not let new callers join a failed or non-HTML response.
          if (!response.ok || !isHtmlLike(response)) {
            if (pending.get(key) === request) pending.delete(key)
          }
          request.response = response
          for (let consumer of request.consumers) deliver(consumer, response)
          if (!response.body) return

          let reader = response.body.getReader()
          try {
            while (!request.finished) {
              let { done, value } = await reader.read()
              if (done || request.finished || value === undefined) break
              request.chunks.push(value)
              for (let consumer of request.consumers) consumer.controller?.enqueue(value.slice())
            }
          } finally {
            reader.releaseLock()
          }
          for (let consumer of request.consumers) consumer.controller?.close()
        } catch (error) {
          for (let consumer of request.consumers) {
            consumer.controller?.error(error)
            consumer.reject(error)
          }
        } finally {
          finish(request)
          for (let consumer of request.consumers) release(consumer)
        }
      }

      function finish(request: PendingRequest) {
        request.finished = true
        request.chunks = []
        request.response = undefined
        if (pending.get(key) === request) pending.delete(key)
      }
    },
  }
}

export interface DocsRuntimeNavigationOptions {
  signal: AbortSignal
  fetch?: FetchLike
  location?: Pick<Location, 'href'>
  base?: string
}

/**
 * Builds the `resolveFrame` and `prefetch` handlers for the docs runtime:
 * - Delegates to `defaultResolveFrame` and `defaultPrefetch`.
 * - Joins matching in-flight cache-eligible docs GETs (e.g. click during prefetch).
 * - Uses `force-cache` on Back/Forward (`traverse`) to eligible top-level docs
 *   pages visited in this runtime, falling back to network on cache miss.
 */
export function createDocsFrameHandlers(options: DocsRuntimeNavigationOptions) {
  let { signal, fetch: fetchRequest = globalThis.fetch, location = globalThis.location, base = '/' } = options
  let manager = createDocsRequestManager(signal, fetchRequest, location, base)
  let visited = new Set<string>()

  let baseUrl = () => location?.href ?? 'https://remixcn.com/'
  let remember = (rawHref: string | undefined) => {
    if (!rawHref || !isEligibleDocsHref(rawHref, baseUrl(), base)) return
    let key = canonicalDocumentUrl(rawHref, baseUrl())
    if (key) visited.add(key)
  }

  remember(location?.href)

  return {
    visited,
    resolveFrame(src: string, resolveOptions?: ResolveFrameOptions) {
      let method = (resolveOptions?.method ?? 'GET').toUpperCase()
      let isTopLevelGet = !resolveOptions?.target && method === 'GET'
      let canonical = isTopLevelGet ? canonicalDocumentUrl(src, baseUrl()) : undefined
      let eligible = canonical !== undefined && isEligibleDocsHref(canonical, baseUrl(), base)
      let useVisitedCache = resolveOptions?.navigationType === 'traverse' && eligible && visited.has(canonical!)

      return defaultResolveFrame(src, resolveOptions, {
        async fetch(url, init) {
          let requestInit: RequestInit = useVisitedCache ? { ...init, cache: 'force-cache' } : init
          let response = await (manager.get(url, requestInit) ?? fetchRequest(url, requestInit))
          if (isTopLevelGet && response.ok && isHtmlLike(response)) {
            remember(url)
            if (response.url) remember(response.url)
          }
          return response
        },
      })
    },
    prefetch(src: string, prefetchOptions?: PrefetchFrameOptions) {
      return defaultPrefetch(src, prefetchOptions, {
        fetch(url, init) {
          return manager.fetch(url, init)
        },
      })
    },
  }
}
