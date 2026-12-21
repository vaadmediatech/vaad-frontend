"use client"

import { DateRangeFilter } from "@vaad/ui/components/date-range-filter"

import { useCustomerFilters } from "../hooks/use-customer-filters"

export function CustomerDateFilter() {
  const { values, setValues } = useCustomerFilters()
  return (
    <DateRangeFilter
      value={{
        range: values.customerRange ?? "all",
        from: values.customerFrom ?? "",
        to: values.customerTo ?? "",
      }}
      onChange={(date) =>
        void setValues({
          customerRange: date.range === "all" ? null : date.range,
          customerFrom: date.from || null,
          customerTo: date.to || null,
          customerPage: 1,
        })
      }
    />
  )
}
