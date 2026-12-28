import { cn } from "cn"
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react"
import type { ReactNode } from "react"

import { Skeleton } from "./skeleton"
import { Stat, StatChange, StatDescription, StatLabel, StatValue } from "./stat"

export type MetricCardProps = {
  label: string
  value: ReactNode
  changePercent: number | null
}

/** Displays a metric and its weekly comparison. */
export function MetricCard({ label, value, changePercent }: MetricCardProps) {
  const Arrow =
    changePercent !== null && changePercent < 0 ? ArrowDownIcon : ArrowUpIcon
  const tone =
    changePercent === null || changePercent === 0
      ? "neutral"
      : changePercent > 0
        ? "positive"
        : "negative"

  return (
    <Stat>
      <StatLabel>{label}</StatLabel>
      <div className="flex flex-wrap items-center gap-2">
        <StatValue>{value}</StatValue>
        {changePercent !== null && (
          <StatChange tone={tone}>
            {changePercent > 0 ? "+" : ""}
            {changePercent.toLocaleString("en-NG")}%
          </StatChange>
        )}
        {changePercent !== null && changePercent !== 0 && (
          <Arrow
            aria-hidden="true"
            className={`ml-auto size-4 ${changePercent > 0 ? "text-success" : "text-destructive"}`}
          />
        )}
      </div>
      <StatDescription>
        {changePercent === null
          ? "No comparison available"
          : "Compared to last week"}
      </StatDescription>
    </Stat>
  )
}

export function MetricCardsSkeleton({
  count = 4,
  columns,
}: {
  count?: number
  columns?: 2 | 3 | 4
}) {
  const columnCount = columns ?? (count === 2 ? 2 : count === 3 ? 3 : 4)
  return (
    <div
      role="status"
      aria-label="Loading metrics"
      className={cn(
        "grid gap-4",
        columnCount === 2 && "sm:grid-cols-2",
        columnCount === 3 && "sm:grid-cols-2 xl:grid-cols-3",
        columnCount === 4 && "sm:grid-cols-2 xl:grid-cols-4"
      )}
    >
      {Array.from({ length: count }, (_, index) => (
        <Stat key={index} aria-hidden="true">
          <Skeleton className="h-4 w-28" />
          <div className="flex items-center gap-3">
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-3 w-10" />
          </div>
          <Skeleton className="h-3 w-32" />
        </Stat>
      ))}
    </div>
  )
}
