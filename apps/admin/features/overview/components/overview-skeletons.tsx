import { Skeleton } from "@vaad/ui/components/skeleton"
import { Stat } from "@vaad/ui/components/stat"

export function MetricsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading dashboard metrics"
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {Array.from({ length: 4 }, (_, index) => (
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
export function BookingSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading booking overview"
      className="space-y-5"
    >
      <div className="grid grid-cols-3 gap-4">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="space-y-2">
            <Skeleton className="h-6 w-10" />
            <Skeleton className="h-3 w-20" />
          </div>
        ))}
      </div>
      <Skeleton className="h-1 w-full" />
      <div className="flex gap-4">
        {Array.from({ length: 3 }, (_, index) => (
          <Skeleton key={index} className="h-3 w-20" />
        ))}
      </div>
    </div>
  )
}
export function AttentionSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading pending actions"
      className="space-y-6 py-2"
    >
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} className="flex items-center gap-3">
          <Skeleton className="size-4 shrink-0" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-full" />
          </div>
          <Skeleton className="size-3" />
        </div>
      ))}
    </div>
  )
}
export function DeploymentsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading campaign deployments"
      className="space-y-6"
    >
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className="space-y-2">
          <div className="flex items-center justify-between gap-3">
            <Skeleton className="h-4 w-2/5" />
            <Skeleton className="h-5 w-24" />
          </div>
          <Skeleton className="h-3 w-1/4" />
          <Skeleton className="h-1 w-full" />
        </div>
      ))}
    </div>
  )
}
