"use client"

import { LocationSearch } from "@vaad/location/components/location-search"
import type { LocationSearchProvider } from "@vaad/location/schemas"
import { AmountInput } from "@vaad/ui/components/amount-input"
import {
  FormField,
  NumberField,
  SelectField,
} from "@vaad/ui/components/form-field"
import { SearchableSelect } from "@vaad/ui/components/searchable-select"
import { SectionError } from "@vaad/ui/components/section-error"
import { Controller, useFormContext, useWatch } from "react-hook-form"

import { useBoardAssets } from "@/features/boards/hooks/queries/use-board-options"
import type { CreateBoardValues } from "@/features/boards/schemas/create-board"
import { usePartnerOptions } from "@/features/media-partners/hooks/queries/use-partner-options"

import { DiscountPicker } from "../discount/discount-picker"
import { BoardAvailabilityField } from "./board-availability-field"
import { BoardFormLoading } from "./board-form-loading"

export function BoardDetailsStep({
  locationProvider,
  currentPartnerId,
  currentAddress,
}: {
  locationProvider: LocationSearchProvider
  currentPartnerId?: string
  currentAddress?: string
}) {
  const {
    control,
    setValue,
    getValues,
    formState: { errors },
  } = useFormContext<CreateBoardValues>()
  const assets = useBoardAssets()
  const partners = usePartnerOptions()
  const mediaType = useWatch({ control, name: "mediaType" })
  const state = useWatch({ control, name: "state" })
  if (assets.isPending || partners.isPending) return <BoardFormLoading />
  if (assets.isError || partners.isError)
    return (
      <SectionError
        onRetry={() => {
          if (assets.isError) void assets.refetch()
          if (partners.isError) void partners.refetch()
        }}
      />
    )
  const options = assets.data
  const select = (
    name:
      "mediaType" | "productType" | "landmark" | "format" | "city" | "state",
    label: string,
    items: string[],
    hint?: string
  ) => (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <FormField label={label} hint={hint} error={errors[name]?.message}>
          {(id) => (
            <SearchableSelect
              id={id}
              value={field.value ?? ""}
              options={stringOptions(items)}
              placeholder={`Select ${label.toLowerCase()}`}
              searchPlaceholder={`Search ${label.toLowerCase()}`}
              onChange={(value) => {
                field.onChange(value)
                if (
                  name === "mediaType" &&
                  !options.mediaAndProductsTypes[value]?.includes(
                    getValues("productType")
                  )
                )
                  setValue("productType", "")
                if (
                  name === "state" &&
                  !options.statesAndCites[value]?.includes(getValues("city"))
                )
                  setValue("city", "")
              }}
            />
          )}
        </FormField>
      )}
    />
  )
  return (
    <div className="grid items-start gap-5 md:grid-cols-2">
      <Controller
        control={control}
        name="partnerId"
        render={({ field }) => (
          <FormField label="Media partner" error={errors.partnerId?.message}>
            {(id) => (
              <SearchableSelect
                id={id}
                value={field.value}
                selectedOption={
                  currentPartnerId
                    ? { value: currentPartnerId, label: currentPartnerId }
                    : undefined
                }
                onChange={field.onChange}
                placeholder="Select media partner"
                searchPlaceholder="Search media partners"
                options={partners.data.map((partner) => ({
                  value: partner._id,
                  label:
                    partner.businessName || partner.fullName || partner.email,
                }))}
              />
            )}
          </FormField>
        )}
      />
      <BoardAvailabilityField />
      {select(
        "mediaType",
        "Media type",
        Object.keys(options.mediaAndProductsTypes)
      )}
      {select(
        "productType",
        "Product name",
        options.mediaAndProductsTypes[mediaType] ?? []
      )}
      <Controller
        control={control}
        name="price"
        render={({ field }) => (
          <FormField label="Price" error={errors.price?.message}>
            {(id) => (
              <AmountInput
                id={id}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                invalid={!!errors.price}
                prefix="₦"
                suffix="/month"
              />
            )}
          </FormField>
        )}
      />
      <Controller
        control={control}
        name="discountId"
        render={({ field }) => (
          <DiscountPicker
            value={field.value}
            onChange={(id) => field.onChange(id === "none" ? "" : id)}
          />
        )}
      />
      <Controller
        control={control}
        name="location"
        render={({ field }) => (
          <FormField
            label="Location"
            hint="Search for the board's address."
            error={errors.locationAddress?.message}
          >
            {(id) => (
              <LocationSearch
                id={id}
                provider={locationProvider}
                value={field.value}
                placeholder="Search address"
                initialAddress={currentAddress}
                onQueryChange={
                  currentAddress
                    ? () =>
                        setValue("locationAddress", "", { shouldDirty: true })
                    : undefined
                }
                onChange={(location) => {
                  field.onChange(location)
                  setValue("locationAddress", location?.address ?? "", {
                    shouldDirty: true,
                  })
                }}
              />
            )}
          </FormField>
        )}
      />
      {select("landmark", "Landmark", options.landmarks)}
      <Controller
        control={control}
        name="illumination"
        render={({ field }) => (
          <SelectField
            label="Illumination"
            value={field.value}
            onChange={field.onChange}
            options={stringOptions(options.illumination)}
            placeholder="Select illumination"
            hint="Select Yes if the billboard has lighting that illuminates it at night."
            error={errors.illumination?.message}
          />
        )}
      />
      {select("format", "Format", options.format)}
      {select("state", "State", Object.keys(options.statesAndCites))}
      <Controller
        control={control}
        name="city"
        render={({ field }) => (
          <FormField label="City" error={errors.city?.message}>
            {(id) => (
              <SearchableSelect
                id={id}
                value={field.value}
                onChange={field.onChange}
                options={stringOptions(options.statesAndCites[state] ?? [])}
                placeholder="Select a city"
                searchPlaceholder="Search city"
                emptyText="No cities found."
              />
            )}
          </FormField>
        )}
      />
      {(["width", "height"] as const).map((name) => (
        <Controller
          key={name}
          control={control}
          name={name}
          render={({ field }) => (
            <NumberField
              label={name === "width" ? "Width" : "Height"}
              value={field.value}
              onChange={field.onChange}
              error={errors[name]?.message}
              suffix="ft"
            />
          )}
        />
      ))}
    </div>
  )
}

const stringOptions = (values: string[]) =>
  values.map((value) => ({ value, label: value }))
