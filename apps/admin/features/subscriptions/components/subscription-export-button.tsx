"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation } from "@tanstack/react-query"
import { downloadBlob } from "@vaad/lib"
import { DateRangeFilter } from "@vaad/ui/components/date-range-filter"
import { ExportDialog } from "@vaad/ui/components/export-dialog"
import { FormField, SelectField } from "@vaad/ui/components/form-field"
import { useState } from "react"
import { Controller, useForm, useWatch } from "react-hook-form"

import { useSubscriptionFilters } from "../hooks/use-subscription-filters"
import {
  exportSubscriptionsSchema,
  type ExportSubscriptionsValues,
} from "../schemas/export-subscriptions"
import { exportSubscriptions } from "../services/api"
import {
  defaultSubscriptionExport,
  subscriptionExportParams,
} from "../utils/export-subscriptions"

const scopeOptions = [
  { value: "all", label: "All subscribers" },
  { value: "current", label: "Subscribers matching current filters" },
]
const statusOptions = [
  { value: "all", label: "All statuses" },
  { value: "ACTIVE", label: "Active" },
  { value: "EXPIRED", label: "Expired" },
]

export function SubscriptionExportButton() {
  const { values: tableValues, filters } = useSubscriptionFilters()
  const [open, setOpen] = useState(false)
  const form = useForm<ExportSubscriptionsValues>({
    resolver: zodResolver(exportSubscriptionsSchema),
    defaultValues: defaultSubscriptionExport,
  })
  const [range, from, to] = useWatch({
    control: form.control,
    name: ["range", "from", "to"],
  })
  const mutation = useMutation({
    mutationFn: exportSubscriptions,
    onSuccess: (csv) => {
      downloadBlob(csv, "subscribers.csv")
      setOpen(false)
    },
  })

  function changeOpen(next: boolean) {
    if (next) form.reset(defaultSubscriptionExport)
    setOpen(next)
  }

  const submit = form.handleSubmit(async (values) => {
    try {
      await mutation.mutateAsync(subscriptionExportParams(values, filters))
    } catch {
      // The API client reports the request error.
    }
  })

  return (
    <ExportDialog
      title="Export subscribers list"
      open={open}
      onOpenChange={changeOpen}
      onSubmit={submit}
      pending={mutation.isPending}
    >
      <Controller
        name="scope"
        control={form.control}
        render={({ field }) => (
          <SelectField
            label="Subscribers"
            value={field.value}
            options={scopeOptions}
            onChange={(value) => {
              field.onChange(value)
              form.setValue(
                "range",
                value === "current"
                  ? tableValues.subscriptionFrom || tableValues.subscriptionTo
                    ? "custom"
                    : (tableValues.subscriptionRange ?? "all")
                  : "all"
              )
              form.setValue(
                "status",
                value === "current"
                  ? (tableValues.subscriptionStatus ?? "all")
                  : "all"
              )
              form.setValue(
                "from",
                value === "current" ? (tableValues.subscriptionFrom ?? "") : ""
              )
              form.setValue(
                "to",
                value === "current" ? (tableValues.subscriptionTo ?? "") : ""
              )
              form.clearErrors()
            }}
          />
        )}
      />
      <FormField
        label="Date subscribed"
        error={form.formState.errors.from?.message}
      >
        {(id) => (
          <DateRangeFilter
            id={id}
            className="w-full justify-start"
            value={{ range, from, to }}
            onChange={(date) => {
              form.setValue("range", date.range, { shouldDirty: true })
              form.setValue("from", date.from, { shouldDirty: true })
              form.setValue("to", date.to, { shouldDirty: true })
              void form.trigger(["range", "from", "to"])
            }}
          />
        )}
      </FormField>
      <Controller
        name="status"
        control={form.control}
        render={({ field }) => (
          <SelectField
            label="Account status"
            value={field.value}
            options={statusOptions}
            onChange={field.onChange}
          />
        )}
      />
    </ExportDialog>
  )
}
