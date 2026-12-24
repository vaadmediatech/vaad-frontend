"use client"

import { brandIcons, pdfIcon } from "@vaad/assets/icons"
import { formatCurrency } from "@vaad/lib"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { toast } from "@vaad/ui/components/notify"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { DownloadIcon } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

import type { BookingDetails } from "@/features/bookings/types"
import { downloadReceipt } from "@/features/transactions/lib/receipt-output"
import { transactionPaymentDate } from "@/features/transactions/lib/transaction-format"

export function BookingPaymentDialog({
  booking,
  open,
  onOpenChange,
}: {
  booking: BookingDetails
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const [downloading, setDownloading] = useState(false)
  const paymentStatus = booking.payment?.status ?? booking.order?.paymentStatus
  const isPaid = paymentStatus === "PAID"
  const amountPaid = booking.order?.totalAmount ?? booking.amount

  async function handleDownload() {
    if (!isPaid) return
    setDownloading(true)
    try {
      await downloadReceipt(
        {
          reference: booking.payment?.transactionId || booking.reference,
          paymentReference: null,
          amount: formatCurrency(amountPaid),
          method: booking.payment?.method || "—",
          date: transactionPaymentDate(booking.payment?.paidAt ?? null),
          status: "Paid",
        },
        brandIcons.logoDark.src
      )
    } catch {
      toast.error("Could not prepare the receipt. Please try again.")
    } finally {
      setDownloading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[calc(100%-2rem)] sm:max-w-[32rem]">
        <div className="-mx-4 -mt-4 border-b px-6 py-5">
          <DialogTitle>Payment Details</DialogTitle>
          <DialogDescription className="sr-only">
            Payment information for booking {booking.reference}.
          </DialogDescription>
        </div>
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-x-6 gap-y-5 py-5">
          <div className="col-span-2 min-w-0 space-y-1">
            <FieldLabel>Sender details</FieldLabel>
            <p className="text-sm">
              {booking.customer?.name || booking.customer?.email || "—"}
            </p>
          </div>
          <Detail
            label="Item"
            value={
              booking.board?.productType || booking.board?.mediaType || "—"
            }
          />
          <Detail
            label="Transaction ID"
            value={booking.payment?.transactionId || "—"}
          />
          <Detail label="Board ID" value={booking.board?.id || "—"} />
          <div className="min-w-0 space-y-1">
            <FieldLabel>Status</FieldLabel>
            {isPaid ? (
              <StatusBadge
                status="full-payment"
                definitions={{
                  "full-payment": {
                    label: "Full Payment",
                    tone: "success-soft",
                  },
                }}
                size="sm"
              />
            ) : (
              <p className="text-sm">
                {paymentStatus?.replaceAll("_", " ") ?? "—"}
              </p>
            )}
          </div>
          <Detail label="Amount Paid" value={formatCurrency(amountPaid)} />
          <Detail
            label="VAT"
            value={
              booking.order?.vat == null
                ? "—"
                : formatCurrency(booking.order.vat)
            }
          />
          <Detail label="Media Partner Contact" value="—" />
          <div className="min-w-0 space-y-1">
            <FieldLabel>Receipt</FieldLabel>
            <div className="flex items-center gap-2">
              <span className="flex min-w-0 items-center gap-1.5 rounded-full bg-muted px-2 py-1 text-xs">
                <Image src={pdfIcon} alt="" width={14} height={14} />
                <span className="truncate">vaad-receipt.pdf</span>
              </span>
              <LoadingButton
                size="icon-sm"
                variant="ghost"
                aria-label="Download receipt"
                title="Download receipt"
                pending={downloading}
                disabled={!isPaid}
                onClick={() => void handleDownload()}
              >
                <DownloadIcon />
              </LoadingButton>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function FieldLabel({ children }: { children: string }) {
  return <p className="text-sm text-muted-foreground">{children}</p>
}

function Detail({
  label,
  value,
  className,
}: {
  label: string
  value: string
  className?: string
}) {
  return (
    <div className={`min-w-0 space-y-1 ${className ?? ""}`}>
      <FieldLabel>{label}</FieldLabel>
      <p className="text-sm break-words">{value}</p>
    </div>
  )
}
