"use client"

import { Checkbox } from "@vaad/ui/components/checkbox"
import { Loading } from "@vaad/ui/components/loading"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import Link from "next/link"
import { Controller, type UseFormReturn } from "react-hook-form"

import type {
  BookingSummary as BookingSummaryData,
  CheckoutForm,
  CheckoutRequest,
  Order,
} from "../schemas/checkout"
import { PaymentBreakdown } from "./booking-summary"
import { PaymentButton } from "./payment-button"

export interface CheckoutPaymentPanelProps {
  form: UseFormReturn<CheckoutForm>
  hasExpiredDates: boolean
  summary?: Pick<
    BookingSummaryData,
    "subtotal" | "serviceFee" | "vat" | "total"
  >
  summaryState: "success" | "pending" | "error" | "idle"
  summaryError?: string
  canSubmit: boolean
  mutationPending: boolean
  paymentType: CheckoutRequest["paymentType"]
  uncertain: boolean
  recoveryPending: boolean
  possibleOrders: readonly Order[]
  onSubmit: (type: CheckoutRequest["paymentType"]) => void
}

export function CheckoutPaymentPanel({
  form,
  hasExpiredDates,
  summary,
  summaryState,
  summaryError,
  canSubmit,
  mutationPending,
  paymentType,
  uncertain,
  recoveryPending,
  possibleOrders,
  onSubmit,
}: CheckoutPaymentPanelProps) {
  const { control, formState } = form

  return (
    <aside className="space-y-4 rounded-xl border border-border p-5 sm:p-6">
      <h2 className="text-xl font-semibold">Payment Information</h2>
      {hasExpiredDates ? (
        <p role="alert" className="text-sm text-destructive">
          Update the expired start date in your cart to calculate the total.
        </p>
      ) : summaryState === "success" && summary ? (
        <PaymentBreakdown {...summary} />
      ) : summaryState === "pending" ? (
        <Loading label="Calculating total…" />
      ) : summaryState === "error" ? (
        <p role="alert" className="text-sm text-destructive">
          {summaryError ?? "We couldn’t calculate the total. Please try again."}
        </p>
      ) : (
        <p className="text-sm text-muted-foreground">
          Select a start date for every board to calculate the total.
        </p>
      )}

      <div className="space-y-3 border-t border-border pt-4">
        <div className="flex items-start gap-3">
          <ControllerTerms control={control} />
          <label htmlFor="checkout-terms" className="text-sm">
            By proceeding with this booking, you agree to VAAD+’s{" "}
            <Link
              className="text-primary underline"
              href="/legal/terms-and-conditions"
              target="_blank"
            >
              Terms and Conditions
            </Link>{" "}
            and{" "}
            <Link
              className="text-primary underline"
              href="/legal/advertisers-booking-policy"
              target="_blank"
            >
              Advertiser Booking &amp; Cancellation Policy
            </Link>
            . OOH media products listed on VAAD are third-party assets and are
            subject to availability and confirmation.
          </label>
        </div>
        {formState.errors.acceptTermsAndConditions && (
          <p className="text-sm text-destructive">
            {formState.errors.acceptTermsAndConditions.message}
          </p>
        )}
        <p className="text-sm text-muted-foreground">
          VAAD+ shall charge a Service Fee of 10% on qualifying OOH media
          products purchased through the Platform. The Service Fee covers
          services that may include media finding, planning, booking
          facilitation, campaign management, technology access, administrative
          support, monitoring and reporting up to the campaign’s expiry.
        </p>
      </div>

      {uncertain && (
        <CheckoutRecoveryNotice
          recoveryPending={recoveryPending}
          possibleOrders={possibleOrders}
        />
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <LoadingButton
          type="button"
          variant="outline-primary"
          pending={mutationPending && paymentType === "PAY_LATER"}
          loadingText="Saving…"
          disabled={!canSubmit}
          onClick={() => onSubmit("PAY_LATER")}
        >
          Reserve Now
        </LoadingButton>
        <PaymentButton
          pending={mutationPending && paymentType === "CONFIRMED"}
          disabled={!canSubmit}
          onClick={() => onSubmit("CONFIRMED")}
        >
          Pay Now
        </PaymentButton>
      </div>
    </aside>
  )
}

function ControllerTerms({
  control,
}: {
  control: UseFormReturn<CheckoutForm>["control"]
}) {
  return (
    <Controller
      control={control}
      name="acceptTermsAndConditions"
      render={({ field }) => (
        <Checkbox
          id="checkout-terms"
          checked={field.value}
          onCheckedChange={field.onChange}
        />
      )}
    />
  )
}

function CheckoutRecoveryNotice({
  recoveryPending,
  possibleOrders,
}: {
  recoveryPending: boolean
  possibleOrders: readonly Order[]
}) {
  return (
    <div role="alert" className="space-y-2 text-sm">
      <p>
        We couldn’t confirm whether your booking was created. Check your
        bookings before submitting again.
      </p>
      {recoveryPending && <Loading label="Checking saved bookings…" />}
      {possibleOrders.map((order) => (
        <Link
          key={order._id}
          className="block text-primary underline"
          href={`/checkout/orders/${order._id}`}
        >
          Review matching saved booking
        </Link>
      ))}
      <p>
        Only saved Pay Later bookings can be checked here. If no matching
        booking appears, contact support before submitting again.
      </p>
      <Link className="text-primary underline" href="/dashboard/bookings">
        View saved bookings
      </Link>
    </div>
  )
}
