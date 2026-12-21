"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation } from "@tanstack/react-query"
import { downloadBlob } from "@vaad/lib"
import { DateRangeFilter } from "@vaad/ui/components/date-range-filter"
import { ExportDialog } from "@vaad/ui/components/export-dialog"
import { FormField, SelectField } from "@vaad/ui/components/form-field"
import { useState } from "react"
import { Controller, useForm, useWatch } from "react-hook-form"

import { partnerStatuses } from "../constants/status"
import { usePartnerFilters } from "../hooks/use-partner-filters"
import {
  exportPartnersSchema,
  type ExportPartnersValues,
} from "../schemas/export-partners"
import { exportMediaPartners } from "../services/api"
import {
  defaultPartnerExport,
  partnerExportParams,
} from "../utils/export-partners"

export function PartnerExportButton() {
  const [open, setOpen] = useState(false)
  const { values: tableValues, filters } = usePartnerFilters()
  const form = useForm<ExportPartnersValues>({
    resolver: zodResolver(exportPartnersSchema),
    defaultValues: defaultPartnerExport,
  })
  const [range, from, to] = useWatch({
    control: form.control,
    name: ["range", "from", "to"],
  })
  const mutation = useMutation({
    mutationFn: exportMediaPartners,
    onSuccess: (csv) => {
      downloadBlob(csv, "media-partners.csv")
      setOpen(false)
    },
  })
  const submit = form.handleSubmit(async (values) => {
    try {
      await mutation.mutateAsync(partnerExportParams(values, filters))
    } catch {
      // The API client reports the request error.
    }
  })
  return (
    <ExportDialog
      title="Export Media Partner's List"
      open={open}
      onOpenChange={(next) => {
        if (next) form.reset(defaultPartnerExport)
        setOpen(next)
      }}
      onSubmit={submit}
      pending={mutation.isPending}
    >
      <Controller
        name="scope"
        control={form.control}
        render={({ field }) => (
          <SelectField
            label="Media partner"
            value={field.value}
            options={[
              { value: "all", label: "All media partners" },
              {
                value: "current",
                label: "Media partners matching current filters",
              },
            ]}
            onChange={(value) => {
              field.onChange(value)
              form.setValue(
                "range",
                value === "current"
                  ? tableValues.partnerFrom || tableValues.partnerTo
                    ? "custom"
                    : (tableValues.partnerRange ?? "all")
                  : "all"
              )
              form.setValue(
                "status",
                value === "current"
                  ? (tableValues.partnerStatus ?? "all")
                  : "all"
              )
              form.setValue(
                "from",
                value === "current" ? (tableValues.partnerFrom ?? "") : ""
              )
              form.setValue(
                "to",
                value === "current" ? (tableValues.partnerTo ?? "") : ""
              )
              form.clearErrors()
            }}
          />
        )}
      />
      <FormField
        label="Date joined"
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
            onChange={field.onChange}
            options={[
              { value: "all", label: "All statuses" },
              ...partnerStatuses,
            ]}
          />
        )}
      />
    </ExportDialog>
  )
}
