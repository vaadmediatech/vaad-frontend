import { cn } from "cn"
import type { ComponentProps } from "react"

export function DescriptionList({ className, ...props }: ComponentProps<"dl">) {
  return (
    <dl
      className={cn("grid gap-x-6 gap-y-3 sm:grid-cols-2", className)}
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
      className={cn(
        "grid min-w-0 grid-cols-[minmax(6.5rem,0.7fr)_minmax(0,1.3fr)] gap-2 text-sm",
        className
      )}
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
