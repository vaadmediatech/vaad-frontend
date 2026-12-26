"use client"

import { DateRangeFilter } from "@vaad/ui/components/date-range-filter"

import { useSubscriptionFilters } from "../hooks/use-subscription-filters"

export function SubscriptionDateFilter() {
  const { values, setValues } = useSubscriptionFilters()

  return (
    <DateRangeFilter
      value={{
        range: values.subscriptionRange ?? "all",
        from: values.subscriptionFrom ?? "",
        to: values.subscriptionTo ?? "",
      }}
      onChange={(date) =>
        void setValues({
          subscriptionRange: date.range === "all" ? null : date.range,
          subscriptionFrom: date.from || null,
          subscriptionTo: date.to || null,
          subscriptionPage: 1,
        })
      }
    />
  )
}
