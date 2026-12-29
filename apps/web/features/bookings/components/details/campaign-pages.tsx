"use client"

import { downloadFileFromUrl, formatCurrency, formatDate } from "@vaad/lib"
import { Alert, AlertDescription, AlertTitle } from "@vaad/ui/components/alert"
import { Button } from "@vaad/ui/components/button"
import {
  CalculationRow,
  CalculationSummary,
  CalculationTotal,
} from "@vaad/ui/components/calculation-summary"
import {
  DashboardPageHeader,
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { ShimmerImage } from "@vaad/ui/components/image"
import { Loading } from "@vaad/ui/components/loading"
import { toast } from "@vaad/ui/components/notify"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@vaad/ui/components/select"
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
import { CheckIcon, DownloadIcon, ImageIcon } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { useSubmitCustomerRenewal } from "@/features/bookings/hooks/mutations/use-customer-booking-actions"
import {
  useCustomerBooking,
  useCustomerBookingTracker,
  useCustomerCampaignReport,
  useCustomerRenewalEstimate,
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
  const query = useCustomerBookingTracker(bookingId)
  const booking = useCustomerBooking(bookingId)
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

export function CustomerCampaignReportPage({
  bookingId,
}: {
  bookingId: string
}) {
  const query = useCustomerCampaignReport(bookingId)
  const booking = useCustomerBooking(bookingId)
  const [analyticsOpen, setAnalyticsOpen] = useState(false)
  if (booking.isPending)
    return (
      <div className="grid min-h-60 place-items-center">
        <Loading label="Loading booking…" />
      </div>
    )
  if (booking.isError) return <QueryFailure message={booking.error.message} />
  if (!booking.data.actions.canViewReport)
    return (
      <Alert variant="default">
        <AlertTitle>Campaign report unavailable</AlertTitle>
        <AlertDescription>
          This booking does not currently have a campaign report.
        </AlertDescription>
      </Alert>
    )
  if (query.isPending)
    return (
      <div className="grid min-h-60 place-items-center">
        <Loading label="Loading campaign report…" />
      </div>
    )
  if (query.isError) return <QueryFailure message={query.error.message} />
  const report = query.data
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Campaign Report"
        backHref={`/dashboard/bookings/${bookingId}`}
        backLabel="Back to booking details"
        actions={
          <Button onClick={() => setAnalyticsOpen(true)}>View Analytics</Button>
        }
      />
      <DashboardSection variant="outlined">
        <DashboardSectionHeader title="Campaign images" />
        <DashboardSectionContent>
          {!report.available || report.images.length === 0 ? (
            <div className="grid min-h-48 content-center justify-items-center gap-2 text-center">
              <ImageIcon className="size-8 text-muted-foreground" />
              <p className="font-medium">
                Campaign images are not available yet
              </p>
              <p className="text-sm text-muted-foreground">
                Images will appear after the campaign has been deployed.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {report.images.map((item) => (
                <article
                  key={`${item.url}-${item.createdAt}`}
                  className="overflow-hidden rounded-lg border"
                >
                  <div className="relative aspect-[4/3] bg-muted">
                    <ShimmerImage
                      src={item.url}
                      alt={item.label || item.caption || "Campaign placement"}
                      className="size-full"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-background/95 px-3 py-1 text-xs font-medium shadow">
                      {report.campaign.boardType}
                    </span>
                    <Button
                      size="icon-sm"
                      variant="secondary"
                      className="absolute right-3 bottom-3"
                      aria-label={`Download ${item.label || "campaign image"}`}
                      onClick={async () => {
                        try {
                          await downloadFileFromUrl(
                            item.downloadUrl,
                            item.label || `campaign-${bookingId}.jpg`
                          )
                        } catch {
                          toast.error("Could not download this campaign image.")
                        }
                      }}
                    >
                      <DownloadIcon />
                    </Button>
                  </div>
                  <div className="space-y-1 p-3">
                    <p className="text-sm">{item.caption || item.label}</p>
                    {item.note && (
                      <p className="text-sm text-muted-foreground">
                        {item.note}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </DashboardSectionContent>
      </DashboardSection>
      <Dialog open={analyticsOpen} onOpenChange={setAnalyticsOpen}>
        <DialogContent>
          <DialogTitle>Campaign analytics</DialogTitle>
          <DialogDescription>
            Analytics are not available yet.
          </DialogDescription>
          <Alert variant="default">
            <AlertTitle>Analytics data is not connected</AlertTitle>
            <AlertDescription>
              Campaign analytics will appear when a supported data source is
              available. This integration is tracked in issue #86.
            </AlertDescription>
          </Alert>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export function CustomerCampaignRenewalPage({
  bookingId,
}: {
  bookingId: string
}) {
  const booking = useCustomerBooking(bookingId)
  const [duration, setDuration] = useState(1)
  const estimate = useCustomerRenewalEstimate(bookingId, duration)
  const submit = useSubmitCustomerRenewal(bookingId)
  if (booking.isPending)
    return (
      <div className="grid min-h-60 place-items-center">
        <Loading label="Loading renewal…" />
      </div>
    )
  if (booking.isError) return <QueryFailure message={booking.error.message} />
  if (!booking.data.actions.canRenew)
    return (
      <Alert variant="default">
        <AlertTitle>Renewal unavailable</AlertTitle>
        <AlertDescription>
          This booking is not currently eligible for renewal.
        </AlertDescription>
      </Alert>
    )
  if (submit.isSuccess)
    return (
      <div className="mx-auto max-w-xl">
        <DashboardSection variant="outlined">
          <DashboardSectionContent>
            <div className="grid justify-items-center gap-3 py-8 text-center">
              <div className="grid size-12 place-items-center rounded-full bg-success/10 text-success">
                ✓
              </div>
              <h2 className="text-lg font-semibold">
                Renewal request received
              </h2>
              <p className="max-w-md text-sm text-muted-foreground">
                Your renewal request was submitted. We’ll review availability
                and confirm the campaign before payment.
              </p>
              <p className="text-sm">
                Request reference:{" "}
                <span className="font-medium">{submit.data.reference}</span>
              </p>
              <Button
                variant="outline"
                render={
                  <a href={`/dashboard/bookings/${submit.data.bookingId}`} />
                }
              >
                View booking
              </Button>
            </div>
          </DashboardSectionContent>
        </DashboardSection>
      </div>
    )
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Renew Campaign"
        backHref={`/dashboard/bookings/${bookingId}`}
        backLabel="Back to booking details"
      />
      {estimate.isError ? (
        <QueryFailure message={estimate.error.message} />
      ) : (
        <div className="mx-auto w-full max-w-xl">
          <DashboardSection variant="outlined">
            <DashboardSectionContent>
              <div className="mb-6 overflow-hidden rounded-lg bg-muted">
                {estimate.data?.board.photo ? (
                  <ShimmerImage
                    src={estimate.data.board.photo}
                    alt={estimate.data.board.name}
                    className="aspect-[2/1] w-full"
                  />
                ) : (
                  <div className="grid aspect-[2/1] place-items-center text-sm text-muted-foreground">
                    Board image unavailable
                  </div>
                )}
              </div>
              {estimate.data && (
                <>
                  <div className="mb-6">
                    <h2 className="font-semibold">
                      {estimate.data.board.name}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {estimate.data.board.mediaType} ·{" "}
                      {estimate.data.board.size}
                    </p>
                    <p className="text-sm">{estimate.data.board.location}</p>
                    <p className="mt-2 font-semibold">
                      {formatCurrency(estimate.data.board.pricePerMonth)} /
                      month
                    </p>
                  </div>
                  <label
                    className="mb-2 block text-sm font-medium"
                    htmlFor="renewal-duration"
                  >
                    Select renewal period
                  </label>
                  <p className="mb-2 text-sm text-muted-foreground">
                    Choose how long you would like to extend your campaign
                  </p>
                  <Select
                    value={String(duration)}
                    onValueChange={(value) =>
                      value && setDuration(Number(value))
                    }
                  >
                    <SelectTrigger id="renewal-duration">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {estimate.data.periodOptions.map((option) => (
                        <SelectItem
                          key={option.value}
                          value={String(option.value)}
                        >
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <h3 className="mt-6 mb-3 font-semibold">
                    Renewal cost estimate
                  </h3>
                  <CalculationSummary className="grid-cols-[minmax(0,1fr)_max-content]">
                    <CalculationRow
                      label="Campaign rate"
                      value={`${formatCurrency(estimate.data.estimate.pricePerMonth)} / month`}
                    />
                    <CalculationRow
                      label="Renewal duration"
                      value={`${duration} ${duration === 1 ? "month" : "months"}`}
                    />
                    <CalculationRow
                      label="Estimated subtotal"
                      value={formatCurrency(estimate.data.estimate.subtotal)}
                    />
                    <CalculationRow
                      label="Service fee"
                      value={formatCurrency(estimate.data.estimate.serviceFee)}
                    />
                    <CalculationRow
                      label="VAT"
                      value={formatCurrency(estimate.data.estimate.vat)}
                    />
                    <CalculationTotal
                      label="Estimated total"
                      value={formatCurrency(estimate.data.estimate.total)}
                    />
                  </CalculationSummary>
                  <p className="mt-3 text-xs text-muted-foreground">
                    Final renewal cost will be confirmed after availability and
                    pricing are verified.
                  </p>
                </>
              )}
            </DashboardSectionContent>
          </DashboardSection>
          <div className="mt-4 text-center">
            <Button
              disabled={
                estimate.isPending ||
                estimate.isError ||
                !estimate.data?.canSubmit ||
                submit.isPending
              }
              onClick={() =>
                submit.mutate(
                  { durationInMonths: duration },
                  {
                    onError: (error) =>
                      toast.error(
                        error.message || "Could not submit renewal request."
                      ),
                  }
                )
              }
            >
              {submit.isPending ? "Submitting…" : "Submit Renewal Request"}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export function CustomerBookingBoardPage({ bookingId }: { bookingId: string }) {
  const query = useCustomerBooking(bookingId)
  if (query.isPending)
    return (
      <div className="grid min-h-60 place-items-center">
        <Loading label="Loading board details…" />
      </div>
    )
  if (query.isError) return <QueryFailure message={query.error.message} />
  const booking = query.data
  if (!booking.actions.canViewBoard)
    return (
      <Alert variant="default">
        <AlertTitle>Board details unavailable</AlertTitle>
        <AlertDescription>
          Board details are not available for this booking.
        </AlertDescription>
      </Alert>
    )
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Board Details"
        backHref={`/dashboard/bookings/${bookingId}`}
        backLabel="Back to booking details"
      />
      <DashboardSection variant="outlined">
        <DashboardSectionHeader title={booking.billboard.productName} />
        <DashboardSectionContent>
          <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(15rem,0.8fr)]">
            {booking.billboard.photos[0] ? (
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg">
                <ShimmerImage
                  src={booking.billboard.photos[0]}
                  alt={booking.billboard.productName}
                  className="size-full"
                />
              </div>
            ) : (
              <div className="grid aspect-[4/3] place-items-center rounded-lg bg-muted text-sm text-muted-foreground">
                No board photo available
              </div>
            )}
            <dl className="divide-y">
              <Detail label="Media type" value={booking.billboard.mediaType} />
              <Detail label="Size" value={booking.billboard.size} />
              <Detail label="Location" value={booking.billboard.location} />
              <Detail label="Address" value={booking.billboard.address} />
              <Detail label="Campaign" value={booking.campaign.label} />
              <Detail
                label="Campaign period"
                value={`${formatDate(booking.campaign.startDate)} – ${formatDate(booking.campaign.endDate)}`}
              />
            </dl>
          </div>
          {booking.billboard.photos.length > 1 && (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {booking.billboard.photos.slice(1).map((photo) => (
                <div
                  key={photo}
                  className="aspect-video overflow-hidden rounded-md"
                >
                  <ShimmerImage
                    src={photo}
                    alt={booking.billboard.productName}
                    className="size-full"
                  />
                </div>
              ))}
            </div>
          )}
        </DashboardSectionContent>
      </DashboardSection>
    </div>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 py-3 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value || "—"}</dd>
    </div>
  )
}
