// A tooltip whose content covers its trigger, through a negative side offset:
// when Escape hides it, the browser tells the trigger the pointer entered,
// though the pointer never moved. A client entry of the fixture, not an
// example to copy.
import { clientEntry } from 'remix/component'

import { buttonVariants } from '#remixcn/ui/button.tsx'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '#remixcn/ui/tooltip.tsx'

export const OverlappingTooltip = clientEntry(import.meta.url, function OverlappingTooltip() {
  return () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger mix={buttonVariants({ variant: 'outline' })}>Hover</TooltipTrigger>
        <TooltipContent sideOffset={-35}>Add to library</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
})
