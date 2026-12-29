"use client"

import { formatDate } from "@vaad/lib"
import { Alert, AlertDescription, AlertTitle } from "@vaad/ui/components/alert"
import { Button } from "@vaad/ui/components/button"
import {
  DashboardPageHeader,
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { Loading } from "@vaad/ui/components/loading"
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
import Link from "next/link"

import {
  useCustomerBooking,
  useCustomerBookingTracker,
} from "@/features/bookings/hooks/queries/use-customer-bookings"

function QueryFailure({ message }: { message: string }) {
  return (
    <p role="alert" className="text-sm text-destructive">
      {message}
    </p>
  )
}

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
  if (booking.isError) return <QueryFailure message={booking.error.message} />
  if (booking.isPending)
    return (
      <div className="grid min-h-60 place-items-center">
        <Loading label="Loading booking…" />
      </div>
    )
  if (!booking.data.actions.canTrack)
    return (
      <Alert variant="default">
        <AlertTitle>Campaign tracking unavailable</AlertTitle>
        <AlertDescription>
          This booking does not currently have campaign tracking available.
        </AlertDescription>
      </Alert>
    )
  if (query.isPending)
    return (
      <div className="grid min-h-60 place-items-center">
        <Loading label="Loading campaign tracker…" />
      </div>
    )
  if (query.isError) return <QueryFailure message={query.error.message} />
  const tracker = query.data
  const currentIndex = tracker.stages.findIndex(
    (stage) => stage.state === "CURRENT"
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
              <div className="grid min-h-48 content-center justify-items-center gap-2 text-center">
                <p className="font-medium">
                  Deployment tracking not available yet
                </p>
                <p className="max-w-sm text-sm text-muted-foreground">
                  Your campaign deployment progress will appear here once your
                  booking is confirmed.
                </p>
              </div>
            ) : (
              <Timeline value={currentStep}>
                {tracker.stages.map((stage, index) => (
                  <TimelineItem
                    key={`${stage.status}-${index}`}
                    step={index + 1}
                  >
                    <TimelineSeparator />
                    <TimelineIndicator
                      variant="filled"
                      tone="primary"
                      animate={false}
                    >
                      {stage.state === "COMPLETED" ? (
                        <CheckIcon className="size-3" />
                      ) : null}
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
                          {stage.state === "COMPLETED"
                            ? "Completed"
                            : stage.state === "CURRENT"
                              ? "In progress"
                              : "Upcoming"}
                        </span>
                      </div>
                    </TimelineContent>
                  </TimelineItem>
                ))}
              </Timeline>
            )}
          </DashboardSectionContent>
        </DashboardSection>
        {tracker.canRenew && (
          <div className="mt-4 text-center">
            <Button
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
