import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"
import * as React from "react"

export type InputProps = React.ComponentProps<"input"> & {
  controlSize?: "default" | "sm" | "lg"
}

function Input({
  className,
  type,
  controlSize = "default",
  ...props
}: InputProps) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      data-size={controlSize}
      className={cn(
        "h-10 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=sm]:h-7 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        controlSize === "lg" && "h-12 rounded-sm px-4 md:text-base",
        className
      )}
      {...props}
    />
  )
}

export { Input }
