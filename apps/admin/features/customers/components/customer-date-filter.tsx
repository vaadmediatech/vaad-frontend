"use client"

import { parseDate } from "@vaad/lib"
import { DateRangePicker } from "@vaad/ui/components/date-range-picker"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@vaad/ui/components/select"
import { format } from "date-fns"

import { useCustomerFilters } from "../hooks/use-customer-filters"

export function CustomerDateFilter() {
  const { values, setValues } = useCustomerFilters()
  const custom =
    values.customerRange === "custom" ||
    !!(values.customerFrom || values.customerTo)
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Select
        value={custom ? "custom" : (values.customerRange ?? "all")}
        onValueChange={(value) => {
          if (
            value === "all" ||
            value === "last7days" ||
            value === "last30days" ||
            value === "custom"
          )
            void setValues({
              customerRange: value === "all" ? null : value,
              customerFrom: null,
              customerTo: null,
              customerPage: 1,
            })
        }}
      >
        <SelectTrigger aria-label="Date joined">
          <SelectValue>
            {custom
              ? "Custom dates"
              : values.customerRange === "last7days"
                ? "Last 7 days"
                : values.customerRange === "last30days"
                  ? "Last 30 days"
                  : "Any date"}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Any date</SelectItem>
          <SelectItem value="last7days">Last 7 days</SelectItem>
          <SelectItem value="last30days">Last 30 days</SelectItem>
          <SelectItem value="custom">Custom dates</SelectItem>
        </SelectContent>
      </Select>
      {custom && (
        <DateRangePicker
          placeholder="Custom dates"
          value={{
            from: parseDate(values.customerFrom),
            to: parseDate(values.customerTo),
          }}
          onValueChange={(range) => {
            void setValues({
              customerFrom: range?.from
                ? format(range.from, "yyyy-MM-dd")
                : null,
              customerTo: range?.to ? format(range.to, "yyyy-MM-dd") : null,
              customerRange: "custom",
              customerPage: 1,
            })
          }}
        />
      )}
    </div>
  )
}
