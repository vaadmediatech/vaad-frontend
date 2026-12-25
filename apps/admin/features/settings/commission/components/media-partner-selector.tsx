"use client"

import { FormField } from "@vaad/ui/components/form-field"
import {
  GroupedSelect,
  GroupedSelectError,
  GroupedSelectList,
  GroupedSelectOption,
  GroupedSelectSearch,
} from "@vaad/ui/components/grouped-select"
import { Loading } from "@vaad/ui/components/loading"
import { useState } from "react"
import { useFormContext, useWatch } from "react-hook-form"

import { usePartnerOptions } from "@/features/media-partners/hooks/queries/use-partner-options"

import type { BookingCommissionValues } from "../schemas/commission"

export function MediaPartnerSelector({
  disabled = false,
}: {
  disabled?: boolean
}) {
  const form = useFormContext<BookingCommissionValues>()
  const selectedIds = useWatch({
    control: form.control,
    name: "mediaPartnerIds",
  })
  const partners = usePartnerOptions()
  const [search, setSearch] = useState("")
  const options = (partners.data ?? []).filter((partner) =>
    `${partner.businessName} ${partner.fullName} ${partner.email}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  )

  function togglePartner(id: string, checked: boolean) {
    const next = checked
      ? [...new Set([...selectedIds, id])]
      : selectedIds.filter((selectedId) => selectedId !== id)
    form.setValue("mediaPartnerIds", next, {
      shouldDirty: true,
      shouldValidate: true,
    })
  }

  const selectedLabel = selectedIds.length
    ? `${selectedIds.length} media partner${selectedIds.length === 1 ? "" : "s"} selected`
    : "Select media partners"

  return (
    <FormField
      label="Select media partners"
      error={form.formState.errors.mediaPartnerIds?.message}
    >
      {(id) => (
        <GroupedSelect id={id} valueLabel={selectedLabel} disabled={disabled}>
          <GroupedSelectSearch
            placeholder="Search media partners"
            value={search}
            onValueChange={setSearch}
          />
          <GroupedSelectList>
            {partners.isPending ? (
              <Loading label="Loading media partners…" />
            ) : partners.isError ? (
              <GroupedSelectError onRetry={() => void partners.refetch()}>
                Unable to load media partners.
              </GroupedSelectError>
            ) : options.length === 0 ? (
              <p className="p-2 text-sm text-muted-foreground">
                No media partners found.
              </p>
            ) : (
              options.map((partner) => (
                <GroupedSelectOption
                  key={partner._id}
                  label={
                    partner.businessName || partner.fullName || partner.email
                  }
                  checked={selectedIds.includes(partner._id)}
                  onCheckedChange={(checked) =>
                    togglePartner(partner._id, checked)
                  }
                />
              ))
            )}
          </GroupedSelectList>
        </GroupedSelect>
      )}
    </FormField>
  )
}
