// The preset a Create preview frame shows, shared between the entries that
// hydrate on their own in it, such as the style sample, Canvas 01 and each
// card of Canvas 02, which no Context spans. A channel holds the current
// preset: its owner publishes, and a follower subscribes and gets the current
// value at once, so an entry that hydrates late starts where the others are.
// Each document loads its own copy of this module, so a frame's preset stays
// in that frame.
import { ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { defaultPreset } from '../../../../packages/cli/src/preset.ts'
import type { PresetConfig } from '../../../../packages/cli/src/preset.ts'

/** The side of a channel that followers read. */
export interface PresetSource {
  /** The preset published last, or `undefined` before the owner published one. */
  current(): PresetConfig | undefined
  /** Calls `listener` with each preset published until `signal` aborts, and returns the current one. */
  subscribe(listener: (config: PresetConfig) => void, signal: AbortSignal): PresetConfig | undefined
}

export interface PresetChannel {
  source: PresetSource
  /** Makes `config` the current preset and tells every follower. */
  publish(config: PresetConfig): void
}

export function createPresetChannel(): PresetChannel {
  let current: PresetConfig | undefined
  let listeners = new Set<(config: PresetConfig) => void>()

  return {
    source: {
      current: () => current,
      subscribe(listener, signal) {
        if (signal.aborted) return current
        listeners.add(listener)
        signal.addEventListener('abort', () => listeners.delete(listener), { once: true })
        return current
      },
    },
    publish(config) {
      current = config
      for (let listener of listeners) listener(config)
    },
  }
}

/**
 * Follows a channel's preset in a component: `preset()` gives it, the default
 * preset on the server and until the owner publishes one, and `follow` is the
 * mixin that subscribes once the component runs in the browser.
 */
export function followPreset<Props>(handle: Handle<Props>, source: PresetSource) {
  let config = defaultPreset
  let follow = ref((_node, signal) => {
    let shown = source.subscribe((next) => {
      config = next
      void handle.update()
    }, signal)
    if (!shown) return
    config = shown
    void handle.update()
  })
  return { follow, preset: () => config }
}
