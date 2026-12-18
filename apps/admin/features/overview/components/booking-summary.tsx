"use client"

import { formatNumber } from "@vaad/lib"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard-section"
import { EmptyState } from "@vaad/ui/components/empty-state"
import { Progress } from "@vaad/ui/components/progress"
import { SectionError } from "@vaad/ui/components/section-error"
import { StatusIndicator } from "@vaad/ui/components/status-indicator"
import type { CSSProperties } from "react"

import { bookingSegments } from "../constants/bookings"
import { useBookingOverview } from "../hooks/queries/use-booking-overview"
import { BookingOverviewDialog } from "./booking-overview-dialog"
import { BookingSkeleton } from "./overview-skeletons"

export function BookingSummary() {
  const query = useBookingOverview()
  const data = query.data
  return (
    <DashboardSection>
      <DashboardSectionHeader
        title="Booking overview"
        action={<BookingOverviewDialog />}
      />
      <DashboardSectionContent>
        {query.isPending ? (
          <BookingSkeleton />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : !data?.total ? (
          <EmptyState
            title="No bookings yet"
            description="Your booking summary will appear here once customers start booking."
          />
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Total bookings", value: data.total },
                { label: "Confirmed", value: data.confirmed },
                { label: "Pending", value: data.pending },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-xl font-semibold tabular-nums">
                    {formatNumber(item.value)}
                  </p>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>
            <div
              className="flex overflow-hidden rounded-full"
              aria-label="Booking status breakdown"
            >
              {bookingSegments.map(
                (segment) =>
                  data[segment.key] > 0 && (
                    <div
                      key={segment.key}
                      className="w-(--segment-width)"
                      style={
                        {
                          "--segment-width": `${(data[segment.key] / data.total) * 100}%`,
                        } as CSSProperties
                      }
                    >
                      <Progress
                        value={100}
                        variant={segment.variant}
                        shape="square"
                        aria-label={segment.label}
                        aria-valuetext={`${data[segment.key]} of ${data.total} bookings`}
                      />
                    </div>
                  )
              )}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {bookingSegments.map((segment) => (
                <span
                  key={segment.key}
                  className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
                >
                  <StatusIndicator variant={segment.variant} size="xs" />
                  {segment.label}
                </span>
              ))}
            </div>
          </div>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
