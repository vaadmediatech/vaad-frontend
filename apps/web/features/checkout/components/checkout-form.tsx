"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Loading } from "@vaad/ui/components/loading"
import type { Route } from "next"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"

import { isBookingDateInPast } from "@/components/booking/date"
import { env } from "@/env"
import { useCartStore } from "@/features/cart/store/cart-store"

import {
  isAmbiguousCheckoutError,
  useSubmitCheckout,
} from "../hooks/mutations/use-checkout-mutations"
import {
  useBookingSummary,
  useSavedOrders,
} from "../hooks/queries/use-checkout-queries"
import {
  checkoutDraftSchema,
  type CheckoutForm,
  checkoutFormSchema,
} from "../schemas/checkout"
import { emptyCheckoutDraft, useCheckoutDraft } from "../store/checkout-draft"
import type { CheckoutIntent } from "../utils/checkout-intent"
import { serializeCheckoutIntent } from "../utils/checkout-intent"
import { findMatchingOrders } from "../utils/find-matching-orders"
import { summaryRows } from "../utils/format"
import { redirectToPayment } from "../utils/payment"
import { BookingSummary } from "./booking-summary"
import { CheckoutBrandFields } from "./checkout-brand-fields"
import { CheckoutPaymentPanel } from "./checkout-payment-panel"
import { PaymentInitializationDialog } from "./payment-initialization-dialog"

export function CheckoutFormPage({
  userId,
  intent,
}: {
  userId: string
  intent: CheckoutIntent
}) {
  const [hydrated, setHydrated] = useState(false)
  useEffect(() => {
    const check = () =>
      setHydrated(
        useCartStore.persist.hasHydrated() &&
          useCheckoutDraft.persist.hasHydrated()
      )
    const a = useCartStore.persist.onFinishHydration(check)
    const b = useCheckoutDraft.persist.onFinishHydration(check)
    check()
    return () => {
      a()
      b()
    }
  }, [])
  return hydrated ? (
    <CheckoutFormContent userId={userId} intent={intent} />
  ) : (
    <Loading label="Loading your booking…" />
  )
}

function CheckoutFormContent({
  userId,
  intent,
}: {
  userId: string
  intent: CheckoutIntent
}) {
  const router = useRouter()
  const items = useCartStore((state) => state.items)
  const removeItem = useCartStore((state) => state.removeItem)
  const saveDraft = useCheckoutDraft((state) => state.save)
  const clearDraft = useCheckoutDraft((state) => state.clear)
  const setPendingOrder = useCheckoutDraft((state) => state.setPendingOrder)
  const [initial] = useState(
    () => useCheckoutDraft.getState().drafts[userId] ?? emptyCheckoutDraft
  )
  const form = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: initial,
  })
  const [blocked, setBlocked] = useState(false)
  const [paymentInitializing, setPaymentInitializing] = useState(false)
  const [paymentType, setPaymentType] = useState<"PAY_LATER" | "CONFIRMED">(
    "PAY_LATER"
  )
  const { subscribe, handleSubmit } = form

  useEffect(() => {
    const unsubscribe = subscribe({
      formState: { values: true },
      callback: ({ values }) => {
        const parsed = checkoutDraftSchema.safeParse(values)
        if (parsed.success)
          saveDraft(userId, { ...emptyCheckoutDraft, ...parsed.data })
      },
    })
    return unsubscribe
  }, [subscribe, saveDraft, userId])

  const orderItems =
    intent.mode === "direct"
      ? [intent.item]
      : intent.mode === "cart"
        ? items.map((item) => ({
            billboardId: item.boardId,
            durationInMonths: item.months,
            startDate: item.startDate,
          }))
        : []
  const expiredItems = orderItems.filter(
    (item) => item.startDate && isBookingDateInPast(item.startDate)
  )
  const hasExpiredDates = expiredItems.length > 0
  const reviewHref: Route =
    intent.mode === "direct"
      ? (`/billboards/${intent.item.billboardId}` as Route)
      : "/cart"
  const checkoutPath =
    intent.mode === "direct"
      ? `/checkout${serializeCheckoutIntent({
          mode: "direct",
          billboardId: intent.item.billboardId,
          durationInMonths: intent.item.durationInMonths,
          startDate: intent.item.startDate,
        })}`
      : "/checkout"
  const summary = useBookingSummary(userId, orderItems)
  const mutation = useSubmitCheckout(userId, {
    redirectUrl: new URL("/checkout/payment", env.NEXT_PUBLIC_SITE_URL).href,
    cancelUrl: new URL(checkoutPath, env.NEXT_PUBLIC_SITE_URL).href,
  })
  const uncertain = mutation.isError && isAmbiguousCheckoutError(mutation.error)
  const recovery = useSavedOrders(userId, uncertain)
  const possibleOrders = uncertain
    ? findMatchingOrders(recovery.data ?? [], orderItems)
    : []
  const canSubmit =
    !blocked &&
    !hasExpiredDates &&
    !uncertain &&
    summary.isSuccess &&
    !summary.isFetching &&
    !mutation.isPending

  function submitOrder(values: CheckoutForm, type: "PAY_LATER" | "CONFIRMED") {
    mutation.mutate(
      {
        brandName: values.brandName,
        industry: values.industry,
        campaignObjective: values.campaignObjective,
        additionalInfo: [
          `Brand location: ${values.location}`,
          values.additionalInfo,
        ]
          .filter(Boolean)
          .join("\n"),
        documents: values.documents,
        acceptTermsAndConditions: values.acceptTermsAndConditions,
        orderItems,
        paymentType: type,
      },
      {
        onSuccess: (order) => {
          if (intent.mode === "cart")
            orderItems.forEach((item) => removeItem(item.billboardId))
          if (type === "CONFIRMED") {
            setPendingOrder(userId, order._id)
            if (order.paymentLink) {
              try {
                redirectToPayment(order.paymentLink)
                return
              } catch {
                /* Open the saved order. */
              }
            }
          } else clearDraft(userId)
          router.replace(`/checkout/orders/${order._id}`)
        },
        onError: () => {
          if (type === "CONFIRMED") setPaymentInitializing(false)
        },
      }
    )
  }
  function submit(type: "PAY_LATER" | "CONFIRMED") {
    if (
      blocked ||
      hasExpiredDates ||
      (mutation.isError && isAmbiguousCheckoutError(mutation.error)) ||
      !summary.isSuccess ||
      summary.isFetching ||
      mutation.isPending
    )
      return
    if (type === "CONFIRMED") setPaymentInitializing(true)
    setPaymentType(type)
    void handleSubmit(
      (values) => {
        submitOrder(values, type)
      },
      () => setPaymentInitializing(false)
    )()
  }

  if (intent.mode === "invalid-direct")
    return (
      <div className="space-y-4" role="alert">
        <h1 className="text-2xl font-semibold">This booking link is invalid</h1>
        <p className="text-muted-foreground">
          Return to the billboard page and choose your booking details again.
        </p>
        <Link className="text-primary underline" href="/explore">
          Browse billboards
        </Link>
      </div>
    )

  if (!orderItems.length)
    return (
      <>
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold">Your cart is empty</h1>
          <Link className="text-primary underline" href="/">
            Browse boards
          </Link>
        </div>
        <PaymentInitializationDialog open={paymentInitializing} />
      </>
    )
  return (
    <>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          {!orderItems.every((item) => !!item.startDate) ? (
            <p role="alert">
              {intent.mode === "direct"
                ? "Select a valid start date for this billboard. "
                : "Select a start date for every board in your cart. "}
              <Link href={reviewHref} className="underline">
                {intent.mode === "direct" ? "Review billboard" : "Review cart"}
              </Link>
            </p>
          ) : hasExpiredDates ? (
            <div role="alert" className="space-y-2 text-destructive">
              <p>
                The selected start date
                {expiredItems.length === 1 ? " has" : "s have"} passed.
              </p>
              <Link href={reviewHref} className="underline">
                {intent.mode === "direct"
                  ? "Return to the billboard and choose a new date."
                  : "Review your cart and choose a new date."}
              </Link>
            </div>
          ) : summary.isPending ? (
            <Loading label="Calculating booking summary…" />
          ) : summary.isError ? (
            <div role="alert" className="space-y-2 text-destructive">
              <p>{summary.error.message}</p>
              <Link href={reviewHref} className="underline">
                {intent.mode === "direct"
                  ? "Review billboard"
                  : "Review your cart"}
              </Link>
            </div>
          ) : (
            <BookingSummary rows={summaryRows(summary.data)} collapsible />
          )}
          <form
            className="space-y-6"
            onSubmit={(event) => {
              event.preventDefault()
              submit("CONFIRMED")
            }}
          >
            <CheckoutBrandFields form={form} onBlockedChange={setBlocked} />
          </form>
        </div>
        <CheckoutPaymentPanel
          form={form}
          hasExpiredDates={hasExpiredDates}
          summary={summary.data}
          summaryState={
            summary.isSuccess
              ? "success"
              : summary.isPending
                ? "pending"
                : summary.isError
                  ? "error"
                  : "idle"
          }
          summaryError={summary.isError ? summary.error.message : undefined}
          canSubmit={canSubmit}
          mutationPending={mutation.isPending}
          paymentType={paymentType}
          uncertain={uncertain}
          recoveryPending={recovery.isFetching}
          possibleOrders={possibleOrders}
          onSubmit={submit}
        />
      </div>
      <PaymentInitializationDialog open={paymentInitializing} />
    </>
  )
}
