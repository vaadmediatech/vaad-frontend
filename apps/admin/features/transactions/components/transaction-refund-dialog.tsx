"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { formatCurrency } from "@vaad/lib"
import { Alert, AlertDescription, AlertTitle } from "@vaad/ui/components/alert"
import { Button } from "@vaad/ui/components/button"
import { Checkbox } from "@vaad/ui/components/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@vaad/ui/components/item"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { Separator } from "@vaad/ui/components/separator"
import { TriangleAlertIcon } from "lucide-react"
import { useId } from "react"
import { Controller, useForm, useWatch } from "react-hook-form"
import { z } from "zod"

import { useTransactionRefund } from "../hooks/mutations/use-transaction-refund"
import type { TransactionDetails } from "../types"

const refundSchema = z.object({ bookings: z.array(z.string()).min(1) })

export function TransactionRefundDialog({
  payment,
  open,
  onOpenChange,
}: {
  payment: TransactionDetails
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const minimumRefundAmountInKobo = 100
  const mutation = useTransactionRefund(payment.transactionId)
  const id = useId()
  const form = useForm<z.infer<typeof refundSchema>>({
    resolver: zodResolver(refundSchema),
    defaultValues: { bookings: [] },
  })
  const selected = useWatch({ control: form.control, name: "bookings" })
  const bookings = payment.bookings ?? []
  const selectable = bookings.filter(
    (booking) => booking.amount !== null && booking.amount >= 1
  )
  const selectedBookings = selectable.filter((booking) =>
    selected.includes(booking.bookingId)
  )
  const amountInKobo = selectedBookings.reduce(
    (total, booking) =>
      total + Math.round((booking.amount ?? 0) * minimumRefundAmountInKobo),
    0
  )
  const balanceInKobo = Math.round(
    payment.refundableAmount * minimumRefundAmountInKobo
  )
  const amount = amountInKobo / minimumRefundAmountInKobo
  const eligible =
    payment.canRefund &&
    payment.status === "PAID" &&
    balanceInKobo >= minimumRefundAmountInKobo
  const canSubmit =
    eligible &&
    amountInKobo >= minimumRefundAmountInKobo &&
    amountInKobo <= balanceInKobo
  const fullRefund = amountInKobo === balanceInKobo && amountInKobo > 0
  const money = (value: number) =>
    formatCurrency(value, { currency: payment.currency || "NGN" })

  const submit = form.handleSubmit(async () => {
    if (!canSubmit || mutation.isPending) return
    try {
      await mutation.mutateAsync(fullRefund ? undefined : amount)
      form.reset()
      onOpenChange(false)
    } catch {
      // The API client reports the request error.
    }
  })

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (mutation.isPending) return
        if (!next) form.reset()
        onOpenChange(next)
      }}
    >
      <DialogContent
        variant="form"
        className="sm:max-w-2xl"
        showCloseButton={!mutation.isPending}
      >
        <DialogHeader>
          <DialogTitle>Initiate refund</DialogTitle>
          <DialogDescription className="sr-only">
            Select bookings to calculate the refund amount.
          </DialogDescription>
        </DialogHeader>
        <Separator />
        <form onSubmit={submit} className="grid gap-6">
          <div className="grid gap-3 sm:grid-cols-2">
            <dl className="grid gap-4 py-1 text-sm">
              <RefundDetail
                label="Transaction ID"
                value={payment.reference || "—"}
              />
              <RefundDetail
                label="Customer"
                value={payment.customer?.name || payment.customer?.email || "—"}
              />
              <RefundDetail
                label="Original transaction amount"
                value={money(payment.amount)}
              />
            </dl>
            <dl className="grid gap-4 rounded-lg border bg-muted/30 p-4 text-sm">
              <RefundDetail
                label="Boards selected"
                value={`${selectedBookings.length} of ${bookings.length}`}
              />
              <RefundDetail label="Refund amount" value={money(amount)} />
              <RefundDetail
                label="Remaining transaction value"
                value={money(
                  Math.max(
                    0,
                    payment.amount - (payment.refundedAmount ?? 0) - amount
                  )
                )}
              />
            </dl>
          </div>
          <Controller
            name="bookings"
            control={form.control}
            render={({ field }) => (
              <section className="grid gap-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-medium">Select boards to refund</h3>
                  <Button
                    type="button"
                    variant="link"
                    size="sm"
                    disabled={!selectable.length || mutation.isPending}
                    onClick={() =>
                      field.onChange(
                        selectedBookings.length === selectable.length
                          ? []
                          : selectable.map((booking) => booking.bookingId)
                      )
                    }
                  >
                    {selectedBookings.length === selectable.length &&
                    selectable.length
                      ? "Clear selection"
                      : "Select all"}
                  </Button>
                </div>
                {bookings.length ? (
                  <div className="grid max-h-72 gap-2 overflow-y-auto">
                    {bookings.map((booking, index) => {
                      const available =
                        booking.amount !== null && booking.amount >= 1
                      const labelId = `${id}-booking-${index}`
                      return (
                        <Item
                          key={booking.bookingId}
                          variant="outline"
                          className={
                            available && !mutation.isPending
                              ? "cursor-pointer"
                              : undefined
                          }
                          render={<label />}
                        >
                          <Checkbox
                            aria-labelledby={labelId}
                            checked={selected.includes(booking.bookingId)}
                            disabled={!available || mutation.isPending}
                            onCheckedChange={(checked) =>
                              field.onChange(
                                checked
                                  ? [
                                      ...selected.filter(
                                        (value) => value !== booking.bookingId
                                      ),
                                      booking.bookingId,
                                    ]
                                  : selected.filter(
                                      (value) => value !== booking.bookingId
                                    )
                              )
                            }
                          />
                          <ItemContent>
                            <ItemTitle id={labelId}>
                              {booking.board || "Board"}
                            </ItemTitle>
                            <ItemDescription>
                              {booking.reference}
                            </ItemDescription>
                          </ItemContent>
                          <ItemActions>
                            <span className="font-semibold">
                              {booking.amount === null
                                ? "—"
                                : money(booking.amount)}
                            </span>
                          </ItemActions>
                        </Item>
                      )
                    })}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No associated bookings are available.
                  </p>
                )}
              </section>
            )}
          />
          {!eligible && (
            <Alert variant="warning">
              <TriangleAlertIcon />
              <AlertTitle>Refund unavailable</AlertTitle>
              <AlertDescription>
                You can review the selection and amount. This transaction is
                currently ineligible for a refund.
              </AlertDescription>
            </Alert>
          )}
          {amountInKobo > balanceInKobo && eligible && (
            <Alert variant="warning">
              <AlertTitle>Amount exceeds refundable balance</AlertTitle>
              <AlertDescription>
                Select bookings totaling at most{" "}
                {money(payment.refundableAmount)}.
              </AlertDescription>
            </Alert>
          )}
          {eligible &&
            selectedBookings.length > 0 &&
            amountInKobo <= balanceInKobo && (
              <Alert variant="warning">
                <TriangleAlertIcon />
                <AlertDescription>
                  {fullRefund
                    ? "Refunding the full remaining balance cancels all associated bookings."
                    : "Partial refunds keep all bookings. Selection calculates the refund amount."}
                </AlertDescription>
              </Alert>
            )}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={mutation.isPending}
              onClick={() => {
                form.reset()
                onOpenChange(false)
              }}
            >
              Cancel
            </Button>
            <LoadingButton
              type="submit"
              pending={mutation.isPending}
              disabled={!canSubmit}
            >
              Refund
            </LoadingButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function RefundDetail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-semibold">{value}</dd>
    </div>
  )
}
