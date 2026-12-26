"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useMultipleFileUpload } from "@vaad/hooks"
import { AmountInput } from "@vaad/ui/components/amount-input"
import { Button } from "@vaad/ui/components/button"
import { FormField, SelectField } from "@vaad/ui/components/form-field"
import { Input } from "@vaad/ui/components/input"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { MultiFileUpload } from "@vaad/ui/components/multi-file-upload"
import { SearchableSelect } from "@vaad/ui/components/searchable-select"
import { Textarea } from "@vaad/ui/components/textarea"
import { Controller, useForm, useWatch } from "react-hook-form"

import { expenseMethods } from "../constants/payment-methods"
import { useExpenseActions } from "../hooks/mutations/use-expense-actions"
import { useExpensePartners } from "../hooks/queries/use-expense-partners"
import { type ExpenseFormValues, expenseSchema } from "../schemas/expense"
import type { ExpensePaymentMethod } from "../types"
import { ExpenseDateField } from "./expense-date-field"

export function ExpenseForm({ onClose }: { onClose: () => void }) {
  const partners = useExpensePartners()
  const { create } = useExpenseActions()
  const upload = useMultipleFileUpload()
  const form = useForm<ExpenseFormValues>({
    resolver: zodResolver(expenseSchema),
    defaultValues: {
      title: "",
      vendor: "",
      vendorName: "",
      transactionDate: "",
      paymentMethod: undefined,
      amount: 0,
      paymentReference: "",
      description: "",
    },
  })
  const vendor = useWatch({ control: form.control, name: "vendor" })
  const errors = form.formState.errors
  const submit = form.handleSubmit(async (values) => {
    if (upload.hasUnresolvedFiles) return
    try {
      await create.mutateAsync({
        title: values.title,
        ...(values.vendor === "other"
          ? { vendorName: values.vendorName }
          : { mediaPartnerId: values.vendor }),
        transactionDate: values.transactionDate,
        paymentMethod: values.paymentMethod as ExpensePaymentMethod,
        amount: values.amount,
        paymentReference: values.paymentReference || undefined,
        description: values.description || undefined,
        receiptUrl: upload.files[0]?.url,
      })
      onClose()
    } catch {
      // The API client reports the request error.
    }
  })

  return (
    <form onSubmit={submit} className="grid gap-5">
      <div className="grid gap-x-4 gap-y-4 md:grid-cols-2">
        <FormField label="Expense Title" error={errors.title?.message}>
          {(id) => (
            <Input
              id={id}
              placeholder="Expense title"
              {...form.register("title")}
            />
          )}
        </FormField>
        <Controller
          name="vendor"
          control={form.control}
          render={({ field }) => (
            <FormField label="Paid To / Vendor" error={errors.vendor?.message}>
              {(id) => (
                <SearchableSelect
                  id={id}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Select vendor"
                  searchPlaceholder="Search vendors"
                  options={[
                    ...(partners.data ?? []).map((partner) => ({
                      value: partner._id,
                      label:
                        partner.businessName ||
                        partner.fullName ||
                        partner.email,
                    })),
                    { value: "other", label: "Other vendor" },
                  ]}
                  loading={partners.isPending}
                />
              )}
            </FormField>
          )}
        />
        {partners.isError && (
          <div className="flex items-center gap-2 text-sm text-destructive">
            Could not load media partners.{" "}
            <Button
              type="button"
              variant="link"
              onClick={() => void partners.refetch()}
            >
              Retry
            </Button>
          </div>
        )}
        {vendor === "other" && (
          <FormField label="Vendor name" error={errors.vendorName?.message}>
            {(id) => (
              <Input
                id={id}
                placeholder="Vendor name"
                {...form.register("vendorName")}
              />
            )}
          </FormField>
        )}
        <Controller
          name="transactionDate"
          control={form.control}
          render={({ field }) => (
            <FormField
              label="Transaction Date"
              error={errors.transactionDate?.message}
            >
              {(id) => (
                <ExpenseDateField
                  id={id}
                  value={field.value}
                  onChange={field.onChange}
                  invalid={!!errors.transactionDate}
                />
              )}
            </FormField>
          )}
        />
        <Controller
          name="paymentMethod"
          control={form.control}
          render={({ field }) => (
            <SelectField
              label="Payment Method"
              value={field.value ?? ""}
              onChange={field.onChange}
              placeholder="Payment method"
              options={expenseMethods}
              error={errors.paymentMethod?.message}
            />
          )}
        />
        <Controller
          name="amount"
          control={form.control}
          render={({ field }) => (
            <FormField label="Amount" error={errors.amount?.message}>
              {(id) => (
                <AmountInput
                  id={id}
                  prefix="₦"
                  placeholder="Amount"
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  invalid={!!errors.amount}
                />
              )}
            </FormField>
          )}
        />
        <FormField
          label="Payment Reference (Optional)"
          error={errors.paymentReference?.message}
        >
          {(id) => (
            <Input
              id={id}
              placeholder="Payment reference"
              {...form.register("paymentReference")}
            />
          )}
        </FormField>
      </div>
      <FormField
        label="Description / Notes"
        error={errors.description?.message}
      >
        {(id) => (
          <Textarea
            id={id}
            rows={2}
            placeholder="Description / Notes"
            {...form.register("description")}
          />
        )}
      </FormField>
      <div className="grid gap-2">
        <h3 className="text-sm font-medium">
          Upload Receipt / Proof of Payment
        </h3>
        <MultiFileUpload
          files={upload.files}
          onFilesAdded={(files) => {
            upload.files.forEach((file) => upload.remove(file.id))
            upload.addFiles(files.slice(0, 1))
          }}
          onRetry={upload.retry}
          onCancel={upload.cancel}
          onRemove={upload.remove}
          options={{
            accept: {
              "application/pdf": [".pdf"],
              "image/jpeg": [".jpg", ".jpeg"],
              "image/png": [".png"],
            },
            maxSize: 5 * 1024 * 1024,
            multiple: false,
          }}
          uploadDescription="PDF, JPG or PNG up to 5MB"
        />
      </div>
      <div className="flex justify-end border-t pt-4">
        <LoadingButton
          type="submit"
          pending={create.isPending}
          disabled={upload.hasUnresolvedFiles}
        >
          Done
        </LoadingButton>
      </div>
    </form>
  )
}
