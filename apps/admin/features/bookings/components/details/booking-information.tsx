"use client"

import { formatCurrency } from "@vaad/lib"
import {
  CalculationRow,
  CalculationSummary,
  CalculationTotal,
} from "@vaad/ui/components/calculation-summary"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import {
  DescriptionList,
  DescriptionListItem,
  DescriptionListTerm,
  DescriptionListValue,
} from "@vaad/ui/components/description-list"
import { format, isValid, parseISO } from "date-fns"
import Link from "next/link"
import type { ReactNode } from "react"

import { adminRoutes } from "@/constants/navigation"
import type { BookingDetails } from "@/features/bookings/types"

import { BookingArtwork } from "./booking-artwork"

function dateLabel(value?: string) {
  if (!value) return "—"
  const date = parseISO(value)
  return isValid(date) ? format(date, "dd MMM yyyy") : "—"
}

function dateTimeLabel(value?: string | null) {
  if (!value) return "—"
  const date = parseISO(value)
  return isValid(date) ? format(date, "dd MMM yyyy, h:mm a") : "—"
}

function InformationList({ entries }: { entries: [string, ReactNode][] }) {
  return (
    <DescriptionList className="grid-cols-1 sm:grid-cols-1">
      {entries.map(([label, value]) => (
        <DescriptionListItem key={String(label)}>
          <DescriptionListTerm>{label}</DescriptionListTerm>
          <DescriptionListValue>{value || "—"}</DescriptionListValue>
        </DescriptionListItem>
      ))}
    </DescriptionList>
  )
}

export function BookingInformation({ booking }: { booking: BookingDetails }) {
  const { customer, board, order, payment } = booking
  const paymentStatus = payment?.status ?? order?.paymentStatus
  const money = (value?: number) =>
    value == null ? "—" : formatCurrency(value)
  return (
    <>
      <DashboardSection variant="outlined">
        <DashboardSectionHeader title="Booking overview" />
        <DashboardSectionContent>
          <DescriptionList>
            {[
              ["Order ID", booking.reference],
              ["Booking date", dateLabel(booking.createdAt)],
              [
                "Booking period",
                `${dateLabel(booking.startDate)} – ${dateLabel(booking.endDate)}`,
              ],
              [
                "Payment status",
                paymentStatus ? (
                  <span
                    className={
                      paymentStatus === "PAID"
                        ? "text-success-600"
                        : "text-muted-foreground"
                    }
                  >
                    {paymentStatus
                      .replaceAll("_", " ")
                      .toLowerCase()
                      .replace(/^./, (letter) => letter.toUpperCase())}
                  </span>
                ) : null,
              ],
            ].map(([label, value]) => (
              <DescriptionListItem key={String(label)}>
                <DescriptionListTerm>{label}</DescriptionListTerm>
                <DescriptionListValue>{value || "—"}</DescriptionListValue>
              </DescriptionListItem>
            ))}
          </DescriptionList>
        </DashboardSectionContent>
      </DashboardSection>
      <div className="grid min-w-0 gap-4 xl:grid-cols-2">
        <DashboardSection variant="outlined">
          <DashboardSectionHeader title="Customer information" />
          <DashboardSectionContent>
            <InformationList
              entries={[
                ["Customer name", customer?.name],
                ["Email address", customer?.email],
                ["Phone number", customer?.phoneNumber],
              ]}
            />
          </DashboardSectionContent>
        </DashboardSection>
        <DashboardSection variant="outlined">
          <DashboardSectionHeader title="Billboard information" />
          <DashboardSectionContent>
            <InformationList
              entries={[
                ["Product name", board?.productType],
                ["Media type", board?.mediaType],
                ["Board location", board?.location],
                [
                  "Media partner ID",
                  board?.partnerId && board.mediaPartnerId ? (
                    <Link
                      className="text-primary underline"
                      href={adminRoutes.mediaPartnerDetails(
                        board.mediaPartnerId
                      )}
                    >
                      {board.partnerId}
                    </Link>
                  ) : (
                    (board?.partnerId ?? null)
                  ),
                ],
              ]}
            />
          </DashboardSectionContent>
        </DashboardSection>
      </div>
      <DashboardSection variant="outlined">
        <DashboardSectionHeader title="About the brand" />
        <DashboardSectionContent>
          <div className="grid min-w-0 gap-6 xl:grid-cols-2">
            <InformationList
              entries={[
                ["Brand name", order?.brandName],
                ["Industry", order?.industry],
                ["Campaign objective", order?.campaignObjective],
              ]}
            />
            <div className="space-y-4">
              <BookingArtwork files={order?.documents ?? []} />
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Additional information
                </p>
                <p className="mt-2 text-sm">{order?.additionalInfo || "—"}</p>
              </div>
            </div>
          </div>
        </DashboardSectionContent>
      </DashboardSection>
      <DashboardSection variant="outlined">
        <DashboardSectionHeader title="Payment information" />
        <DashboardSectionContent>
          <div className="grid min-w-0 gap-6 xl:grid-cols-2">
            <CalculationSummary className="w-3/4 max-w-full min-w-0 grid-cols-[minmax(0,3fr)_minmax(max-content,1fr)]">
              <CalculationRow label="Subtotal" value={money(order?.subtotal)} />
              <CalculationRow
                label="Service fee"
                value={money(order?.serviceFee)}
              />
              <CalculationRow label="VAT charges" value={money(order?.vat)} />
              <CalculationTotal
                tone="subtle"
                label="Total amount"
                value={money(order?.totalAmount)}
              />
            </CalculationSummary>
            <InformationList
              entries={[
                ["Payment status", paymentStatus?.replaceAll("_", " ")],
                ["Payment type", order?.paymentType?.replaceAll("_", " ")],
                ["Payment method", payment?.method?.replaceAll("_", " ")],
                ["Transaction ID", payment?.transactionId],
                ["Paid at", dateTimeLabel(payment?.paidAt)],
              ]}
            />
          </div>
        </DashboardSectionContent>
      </DashboardSection>
    </>
  )
}
