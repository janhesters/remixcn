// The icons the Create editor's alternate canvas uses, after the icons its
// cards name in shadcn/create's preview block (MIT, Copyright (c) 2023
// shadcn; SOURCES.md names the files). Each one is a role of the canvases'
// shared mapping, packages/cli/src/preset-icons.ts, drawn by presetIcon(), so
// both canvases draw the icon library the preset names (C-3684).
import { presetIconGridRoles } from '../../../../packages/cli/src/preset-icons.ts'
import type { PresetIconRole } from '../../../../packages/cli/src/preset-icons.ts'
import { presetIcon } from './preset-icon.tsx'

export const CheckIcon = presetIcon('check')
export const ChevronUpIcon = presetIcon('chevron-up')
export const CircleCheckIcon = presetIcon('check-circle')
export const ContainerIcon = presetIcon('container')
export const CopyIcon = presetIcon('copy')
export const DownloadIcon = presetIcon('download')
export const InfoIcon = presetIcon('info')
export const MonitorIcon = presetIcon('monitor')
export const MoreIcon = presetIcon('more-horizontal-outline')
export const PlusIcon = presetIcon('plus')
export const SearchIcon = presetIcon('search')
export const ServerIcon = presetIcon('server')
export const ShareIcon = presetIcon('share-out')
export const UploadCloudIcon = presetIcon('upload-cloud')
export const ZapIcon = presetIcon('zap')

const gridNames: Readonly<Partial<Record<PresetIconRole, string>>> = {
  copy: 'Copy',
  'circle-alert': 'Circle alert',
  trash: 'Trash',
  share: 'Share',
  'shopping-bag': 'Shopping bag',
  'more-horizontal': 'More',
  loader: 'Loader',
  plus: 'Plus',
  minus: 'Minus',
  'arrow-left': 'Arrow left',
  'arrow-right': 'Arrow right',
  check: 'Check',
  'chevron-down': 'Chevron down',
  'chevron-right': 'Chevron right',
  search: 'Search',
  settings: 'Settings',
}

/**
 * The sixteen icons of the icon preview grid, in upstream's order, each with
 * the name upstream's Lucide drawing has, which the grid's labels give.
 */
export const previewIcons = presetIconGridRoles.map((role) => ({
  role,
  name: gridNames[role] ?? role,
  Icon: presetIcon(role),
}))
