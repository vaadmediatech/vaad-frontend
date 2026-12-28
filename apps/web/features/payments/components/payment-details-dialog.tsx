"use client"

import { ApiError } from "@vaad/api-client"
import { formatCurrency, formatDate } from "@vaad/lib"
import { Alert, AlertDescription, AlertTitle } from "@vaad/ui/components/alert"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { Loading } from "@vaad/ui/components/loading"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { toast } from "@vaad/ui/components/notify"
import { ScrollIndicator } from "@vaad/ui/components/scroll-indicator"
import { SectionError } from "@vaad/ui/components/section-error"
import { AlertCircleIcon, DownloadIcon } from "lucide-react"
import { useState } from "react"

import { PaymentButton } from "@/features/checkout/components/payment-button"
import { useResumePayment } from "@/features/checkout/hooks/mutations/use-checkout-mutations"

import { usePaymentInvoice } from "../hooks/queries/use-payment-invoice"
import { downloadPaymentInvoice, savePaymentInvoice } from "../services/api"
import type { PaymentInvoice } from "../types"

export type PaymentDetailsDialogProps = {
  orderId: string
  userId: string
  open: boolean
  onOpenChange: (open: boolean) => void
  redirectUrl?: string
  cancelUrl?: string
}

/** Shows an order invoice and the matching Paystack or invoice download action. */
export function PaymentDetailsDialog({
  orderId,
  userId,
  open,
  onOpenChange,
  redirectUrl,
  cancelUrl,
}: PaymentDetailsDialogProps) {
  const invoice = usePaymentInvoice(userId, orderId, open)
  const resumePayment = useResumePayment(userId, { redirectUrl, cancelUrl })
  const [downloading, setDownloading] = useState(false)
  const endpointSaysUnpayable =
    resumePayment.error instanceof ApiError &&
    resumePayment.error.status === 400 &&
    /booking (?:can no longer be paid|is already paid)/i.test(
      resumePayment.error.message
    )
  const paymentUnavailable =
    endpointSaysUnpayable ||
    (invoice.data?.paymentStatus === "AWAITING_PAYMENT" && !invoice.data.canPay)

  async function handleDownload() {
    if (!invoice.data) return
    setDownloading(true)
    try {
      const pdf = await downloadPaymentInvoice(orderId)
      savePaymentInvoice(invoice.data, pdf)
    } catch {
      toast.error("Could not download the invoice. Please try again.")
    } finally {
      setDownloading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent variant="form" size="large-scrollable">
        <div className={invoice.data ? "border-b pb-4" : "pb-4"}>
          <DialogTitle>Payment Invoice</DialogTitle>
          <DialogDescription className="sr-only">
            Invoice and payment information for this order.
          </DialogDescription>
        </div>
        <ScrollIndicator
          label="Payment invoice details"
          className="h-full min-h-0"
        >
          <div className="space-y-5 py-5">
            {invoice.isPending ? (
              <Loading className="min-h-80" label="Loading invoice…" />
            ) : invoice.isError ? (
              <SectionError onRetry={() => void invoice.refetch()} />
            ) : (
              invoice.data && (
                <InvoiceContent
                  invoice={invoice.data}
                  paymentUnavailable={paymentUnavailable}
                />
              )
            )}
          </div>
        </ScrollIndicator>
        {invoice.data && (
          <div className="border-t pt-4">
            <div className="flex justify-center">
              {invoice.data.canPay && !paymentUnavailable ? (
                <PaymentButton
                  className="w-full sm:max-w-72"
                  pending={resumePayment.isPending}
                  loadingText="Connecting to Paystack…"
                  onClick={() => resumePayment.mutate(orderId)}
                >
                  Make payment
                </PaymentButton>
              ) : (
                <LoadingButton
                  className="w-full sm:max-w-72"
                  pending={downloading}
                  onClick={() => void handleDownload()}
                >
                  <DownloadIcon /> Download invoice
                </LoadingButton>
              )}
            </div>
            {resumePayment.isError && !paymentUnavailable && (
              <p
                role="alert"
                className="mt-2 text-center text-sm text-destructive"
              >
                Could not start the payment. Please try again.
              </p>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

function InvoiceContent({
  invoice,
  paymentUnavailable,
}: {
  invoice: PaymentInvoice
  paymentUnavailable: boolean
}) {
  const pending = invoice.paymentStatus === "AWAITING_PAYMENT"
  const paid = invoice.paymentStatus === "PAID"

  return (
    <div className="space-y-5">
      {paymentUnavailable ? (
        <Alert variant="warning">
          <AlertCircleIcon />
          <AlertTitle>Payment unavailable</AlertTitle>
          <AlertDescription>
            This booking can no longer be paid online. You can download the
            invoice for your records or contact support if you need help.
          </AlertDescription>
        </Alert>
      ) : pending ? (
        <Alert variant="warning">
          <AlertCircleIcon />
          <AlertTitle>Payment pending</AlertTitle>
          <AlertDescription>
            Your booking will be updated once your payment has been successfully
            confirmed.
          </AlertDescription>
        </Alert>
      ) : null}

      <section className="space-y-5 rounded-xl bg-muted/40 p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-4">
          <div>
            <h2 className="text-xl font-semibold">Invoice</h2>
            <p className="text-sm text-muted-foreground">
              VAAD · {invoice.brandName}
            </p>
          </div>
          <span
            className={
              pending
                ? "rounded-full bg-warning/10 px-3 py-1 text-sm text-warning-foreground"
                : paid
                  ? "rounded-full bg-success/10 px-3 py-1 text-sm text-success"
                  : "rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground"
            }
          >
            {pending
              ? "Awaiting Payment"
              : paid
                ? "Paid"
                : invoice.paymentStatus
                    .toLowerCase()
                    .replaceAll("_", " ")
                    .replace(/\b\w/g, (letter) => letter.toUpperCase())}
          </span>
        </div>

        <div className="grid gap-4 border-b pb-4 sm:grid-cols-2">
          <div className="space-y-4">
            <InvoiceField
              label="Invoice number"
              value={invoice.invoiceNumber}
            />
            <InvoiceField
              label="Booking reference"
              value={invoice.bookingReference}
            />
          </div>
          <div className="space-y-4 sm:text-right">
            <InvoiceField
              label="Issued date"
              value={formatDate(invoice.issuedAt)}
              align="right"
            />
            {invoice.dueAt && (
              <InvoiceField
                label="Expiry date"
                value={formatDate(invoice.dueAt)}
                align="right"
              />
            )}
          </div>
        </div>

        <div className="border-b pb-4 sm:flex sm:items-end sm:justify-between">
          <InvoiceField label="Bill to" value={invoice.billTo.name} />
          <p className="mt-1 text-sm sm:mt-0">{invoice.billTo.email}</p>
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-semibold">
            Booking &amp; Payment Summary
          </h3>
          <div className="divide-y">
            {invoice.items.map((item) => (
              <div
                key={item.bookingId}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-1 py-3"
              >
                <div className="min-w-0">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted-foreground">
                    <span>
                      Duration: {item.durationInMonths} month
                      {item.durationInMonths === 1 ? "" : "s"}
                    </span>
                    <span className="block sm:inline">
                      <span className="hidden sm:inline"> / </span>
                      <span className="sm:hidden">Period: </span>
                      {formatDate(item.startDate)} – {formatDate(item.endDate)}
                    </span>
                  </p>
                </div>
                <p className="shrink-0 text-right font-semibold">
                  {formatCurrency(item.amount)}
                </p>
              </div>
            ))}
          </div>
          <div className="space-y-2 border-t pt-3">
            <TotalRow label="Subtotal" amount={invoice.subtotal} />
            {invoice.serviceFee > 0 && (
              <TotalRow label="Service fee" amount={invoice.serviceFee} />
            )}
            <TotalRow
              label={`VAT (${invoice.vatRate}%)`}
              amount={invoice.vat}
            />
            <TotalRow label="Total" amount={invoice.total} strong />
          </div>
        </div>
      </section>
    </div>
  )
}

function InvoiceField({
  label,
  value,
  align = "left",
}: {
  label: string
  value: string
  align?: "left" | "right"
}) {
  return (
    <div
      className={align === "right" ? "text-left sm:text-right" : "text-left"}
    >
      <p className="text-xs text-muted-foreground uppercase">{label}</p>
      <p className="mt-1 text-sm font-medium">{value}</p>
    </div>
  )
}

function TotalRow({
  label,
  amount,
  strong = false,
}: {
  label: string
  amount: number
  strong?: boolean
}) {
  return (
    <div
      className={`flex justify-between gap-3 ${strong ? "pt-2 text-base font-semibold" : "text-sm"}`}
    >
      <span>{label}</span>
      <span>{formatCurrency(amount)}</span>
    </div>
  )
}
