// The fixture's own sliders, beside the registry's examples: a right-to-left
// range and the overrides. Each is a client entry, so the slider's parts run
// inside it.
import { clientEntry } from 'remix/component'

import { slider } from '#remixcn/ui/slider.tsx'

/** Two thumbs in right-to-left text, each with its own Arabic name. */
export const RtlPriceRange = clientEntry(import.meta.url, function RtlPriceRange() {
  return () => (
    <div dir="rtl" lang="ar">
      <slider.Context defaultValue={[30, 80]} max={100} step={5}>
        <div aria-label="نطاق السعر" mix={slider.root()}>
          <div mix={slider.track()}>
            <div mix={slider.range()} />
          </div>
          <input type="range" aria-label="أدنى سعر" mix={slider.thumb(0)} />
          <input type="range" aria-label="أعلى سعر" mix={slider.thumb(1)} />
        </div>
      </slider.Context>
    </div>
  )
})

/** A range whose color comes from a --primary token the app sets on an ancestor. */
export const BrandRange = clientEntry(import.meta.url, function BrandRange() {
  return () => (
    <div class="brand">
      <slider.Context defaultValue={[20, 60]}>
        <div aria-label="Brand volume" mix={slider.root()}>
          <div mix={slider.track()}>
            <div mix={slider.range()} />
          </div>
          <input type="range" aria-label="From" mix={slider.thumb(0)} />
          <input type="range" aria-label="To" mix={slider.thumb(1)} />
        </div>
      </slider.Context>
    </div>
  )
})

/** A slider whose root's class sets a larger --slider-thumb-size in the app's layer. */
export const LargeThumbs = clientEntry(import.meta.url, function LargeThumbs() {
  return () => (
    <slider.Context defaultValue={40}>
      <div class="large-thumbs" mix={slider.root()}>
        <div mix={slider.track()}>
          <div mix={slider.range()} />
        </div>
        <input type="range" aria-label="Zoom" mix={slider.thumb()} />
      </div>
    </slider.Context>
  )
})

/** One thumb in a container narrower than its usual width. */
export const NarrowOpacity = clientEntry(import.meta.url, function NarrowOpacity() {
  return () => (
    <slider.Context defaultValue={90}>
      <div mix={slider.root()}>
        <div mix={slider.track()}>
          <div mix={slider.range()} />
        </div>
        <input type="range" aria-label="Opacity" mix={slider.thumb()} />
      </div>
    </slider.Context>
  )
})
