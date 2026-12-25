import { cn } from "@vaad/ui/lib/utils"

import { formatCommissionAmount } from "../lib/preview"

export function CommissionPreview({
  title,
  rows,
  borderClassName = "border-y",
}: {
  title: string
  rows: Array<{ label: string; value: number; emphasis?: boolean }>
  borderClassName?: string
}) {
  return (
    <section className="space-y-2.5" aria-label={title}>
      <div>
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="text-xs text-muted-foreground">
          Example booking amount – {formatCommissionAmount(100_000)}
        </p>
      </div>
      <dl className={cn("divide-y text-sm", borderClassName)}>
        {rows.map(({ label, value, emphasis }) => (
          <div
            className={cn(
              "flex items-center justify-between gap-4 py-2",
              emphasis && "font-medium"
            )}
            key={label}
          >
            <dt>{label}</dt>
            <dd className="text-right tabular-nums">
              {formatCommissionAmount(value)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
