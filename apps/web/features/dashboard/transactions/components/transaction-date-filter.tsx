"use client"

import { DateRangeFilter } from "@vaad/ui/components/date-range-filter"
import { parseAsInteger, useQueryStates } from "nuqs"

import { useTransactionFilters } from "../hooks/use-transaction-filters"

export function TransactionDateFilter() {
  const [{ transactionFrom, transactionTo }, setValues] =
    useTransactionFilters()
  const [, setPage] = useQueryStates(
    { transactionPage: parseAsInteger.withDefault(1) },
    { history: "replace", shallow: true }
  )

  return (
    <DateRangeFilter
      customOnly
      value={{
        range: transactionFrom || transactionTo ? "custom" : "all",
        from: transactionFrom ?? "",
        to: transactionTo ?? "",
      }}
      onChange={(date) => {
        void setValues({
          transactionFrom: date.from || null,
          transactionTo: date.to || null,
        })
        void setPage({ transactionPage: 1 })
      }}
    />
  )
}
