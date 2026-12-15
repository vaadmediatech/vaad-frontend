"use client"

import { Field, FieldError, FieldLabel } from "@vaad/ui/components/field"
import { PasswordInput } from "@vaad/ui/components/password-input"
import { useId } from "react"
import { Controller, useFormContext } from "react-hook-form"

import type { PasswordConfirmation } from "../schemas/password"

export type PasswordConfirmationFieldsProps = {
  pending: boolean
  passwordLabel?: string
}

export function PasswordConfirmationFields({
  pending,
  passwordLabel = "New Password",
}: PasswordConfirmationFieldsProps) {
  const id = useId()
  const { control } = useFormContext<PasswordConfirmation>()
  return (
    <>
      {(
        [
          { name: "password", label: passwordLabel },
          { name: "confirmPassword", label: "Confirm Password" },
        ] as const
      ).map(({ name, label }) => (
        <Controller
          key={name}
          name={name}
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${id}-${name}`} tone="muted">
                {label}
              </FieldLabel>
              <PasswordInput
                {...field}
                id={`${id}-${name}`}
                placeholder={label}
                autoComplete="new-password"
                className="h-12"
                disabled={pending}
                aria-invalid={fieldState.invalid}
                aria-describedby={
                  fieldState.invalid ? `${id}-${name}-error` : undefined
                }
              />
              {fieldState.invalid && (
                <FieldError
                  id={`${id}-${name}-error`}
                  errors={[fieldState.error]}
                />
              )}
            </Field>
          )}
        />
      ))}
    </>
  )
}
