// RemixCN Image status: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createMixin } from 'remix/component'
import type { MixinFactory } from 'remix/component'

// The status comes from the element, never from an event: a load or error
// event can belong to a source the image no longer shows, so each event, each
// change of the attributes that pick the source, and the mixin's start read
// the image's current request again. That also covers an image that loaded or
// failed before the script ran, such as before hydration or from the cache.
//
// The mixin writes the status as attributes, so CSS can show a fallback
// without a Context and without a render of the owner. The renderer patches
// only the props it rendered, so the attributes stay through the owner's
// renders. The server knows no status and writes none: until the script runs,
// the browser loads the image itself and paints it over the fallback beside
// it, and the image keeps its alt text.

export type ImageStatus = 'loading' | 'loaded' | 'error'

export interface ImageStatusOptions {
  /** Runs in the browser each time the image starts loading, loads or fails, with the image, never after the mixin is removed. */
  onStatusChange?: (status: ImageStatus, image: HTMLImageElement) => void
}

/** The attribute that carries the status, on the image and on its marked parent. */
export const imageStatusAttribute = 'data-image-status'

/** Marks the element that also takes the image's status: the image's parent, or the parent of its `<picture>`. */
export const imageRootAttribute = 'data-image-root'

const sourceAttributes = ['src', 'srcset', 'sizes', 'crossorigin', 'referrerpolicy']

/** The marked parent that shows this image's status, as its last image to report wrote it. */
const reporters = new WeakMap<Element, HTMLImageElement>()

/**
 * Reads the status of the image's current source: loading until the browser
 * has it, then loaded, or error when it failed or the image has no source.
 */
export function readImageStatus(image: HTMLImageElement): ImageStatus {
  if (!image.complete) return 'loading'
  return image.naturalWidth > 0 ? 'loaded' : 'error'
}

/** The image's marked parent, if it has one: its parent, or the parent of the `<picture>` around it. */
export function findImageRoot(image: HTMLImageElement): HTMLElement | null {
  let parent = image.parentElement
  if (parent?.localName === 'picture') parent = parent.parentElement
  return parent?.hasAttribute(imageRootAttribute) ? parent : null
}

function release(root: Element | null, image: HTMLImageElement) {
  if (!root || reporters.get(root) !== image) return
  reporters.delete(root)
  root.removeAttribute(imageStatusAttribute)
}

/**
 * Tracks whether a native `<img>` is loading, loaded or failed, and writes it
 * as `data-image-status` on the image and on its parent marked with
 * `data-image-root`, so CSS can hide a fallback once the image loads, or a
 * broken image when it fails. It follows a new `src` or `srcset`, and when
 * it's removed, it takes the status off both, so the fallback shows again. It
 * runs in the browser only, so the server's HTML keeps the image and its alt
 * text as they are.
 */
export const imageStatus: MixinFactory<HTMLImageElement, [options?: ImageStatusOptions]> = createMixin<
  HTMLImageElement,
  [options?: ImageStatusOptions]
>(
  (handle) => {
    let options: ImageStatusOptions | undefined
    let image: HTMLImageElement | undefined
    let root: HTMLElement | null = null
    let status: ImageStatus | undefined
    let observer: MutationObserver | undefined
    let listening: AbortController | undefined

    function check() {
      if (!image) return
      let next = readImageStatus(image)
      let nextRoot = findImageRoot(image)
      if (nextRoot !== root) release(root, image)
      root = nextRoot
      image.setAttribute(imageStatusAttribute, next)
      if (root) {
        reporters.set(root, image)
        root.setAttribute(imageStatusAttribute, next)
      }
      if (next === status) return
      status = next
      options?.onStatusChange?.(next, image)
    }

    function stop() {
      listening?.abort()
      observer?.disconnect()
      if (!image) return
      release(root, image)
      image.removeAttribute(imageStatusAttribute)
      image = undefined
      root = null
      status = undefined
    }

    handle.addEventListener('insert', ({ node }) => {
      stop()
      image = node
      listening = new AbortController()
      node.addEventListener('load', check, { signal: listening.signal })
      node.addEventListener('error', check, { signal: listening.signal })
      observer = new MutationObserver(check)
      observer.observe(node, { attributeFilter: sourceAttributes })
      check()
    })

    handle.addEventListener('remove', stop)

    return (next) => {
      options = next
      return handle.element
    }
  },
  { ssr: false },
)
