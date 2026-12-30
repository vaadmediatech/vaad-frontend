"use client"

import { isNotFoundError } from "@vaad/api-client"
import { formatCurrency, formatDate } from "@vaad/lib"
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
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { toast } from "@vaad/ui/components/notify"
import { SectionError } from "@vaad/ui/components/section-error"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@vaad/ui/components/select"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import type { Route } from "next"
import { useState } from "react"

import { useSubmitCustomerRenewal } from "@/features/dashboard/bookings/hooks/mutations/use-customer-booking-actions"
import {
  useCustomerBooking,
  useCustomerRenewalEstimate,
} from "@/features/dashboard/bookings/hooks/queries/use-customer-bookings"

import { BookingActionUnavailable } from "./booking-action-unavailable"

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
  const backHref = `/dashboard/bookings/${bookingId}` as Route

  if (booking.isPending)
    return (
      <div className="space-y-6">
        <DashboardPageHeader
          title="Renew Campaign"
          backHref={backHref}
          backLabel="Back to booking details"
        />
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading renewal…"
        />
      </div>
    )

  if (booking.isError)
    return (
      <div className="space-y-6">
        <DashboardPageHeader
          title="Renew Campaign"
          backHref={backHref}
          backLabel="Back to booking details"
        />
        <SectionError
          isNotFound={isNotFoundError(booking.error)}
          entityName="Booking"
          backHref="/dashboard/bookings"
          backLabel="Back to bookings"
          onRetry={() => void booking.refetch()}
        />
      </div>
    )

  if (!booking.data.actions.canRenew)
    return (
      <BookingActionUnavailable
        pageTitle="Renew Campaign"
        title="Renewal unavailable"
        description="This booking is not currently eligible for renewal."
        backHref={backHref}
      />
    )

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Renew Campaign"
        backHref={backHref}
        backLabel="Back to booking details"
      />
      {estimate.isError && !submit.isSuccess ? (
        <SectionError
          isNotFound={isNotFoundError(estimate.error)}
          entityName="Renewal estimate"
          backHref={backHref}
          backLabel="Back to booking details"
          onRetry={() => void estimate.refetch()}
        />
      ) : (
        <div className="mx-auto w-full max-w-xl">
          <DashboardSection variant="outlined">
            <DashboardSectionContent>
              {estimate.data ? (
                <>
                  <div className="mb-5 overflow-hidden rounded-lg bg-muted">
                    {estimate.data.board.photo ? (
                      <ShimmerImage
                        src={estimate.data.board.photo}
                        alt={estimate.data.board.name}
                        className="aspect-video w-full"
                      />
                    ) : (
                      <div className="grid aspect-video place-items-center text-sm text-muted-foreground">
                        Board image unavailable
                      </div>
                    )}
                  </div>
                  <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="font-semibold">
                        {estimate.data.board.name}
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        {estimate.data.board.mediaType} ·{" "}
                        {estimate.data.board.size}
                      </p>
                    </div>
                    <div className="text-right">
                      {estimate.data.expiresInDays !== null && (
                        <StatusBadge
                          status="expiry"
                          definitions={{
                            expiry: {
                              label:
                                estimate.data.expiresInDays < 0
                                  ? "Expired"
                                  : `Expires in ${estimate.data.expiresInDays} days`,
                              tone: "danger",
                            },
                          }}
                          size="sm"
                        />
                      )}
                      <p className="mt-2 font-semibold">
                        {formatCurrency(estimate.data.board.pricePerMonth)} /
                        month
                      </p>
                    </div>
                  </div>
                  {submit.isSuccess ? (
                    <>
                      <div className="grid gap-3 text-sm sm:grid-cols-2">
                        <p className="flex justify-between gap-3">
                          <span>Current End Date:</span>
                          <span>{formatDate(submit.data.currentEndDate)}</span>
                        </p>
                        <p className="flex justify-between gap-3">
                          <span>Requested Duration:</span>
                          <span>
                            {submit.data.durationInMonths}{" "}
                            {submit.data.durationInMonths === 1
                              ? "Month"
                              : "Months"}
                          </span>
                        </p>
                      </div>
                      <h3 className="mt-7 mb-4 font-semibold">
                        What happens next?
                      </h3>
                      <ol className="space-y-4 text-sm">
                        <li className="grid grid-cols-[1rem_minmax(0,1fr)] gap-2">
                          <span>1</span>
                          <div className="space-y-2">
                            <p className="font-semibold">Availability Check</p>
                            <p>
                              VAAD checks with the Media Partner to confirm
                              availability.
                            </p>
                          </div>
                        </li>
                        <li className="grid grid-cols-[1rem_minmax(0,1fr)] gap-2">
                          <span>2</span>
                          <div className="space-y-2">
                            <p className="font-semibold">
                              Renewal Confirmation
                            </p>
                            <p>
                              If approved, you’ll receive the confirmed renewal
                              dates and cost.
                            </p>
                          </div>
                        </li>
                        <li className="grid grid-cols-[1rem_minmax(0,1fr)] gap-2">
                          <span>3</span>
                          <div className="space-y-2">
                            <p className="font-semibold">Payment</p>
                            <p>
                              Complete payment to confirm your campaign renewal.
                            </p>
                          </div>
                        </li>
                      </ol>
                    </>
                  ) : (
                    <>
                      <label
                        className="mb-2 block font-semibold"
                        htmlFor="renewal-duration"
                      >
                        Select Renewal Period
                      </label>
                      <p className="mb-3 text-sm">
                        Choose how long you would like to extend your campaign
                      </p>
                      <Select
                        value={String(duration)}
                        onValueChange={(value) =>
                          value && setDuration(Number(value))
                        }
                      >
                        <SelectTrigger className="w-full" id="renewal-duration">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {estimate.data.periodOptions
                            .filter((option) => option.value <= 6)
                            .map((option) => (
                              <SelectItem
                                key={option.value}
                                value={String(option.value)}
                              >
                                {option.label}
                              </SelectItem>
                            ))}
                        </SelectContent>
                      </Select>
                      <h3 className="mt-8 mb-3 font-semibold">
                        Renewal Cost Estimate
                      </h3>
                      <CalculationSummary className="grid-cols-[minmax(0,1fr)_max-content]">
                        <CalculationRow
                          label="Campaign Rate"
                          value={`${formatCurrency(estimate.data.estimate.pricePerMonth)} / month`}
                        />
                        <CalculationRow
                          label="Renewal Duration"
                          value={`${duration} ${duration === 1 ? "Month" : "Months"}`}
                        />
                        <CalculationRow
                          label="Estimated Subtotal"
                          value={formatCurrency(
                            estimate.data.estimate.subtotal
                          )}
                        />
                        <CalculationTotal
                          label="Estimated Total"
                          value={formatCurrency(estimate.data.estimate.total)}
                        />
                      </CalculationSummary>
                      <p className="mt-3 text-xs text-muted-foreground">
                        Final renewal cost will be confirmed after availability
                        and pricing are verified.
                      </p>
                    </>
                  )}
                </>
              ) : (
                <Loading
                  variant="spinner"
                  className="min-h-72"
                  label="Loading renewal estimate…"
                />
              )}
            </DashboardSectionContent>
          </DashboardSection>
          {!submit.isSuccess && (
            <div className="mt-4 text-center">
              <LoadingButton
                disabled={
                  estimate.isPending ||
                  estimate.isError ||
                  !estimate.data?.canSubmit ||
                  submit.isPending
                }
                pending={submit.isPending}
                onClick={() =>
                  submit.mutate(
                    { durationInMonths: duration },
                    {
                      onSuccess: () =>
                        toast.success("Renewal Request Submitted!", {
                          description:
                            "Your campaign renewal request has been received.",
                        }),
                      onError: (error) =>
                        toast.error(
                          error.message || "Could not submit renewal request."
                        ),
                    }
                  )
                }
              >
                {submit.isPending ? "Submitting…" : "Submit Renewal Request"}
              </LoadingButton>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
