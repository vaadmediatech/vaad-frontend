"use client"

import { FormField, SelectField } from "@vaad/ui/components/form-field"
import { Input } from "@vaad/ui/components/input"
import { SearchableSelect } from "@vaad/ui/components/searchable-select"
import { Textarea } from "@vaad/ui/components/textarea"
import { useCallback } from "react"
import { Controller, type UseFormReturn, useWatch } from "react-hook-form"

import { campaignObjectives, industries } from "../constants/form-options"
import type { CheckoutForm } from "../schemas/checkout"
import { toSelectOptions } from "../utils/select-options"
import { CheckoutArtwork } from "./artwork"

export function CheckoutBrandFields({
  form,
  onBlockedChange,
}: {
  form: UseFormReturn<CheckoutForm>
  onBlockedChange: (blocked: boolean) => void
}) {
  const {
    control,
    register,
    setValue,
    formState: { errors },
  } = form
  const urls = useWatch({ control, name: "documents" })
  const setUrls = useCallback(
    (documents: string[]) => {
      setValue("documents", documents, { shouldDirty: true })
    },
    [setValue]
  )

  return (
    <>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Tell us about your brand</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <FormField label="Brand name" error={errors.brandName?.message}>
            {(id) => (
              <Input
                id={id}
                placeholder="What is your business name?"
                {...register("brandName")}
              />
            )}
          </FormField>
          <FormField label="Location" error={errors.location?.message}>
            {(id) => (
              <Input
                id={id}
                placeholder="Enter your business location"
                {...register("location")}
              />
            )}
          </FormField>
          <Controller
            control={control}
            name="industry"
            render={({ field }) => (
              <FormField label="Industry" error={errors.industry?.message}>
                {(id) => (
                  <SearchableSelect
                    id={id}
                    value={field.value}
                    onChange={field.onChange}
                    options={toSelectOptions(industries)}
                    placeholder="Select industry"
                  />
                )}
              </FormField>
            )}
          />
          <Controller
            control={control}
            name="campaignObjective"
            render={({ field }) => (
              <SelectField
                label="Campaign objective"
                value={field.value}
                onChange={field.onChange}
                options={toSelectOptions(campaignObjectives)}
                error={errors.campaignObjective?.message}
              />
            )}
          />
        </div>
      </section>

      <CheckoutArtwork
        urls={urls}
        onChange={setUrls}
        onBlockedChange={onBlockedChange}
      />
      {errors.documents && (
        <p role="alert" className="text-sm text-destructive">
          Enter valid HTTPS artwork URLs.
        </p>
      )}
      <FormField label="Additional information (optional)">
        {(id) => (
          <Textarea
            id={id}
            placeholder="Tell us anything else we should know…"
            {...register("additionalInfo")}
          />
        )}
      </FormField>
    </>
  )
}
