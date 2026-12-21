"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation } from "@tanstack/react-query"
import { downloadBlob, parseDate } from "@vaad/lib"
import { DateRangePicker } from "@vaad/ui/components/date-range-picker"
import { ExportDialog } from "@vaad/ui/components/export-dialog"
import { FormField, SelectField } from "@vaad/ui/components/form-field"
import { format } from "date-fns"
import { useState } from "react"
import { Controller, useForm, useWatch } from "react-hook-form"

import { useCustomerFilters } from "../hooks/use-customer-filters"
import {
  exportCustomersSchema,
  type ExportCustomersValues,
} from "../schemas/export-customers"
import { exportCustomers } from "../services/api"
import {
  customerExportParams,
  defaultCustomerExport,
} from "../utils/export-customers"

const scopeOptions = [
  { value: "all", label: "All customers" },
  { value: "current", label: "Customers matching current filters" },
]
const rangeOptions = [
  { value: "all", label: "All dates" },
  { value: "last7days", label: "Last 7 days" },
  { value: "last30days", label: "Last 30 days" },
  { value: "custom", label: "Custom" },
]
const statusOptions = [
  { value: "all", label: "All statuses" },
  { value: "ACTIVE", label: "Active" },
  { value: "DEACTIVATED", label: "Deactivated" },
  {
    value: "AWAITING_EMAIL_VERIFICATION",
    label: "Awaiting email verification",
  },
]

export function CustomerExportButton() {
  const { values: tableValues, filters } = useCustomerFilters()
  const [open, setOpen] = useState(false)
  const form = useForm<ExportCustomersValues>({
    resolver: zodResolver(exportCustomersSchema),
    defaultValues: defaultCustomerExport,
  })
  const [range, from, to] = useWatch({
    control: form.control,
    name: ["range", "from", "to"],
  })
  const mutation = useMutation({
    mutationFn: exportCustomers,
    onSuccess: (csv) => {
      downloadBlob(csv, "customers.csv")
      setOpen(false)
    },
  })

  function changeOpen(next: boolean) {
    if (next) form.reset(defaultCustomerExport)
    setOpen(next)
  }

  const submit = form.handleSubmit(async (values) => {
    try {
      await mutation.mutateAsync(customerExportParams(values, filters))
    } catch {
      // The API client reports the request error.
    }
  })

  return (
    <ExportDialog
      title="Export customer list"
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
            label="Customer"
            value={field.value}
            options={scopeOptions}
            onChange={(value) => {
              field.onChange(value)
              form.setValue(
                "range",
                value === "current"
                  ? tableValues.customerFrom || tableValues.customerTo
                    ? "custom"
                    : (tableValues.customerRange ?? "all")
                  : "all"
              )
              form.setValue(
                "status",
                value === "current"
                  ? (tableValues.customerStatus ?? "all")
                  : "all"
              )
              form.setValue(
                "from",
                value === "current" ? (tableValues.customerFrom ?? "") : ""
              )
              form.setValue(
                "to",
                value === "current" ? (tableValues.customerTo ?? "") : ""
              )
              form.clearErrors()
            }}
          />
        )}
      />
      <Controller
        name="range"
        control={form.control}
        render={({ field }) => (
          <SelectField
            label="Date joined"
            value={field.value}
            options={rangeOptions}
            onChange={(value) => {
              field.onChange(value)
              if (value !== "custom") {
                form.setValue("from", "")
                form.setValue("to", "")
                form.clearErrors("from")
              }
            }}
          />
        )}
      />
      {range === "custom" && (
        <FormField
          label="Custom date range"
          error={form.formState.errors.from?.message}
        >
          {(id) => (
            <DateRangePicker
              id={id}
              value={{
                from: parseDate(from),
                to: parseDate(to),
              }}
              onValueChange={(range) => {
                form.setValue(
                  "from",
                  range?.from ? format(range.from, "yyyy-MM-dd") : "",
                  { shouldValidate: true }
                )
                form.setValue(
                  "to",
                  range?.to ? format(range.to, "yyyy-MM-dd") : "",
                  { shouldValidate: true }
                )
              }}
            />
          )}
        </FormField>
      )}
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
