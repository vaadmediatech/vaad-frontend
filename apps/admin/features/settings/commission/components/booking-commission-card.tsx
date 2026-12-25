"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@vaad/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@vaad/ui/components/card"
import { NumberField, SelectField } from "@vaad/ui/components/form-field"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { useEffect } from "react"
import { Controller, FormProvider, useForm, useWatch } from "react-hook-form"

import { getBookingCommissionPreview } from "../lib/preview"
import {
  bookingCommissionSchema,
  type BookingCommissionValues,
} from "../schemas/commission"
import type {
  BookingCommission,
  BookingCommissionInput,
  CommissionOptions,
} from "../types"
import { CommissionPreview } from "./commission-preview"
import { MediaPartnerSelector } from "./media-partner-selector"

export function BookingCommissionCard({
  booking,
  options,
  canManage,
  pending,
  onSave,
}: {
  booking: BookingCommission
  options: CommissionOptions
  canManage: boolean
  pending: boolean
  onSave: (input: BookingCommissionInput) => Promise<unknown>
}) {
  const form = useForm<BookingCommissionValues>({
    resolver: zodResolver(bookingCommissionSchema),
    mode: "onChange",
    defaultValues: {
      commissionType: booking.commissionType,
      rate: booking.rate,
      calculatedOn: booking.calculatedOn,
      appliesTo: booking.appliesTo,
      mediaPartnerIds: booking.mediaPartnerIds ?? [],
    },
  })
  const values = useWatch({ control: form.control })
  const preview = form.formState.isDirty
    ? getBookingCommissionPreview(values as BookingCommissionValues)
    : booking.preview

  useEffect(() => {
    if (!form.formState.isDirty) {
      form.reset({
        commissionType: booking.commissionType,
        rate: booking.rate,
        calculatedOn: booking.calculatedOn,
        appliesTo: booking.appliesTo,
        mediaPartnerIds: booking.mediaPartnerIds ?? [],
      })
    }
  }, [booking, form])

  const submit = form.handleSubmit(async (values) => {
    try {
      await onSave({
        commissionType: values.commissionType,
        rate: values.rate,
        calculatedOn: values.calculatedOn,
        appliesTo: values.appliesTo,
        ...(values.appliesTo === "SELECTED_MEDIA_PARTNERS"
          ? { mediaPartnerIds: values.mediaPartnerIds }
          : {}),
      })
      form.reset(values)
    } catch {
      // Keep the form values available after a failed request.
    }
  })

  return (
    <Card>
      <CardHeader>
        <div className="w-full border-b pb-3">
          <CardTitle>Booking Commission</CardTitle>
          <CardDescription>
            Configure the commission earned by the platform on billboard
            bookings.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <FormProvider {...form}>
          <form onSubmit={submit} className="space-y-6">
            <fieldset disabled={!canManage || pending} className="space-y-6">
              <div className="grid gap-x-5 gap-y-4 md:grid-cols-2">
                <Controller
                  control={form.control}
                  name="commissionType"
                  render={({ field }) => (
                    <SelectField
                      label="Commission type"
                      value={field.value}
                      onChange={field.onChange}
                      options={Object.entries(options.amountType).map(
                        ([value, label]) => ({ value, label })
                      )}
                    />
                  )}
                />
                <Controller
                  control={form.control}
                  name="rate"
                  render={({ field }) => (
                    <NumberField
                      label="Commission rate"
                      value={field.value}
                      onChange={field.onChange}
                      error={form.formState.errors.rate?.message}
                      prefix={
                        values?.commissionType === "PERCENTAGE" ? "%" : "₦"
                      }
                    />
                  )}
                />
                <Controller
                  control={form.control}
                  name="calculatedOn"
                  render={({ field }) => (
                    <SelectField
                      label="Commission calculated on"
                      value={field.value}
                      onChange={field.onChange}
                      options={Object.entries(options.commissionBase).map(
                        ([value, label]) => ({ value, label })
                      )}
                    />
                  )}
                />
                <Controller
                  control={form.control}
                  name="appliesTo"
                  render={({ field }) => (
                    <SelectField
                      label="Applies to"
                      value={field.value}
                      onChange={field.onChange}
                      options={Object.entries(options.commissionScope).map(
                        ([value, label]) => ({ value, label })
                      )}
                    />
                  )}
                />
              </div>
              {values?.appliesTo === "SELECTED_MEDIA_PARTNERS" && (
                <Controller
                  control={form.control}
                  name="mediaPartnerIds"
                  render={() => (
                    <MediaPartnerSelector disabled={!canManage || pending} />
                  )}
                />
              )}
            </fieldset>
            <CommissionPreview
              title="Commission preview"
              borderClassName="border-t"
              rows={[
                { label: "Commission base", value: preview.commissionBase },
                {
                  label: "Platform commission",
                  value: preview.platformCommission,
                },
                {
                  label: "Amount after commission",
                  value: preview.amountAfterCommission,
                  emphasis: true,
                },
              ]}
            />
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={!form.formState.isDirty || pending}
                onClick={() => form.reset()}
              >
                Cancel
              </Button>
              <LoadingButton
                type="submit"
                pending={pending}
                disabled={
                  !canManage ||
                  !form.formState.isDirty ||
                  !form.formState.isValid
                }
                loadingText="Saving…"
              >
                Save changes
              </LoadingButton>
            </div>
          </form>
        </FormProvider>
      </CardContent>
    </Card>
  )
}
