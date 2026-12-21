"use client"

import { brandIcons } from "@vaad/assets/icons"
import { Button } from "@vaad/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@vaad/ui/components/dialog"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { toast } from "@vaad/ui/components/notify"
import { DownloadIcon, PrinterIcon } from "lucide-react"
import { useState } from "react"

import { downloadReceipt, printReceipt } from "../lib/receipt-output"
import { receiptSvg } from "../lib/receipt-svg"
import { transactionReceiptData } from "../lib/transaction-format"
import type { TransactionDetails } from "../types"

export function TransactionReceiptDialog({
  payment,
}: {
  payment: TransactionDetails
}) {
  const [pending, setPending] = useState<"print" | "download" | null>(null)
  const data = transactionReceiptData(payment)
  const logo = brandIcons.logoDark.src

  async function output(action: "print" | "download") {
    setPending(action)
    try {
      await (action === "print"
        ? printReceipt(data, logo)
        : downloadReceipt(data, logo))
    } catch {
      toast.error("Could not prepare the receipt. Please try again.")
    } finally {
      setPending(null)
    }
  }

  return (
    <Dialog>
      <DialogTrigger render={<Button disabled={payment.status !== "PAID"} />}>
        <DownloadIcon /> Download receipt
      </DialogTrigger>
      <DialogContent variant="flush" showCloseButton={false}>
        <DialogTitle className="sr-only">Payment receipt</DialogTitle>
        <DialogDescription className="sr-only">
          Print or download the receipt for transaction {data.reference}.
        </DialogDescription>
        <div
          className="max-h-[calc(100dvh-8rem)] overflow-y-auto [&_svg]:h-auto [&_svg]:w-full"
          dangerouslySetInnerHTML={{ __html: receiptSvg(data, logo) }}
        />
        <div className="grid grid-cols-2 gap-4 px-6 pt-2 pb-6">
          <LoadingButton
            pending={pending === "print"}
            disabled={!!pending}
            onClick={() => void output("print")}
          >
            <PrinterIcon /> Print
          </LoadingButton>
          <LoadingButton
            pending={pending === "download"}
            disabled={!!pending}
            onClick={() => void output("download")}
          >
            <DownloadIcon /> Download PDF
          </LoadingButton>
        </div>
      </DialogContent>
    </Dialog>
  )
}
