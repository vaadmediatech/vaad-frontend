"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@vaad/ui/components/button"
import { Card, CardContent } from "@vaad/ui/components/card"
import { FormField } from "@vaad/ui/components/form-field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@vaad/ui/components/input-group"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { SectionError } from "@vaad/ui/components/section-error"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@vaad/ui/components/select"
import { Skeleton } from "@vaad/ui/components/skeleton"
import { Switch } from "@vaad/ui/components/switch"
import { cn } from "@vaad/ui/lib/utils"
import { AlertCircleIcon } from "lucide-react"
import { useForm, useWatch } from "react-hook-form"

import { useSettingsAccess } from "@/features/settings/hooks/use-settings-access"

import { useUpdateCheckoutFee } from "../hooks/mutations/use-update-checkout-fee"
import { useCheckoutFeeSettings } from "../hooks/queries/use-checkout-fee-settings"
import {
  type CheckoutFeeFormValues,
  checkoutFeePayerSchema,
  checkoutFeeSchema,
  checkoutFeeTypeSchema,
  type ValidCheckoutFeeValues,
} from "../schemas/checkout-fee"
import type { CheckoutFeeSettings } from "../types"

const bookingAmount = 100_000
const currency = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
})

function feeAmount(
  settings: Pick<CheckoutFeeSettings, "feeType" | "feeValue" | "maximumFee">
) {
  const computed =
    settings.feeType === "percentage"
      ? (bookingAmount * settings.feeValue) / 100
      : settings.feeValue
  const cap =
    settings.maximumFee && settings.maximumFee > 0
      ? settings.maximumFee
      : Number.POSITIVE_INFINITY
  return Math.min(computed, cap)
}

function CheckoutFeeForm({
  settings,
  canManage,
}: {
  settings: CheckoutFeeSettings
  canManage: boolean
}) {
  const mutation = useUpdateCheckoutFee()
  const form = useForm<
    CheckoutFeeFormValues,
    undefined,
    ValidCheckoutFeeValues
  >({
    resolver: zodResolver(checkoutFeeSchema),
    mode: "onChange",
    defaultValues: {
      enabled: settings.enabled,
      feeType: settings.feeType,
      feeValue: settings.feeValue,
      payer: "customer",
      maximumFee: settings.maximumFee ?? "",
    },
  })
  const values = useWatch({ control: form.control })
  const feeType = values.feeType ?? settings.feeType
  const feeValue = values.feeValue ?? settings.feeValue
  const payer = values.payer ?? settings.payer
  const enabled = values.enabled ?? settings.enabled
  const maximumFee = values.maximumFee ?? settings.maximumFee ?? ""
  const currentFee = feeAmount({
    feeType,
    feeValue: Number(feeValue) || 0,
    maximumFee: maximumFee === "" ? null : Number(maximumFee) || 0,
  })

  async function toggleEnabled(enabled: boolean) {
    if (!canManage) return
    if (enabled) {
      form.setValue("enabled", true, { shouldDirty: true })
      return
    }
    try {
      await mutation.mutateAsync({ enabled: false })
      form.reset({ ...form.getValues(), enabled: false })
    } catch {
      // Keep the current form intact so the admin can retry.
    }
  }

  const submit = form.handleSubmit(async (parsed) => {
    try {
      const saved = await mutation.mutateAsync({
        enabled: true,
        feeType: parsed.feeType,
        feeValue: parsed.feeValue,
        payer: parsed.payer,
        maximumFee: parsed.maximumFee,
      })
      form.reset({
        enabled: saved.enabled,
        feeType: saved.feeType,
        feeValue: saved.feeValue,
        payer: "customer",
        maximumFee: saved.maximumFee ?? "",
      })
    } catch {
      // Keep edits available for retry after request failures.
    }
  })

  return (
    <Card>
      <CardContent>
        <div
          className={cn(
            "flex items-center justify-between gap-4",
            enabled && "border-border pb-4"
          )}
        >
          <div>
            <h2 className="font-medium">Enable checkout fee</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Apply the configured fee to eligible bookings.
            </p>
          </div>
          <Switch
            checked={enabled}
            onCheckedChange={toggleEnabled}
            disabled={!canManage || mutation.isPending}
            aria-label="Enable checkout fee"
          />
        </div>

        {enabled && (
          <form noValidate onSubmit={submit} className="pt-5">
            <fieldset
              disabled={!canManage || mutation.isPending}
              className="grid gap-x-4 gap-y-5 sm:grid-cols-2"
            >
              <FormField
                label="Fee type"
                error={form.formState.errors.feeType?.message}
              >
                {(id) => (
                  <Select
                    value={feeType}
                    onValueChange={(value) => {
                      const parsed = checkoutFeeTypeSchema.safeParse(value)
                      if (parsed.success)
                        form.setValue("feeType", parsed.data, {
                          shouldDirty: true,
                          shouldValidate: true,
                        })
                    }}
                  >
                    <SelectTrigger id={id} className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="percentage">Percentage</SelectItem>
                      <SelectItem value="fixed">Fixed amount</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              </FormField>
              <FormField
                label="Fee value"
                error={form.formState.errors.feeValue?.message}
              >
                {(id) => (
                  <InputGroup>
                    <InputGroupAddon>
                      {feeType === "percentage" ? "%" : "₦"}
                    </InputGroupAddon>
                    <InputGroupInput
                      id={id}
                      type="number"
                      min="0"
                      max={feeType === "percentage" ? 100 : undefined}
                      step="any"
                      {...form.register("feeValue", { valueAsNumber: true })}
                      aria-invalid={!!form.formState.errors.feeValue}
                    />
                  </InputGroup>
                )}
              </FormField>
              <FormField
                label="Who pays the fee"
                error={form.formState.errors.payer?.message}
              >
                {(id) => (
                  <Select
                    value={payer}
                    disabled
                    onValueChange={(value) => {
                      const parsed = checkoutFeePayerSchema.safeParse(value)
                      if (parsed.success)
                        form.setValue("payer", parsed.data, {
                          shouldDirty: true,
                        })
                    }}
                  >
                    <SelectTrigger id={id} className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="customer">
                        Customer - added to check out total
                      </SelectItem>
                      <SelectItem value="platform">
                        Platform - deducted from payout
                      </SelectItem>
                    </SelectContent>
                  </Select>
                )}
              </FormField>
              {/*
              <FormField
                label="Maximum fee (Optional)"
                error={form.formState.errors.maximumFee?.message}
                hint="Limits the calculated fee to a maximum amount."
              >
                {(id) => (
                  <InputGroup>
                    <InputGroupAddon>₦</InputGroupAddon>
                    <InputGroupInput
                      id={id}
                      type="number"
                      min="0"
                      step="any"
                      placeholder="0"
                      {...form.register("maximumFee", {
                        setValueAs: (value) =>
                          value === "" ? "" : Number(value),
                      })}
                      aria-invalid={!!form.formState.errors.maximumFee}
                    />
                  </InputGroup>
                )}
              </FormField>
              */}
            </fieldset>

            <section className="mt-7" aria-live="polite">
              <h3 className="font-medium">Checkout Preview</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Example booking amount - {currency.format(bookingAmount)}
              </p>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <dt>Booking subtotal</dt>
                  <dd>{currency.format(bookingAmount)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Service charge</dt>
                  <dd>{currency.format(currentFee)}</dd>
                </div>
                <div className="mt-3 flex justify-between gap-4 border-t pt-4 font-medium">
                  <dt>Customer pays</dt>
                  <dd>
                    {currency.format(
                      payer === "customer"
                        ? bookingAmount + currentFee
                        : bookingAmount
                    )}
                  </dd>
                </div>
                {payer === "platform" && (
                  <div className="flex justify-between gap-4 text-muted-foreground">
                    <dt>Platform absorbs</dt>
                    <dd>{currency.format(currentFee)}</dd>
                  </div>
                )}
              </dl>
            </section>
            <div className="mt-5 flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={!canManage || mutation.isPending}
                onClick={() => form.reset()}
              >
                Cancel
              </Button>
              <LoadingButton
                type="submit"
                pending={mutation.isPending}
                disabled={
                  !canManage ||
                  !form.formState.isDirty ||
                  !form.formState.isValid
                }
              >
                Save changes
              </LoadingButton>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  )
}

export function CheckoutFeesPage() {
  const access = useSettingsAccess()
  const query = useCheckoutFeeSettings(access.canView)
  if (access.isPending) {
    return (
      <Card>
        <CardContent>
          <div role="status" aria-label="Loading settings access">
            <Skeleton className="h-10 w-full" />
          </div>
        </CardContent>
      </Card>
    )
  }
  if (access.isError)
    return <SectionError onRetry={() => void access.refetch()} />
  if (!access.canView) {
    return (
      <Card>
        <CardContent>
          <div className="py-8 text-center text-sm text-muted-foreground">
            You don’t have permission to view checkout fee settings.
          </div>
        </CardContent>
      </Card>
    )
  }
  if (query.isPending) {
    return (
      <Card>
        <CardContent>
          <div
            className="space-y-5"
            role="status"
            aria-label="Loading checkout fee settings"
          >
            <Skeleton className="h-10 w-full" />
            <div className="grid gap-4 sm:grid-cols-2">
              {[0, 1, 2, 3].map((item) => (
                <Skeleton key={item} className="h-14 w-full" />
              ))}
            </div>
            <Skeleton className="h-24 w-full" />
          </div>
        </CardContent>
      </Card>
    )
  }
  if (query.isError || !query.data) {
    return (
      <Card>
        <CardContent>
          <div className="flex items-start gap-3">
            <AlertCircleIcon className="mt-0.5 size-5 text-destructive" />
            <div className="flex-1">
              <h2 className="font-medium">
                Checkout fee settings could not be loaded
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Please check your connection and try again.
              </p>
              <Button
                className="mt-4"
                variant="outline"
                onClick={() => void query.refetch()}
              >
                Try again
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }
  return <CheckoutFeeForm settings={query.data} canManage={access.canManage} />
}
