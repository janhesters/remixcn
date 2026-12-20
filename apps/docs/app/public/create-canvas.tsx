// The Create editor's preview frame: a page of the same site that shows one
// canvas, such as the style sample, a component's examples or a block, in a
// preset. It starts in the preset its own URL or the editor's names, then
// takes each preset the editor sends, but only from the editor's own window
// on this origin, and only one the shared parser reads. The frame keeps its
// own focus, menus, dialogs and scroll apart from the editor, and passes
// the editor's shortcuts pressed inside it on to the editor, as upstream's
// preview page does, while the editor's setting keeps single-key shortcuts
// on. It draws the components' own icons, such as Select's
// chevron, in the preset's icon library too, as an installed app does.
//
// The entry owns the frame's preset: it renders the preset's stylesheet into
// the head, names the preset on the document's root, which the popups the
// components portal to the body and the style rules of create-assets.css and
// the canvases read, and publishes it to the canvas's entries through
// `framePreset`.
import { clientEntry, Portal, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { parsePresetSearchParams } from '../../../../packages/cli/src/preset.ts'
import type { PresetConfig } from '../../../../packages/cli/src/preset.ts'
import { resolvePreset } from '../../../../packages/cli/src/preset-theme.ts'
import type { ResolvedPreset } from '../../../../packages/cli/src/preset-theme.ts'
import { followComponentIcons } from './create-component-icons.ts'
import { createPresetChannel } from './create-preset.ts'
import type { PresetSource } from './create-preset.ts'
import {
  commandMessage,
  isEditableTarget,
  presetStyleSheet,
  readPresetMessage,
  readShortcutsMessage,
  readyMessage,
  shortcutCommand,
} from './create-state.ts'

const channel = createPresetChannel()

/** The preset this frame shows, which only the frame's `CreateCanvas` publishes, once its stylesheet is in the head. */
export const framePreset: PresetSource = channel.source

/** The preset a query names, such as `?preset=b0`, if it names one the parser reads. */
function presetOf(search: string): PresetConfig | undefined {
  let params = new URLSearchParams(search)
  if (!params.has('preset')) return undefined
  let parsed = parsePresetSearchParams(params)
  return parsed.ok ? parsed.config : undefined
}

/** The editor's query, when the frame sits in the editor's window on this origin. */
function editorSearch(): string {
  try {
    return window.parent === window ? '' : window.parent.location.search
  } catch {
    return ''
  }
}

/** Names the preset on the document's root, which no entry renders. */
function nameOnRoot(config: PresetConfig, resolved: ResolvedPreset) {
  let root = document.documentElement
  root.dataset.preset = resolved.code
  root.dataset.presetStyle = config.style
  root.dataset.presetIconLibrary = config.iconLibrary
}

/** Whether a dialog or a menu is open in this document, which keeps the editor's single-key shortcuts from it. */
const overlayOpen = () => document.querySelector('dialog[open], [popover]:popover-open') !== null

export const CreateCanvas = clientEntry(import.meta.url, function CreateCanvas(handle: Handle) {
  let shown: { config: PresetConfig; resolved: ResolvedPreset } | undefined

  function show(config: PresetConfig) {
    shown = { config, resolved: resolvePreset(config) }
    void handle.update()
    handle.queueTask(() => {
      if (!shown || shown.config !== config) return
      nameOnRoot(config, shown.resolved)
      channel.publish(config)
    })
  }

  let listen = ref((_node, signal) => {
    followComponentIcons(document.body, signal)
    let initial = presetOf(window.location.search) ?? presetOf(editorSearch())
    if (initial) show(initial)

    let editor = window.parent === window ? undefined : window.parent
    if (!editor) return
    // The editor's setting decides, and it sends it once the frame is ready; it also checks each command it gets.
    let characterKeys = true

    window.addEventListener(
      'message',
      (event) => {
        if (event.origin !== window.location.origin || event.source !== editor) return
        let config = readPresetMessage(event.data)
        if (config) show(config)
        let shortcuts = readShortcutsMessage(event.data)
        if (shortcuts !== undefined) {
          characterKeys = shortcuts
          document.documentElement.dataset.createCharacterKeys = shortcuts ? 'on' : 'off'
        }
      },
      { signal },
    )

    document.addEventListener(
      'keydown',
      (event) => {
        if (event.defaultPrevented) return
        let command = shortcutCommand(
          event,
          isEditableTarget(event.target),
          overlayOpen() ? 'other' : 'none',
          characterKeys,
        )
        if (!command) return
        event.preventDefault()
        editor.postMessage(commandMessage(command), window.location.origin)
      },
      { signal },
    )

    editor.postMessage(readyMessage(), window.location.origin)
  })

  return () => (
    <span hidden data-create-canvas="" mix={listen}>
      {shown && (
        <Portal container={document.head}>
          <style data-create-preset={shown.resolved.code}>{presetStyleSheet(shown.resolved)}</style>
        </Portal>
      )}
    </span>
  )
})
