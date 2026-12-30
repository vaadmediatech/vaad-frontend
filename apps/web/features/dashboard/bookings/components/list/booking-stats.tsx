"use client"

import {
  DashboardSection,
  DashboardSectionContent,
} from "@vaad/ui/components/dashboard"
import { SectionError } from "@vaad/ui/components/section-error"
import { Skeleton } from "@vaad/ui/components/skeleton"
import { Stat, StatLabel, StatValue } from "@vaad/ui/components/stat"

import { useCustomerBookingStats } from "@/features/dashboard/bookings/hooks/queries/use-customer-bookings"

const stats = [
  ["totalBookings", "Total Bookings"],
  ["pendingConfirmation", "Pending Confirmation"],
  ["confirmed", "Confirmed"],
  ["cancelled", "Cancelled"],
] as const

export function BookingStats() {
  const query = useCustomerBookingStats()

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionContent>
        {query.isPending ? (
          <div
            role="status"
            aria-label="Loading booking statistics"
            className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4"
          >
            {stats.map(([key]) => (
              <Stat key={key} aria-hidden="true">
                <Skeleton className="h-3 w-28" />
                <Skeleton className="h-5 w-12" />
              </Stat>
            ))}
          </div>
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map(([key, label]) => (
              <Stat key={key}>
                <StatLabel>{label}</StatLabel>
                <StatValue>{query.data[key].toLocaleString("en-NG")}</StatValue>
              </Stat>
            ))}
          </div>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
