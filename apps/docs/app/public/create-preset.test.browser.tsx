import * as assert from 'remix/assert'
import type { Handle } from 'remix/component'
import { render } from 'remix/component/test'
import { describe, it } from 'remix/test'

import { defaultPreset } from '../../../../packages/cli/src/preset.ts'
import type { PresetConfig } from '../../../../packages/cli/src/preset.ts'
import { createPresetChannel, followPreset } from './create-preset.ts'
import type { PresetSource } from './create-preset.ts'

const lyra: PresetConfig = { ...defaultPreset, style: 'lyra', iconLibrary: 'phosphor' }
const sera: PresetConfig = { ...defaultPreset, style: 'sera', iconLibrary: 'tabler' }

function Follower(handle: Handle<{ source: PresetSource }>) {
  let shown = followPreset(handle, handle.props.source)
  return () => {
    let { style, iconLibrary } = shown.preset()
    return <output mix={shown.follow}>{`${style}:${iconLibrary}`}</output>
  }
}

describe('the preset a Create frame shares between its entries', () => {
  it('starts a follower on the default preset until the owner publishes, then follows each one', async (t) => {
    let channel = createPresetChannel()
    let { $, act, cleanup } = render(<Follower source={channel.source} />)
    t.after(cleanup)

    assert.equal($('output')?.textContent, `${defaultPreset.style}:${defaultPreset.iconLibrary}`)
    await act(() => channel.publish(lyra))
    assert.equal($('output')?.textContent, 'lyra:phosphor')
    await act(() => channel.publish(sera))
    assert.equal($('output')?.textContent, 'sera:tabler')
  })

  it('starts a follower that mounts late on the current preset', async (t) => {
    let channel = createPresetChannel()
    channel.publish(lyra)
    let { $, act, cleanup } = render(<Follower source={channel.source} />)
    t.after(cleanup)

    await act(() => {})
    assert.equal($('output')?.textContent, 'lyra:phosphor')
    assert.equal(channel.source.current(), lyra)
  })

  it('stops telling a follower once it unmounts, and keeps each channel’s preset to itself', async (t) => {
    let first = createPresetChannel()
    let second = createPresetChannel()
    second.publish(sera)
    let calls: PresetConfig[] = []
    let controller = new AbortController()
    t.after(() => controller.abort())

    assert.equal(
      first.source.subscribe((config) => calls.push(config), controller.signal),
      undefined,
      'another channel’s preset',
    )
    first.publish(lyra)
    controller.abort()
    first.publish(sera)
    assert.deepEqual(calls, [lyra])

    let follower = render(<Follower source={first.source} />)
    await follower.act(() => {})
    follower.cleanup()
    first.publish(lyra)
    assert.equal(second.source.current(), sera)
  })
})
