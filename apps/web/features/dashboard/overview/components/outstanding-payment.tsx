"use client"

import { formatCurrency } from "@vaad/lib"
import { Button } from "@vaad/ui/components/button"
import {
  DashboardSection,
  DashboardSectionContent,
} from "@vaad/ui/components/dashboard"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { ReceiptTextIcon } from "lucide-react"
import { useState } from "react"

import { dashboardRoutes } from "@/constants/dashboard-navigation"
import { env } from "@/env"
import { PaymentDetailsDialog } from "@/features/dashboard/payments/components/payment-details-dialog"

import { useOutstandingPayment } from "../hooks/queries/use-customer-overview"

export function OutstandingPayment({ userId }: { userId: string }) {
  const query = useOutstandingPayment(Boolean(userId))
  const [invoiceOpen, setInvoiceOpen] = useState(false)
  const payment = query.data

  const expiresInDays =
    payment?.expiresInHours == null
      ? null
      : Math.max(1, Math.ceil(payment.expiresInHours / 24))

  const dashboardCallback = new URL(
    dashboardRoutes.home,
    env.NEXT_PUBLIC_SITE_URL
  ).href

  if (!payment) return null

  return (
    <>
      <DashboardSection variant="primary-subtle">
        <DashboardSectionContent>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-2 lg:gap-0">
            <div className="min-w-0">
              <p className="font-semibold">Outstanding Payment</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Booking {payment.bookingRef} is awaiting payment. Complete your
                payment to proceed.
              </p>
            </div>
            <div className="order-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 sm:order-none sm:block sm:justify-self-end sm:text-right">
              {expiresInDays != null && (
                <StatusBadge
                  className="sm:mb-2"
                  size="sm"
                  status="expiring"
                  definitions={{
                    expiring: {
                      label: `Expires in ${expiresInDays} ${expiresInDays === 1 ? "day" : "days"}`,
                      tone: "danger",
                    },
                  }}
                />
              )}
              <p className="text-xl font-semibold">
                {formatCurrency(payment.amount)}
              </p>
            </div>
            <Button
              className="order-3 w-full sm:order-none sm:col-start-1 sm:w-auto sm:justify-self-start"
              onClick={() => setInvoiceOpen(true)}
            >
              <ReceiptTextIcon /> View Invoice
            </Button>
          </div>
        </DashboardSectionContent>
      </DashboardSection>
      <PaymentDetailsDialog
        orderId={payment.orderId}
        userId={userId}
        open={invoiceOpen}
        onOpenChange={setInvoiceOpen}
        redirectUrl={dashboardCallback}
        cancelUrl={dashboardCallback}
      />
    </>
  )
}
