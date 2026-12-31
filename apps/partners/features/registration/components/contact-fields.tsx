"use client"

import { FormField, TextField } from "@vaad/ui/components/form-field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@vaad/ui/components/input-group"
import { type Control, Controller, useFormContext } from "react-hook-form"

import type { RegistrationFormValues } from "../schemas/registration"

const contactFields = [
  { name: "fullName", label: "Full Name", placeholder: "Enter your full name" },
  {
    name: "designation",
    label: "Designation",
    placeholder: "Enter designation",
  },
  {
    name: "phoneNumber",
    label: "Mobile Phone Number",
    placeholder: "Enter phone number",
    type: "tel",
  },
  {
    name: "email",
    label: "Active Email Address",
    placeholder: "Enter email address",
    type: "email",
  },
] as const

export type ContactFieldsProps = {
  disabled?: boolean
  variant: "dashboard" | "onboarding"
}

export function ContactFields({
  variant,
  disabled = false,
}: ContactFieldsProps) {
  const dashboard = variant === "dashboard"
  const { control } = useFormContext<RegistrationFormValues>()

  return (
    <div
      className={
        dashboard
          ? "grid gap-10"
          : "grid gap-y-8 lg:grid-cols-2 lg:[&>section]:pr-10"
      }
    >
      <ContactGroup
        dashboard={dashboard}
        title="Primary Contact Person"
        prefix="primaryContact"
        control={control}
        disabled={disabled}
      />
      <div
        className={
          dashboard ? undefined : "lg:border-l lg:border-grey-50 lg:pl-10"
        }
      >
        <ContactGroup
          dashboard={dashboard}
          title="Secondary Contact Person"
          prefix="secondaryContact"
          control={control}
          disabled={disabled}
        />
      </div>
    </div>
  )
}

function ContactGroup({
  dashboard,
  title,
  prefix,
  control,
  disabled,
}: {
  dashboard: boolean
  title: string
  prefix: "primaryContact" | "secondaryContact"
  control: Control<RegistrationFormValues>
  disabled: boolean
}) {
  return (
    <section
      className={
        dashboard ? "grid gap-x-3 gap-y-6 sm:grid-cols-2" : "space-y-6"
      }
    >
      <h2 className="font-semibold sm:col-span-2">{title}</h2>
      {contactFields.map((item) => {
        const name = `${prefix}.${item.name}` as const
        return (
          <Controller
            key={name}
            control={control}
            name={name}
            render={({ field, fieldState }) =>
              item.name === "phoneNumber" ? (
                <FormField
                  controlSize="lg"
                  label={item.label}
                  error={fieldState.error?.message}
                >
                  {(id) => (
                    <InputGroup size="lg">
                      <InputGroupAddon title="Nigeria (+234)">
                        🇳🇬
                      </InputGroupAddon>
                      <InputGroupInput
                        id={id}
                        type="tel"
                        value={displayPhoneNumber(field.value)}
                        placeholder={item.placeholder}
                        maxLength={16}
                        disabled={disabled}
                        onBlur={field.onBlur}
                        name={field.name}
                        ref={field.ref}
                        onChange={(event) =>
                          field.onChange(
                            toStoredPhoneNumber(event.target.value)
                          )
                        }
                        aria-invalid={!!fieldState.error}
                      />
                    </InputGroup>
                  )}
                </FormField>
              ) : (
                <TextField
                  controlSize="lg"
                  {...field}
                  value={field.value}
                  label={item.label}
                  placeholder={item.placeholder}
                  type={"type" in item ? item.type : "text"}
                  error={fieldState.error?.message}
                  disabled={disabled}
                />
              )
            }
          />
        )
      })}
    </section>
  )
}

function displayPhoneNumber(value: string) {
  return value.startsWith("+234") ? value.slice(4) : value
}

function toStoredPhoneNumber(value: string) {
  const digits = value.replace(/\D/g, "")
  if (!digits) return ""
  return digits.startsWith("234") ? `+${digits}` : `+234${digits}`
}
