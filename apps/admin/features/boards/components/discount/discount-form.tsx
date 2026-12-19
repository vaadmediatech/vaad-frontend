"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@vaad/ui/components/button"
import { FieldError } from "@vaad/ui/components/field"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { FormProvider, useForm } from "react-hook-form"

import { useCreateDiscount } from "@/features/boards/hooks/mutations/use-create-discount"
import {
  createDiscountSchema,
  type CreateDiscountValues,
  emptyDiscountValues,
  toCreateDiscountPayload,
} from "@/features/boards/schemas/create-discount"

import { DiscountFields } from "./discount-fields"

export function DiscountForm({
  fromBoard = false,
  onCreated,
  onCancel,
}: {
  fromBoard?: boolean
  onCreated: (id: string, name: string) => void
  onCancel: () => void
}) {
  const form = useForm<CreateDiscountValues>({
    resolver: zodResolver(createDiscountSchema),
    defaultValues: emptyDiscountValues(),
  })
  const mutation = useCreateDiscount()
  const submit = form.handleSubmit(async (values) => {
    if (!fromBoard && !values.appliesToAllBoards && !values.targets.length) {
      form.setError("targets", {
        message: "Select at least one board type or apply to all boards.",
      })
      return
    }
    try {
      const discount = await mutation.mutateAsync(
        toCreateDiscountPayload(values, fromBoard)
      )
      onCreated(discount._id, discount.name)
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
            disabled={mutation.isPending}
            onClick={onCancel}
          >
            Cancel
          </Button>
          <LoadingButton
            type="submit"
            pending={mutation.isPending}
            loadingText="Saving…"
          >
            {fromBoard ? "Save Discount" : "Save discount"}
          </LoadingButton>
        </div>
      </form>
    </FormProvider>
  )
}
