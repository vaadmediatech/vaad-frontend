"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Checkbox } from "@vaad/ui/components/checkbox"
import { FormField, SelectField } from "@vaad/ui/components/form-field"
import { Input } from "@vaad/ui/components/input"
import { Loading } from "@vaad/ui/components/loading"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { SearchableSelect } from "@vaad/ui/components/searchable-select"
import { Textarea } from "@vaad/ui/components/textarea"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCallback, useEffect, useState } from "react"
import { Controller, useForm, useWatch } from "react-hook-form"

import { isBookingDateInPast } from "@/components/booking/date"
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
import { summaryRows } from "../utils/format"
import { redirectToPayment } from "../utils/payment"
import { CheckoutArtwork } from "./artwork"
import { BookingSummary, PaymentBreakdown } from "./booking-summary"
import { PaymentButton } from "./payment-button"

const industries = [
  "Advertising",
  "Automotive",
  "Education",
  "Financial services",
  "Food and beverage",
  "Healthcare",
  "Retail",
  "Technology",
  "Telecommunications",
  "Other",
]
const objectives = [
  "Brand awareness",
  "Product launch",
  "Lead generation",
  "Sales promotion",
  "Event promotion",
  "Other",
]
const options = (values: string[]) =>
  values.map((value) => ({ label: value.trim(), value: value.trim() }))

export function CheckoutFormPage({ userId }: { userId: string }) {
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
    <CheckoutFormContent userId={userId} />
  ) : (
    <Loading label="Loading your booking…" />
  )
}

function CheckoutFormContent({ userId }: { userId: string }) {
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
  const [paymentType, setPaymentType] = useState<"PAY_LATER" | "CONFIRMED">(
    "PAY_LATER"
  )
  const {
    subscribe,
    setValue,
    control,
    handleSubmit,
    formState: { errors },
  } = form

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

  const urls = useWatch({ control, name: "documents" })
  const setUrls = useCallback(
    (documents: string[]) => {
      setValue("documents", documents, { shouldDirty: true })
    },
    [setValue]
  )
  const orderItems = items.map((item) => ({
    billboardId: item.boardId,
    durationInMonths: item.months,
    startDate: item.startDate,
  }))
  const expiredItems = items.filter(
    (item) => item.startDate && isBookingDateInPast(item.startDate)
  )
  const hasExpiredDates = expiredItems.length > 0
  const summary = useBookingSummary(userId, orderItems)
  const mutation = useSubmitCheckout(userId)
  const uncertain = mutation.isError && isAmbiguousCheckoutError(mutation.error)
  const recovery = useSavedOrders(userId, uncertain)
  const possibleOrders = uncertain
    ? (recovery.data ?? []).filter(
        (order) =>
          order.bookings.length === orderItems.length &&
          orderItems.every((item) =>
            order.bookings.some(
              (booking) =>
                (typeof booking.billboard === "string"
                  ? booking.billboard
                  : booking.billboard._id) === item.billboardId &&
                booking.startDate.slice(0, 10) === item.startDate &&
                booking.durationInMonths === item.durationInMonths
            )
          )
      )
    : []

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
    setPaymentType(type)
    void handleSubmit((values) => {
      submitOrder(values, type)
    })()
  }

  if (!items.length)
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">Your cart is empty</h1>
        <Link className="text-primary underline" href="/#billboards">
          Browse boards
        </Link>
      </div>
    )
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
      <div className="space-y-6">
        {!orderItems.every((item) => !!item.startDate) ? (
          <p role="alert">
            Select a start date for every board in your cart.{" "}
            <Link href="/cart" className="underline">
              Review cart
            </Link>
          </p>
        ) : hasExpiredDates ? (
          <div role="alert" className="space-y-2 text-destructive">
            <p>
              {expiredItems.map((item) => item.title).join(", ")}: start date
              {expiredItems.length === 1 ? " has" : "s have"} passed.
            </p>
            <Link href="/cart" className="underline">
              Review your cart and choose a new date.
            </Link>
          </div>
        ) : summary.isPending ? (
          <Loading label="Calculating booking summary…" />
        ) : summary.isError ? (
          <div role="alert" className="space-y-2 text-destructive">
            <p>{summary.error.message}</p>
            <Link href="/cart" className="underline">
              Review your cart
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
          <section className="space-y-4">
            <h2 className="text-xl font-semibold">Tell us about your brand</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <FormField label="Brand name" error={errors.brandName?.message}>
                {(id) => (
                  <Input
                    id={id}
                    placeholder="What is your business name?"
                    {...form.register("brandName")}
                  />
                )}
              </FormField>
              <FormField label="Location" error={errors.location?.message}>
                {(id) => (
                  <Input
                    id={id}
                    placeholder="Enter your business location"
                    {...form.register("location")}
                  />
                )}
              </FormField>
              <Controller
                control={control}
                name="industry"
                render={({ field }) => (
                  <FormField label="Industry" error={errors.industry?.message}>
                    {(id) => (
                      <SearchableSelect
                        id={id}
                        value={field.value}
                        onChange={field.onChange}
                        options={options(industries)}
                        placeholder="Select industry"
                      />
                    )}
                  </FormField>
                )}
              />
              <Controller
                control={control}
                name="campaignObjective"
                render={({ field }) => (
                  <SelectField
                    label="Campaign objective"
                    value={field.value}
                    onChange={field.onChange}
                    options={options(objectives)}
                    error={errors.campaignObjective?.message}
                  />
                )}
              />
            </div>
          </section>
          <CheckoutArtwork
            urls={urls}
            onChange={setUrls}
            onBlockedChange={setBlocked}
          />
          {errors.documents && (
            <p role="alert" className="text-sm text-destructive">
              Enter valid HTTPS artwork URLs.
            </p>
          )}
          <FormField label="Additional information (optional)">
            {(id) => (
              <Textarea
                id={id}
                placeholder="Tell us anything else we should know…"
                {...form.register("additionalInfo")}
              />
            )}
          </FormField>
        </form>
      </div>
      <aside className="space-y-4 rounded-xl border border-border p-5 sm:p-6">
        <h2 className="text-xl font-semibold">Payment Information</h2>
        {hasExpiredDates ? (
          <p role="alert" className="text-sm text-destructive">
            Update the expired start date in your cart to calculate the total.
          </p>
        ) : summary.isSuccess ? (
          <PaymentBreakdown {...summary.data} />
        ) : summary.isPending ? (
          <Loading label="Calculating total…" />
        ) : summary.isError ? (
          <p role="alert" className="text-sm text-destructive">
            We couldn’t calculate the total. Please try again.
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Select a start date for every board to calculate the total.
          </p>
        )}
        <div className="space-y-3 border-t border-border pt-4">
          <div className="flex items-start gap-3">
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
          {errors.acceptTermsAndConditions && (
            <p className="text-sm text-destructive">
              {errors.acceptTermsAndConditions.message}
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
        {mutation.isError && isAmbiguousCheckoutError(mutation.error) && (
          <div role="alert" className="space-y-2 text-sm">
            <p>
              We couldn’t confirm whether your booking was created. Check your
              bookings before submitting again.
            </p>
            {recovery.isFetching && (
              <Loading label="Checking saved bookings…" />
            )}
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
        )}
        <div className="grid gap-3 sm:grid-cols-2">
          <LoadingButton
            type="button"
            variant="outline-primary"
            pending={mutation.isPending && paymentType === "PAY_LATER"}
            loadingText="Saving…"
            disabled={
              blocked ||
              hasExpiredDates ||
              (mutation.isError && isAmbiguousCheckoutError(mutation.error)) ||
              mutation.isPending ||
              !summary.isSuccess ||
              summary.isFetching
            }
            onClick={() => submit("PAY_LATER")}
          >
            Reserve Now
          </LoadingButton>
          <PaymentButton
            pending={mutation.isPending && paymentType === "CONFIRMED"}
            disabled={
              blocked ||
              hasExpiredDates ||
              (mutation.isError && isAmbiguousCheckoutError(mutation.error)) ||
              mutation.isPending ||
              !summary.isSuccess ||
              summary.isFetching
            }
            onClick={() => submit("CONFIRMED")}
          >
            Pay Now
          </PaymentButton>
        </div>
      </aside>
    </div>
  )
}
