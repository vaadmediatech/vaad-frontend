"use client"

import { formatCurrency, formatDate } from "@vaad/lib"
import {
  DashboardPageHeader,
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
import { Loading } from "@vaad/ui/components/loading"
import { SectionError } from "@vaad/ui/components/section-error"
import Link from "next/link"

import { adminRoutes } from "@/constants/navigation"

import { useTransactionDetails } from "../hooks/queries/use-transaction-details"

export function PaymentDetailsPage({ id }: { id: string }) {
  const query = useTransactionDetails(id)
  const payment = query.data
  return (
    <>
      <DashboardPageHeader
        title="Payment details"
        backHref={adminRoutes.revenue}
      />
      {query.isPending ? (
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading payment details…"
        />
      ) : query.isError ? (
        <SectionError onRetry={() => void query.refetch()} />
      ) : (
        payment && (
          <>
            <DashboardSection variant="outlined">
              <DashboardSectionHeader title="Transaction details" />
              <DashboardSectionContent>
                <DescriptionList>
                  {[
                    ["Transaction ID", payment.reference],
                    ["Payment reference", payment.paymentReference],
                    [
                      "Amount",
                      formatCurrency(payment.amount, {
                        currency: payment.currency,
                      }),
                    ],
                    ["Status", payment.refundStatus || payment.status],
                    ["Payment method", payment.method || "—"],
                    ["Date", formatDate(payment.paidAt || payment.createdAt)],
                  ].map(([label, value]) => (
                    <DescriptionListItem key={label}>
                      <DescriptionListTerm>{label}</DescriptionListTerm>
                      <DescriptionListValue>{value}</DescriptionListValue>
                    </DescriptionListItem>
                  ))}
                </DescriptionList>
              </DashboardSectionContent>
            </DashboardSection>
            {payment.customer && (
              <DashboardSection variant="outlined">
                <DashboardSectionHeader title="Customer information" />
                <DashboardSectionContent>
                  <DescriptionList>
                    <DescriptionListItem>
                      <DescriptionListTerm>Customer</DescriptionListTerm>
                      <DescriptionListValue>
                        <Link
                          className="text-primary underline"
                          href={adminRoutes.customerDetails(
                            payment.customer.id
                          )}
                        >
                          {payment.customer.name || payment.customer.email}
                        </Link>
                      </DescriptionListValue>
                    </DescriptionListItem>
                    <DescriptionListItem>
                      <DescriptionListTerm>Email</DescriptionListTerm>
                      <DescriptionListValue>
                        {payment.customer.email}
                      </DescriptionListValue>
                    </DescriptionListItem>
                  </DescriptionList>
                </DashboardSectionContent>
              </DashboardSection>
            )}
            {!!payment.bookings?.length && (
              <DashboardSection variant="outlined">
                <DashboardSectionHeader title="Associated bookings" />
                <DashboardSectionContent>
                  {payment.bookings.map((booking) => (
                    <Link
                      key={booking.bookingId}
                      className="block text-primary underline"
                      href={adminRoutes.bookingDetails(booking.bookingId)}
                    >
                      {booking.reference}
                    </Link>
                  ))}
                </DashboardSectionContent>
              </DashboardSection>
            )}
          </>
        )
      )}
    </>
  )
}
