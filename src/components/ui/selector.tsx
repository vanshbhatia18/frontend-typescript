import * as React from "react"
import * as SeparatorPrimitive from "@radix-ui/react-separator"

import { cn } from "../../lib/utils"
interface seperatorInterface extends React.ComponentPropsWithRef<typeof SeparatorPrimitive.Root> {
  className?: string,
  orientation: "horizontal",
  decorative: boolean
}
const Separator = React.forwardRef<React.ComponentRef<typeof SeparatorPrimitive.Root>, seperatorInterface>((
  { className, orientation = "horizontal", decorative = true, ...props },
  ref
) => (
  <SeparatorPrimitive.Root
    ref={ref}
    decorative={decorative}
    orientation={orientation}
    className={cn(
      "shrink-0 bg-border",
      orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
      className
    )}
    {...props} />
))
Separator.displayName = SeparatorPrimitive.Root.displayName

export { Separator }