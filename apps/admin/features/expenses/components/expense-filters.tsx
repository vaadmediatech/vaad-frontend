"use client"

import { Button } from "@vaad/ui/components/button"
import { DateRangeFilter } from "@vaad/ui/components/date-range-filter"
import { FormField, SelectField } from "@vaad/ui/components/form-field"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@vaad/ui/components/popover"
import { ChevronDownIcon, ListFilterIcon } from "lucide-react"
import { useState } from "react"

import { expenseMethods } from "../constants/payment-methods"
import { useExpensePartners } from "../hooks/queries/use-expense-partners"
import { useExpenseFilters } from "../hooks/use-expense-filters"
import type { ExpensePaymentMethod } from "../types"

export function ExpenseFilters() {
  const [open, setOpen] = useState(false)
  const { values, setValues } = useExpenseFilters()
  const partners = useExpensePartners()
  const active = !!(
    values.expenseMethod ||
    values.expensePartner ||
    (values.expenseRange && values.expenseRange !== "all") ||
    values.expenseFrom ||
    values.expenseTo
  )
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<Button variant="outline" />}>
        <ListFilterIcon /> Filter <ChevronDownIcon />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 max-w-[calc(100vw-2rem)]">
        <SelectField
          label="Payment method"
          value={values.expenseMethod ?? "all"}
          options={[{ value: "all", label: "All methods" }, ...expenseMethods]}
          onChange={(value) =>
            void setValues({
              expenseMethod:
                value === "all" ? null : (value as ExpensePaymentMethod),
              expensePage: 1,
            })
          }
        />
        <SelectField
          label="Media partner"
          value={values.expensePartner ?? "all"}
          options={[
            { value: "all", label: "All partners" },
            ...(partners.data ?? []).map((partner) => ({
              value: partner._id,
              label: partner.businessName || partner.fullName || partner.email,
            })),
          ]}
          onChange={(value) =>
            void setValues({
              expensePartner: value === "all" ? null : value,
              expensePage: 1,
            })
          }
        />
        {partners.isError && (
          <Button variant="link" onClick={() => void partners.refetch()}>
            Retry loading partners
          </Button>
        )}
        <FormField label="Date range">
          {(id) => (
            <DateRangeFilter
              id={id}
              className="w-full justify-start"
              value={{
                range: values.expenseRange ?? "all",
                from: values.expenseFrom ?? "",
                to: values.expenseTo ?? "",
              }}
              onChange={(date) =>
                void setValues({
                  expenseRange: date.range === "all" ? null : date.range,
                  expenseFrom: date.from || null,
                  expenseTo: date.to || null,
                  expensePage: 1,
                })
              }
            />
          )}
        </FormField>
        {active && (
          <Button
            variant="ghost"
            onClick={() =>
              void setValues({
                expenseMethod: null,
                expensePartner: null,
                expenseRange: null,
                expenseFrom: null,
                expenseTo: null,
                expensePage: 1,
              })
            }
          >
            Clear filters
          </Button>
        )}
      </PopoverContent>
    </Popover>
  )
}
