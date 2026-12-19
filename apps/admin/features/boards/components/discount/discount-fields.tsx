"use client"

import { Checkbox } from "@vaad/ui/components/checkbox"
import { DateRangePicker } from "@vaad/ui/components/date-range-picker"
import { FieldError, FieldLabel } from "@vaad/ui/components/field"
import {
  FormField,
  NumberField,
  SelectField,
} from "@vaad/ui/components/form-field"
import { Input } from "@vaad/ui/components/input"
import { Controller, useFormContext } from "react-hook-form"

import { useBoardAssets } from "@/features/boards/hooks/queries/use-board-options"
import type { CreateDiscountValues } from "@/features/boards/schemas/create-discount"

export function DiscountFields({ showTargets }: { showTargets: boolean }) {
  const {
    control,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<CreateDiscountValues>()
  const assets = useBoardAssets()
  const all = watch("appliesToAllBoards")
  const targets = watch("targets")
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
        render={({ field }) => (
          <NumberField
            label={showTargets ? "Discount value" : "Discount Value"}
            value={field.value}
            onChange={field.onChange}
            error={errors.value?.message}
            prefix={type === "PERCENTAGE" ? "%" : "₦"}
          />
        )}
      />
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
      {showTargets && (
        <>
          <Controller
            control={control}
            name="appliesToAllBoards"
            render={({ field }) => (
              <div className="flex items-center gap-2">
                <Checkbox
                  id="discount-all-boards"
                  checked={field.value}
                  onCheckedChange={(checked) => {
                    field.onChange(checked)
                    if (checked) setValue("targets", [])
                  }}
                />
                <FieldLabel htmlFor="discount-all-boards">
                  Applies to all boards
                </FieldLabel>
              </div>
            )}
          />
          {!all && (
            <div className="space-y-3 md:col-span-2">
              <p className="text-sm font-medium">Select board types</p>
              {Object.entries(assets.data?.mediaAndProductsTypes ?? {}).map(
                ([mediaType, products]) => (
                  <div key={mediaType} className="space-y-2">
                    <p className="text-sm text-muted-foreground">{mediaType}</p>
                    <div className="flex flex-wrap gap-3">
                      {products.map((productType) => {
                        const selected = targets.some(
                          (target) =>
                            target.mediaType === mediaType &&
                            target.productType === productType
                        )
                        return (
                          <label
                            key={productType}
                            className="flex items-center gap-2 text-sm"
                          >
                            <Checkbox
                              checked={selected}
                              onCheckedChange={(checked) =>
                                setValue(
                                  "targets",
                                  checked
                                    ? [...targets, { mediaType, productType }]
                                    : targets.filter(
                                        (target) =>
                                          target.mediaType !== mediaType ||
                                          target.productType !== productType
                                      )
                                )
                              }
                            />
                            {productType}
                          </label>
                        )
                      })}
                    </div>
                  </div>
                )
              )}
              {assets.isError && (
                <FieldError>Board options could not be loaded.</FieldError>
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}
