// A tooltip whose content covers its trigger, through a negative side offset:
// when Escape hides it, the browser tells the trigger the pointer entered,
// though the pointer never moved. A client entry of the fixture, not an
// example to copy.
import { clientEntry } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { tooltip } from '#remixcn/ui/tooltip.tsx'

export const OverlappingTooltip = clientEntry(import.meta.url, function OverlappingTooltip() {
  return () => (
    <tooltip.GroupContext>
      <tooltip.Context>
        <button type="button" mix={[button({ variant: 'outline' }), tooltip.trigger()]}>
          Hover
        </button>
        <tooltip.Portal>
          <div mix={tooltip.content({ sideOffset: -35 })}>Add to library</div>
        </tooltip.Portal>
      </tooltip.Context>
    </tooltip.GroupContext>
  )
})
