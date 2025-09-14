import *  as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { cva } from "class-variance-authority"
import { cn } from "../../lib/utils"

export interface LabelProps extends React.InputHTMLAttributes<HTMLLabelElement> { }
const LabelVarient = cva("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70")
const Label = React.forwardRef<HTMLLabelElement, LabelProps>(({ className, ...props }, ref) => {
  return (
    <LabelPrimitive.Root ref={ref} className={cn(LabelVarient(), className)} {...props} />
  )
})

Label.displayName = "Label";
export { Label };