"use client"

import { isNotFoundError } from "@vaad/api-client"
import { formatDate } from "@vaad/lib"
import { Button } from "@vaad/ui/components/button"
import {
  DashboardPageHeader,
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { EmptyState } from "@vaad/ui/components/empty-state"
import { Loading } from "@vaad/ui/components/loading"
import { SectionError } from "@vaad/ui/components/section-error"
import {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
} from "@vaad/ui/components/timeline"
import { CheckIcon } from "lucide-react"
import type { Route } from "next"
import Link from "next/link"

import { dashboardRoutes } from "@/constants/dashboard-navigation"

const stageTones = {
  AWAITING_DEPLOYMENT: "brown",
  DISPATCH_TO_SITE: "orange",
  INSTALLATION_ONGOING: "yellow",
  LIVE: "green",
  MONITORING: "blue",
  COMPLETED: "red",
} as const

import {
  useCustomerBooking,
  useCustomerBookingTracker,
} from "@/features/dashboard/bookings/hooks/queries/use-customer-bookings"

import { BookingActionUnavailable } from "./booking-action-unavailable"

export function CustomerCampaignTrackerPage({
  bookingId,
}: {
  bookingId: string
}) {
  const booking = useCustomerBooking(bookingId)
  const query = useCustomerBookingTracker(
    bookingId,
    booking.data?.actions.canTrack ?? false
  )

  if (booking.isPending)
    return (
      <div className="space-y-6">
        <DashboardPageHeader
          title="Track Campaign"
          backHref={`/dashboard/bookings/${bookingId}` as Route}
          backLabel="Back to booking details"
        />
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading booking…"
        />
      </div>
    )

  if (booking.isError)
    return (
      <div className="space-y-6">
        <DashboardPageHeader
          title="Track Campaign"
          backHref={`/dashboard/bookings/${bookingId}`}
          backLabel="Back to booking details"
        />
        <SectionError
          isNotFound={isNotFoundError(booking.error)}
          entityName="Booking"
          backHref={dashboardRoutes.bookings}
          backLabel="Back to bookings"
          onRetry={() => void booking.refetch()}
        />
      </div>
    )

  if (!booking.data.actions.canTrack)
    return (
      <BookingActionUnavailable
        pageTitle="Track Campaign"
        title="Campaign tracking unavailable"
        description="This booking does not currently have campaign tracking available."
        backHref={`/dashboard/bookings/${bookingId}` as Route}
      />
    )

  if (query.isPending)
    return (
      <div className="space-y-6">
        <DashboardPageHeader
          title="Track Campaign"
          backHref={`/dashboard/bookings/${bookingId}`}
          backLabel="Back to booking details"
        />
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading campaign tracker…"
        />
      </div>
    )

  if (query.isError)
    return (
      <div className="space-y-6">
        <DashboardPageHeader
          title="Track Campaign"
          backHref={`/dashboard/bookings/${bookingId}`}
          backLabel="Back to booking details"
        />
        <SectionError
          isNotFound={isNotFoundError(query.error)}
          entityName="Campaign tracker"
          backHref={`/dashboard/bookings/${bookingId}` as Route}
          backLabel="Back to booking details"
          onRetry={() => void query.refetch()}
        />
      </div>
    )

  const tracker = query.data
  const currentIndex = tracker.stages.findIndex(
    (stage) => stage.state === "CURRENT" && stage.status !== "COMPLETED"
  )

  const currentStep =
    currentIndex < 0 ? tracker.stages.length + 1 : currentIndex + 1

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Track Campaign"
        backHref={`/dashboard/bookings/${bookingId}`}
        backLabel="Back to booking details"
        actions={
          tracker.canViewReport ? (
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href={`/dashboard/bookings/${bookingId}/report`} />}
            >
              View report
            </Button>
          ) : undefined
        }
      />
      <div className="mx-auto w-full max-w-2xl">
        <DashboardSection variant="outlined">
          <DashboardSectionHeader title="Campaign deployment tracker" />
          <DashboardSectionContent>
            {!tracker.available || tracker.stages.length === 0 ? (
              <EmptyState
                className="min-h-48"
                title="Deployment tracking not available yet"
                description={
                  <span className="max-w-sm">
                    Your campaign deployment progress will appear here once your
                    booking is confirmed.
                  </span>
                }
              />
            ) : (
              <Timeline value={currentStep}>
                {tracker.stages.map((stage, index) => {
                  const isCompleted =
                    stage.state === "COMPLETED" || stage.status === "COMPLETED"
                  const isCurrent = stage.state === "CURRENT" && !isCompleted

                  return (
                    <TimelineItem
                      key={`${stage.status}-${index}`}
                      step={index + 1}
                    >
                      <TimelineSeparator />
                      <TimelineIndicator
                        variant="filled"
                        tone={stageTones[stage.status]}
                        animate={isCurrent}
                        animation={
                          stage.status === "AWAITING_DEPLOYMENT"
                            ? "pulse"
                            : "spin"
                        }
                      >
                        {isCompleted ? <CheckIcon className="size-3" /> : null}
                      </TimelineIndicator>
                      <TimelineContent>
                        <div className="flex min-w-0 flex-1 -translate-y-1 items-start justify-between gap-3">
                          <TimelineHeader className="min-w-0">
                            <TimelineTitle>{stage.label}</TimelineTitle>
                            <TimelineDate
                              dateTime={
                                stage.date ?? stage.expectedDate ?? undefined
                              }
                            >
                              {stage.date
                                ? formatDate(stage.date)
                                : stage.expectedDate
                                  ? formatDate(stage.expectedDate)
                                  : "Date pending"}
                            </TimelineDate>
                          </TimelineHeader>
                          <span className="shrink-0 rounded-md bg-muted px-3 py-1.5 text-xs text-muted-foreground">
                            {isCompleted
                              ? "Completed"
                              : isCurrent
                                ? "In progress"
                                : "Upcoming"}
                          </span>
                        </div>
                      </TimelineContent>
                    </TimelineItem>
                  )
                })}
              </Timeline>
            )}
          </DashboardSectionContent>
        </DashboardSection>
        {tracker.canRenew && (
          <div className="mt-4 text-center">
            <Button
              nativeButton={false}
              render={
                <Link href={`/dashboard/bookings/${bookingId}/renewal`} />
              }
            >
              Renew Campaign
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
