// The SHA-256 of each icon library's icons.tsx, registry/lib/icons-<library>.tsx.
// scripts/preset-icon-items.ts writes it with those files.
// Don't edit it by hand: change the script and run it again.
// The installer takes a preset's icons only when they match.
import type { PresetIconLibrary } from './preset.ts'

export const presetIconFiles: Readonly<Record<PresetIconLibrary, string>> = {
  lucide: 'sha256-nFebAiIth+HukZPfJvFDfWvilHzJIKtzlWfCmPdoS4A=',
  tabler: 'sha256-N1DfQA0eKfC4+gbCkAiaKjpy7yqopNH76PylApczeVo=',
  hugeicons: 'sha256-+eBxq3LJEOuyPr67ldKT2624jkRekafKHWh7g49W7uU=',
  phosphor: 'sha256-BnIo8cOj6tO+Ip2kWlMRPGMkPHtyvJEQt/5M/3AGG9w=',
  remixicon: 'sha256-wpmweYcFzfy2c9sB+35cwiEfeMLOzZK7HpraflVet1A=',
}
