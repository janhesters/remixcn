import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { defaultPreset, updatePreset } from '../../../../packages/cli/src/preset.ts'
import type { PresetConfig, PresetField } from '../../../../packages/cli/src/preset.ts'
import { alternateCards } from './create-alternate.tsx'
import { presetLabels } from './create-alternate-preset.ts'
import { processingBars, voiceLevel } from './create-alternate-waveform.tsx'

function preset(changes: Partial<Record<PresetField, string>>): PresetConfig {
  let applied = updatePreset(defaultPreset, changes)
  assert.ok(applied.ok)
  return applied.config
}

// The cards upstream's preview/index.tsx mounts at the pinned shadcn commit, column by column.
const upstreamColumns = [
  ['style-overview', 'typography-specimen', 'ui-elements', 'codespaces-card', 'invoice'],
  ['icon-preview-grid', 'ui-elements', 'observability-card', 'shipping-address'],
  ['environment-variables', 'bar-chart-card', 'invite-team', 'activate-agent-dialog'],
  ['skeleton-loading', 'pie-chart-card', 'no-team-members', 'report-bug', 'contributors'],
  ['feedback-form', 'book-appointment', 'sleep-report', 'github-profile'],
  ['weekly-fitness-summary', 'file-upload', 'analytics-card', 'usage-card', 'shortcuts'],
  ['anomaly-alert', 'live-waveform', 'visitors', 'contributions-activity', 'not-found'],
]

describe('the alternate canvas', () => {
  it('mounts every card of upstream’s preview block in its column and order: 32 mounts of 31 cards', () => {
    let columns = upstreamColumns.map((_, index) =>
      alternateCards.filter((card) => card.column === index + 1).map((card) => card.name),
    )
    assert.deepEqual(columns, upstreamColumns)
    assert.equal(alternateCards.length, 32)
    assert.equal(new Set(alternateCards.map((card) => card.name)).size, 31)
  })

  it('shows UI Elements once at every width: in the first column below 48rem, in the second from it', () => {
    let placed = alternateCards
      .filter((card) => card.name === 'ui-elements')
      .map((card) => [card.column, card.placement])
    assert.deepEqual(placed, [
      [1, 'narrow'],
      [2, 'wide'],
    ])
    assert.ok(alternateCards.every((card) => card.name === 'ui-elements' || card.placement === 'always'))
  })
})

describe('presetLabels', () => {
  it('names the style and the body font, and the heading font only where it differs', () => {
    assert.deepEqual(presetLabels(preset({ style: 'lyra', font: 'jetbrains-mono' })), {
      style: 'Lyra',
      body: 'JetBrains Mono',
      heading: undefined,
    })
    assert.deepEqual(presetLabels(preset({ font: 'inter', fontHeading: 'playfair-display' })), {
      style: 'Nova',
      body: 'Inter',
      heading: 'Playfair Display',
    })
    assert.equal(presetLabels(preset({ font: 'inter', fontHeading: 'inter' })).heading, undefined)
  })
})

describe('the waveform', () => {
  it('draws one bar per slot, each between 0.05 and 1, strongest toward the middle on average', () => {
    for (let mode of ['static', 'scrolling'] as const) {
      let frames = Array.from({ length: 400 }, (_, step) => processingBars(60, step * 0.1, mode))
      for (let bars of frames) {
        assert.equal(bars.length, 60)
        assert.ok(bars.every((value) => value >= 0.05 && value <= 1))
      }
      let mean = (index: number) => frames.reduce((sum, bars) => sum + bars[index]!, 0) / frames.length
      assert.ok(mean(30) > mean(0), `${mode}: the middle outweighs the edge`)
    }
  })

  it('moves the made-up voice over time, within 0.05 and 1', () => {
    let levels = Array.from({ length: 200 }, (_, index) => voiceLevel(index * 0.05))
    assert.ok(levels.every((value) => value >= 0.05 && value <= 1))
    assert.ok(Math.max(...levels) - Math.min(...levels) > 0.4, 'it rises and falls')
  })
})
