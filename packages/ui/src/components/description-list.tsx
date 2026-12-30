import { cn } from "cn"
import type { ComponentProps } from "react"

export function DescriptionList({
  className,
  variant = "double",
  ...props
}: ComponentProps<"dl"> & { variant?: "single" | "double" }) {
  return (
    <dl
      className={cn(
        "grid gap-x-6 gap-y-3",
        variant === "single" ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2",
        className
      )}
      {...props}
    />
  )
}

export function DescriptionListItem({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      className={cn("grid min-w-0 grid-cols-2 gap-2 text-sm", className)}
      {...props}
    />
  )
}

export function DescriptionListTerm({
  className,
  ...props
}: ComponentProps<"dt">) {
  return <dt className={cn("text-muted-foreground", className)} {...props} />
}

export function DescriptionListValue({
  className,
  ...props
}: ComponentProps<"dd">) {
  return <dd className={cn("min-w-0 break-words", className)} {...props} />
}
