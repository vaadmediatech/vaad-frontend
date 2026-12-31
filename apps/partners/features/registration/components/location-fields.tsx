"use client"

import { Button } from "@vaad/ui/components/button"
import { Checkbox } from "@vaad/ui/components/checkbox"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@vaad/ui/components/dialog"
import { Field, FieldError } from "@vaad/ui/components/field"
import { Input } from "@vaad/ui/components/input"
import { Controller, useFormContext, useWatch } from "react-hook-form"

import { env } from "@/env"

import {
  locationSchema,
  type RegistrationFormValues,
} from "../schemas/registration"
import type { PartnerLocation } from "../types"

const locationLabels: Record<PartnerLocation, string> = {
  LAGOS: "Lagos",
  ABUJA: "Abuja",
  KANO: "Kano",
  PORT_HARCOURT: "Port Harcourt",
  ONITSHA: "Onitsha",
  ABA: "Aba",
  OTHER: "Other location",
}

export type LocationFieldsProps = {
  disabled?: boolean
  variant: "dashboard" | "onboarding"
}

export function LocationFields({
  variant,
  disabled = false,
}: LocationFieldsProps) {
  const { control } = useFormContext<RegistrationFormValues>()
  const selected = useWatch({ control, name: "locations" })
  const hasOther = selected.includes("OTHER")

  return (
    <div className="space-y-2 pt-2">
      <Controller
        control={control}
        name="locations"
        render={({ field, fieldState }) => (
          <div className="grid gap-4" aria-invalid={!!fieldState.error}>
            {locationSchema.options.map((location) => {
              const checked = field.value.includes(location)
              return (
                <label
                  key={location}
                  className="flex w-fit cursor-pointer items-center gap-3 text-base"
                >
                  <Checkbox
                    className="size-4.5"
                    checked={checked}
                    disabled={disabled}
                    onCheckedChange={(next) => {
                      const locations = next
                        ? [...field.value, location]
                        : field.value.filter((value) => value !== location)
                      field.onChange(locations)
                    }}
                  />
                  {locationLabels[location]}
                </label>
              )
            })}
          </div>
        )}
      />
      {hasOther && (
        <Controller
          control={control}
          name="otherLocation"
          render={({ field, fieldState }) => (
            <Field>
              <Input
                controlSize="lg"
                {...field}
                value={field.value}
                aria-label="Enter city or location"
                placeholder="Enter city or location"
                maxLength={100}
                aria-invalid={!!fieldState.error}
                disabled={disabled}
              />
              {fieldState.error && (
                <FieldError>{fieldState.error.message}</FieldError>
              )}
            </Field>
          )}
        />
      )}
      <p className="pt-10 text-sm text-grey-400">
        Do you agree to{" "}
        <a
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
          href={
            new URL("/legal/terms-and-conditions", env.NEXT_PUBLIC_WEB_URL).href
          }
        >
          VAAD Media’s Terms and Conditions
        </a>{" "}
        and{" "}
        {variant === "dashboard" ? (
          <Dialog>
            <DialogTrigger
              render={<Button variant="link" type="button" size="inline" />}
            >
              Media Partner Policy
            </DialogTrigger>
            <DialogContent size="large-scrollable">
              <div className="border-b border-muted pb-4">
                <DialogTitle>VAAD+ MEDIA OWNERS / VENDOR AGREEMENT</DialogTitle>
              </div>
              <iframe
                title="Media Partner Policy"
                className="h-[65dvh] w-full"
                src={
                  new URL("/partner-agreement", env.NEXT_PUBLIC_WEB_URL).href
                }
              />
            </DialogContent>
          </Dialog>
        ) : (
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
            href={
              new URL("/legal/media-partner-policy", env.NEXT_PUBLIC_WEB_URL)
                .href
            }
          >
            Media Partner Policy
          </a>
        )}
        ? By submitting, you confirm that you have read and understood the terms
        governing your registration and participation as a VAAD Media Partner.
      </p>
    </div>
  )
}
