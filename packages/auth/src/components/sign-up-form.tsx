"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Checkbox } from "@vaad/ui/components/checkbox"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@vaad/ui/components/field"
import { Input } from "@vaad/ui/components/input"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import type { Route } from "next"
import Link from "next/link"
import { type ReactNode, useId, useState } from "react"
import { Controller, FormProvider, useForm } from "react-hook-form"

import type { SignUpConfig } from "../api/sign-up"
import { useAuthDestination } from "../hooks/use-auth-destination"
import { useResendVerification } from "../hooks/use-resend-verification"
import { useSignUp } from "../hooks/use-sign-up"
import { getSignUpSchema, type SignUpValues } from "../schemas/sign-up"
import { AuthFormHeader } from "./auth-form-header"
import { EmailConfirmation } from "./email-confirmation"
import { GoogleSignIn } from "./google-sign-in"
import { PasswordConfirmationFields } from "./password-confirmation-fields"

export type SignUpFormProps = {
  config: SignUpConfig
  loginHref: Route
  terms: ReactNode
  onGoogleSignIn?: () => void | Promise<void>
}

export function SignUpForm({
  config,
  loginHref,
  terms,
  onGoogleSignIn,
}: SignUpFormProps) {
  const { authHref } = useAuthDestination()
  const id = useId()
  const signUp = useSignUp(config)
  const resend = useResendVerification(config)
  const [sentEmail, setSentEmail] = useState<string>()
  const form = useForm<SignUpValues>({
    resolver: zodResolver(getSignUpSchema(config.audience)),
    defaultValues: {
      fullName: "",
      email: "",
      phoneNumber: "",
      password: "",
      confirmPassword: "",
      termsAndCondition: false,
    },
  })

  if (sentEmail)
    return (
      <EmailConfirmation
        email={sentEmail}
        purpose="verification"
        pending={resend.isPending}
        onResend={(onSuccess) =>
          resend.mutate({ email: sentEmail }, { onSuccess })
        }
      />
    )

  return (
    <div className="w-full max-w-md">
      <AuthFormHeader
        title="Get Started with VAAD"
        description="Helping brands reach audiences in powerful locations."
      />
      <FormProvider {...form}>
        <form
          noValidate
          onSubmit={form.handleSubmit((values) =>
            signUp.mutate(
              {
                fullName: values.fullName,
                email: values.email,
                phoneNumber: values.phoneNumber,
                password: values.password,
                termsAndCondition: values.termsAndCondition,
              },
              {
                onSuccess: () => {
                  setSentEmail(values.email)
                  form.reset()
                },
              }
            )
          )}
        >
          <FieldGroup>
            {(
              [
                {
                  name: "fullName",
                  label: "Full Name",
                  type: "text",
                  autoComplete: "name",
                },
                {
                  name: "email",
                  label: "Email",
                  type: "email",
                  autoComplete: "email",
                },
                {
                  name: "phoneNumber",
                  label: "Phone Number",
                  type: "tel",
                  autoComplete: "tel",
                },
              ] as const
            )
              .filter(
                ({ name }) =>
                  name !== "phoneNumber" || config.audience === "users"
              )
              .map(({ name, label, type, autoComplete }) => (
                <Controller
                  key={name}
                  name={name}
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={`${id}-${name}`} tone="muted">
                        {label}
                      </FieldLabel>
                      <Input
                        {...field}
                        id={`${id}-${name}`}
                        type={type}
                        autoComplete={autoComplete}
                        placeholder={label}
                        className="h-12"
                        disabled={signUp.isPending}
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
            <PasswordConfirmationFields
              passwordLabel="Password"
              pending={signUp.isPending}
            />
            <Controller
              name="termsAndCondition"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id={`${id}-terms`}
                      name={field.name}
                      ref={field.ref}
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      onBlur={field.onBlur}
                      disabled={signUp.isPending}
                      aria-invalid={fieldState.invalid}
                      aria-describedby={
                        fieldState.invalid ? `${id}-terms-error` : undefined
                      }
                    />
                    <FieldLabel htmlFor={`${id}-terms`} tone="muted">
                      {terms}
                    </FieldLabel>
                  </div>
                  {fieldState.invalid && (
                    <FieldError
                      id={`${id}-terms-error`}
                      errors={[fieldState.error]}
                    />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <LoadingButton
            type="submit"
            size="lg"
            className="mt-8 w-full"
            pending={signUp.isPending}
            loadingText="Creating account…"
          >
            Continue
          </LoadingButton>
        </form>
      </FormProvider>
      {onGoogleSignIn && (
        <GoogleSignIn onSignIn={onGoogleSignIn} pending={signUp.isPending} />
      )}
      <p className="mt-8 text-center text-sm">
        Already have an account?{" "}
        <Link
          href={authHref(loginHref)}
          className="font-medium text-primary hover:underline"
        >
          Log in
        </Link>
      </p>
    </div>
  )
}
