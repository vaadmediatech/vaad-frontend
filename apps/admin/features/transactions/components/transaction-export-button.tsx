"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { downloadBlob } from "@vaad/lib"
import { DateRangeFilter } from "@vaad/ui/components/date-range-filter"
import { ExportDialog } from "@vaad/ui/components/export-dialog"
import { FormField, SelectField } from "@vaad/ui/components/form-field"
import { useState } from "react"
import { Controller, useForm, useWatch } from "react-hook-form"

import { transactionMethods, transactionStatuses } from "../constants/status"
import { useTransactionExport } from "../hooks/mutations/use-transaction-export"
import {
  defaultTransactionExport,
  transactionExportParams,
} from "../lib/export-transactions"
import {
  exportTransactionsSchema,
  type ExportTransactionsValues,
} from "../schemas/export-transactions"

export function TransactionExportButton() {
  const [open, setOpen] = useState(false)
  const form = useForm<ExportTransactionsValues>({
    resolver: zodResolver(exportTransactionsSchema),
    defaultValues: defaultTransactionExport,
  })
  const [range, from, to] = useWatch({
    control: form.control,
    name: ["range", "from", "to"],
  })
  const mutation = useTransactionExport()
  const submit = form.handleSubmit(async (values) => {
    try {
      const csv = await mutation.mutateAsync(transactionExportParams(values))
      downloadBlob(csv, "transactions.csv")
      setOpen(false)
    } catch {
      // The API client reports the request error.
    }
  })
  return (
    <ExportDialog
      title="Export Transactions"
      open={open}
      onOpenChange={(next) => {
        if (next) form.reset(defaultTransactionExport)
        setOpen(next)
      }}
      onSubmit={submit}
      pending={mutation.isPending}
    >
      <FormField label="Date range" error={form.formState.errors.from?.message}>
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
            label="Payment Status"
            value={field.value}
            onChange={field.onChange}
            options={[
              { value: "all", label: "All status" },
              ...transactionStatuses,
            ]}
          />
        )}
      />
      <Controller
        name="method"
        control={form.control}
        render={({ field }) => (
          <SelectField
            label="Payment Method"
            value={field.value}
            onChange={field.onChange}
            options={[
              { value: "all", label: "All methods" },
              ...transactionMethods,
            ]}
          />
        )}
      />
    </ExportDialog>
  )
}
