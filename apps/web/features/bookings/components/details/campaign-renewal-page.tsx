"use client"

import { formatCurrency } from "@vaad/lib"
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
} from "@vaad/ui/components/dashboard"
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
import { useState } from "react"

import { useSubmitCustomerRenewal } from "@/features/bookings/hooks/mutations/use-customer-booking-actions"
import {
  useCustomerBooking,
  useCustomerRenewalEstimate,
} from "@/features/bookings/hooks/queries/use-customer-bookings"

function QueryFailure({ message }: { message: string }) {
  return (
    <p role="alert" className="text-sm text-destructive">
      {message}
    </p>
  )
}

export function CustomerCampaignRenewalPage({
  bookingId,
}: {
  bookingId: string
}) {
  const booking = useCustomerBooking(bookingId)
  const [duration, setDuration] = useState(1)
  const estimate = useCustomerRenewalEstimate(
    bookingId,
    duration,
    booking.data?.actions.canRenew ?? false
  )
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
