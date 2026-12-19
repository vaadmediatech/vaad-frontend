"use client"

import { AmountInput } from "@vaad/ui/components/amount-input"
import { DateRangePicker } from "@vaad/ui/components/date-range-picker"
import {
  FormField,
  NumberField,
  SelectField,
} from "@vaad/ui/components/form-field"
import { Input } from "@vaad/ui/components/input"
import { Controller, useFormContext } from "react-hook-form"

import type { CreateDiscountValues } from "@/features/boards/schemas/create-discount"

import { DiscountBoardSelector } from "./discount-board-selector"

export function DiscountFields({ showTargets }: { showTargets: boolean }) {
  const {
    control,
    watch,
    formState: { errors },
  } = useFormContext<CreateDiscountValues>()
  const type = watch("type")
  return (
    <div
      className={
        showTargets ? "grid gap-5 md:grid-cols-2" : "flex flex-col gap-5"
      }
    >
      <Controller
        control={control}
        name="name"
        render={({ field }) => (
          <FormField
            label={showTargets ? "Discount name" : "Discount Name"}
            error={errors.name?.message}
          >
            {(id) => <Input id={id} {...field} placeholder="Discount name" />}
          </FormField>
        )}
      />
      <Controller
        control={control}
        name="duration"
        render={({ field }) => (
          <FormField
            label={showTargets ? "Discount duration" : "Discount Duration"}
            error={errors.duration?.message}
          >
            {(id) => (
              <DateRangePicker
                id={id}
                placeholder={
                  showTargets ? "Pick a date range" : "MM/DD/YYYY → MM/DD/YYYY"
                }
                iconPosition={showTargets ? "start" : "end"}
                value={
                  field.value.from
                    ? { from: field.value.from, to: field.value.to }
                    : undefined
                }
                onValueChange={(range) => field.onChange(range ?? {})}
              />
            )}
          </FormField>
        )}
      />
      <Controller
        control={control}
        name="type"
        render={({ field }) => (
          <SelectField
            label={showTargets ? "Discount type" : "Discount Type"}
            value={field.value}
            onChange={field.onChange}
            options={[
              { value: "PERCENTAGE", label: "Percentage" },
              { value: "FIXED", label: "Fixed amount" },
            ]}
          />
        )}
      />
      <Controller
        control={control}
        name="value"
        render={({ field }) =>
          type === "FIXED" ? (
            <FormField
              label={showTargets ? "Discount value" : "Discount Value"}
              error={errors.value?.message}
            >
              {(id) => (
                <AmountInput
                  id={id}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  prefix="₦"
                  invalid={!!errors.value}
                />
              )}
            </FormField>
          ) : (
            <NumberField
              label={showTargets ? "Discount value" : "Discount Value"}
              value={field.value}
              onChange={field.onChange}
              error={errors.value?.message}
              prefix="%"
            />
          )
        }
      />
      {showTargets && <DiscountBoardSelector />}
      {showTargets && (
        <Controller
          control={control}
          name="status"
          render={({ field }) => (
            <SelectField
              label="Discount status"
              value={field.value}
              onChange={field.onChange}
              options={[
                { value: "ACTIVE", label: "Active" },
                { value: "INACTIVE", label: "Inactive" },
              ]}
            />
          )}
        />
      )}
    </div>
  )
}
