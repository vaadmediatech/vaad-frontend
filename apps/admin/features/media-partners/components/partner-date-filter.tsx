"use client"

import { DateRangeFilter } from "@vaad/ui/components/date-range-filter"

import { usePartnerFilters } from "../hooks/use-partner-filters"

export function PartnerDateFilter() {
  const { values, setValues } = usePartnerFilters()
  return (
    <DateRangeFilter
      value={{
        range: values.partnerRange ?? "all",
        from: values.partnerFrom ?? "",
        to: values.partnerTo ?? "",
      }}
      onChange={(date) =>
        void setValues({
          partnerRange: date.range === "all" ? null : date.range,
          partnerFrom: date.from || null,
          partnerTo: date.to || null,
          partnerPage: 1,
        })
      }
    />
  )
}
