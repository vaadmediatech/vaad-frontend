"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@vaad/ui/components/button"
import { FieldError } from "@vaad/ui/components/field"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { FormProvider, useForm } from "react-hook-form"

import { useCreateDiscount } from "@/features/boards/hooks/mutations/use-create-discount"
import { useUpdateDiscount } from "@/features/boards/hooks/mutations/use-discount-management"
import {
  createDiscountSchema,
  type CreateDiscountValues,
  emptyDiscountValues,
  toCreateDiscountPayload,
} from "@/features/boards/schemas/create-discount"
import type { Discount } from "@/features/boards/types"

import { DiscountFields } from "./discount-fields"

export function DiscountForm({
  fromBoard = false,
  discount,
  onCreated,
  onCancel,
}: {
  fromBoard?: boolean
  discount?: Discount
  onCreated: (id: string, name: string) => void
  onCancel: () => void
}) {
  const form = useForm<CreateDiscountValues>({
    resolver: zodResolver(createDiscountSchema),
    defaultValues: discount
      ? {
          name: discount.name,
          duration: {
            from: new Date(discount.startsAt),
            to: new Date(discount.endsAt),
          },
          type: discount.type,
          value: discount.value,
          status: discount.status === "ACTIVE" ? "ACTIVE" : "INACTIVE",
          appliesToAllBoards: discount.appliesToAllBoards,
          targets: discount.targets ?? [],
        }
      : emptyDiscountValues(),
  })
  const create = useCreateDiscount()
  const update = useUpdateDiscount()
  const pending = create.isPending || update.isPending
  const submit = form.handleSubmit(async (values) => {
    if (!fromBoard && !values.appliesToAllBoards && !values.targets.length) {
      form.setError("targets", {
        message: "Select at least one board type or apply to all boards.",
      })
      return
    }
    try {
      const payload = toCreateDiscountPayload(values, fromBoard)
      const result = discount
        ? await update.mutateAsync({ id: discount._id, payload })
        : await create.mutateAsync(payload)
      onCreated(result._id, result.name)
    } catch {
      // The API client reports the request error.
    }
  })
  return (
    <FormProvider {...form}>
      <form
        onSubmit={(event) => {
          event.stopPropagation()
          void submit(event)
        }}
        className="space-y-6"
      >
        <DiscountFields showTargets={!fromBoard} />
        {form.formState.errors.targets?.message && (
          <FieldError>{form.formState.errors.targets.message}</FieldError>
        )}
        <div className="flex justify-end gap-2 border-t pt-4">
          <Button
            type="button"
            variant={fromBoard ? "outline-primary" : "outline"}
            disabled={pending}
            onClick={onCancel}
          >
            Cancel
          </Button>
          <LoadingButton type="submit" pending={pending} loadingText="Saving…">
            {discount
              ? "Save changes"
              : fromBoard
                ? "Save Discount"
                : "Save discount"}
          </LoadingButton>
        </div>
      </form>
    </FormProvider>
  )
}
