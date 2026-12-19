import { cn } from "cn"
import type { ComponentProps, ReactNode } from "react"

export type CalculationSummaryProps = ComponentProps<"dl">

/** Groups monetary values and a separated total inside any section. */
export function CalculationSummary({
  className,
  ...props
}: CalculationSummaryProps) {
  return (
    <dl
      className={cn(
        "grid min-w-0 grid-cols-[minmax(0,50%)_minmax(0,max-content)] gap-x-4 gap-y-3 text-sm",
        className
      )}
      {...props}
    />
  )
}

export type CalculationRowProps = ComponentProps<"div"> & {
  label: ReactNode
  value: ReactNode
}

export function CalculationRow({
  label,
  value,
  className,
  ...props
}: CalculationRowProps) {
  return (
    <div
      className={cn(
        "col-span-2 grid grid-cols-subgrid items-baseline",
        className
      )}
      {...props}
    >
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium tabular-nums">{value}</dd>
    </div>
  )
}

export function CalculationTotal({
  className,
  tone = "strong",
  ...props
}: CalculationRowProps & { tone?: "strong" | "subtle" }) {
  return (
    <CalculationRow
      className={cn(
        "border-t pt-3",
        tone === "strong" &&
          "[&_dd]:font-semibold [&_dt]:font-semibold [&_dt]:text-foreground",
        className
      )}
      {...props}
    />
  )
}
