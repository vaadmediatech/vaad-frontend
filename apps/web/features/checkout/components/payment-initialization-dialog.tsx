"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { Spinner } from "@vaad/ui/components/spinner"

export function PaymentInitializationDialog({ open }: { open: boolean }) {
  return (
    <Dialog open={open}>
      <DialogContent
        showCloseButton={false}
        variant="payment"
        className="sm:max-w-sm"
      >
        <div className="flex flex-col items-center gap-4 py-3 text-center">
          <Spinner className="size-8" aria-label="Loading" />
          <div className="space-y-2">
            <DialogTitle>
              <span className="shimmer">Opening secure payment</span>
            </DialogTitle>
            <DialogDescription>
              We’re preparing your booking and connecting you to Paystack. This
              may take a moment.
            </DialogDescription>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
