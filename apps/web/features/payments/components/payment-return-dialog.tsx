"use client"

import { type QueryKey, useQueryClient } from "@tanstack/react-query"
import { useSession } from "@vaad/auth/client"
import { Celebration } from "@vaad/ui/components/celebration"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { Spinner } from "@vaad/ui/components/spinner"
import { CheckCircle2Icon, CircleAlertIcon } from "lucide-react"
import type { Route } from "next"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"

import { checkoutKeys } from "@/features/checkout/constants/queries"
import { usePaymentVerification } from "@/features/checkout/hooks/queries/use-checkout-queries"

import { paymentQueryKeys } from "../constants/queries"

/** Verifies a Paystack return anywhere in the signed-in dashboard. */
export function PaymentReturnDialog({
  queryKeysToInvalidate = [],
}: {
  queryKeysToInvalidate?: readonly QueryKey[]
}) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const { data: session } = useSession()
  const userId = session?.user?.id ?? ""
  const reference = searchParams.get("reference") || searchParams.get("trxref")
  const [dismissedReference, setDismissedReference] = useState<string | null>(
    null
  )
  const verification = usePaymentVerification(userId, reference ?? undefined)
  const queryClient = useQueryClient()

  useEffect(() => {
    if (!verification.data || verification.data.status === "PENDING") return

    void queryClient.invalidateQueries({ queryKey: checkoutKeys.all })
    void queryClient.invalidateQueries({ queryKey: paymentQueryKeys.all })
    for (const queryKey of queryKeysToInvalidate)
      void queryClient.invalidateQueries({ queryKey })
  }, [queryClient, queryKeysToInvalidate, verification.data])

  function handleClose() {
    if (!reference) return

    setDismissedReference(reference)
    const nextParams = new URLSearchParams(searchParams.toString())
    nextParams.delete("reference")
    nextParams.delete("trxref")
    const query = nextParams.toString()
    const nextUrl = query ? `${pathname}?${query}` : pathname
    router.replace(nextUrl as Route, { scroll: false })
  }

  const open = Boolean(reference && userId && dismissedReference !== reference)
  const isChecking = verification.isPending || verification.isFetching
  const content = {
    checking: {
      title: "Checking payment",
      description: "We’re confirming your payment with Paystack.",
      tone: "muted",
    },
    error: {
      title: "Couldn’t verify payment",
      description:
        "We couldn’t reach the verification service. Try again shortly.",
      tone: "destructive",
    },
    paid: {
      title: "Payment confirmed",
      description: "The payment has been added to your transaction history.",
      tone: "success",
    },
    pending: {
      title: "Payment processing",
      description:
        "Paystack hasn’t confirmed the payment yet. Check again in a moment.",
      tone: "warning",
    },
    failed: {
      title: "Payment not completed",
      description: "Paystack did not confirm this payment.",
      tone: "destructive",
    },
  } as const
  const state: keyof typeof content = isChecking
    ? "checking"
    : verification.isError
      ? "error"
      : verification.data?.status === "PAID"
        ? "paid"
        : verification.data?.status === "PENDING"
          ? "pending"
          : verification.data?.status === "FAILED"
            ? "failed"
            : "checking"
  const current = content[state]
  const isRetryable = state === "error" || state === "pending"
  const isPaid = state === "paid"

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) handleClose()
      }}
    >
      <Celebration eventKey={isPaid ? reference : null} />
      <DialogContent variant="form" className="sm:max-w-md">
        <div className="flex items-start gap-3 py-1" aria-live="polite">
          <div
            className={`flex size-10 shrink-0 items-center justify-center rounded-full ${
              current.tone === "success"
                ? "bg-success/10 text-success"
                : current.tone === "warning"
                  ? "bg-warning/10 text-warning-foreground"
                  : current.tone === "destructive"
                    ? "bg-destructive/10 text-destructive"
                    : "bg-muted text-muted-foreground"
            }`}
          >
            {state === "checking" ? (
              <Spinner />
            ) : isPaid ? (
              <CheckCircle2Icon className="size-5" />
            ) : (
              <CircleAlertIcon className="size-5" />
            )}
          </div>
          <div className="shimmer space-y-1">
            <DialogTitle>{current.title}</DialogTitle>
            <DialogDescription>{current.description}</DialogDescription>
          </div>
        </div>

        {isRetryable && (
          <div className="flex justify-end">
            <LoadingButton
              variant="outline-primary"
              pending={verification.isFetching}
              loadingText="Checking…"
              onClick={() => void verification.refetch()}
            >
              Check again
            </LoadingButton>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
