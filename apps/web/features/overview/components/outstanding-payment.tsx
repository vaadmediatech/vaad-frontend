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
import { PaymentDetailsDialog } from "@/features/payments/components/payment-details-dialog"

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
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="font-semibold">Outstanding Payment</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Booking {payment.bookingRef} is awaiting payment. Complete your
                payment to proceed.
              </p>
              <Button className="mt-3" onClick={() => setInvoiceOpen(true)}>
                <ReceiptTextIcon /> View Invoice
              </Button>
            </div>
            <div className="shrink-0 sm:text-right">
              {expiresInDays != null && (
                <StatusBadge
                  className="mb-2"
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
