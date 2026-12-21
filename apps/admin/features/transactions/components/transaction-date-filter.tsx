"use client"

import { DateRangeFilter } from "@vaad/ui/components/date-range-filter"

import { useTransactionFilters } from "../hooks/use-transaction-filters"

export function TransactionDateFilter() {
  const { values, setValues } = useTransactionFilters()
  return (
    <DateRangeFilter
      value={{
        range: values.transactionRange ?? "all",
        from: values.transactionFrom ?? "",
        to: values.transactionTo ?? "",
      }}
      onChange={(date) =>
        void setValues({
          transactionRange: date.range === "all" ? null : date.range,
          transactionFrom: date.from || null,
          transactionTo: date.to || null,
          transactionPage: 1,
        })
      }
    />
  )
}
