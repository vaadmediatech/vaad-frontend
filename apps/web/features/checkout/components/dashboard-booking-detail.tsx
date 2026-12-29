"use client"

import { formatCurrency, formatDate, formatEnumLabel } from "@vaad/lib"
import { Alert, AlertDescription, AlertTitle } from "@vaad/ui/components/alert"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@vaad/ui/components/attachment"
import { Button } from "@vaad/ui/components/button"
import {
  CalculationRow,
  CalculationSummary,
  CalculationTotal,
} from "@vaad/ui/components/calculation-summary"
import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import {
  DashboardPageHeader,
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { Loading } from "@vaad/ui/components/loading"
import { toast } from "@vaad/ui/components/notify"
import {
  StatusBadge,
  type StatusDefinition,
} from "@vaad/ui/components/status-badge"
import Link from "next/link"
import { useState } from "react"

import { dashboardRoutes } from "@/constants/dashboard-navigation"
import { useCancelCustomerBooking } from "@/features/bookings/hooks/mutations/use-customer-booking-actions"
import {
  useCustomerBooking,
  useCustomerCancellationReasons,
} from "@/features/bookings/hooks/queries/use-customer-bookings"
import type { CustomerCancellationReason } from "@/features/bookings/types"
import {
  formatBookingFileSize,
  getBookingCallout,
} from "@/features/bookings/utils/display"

const bookingStatuses: Record<string, StatusDefinition> = {
  PENDING: { label: "Pending", tone: "warning" },
  CHECKING: { label: "Checking", tone: "info" },
  RESERVED: { label: "Reserved", tone: "info" },
  CONFIRMED: { label: "Confirmed", tone: "success" },
  CANCELLED: { label: "Cancelled", tone: "danger" },
}

const paymentStatuses: Record<string, StatusDefinition> = {
  PAID: { label: "Paid", tone: "success" },
  AWAITING_PAYMENT: { label: "Awaiting payment", tone: "warning" },
  REFUNDED: { label: "Refunded", tone: "info" },
}

export function DashboardBookingDetail({ orderId }: { orderId: string }) {
  const booking = useCustomerBooking(orderId)
  const [cancelOpen, setCancelOpen] = useState(false)
  const reasons = useCustomerCancellationReasons(cancelOpen)
  const cancel = useCancelCustomerBooking(orderId)

  if (booking.isPending)
    return (
      <div className="grid min-h-60 place-items-center">
        <Loading label="Loading booking details…" />
      </div>
    )
  if (booking.isError)
    return (
      <p role="alert" className="text-sm text-destructive">
        {booking.error.message}
      </p>
    )

  const data = booking.data
  const callout = getBookingCallout(data)

  const links = [
    data.actions.canTrack && {
      label: "Track Campaign",
      href: `/dashboard/bookings/${orderId}/tracker` as const,
    },
    data.actions.canViewReport && {
      label: "Campaign Report",
      href: `/dashboard/bookings/${orderId}/report` as const,
    },
    data.actions.canRenew && {
      label: "Renew Campaign",
      href: `/dashboard/bookings/${orderId}/renewal` as const,
    },
    data.actions.canViewBoard && {
      label: "View Board",
      href: `/dashboard/bookings/${orderId}/board` as const,
    },
  ].filter(
    (
      link
    ): link is {
      label: string
      href: `/dashboard/bookings/${string}/${string}`
    } => Boolean(link)
  )

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Booking details"
        backHref={dashboardRoutes.bookings}
        backLabel="Back to bookings"
      />
      <div className="grid gap-4 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <aside className="h-fit space-y-3 rounded-lg border bg-card p-4">
          <div className="text-center">
            <p className="font-semibold">{data.reference}</p>
            <StatusBadge
              status={data.bookingStatus}
              definitions={bookingStatuses}
              className="mt-2"
            />
          </div>
          <p className="text-center text-sm font-medium">Manage</p>
          <nav aria-label="Booking actions" className="grid gap-1">
            {links.map((link) => (
              <Button
                key={link.label}
                variant="ghost"
                className="justify-start"
                render={<Link href={link.href} />}
              >
                {link.label}
              </Button>
            ))}
            {data.actions.canPay && (
              <Button
                variant="ghost"
                className="justify-start"
                render={
                  <Link
                    href={`/checkout/orders/${data.payment?.orderId ?? data.bookingId}`}
                  />
                }
              >
                Complete payment
              </Button>
            )}
            {data.actions.canCancel && (
              <Button
                variant="destructive"
                className="justify-start"
                onClick={() => setCancelOpen(true)}
              >
                Cancel booking
              </Button>
            )}
          </nav>
        </aside>
        <div className="space-y-4">
          <Alert variant={callout.variant}>
            <AlertTitle>{callout.title}</AlertTitle>
            <AlertDescription>{callout.text}</AlertDescription>
          </Alert>
          <DashboardSection variant="outlined">
            <DashboardSectionHeader title="Booking information" />
            <DashboardSectionContent>
              <div className="grid gap-x-8 sm:grid-cols-2">
                <DetailRow label="Booking ID" value={data.reference} />
                <DetailRow
                  label="Payment status"
                  value={
                    <StatusBadge
                      status={data.paymentStatus}
                      definitions={paymentStatuses}
                    />
                  }
                />
                <DetailRow
                  label="Date requested"
                  value={formatDate(data.requestedAt)}
                />
                <DetailRow
                  label="Campaign status"
                  value={data.campaign.label}
                />
                <DetailRow
                  label="Campaign starts"
                  value={
                    data.campaign.startDate
                      ? formatDate(data.campaign.startDate)
                      : "Not started yet"
                  }
                />
                <DetailRow
                  label="Campaign ends"
                  value={
                    data.campaign.endDate
                      ? formatDate(data.campaign.endDate)
                      : "—"
                  }
                />
              </div>
            </DashboardSectionContent>
          </DashboardSection>
          {data.cancellation && (
            <DashboardSection variant="outlined">
              <DashboardSectionHeader title="Cancellation information" />
              <DashboardSectionContent>
                <div className="grid gap-x-8 sm:grid-cols-2">
                  <DetailRow
                    label="Cancellation date"
                    value={formatDate(data.cancellation.cancelledAt)}
                  />
                  <DetailRow
                    label="Cancelled by"
                    value={data.cancellation.cancelledBy}
                  />
                  <DetailRow
                    label="Reason"
                    value={
                      data.cancellation.reasonLabel || data.cancellation.reason
                    }
                  />
                  <DetailRow
                    label="Note"
                    value={data.cancellation.note || "—"}
                  />
                </div>
              </DashboardSectionContent>
            </DashboardSection>
          )}
          <DashboardSection variant="outlined">
            <DashboardSectionHeader title="Brand information" />
            <DashboardSectionContent>
              <div className="grid gap-x-8 sm:grid-cols-2">
                <DetailRow label="Brand name" value={data.brand.brandName} />
                <DetailRow label="Location" value={data.billboard.location} />
                <DetailRow label="Industry" value={data.brand.industry} />
                <DetailRow
                  label="Campaign objective"
                  value={data.brand.campaignObjective}
                />
              </div>
              {data.brand.artworks.length > 0 && (
                <div className="mt-5 space-y-2">
                  <h3 className="text-sm font-medium">Artworks</h3>
                  <AttachmentGroup className="flex-col overflow-visible">
                    {data.brand.artworks.map((file) => (
                      <Attachment key={file.url} className="w-full">
                        <AttachmentMedia>
                          <span aria-hidden="true">📎</span>
                        </AttachmentMedia>
                        <AttachmentContent>
                          <AttachmentTitle>{file.name}</AttachmentTitle>
                          <AttachmentDescription>
                            {formatBookingFileSize(file.size)}
                          </AttachmentDescription>
                        </AttachmentContent>
                        <AttachmentActions>
                          <AttachmentAction
                            render={
                              <a
                                href={file.url}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`Preview ${file.name}`}
                              />
                            }
                          >
                            Preview
                          </AttachmentAction>
                        </AttachmentActions>
                        <AttachmentTrigger
                          render={
                            <a
                              href={file.url}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Open ${file.name}`}
                            />
                          }
                        />
                      </Attachment>
                    ))}
                  </AttachmentGroup>
                </div>
              )}
              {data.brand.additionalInfo && (
                <div className="mt-5">
                  <h3 className="text-sm font-medium">
                    Additional information
                  </h3>
                  <p className="mt-2 text-sm whitespace-pre-wrap text-muted-foreground">
                    {data.brand.additionalInfo}
                  </p>
                </div>
              )}
            </DashboardSectionContent>
          </DashboardSection>
          <DashboardSection variant="outlined">
            <DashboardSectionHeader title="Billboard information" />
            <DashboardSectionContent>
              <div className="grid gap-x-8 sm:grid-cols-2">
                <DetailRow
                  label="Product name"
                  value={data.billboard.productName}
                />
                <DetailRow
                  label="Media type"
                  value={formatEnumLabel(data.billboard.mediaType)}
                />
                <DetailRow label="Size" value={data.billboard.size} />
                <DetailRow
                  label="Board location"
                  value={data.billboard.address || data.billboard.location}
                />
              </div>
            </DashboardSectionContent>
          </DashboardSection>
          {data.payment && (
            <DashboardSection variant="outlined">
              <DashboardSectionHeader title="Payment information" />
              <DashboardSectionContent>
                <div className="grid gap-6 lg:grid-cols-2">
                  <CalculationSummary>
                    <CalculationRow
                      label="Subtotal"
                      value={formatCurrency(data.payment.subtotal)}
                    />
                    <CalculationRow
                      label="Discount"
                      value={formatCurrency(data.payment.discount)}
                    />
                    <CalculationRow
                      label="Service fee"
                      value={formatCurrency(data.payment.serviceFee)}
                    />
                    <CalculationRow
                      label={`VAT (${data.payment.vatRate}%)`}
                      value={formatCurrency(data.payment.vat)}
                    />
                    <CalculationTotal
                      label="Total amount"
                      value={formatCurrency(data.payment.totalAmount)}
                    />
                  </CalculationSummary>
                  <div>
                    <DetailRow
                      label="Payment status"
                      value={
                        <StatusBadge
                          status={data.payment.status}
                          definitions={paymentStatuses}
                        />
                      }
                    />
                    <DetailRow
                      label="Payment method"
                      value={data.payment.method || "—"}
                    />
                    <DetailRow
                      label="Transaction ID"
                      value={data.payment.transactionId || "—"}
                    />
                  </div>
                </div>
              </DashboardSectionContent>
            </DashboardSection>
          )}
        </div>
      </div>
      <ConfirmDialog
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        title="Cancel booking"
        description="Select a reason for cancelling this booking. This action cannot be undone."
        confirmLabel="Cancel booking"
        reason={{
          label: "Reason for cancellation",
          options:
            reasons.data?.map((reason) => ({
              value: reason.value,
              label: reason.label,
            })) ?? [],
          required: true,
          customReasonValue: reasons.data?.find((reason) => reason.needsNote)
            ?.value,
        }}
        onConfirm={async ({ reasonValue, note }) => {
          if (!reasonValue) return
          const reason = reasons.data?.find(
            (option) => option.value === reasonValue
          )
          if (
            reason?.needsNote &&
            (!note?.trim() || note.trim().length > 500)
          ) {
            toast.error("Enter a reason up to 500 characters.")
            throw new Error("Invalid cancellation note")
          }
          await cancel.mutateAsync({
            reason: reasonValue as CustomerCancellationReason,
            ...(note ? { note } : {}),
          })
          toast.success("Booking cancelled")
        }}
      />
      {reasons.isError && cancelOpen && (
        <p role="alert" className="text-sm text-destructive">
          {reasons.error.message}
        </p>
      )}
    </div>
  )
}

function DetailRow({
  label,
  value,
}: {
  label: string
  value: React.ReactNode
}) {
  return (
    <div className="flex min-w-0 items-start justify-between gap-4 border-b py-3 text-sm last:border-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  )
}
