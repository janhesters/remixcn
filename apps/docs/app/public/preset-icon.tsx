// The icons of Create's canvases: each role drawn by every icon library a
// preset may name, from the shared mapping in packages/cli/src/preset-icons.ts,
// inside RemixCN's Icon. Each library's drawing sits in a group of its own,
// and create-assets.css shows only the group of the library the frame's
// preset names on the root, Lucide before any preset applies. So the server's
// HTML, every client entry and a page without scripting draw the same icon,
// and a new preset changes it without rendering again (C-3684).
import type { Handle, RemixNode } from 'remix/component'

import { iconLibraryOptions } from '../../../../packages/cli/src/preset.ts'
import { presetIconDrawing } from '../../../../packages/cli/src/preset-icons.ts'
import type { PresetIconRole } from '../../../../packages/cli/src/preset-icons.ts'
import { Icon } from '../../../../registry/lib/icons.tsx'
import type { IconProps } from '../../../../registry/lib/icons.tsx'

export type PresetIcon = (handle: Handle<IconProps>) => () => RemixNode

const made = new Map<PresetIconRole, PresetIcon>()

/** The icon component of a role, the same one each time, so a list of icons keeps its parts when it renders again. */
export function presetIcon(role: PresetIconRole): PresetIcon {
  let existing = made.get(role)
  if (existing) return existing

  let drawings = iconLibraryOptions.map(({ value }) => presetIconDrawing(role, value))
  let component: PresetIcon = (handle) => () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      {drawings.map((drawing) => (
        <g
          key={drawing.library}
          data-preset-icon={drawing.library}
          data-preset-icon-glyph={drawing.glyph}
          {...drawing.group}
        >
          {drawing.nodes.map(([tag, attributes], index) => {
            let Tag = tag as 'path'
            return <Tag key={index} {...attributes} />
          })}
        </g>
      ))}
    </Icon>
  )
  made.set(role, component)
  return component
}
