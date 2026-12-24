"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@vaad/ui/components/field"
import { Input } from "@vaad/ui/components/input"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { PasswordInput } from "@vaad/ui/components/password-input"
import { cn } from "@vaad/ui/lib/utils"
import Link from "next/link"
import { useId, useState } from "react"
import { Controller, useForm } from "react-hook-form"

import { useAuthDestination } from "../hooks/use-auth-destination"
import { useLogin } from "../hooks/use-login"
import { SignInFailure } from "../lib/sign-in-error"
import { type LoginCredentials, loginSchema } from "../schemas/login"
import type { LoginFormProps } from "../types/login"
import { GoogleSignIn } from "./google-sign-in"
import { ResendVerificationForm } from "./resend-verification-form"

export function LoginForm({
  redirectTo,
  compact = false,
  forgotPasswordHref,
  signUpHref,
  onGoogleSignIn,
  verificationConfig,
}: LoginFormProps) {
  const { authHref } = useAuthDestination(redirectTo)
  const id = useId()
  const login = useLogin(redirectTo)
  const [verificationEmail, setVerificationEmail] = useState<string | null>(
    null
  )
  const form = useForm<LoginCredentials>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  })

  if (verificationConfig && verificationEmail)
    return (
      <div className="w-full max-w-md">
        <h1 className="text-heading-3 font-semibold">Verify your email</h1>
        <ResendVerificationForm
          config={verificationConfig}
          email={verificationEmail}
          onBack={() => setVerificationEmail(null)}
        />
      </div>
    )

  return (
    <div className="w-full max-w-md">
      <header className={cn("mb-10 text-center", compact && "mb-6 lg:mb-10")}>
        <h1 className="text-heading-3 font-semibold tracking-tight">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Helping brands reach audiences in powerful locations.
        </p>
      </header>
      <form
        noValidate
        onSubmit={form.handleSubmit((values) =>
          login.mutate(values, {
            onError: (error) => {
              if (
                verificationConfig &&
                error instanceof SignInFailure &&
                error.code === "verification_required"
              )
                setVerificationEmail(values.email)
            },
          })
        )}
      >
        <FieldGroup>
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${id}-email`} tone="muted">
                  Email address
                </FieldLabel>
                <Input
                  {...field}
                  id={`${id}-email`}
                  type="email"
                  placeholder="Email address"
                  autoComplete="username"
                  className="h-12"
                  disabled={login.isPending}
                  aria-invalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.invalid ? `${id}-email-error` : undefined
                  }
                />
                {fieldState.invalid && (
                  <FieldError
                    id={`${id}-email-error`}
                    errors={[fieldState.error]}
                  />
                )}
              </Field>
            )}
          />
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${id}-password`} tone="muted">
                  Password
                </FieldLabel>
                <PasswordInput
                  {...field}
                  id={`${id}-password`}
                  placeholder="Password"
                  autoComplete="current-password"
                  className="h-12"
                  disabled={login.isPending}
                  aria-invalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.invalid ? `${id}-password-error` : undefined
                  }
                />
                {fieldState.invalid && (
                  <FieldError
                    id={`${id}-password-error`}
                    errors={[fieldState.error]}
                  />
                )}
              </Field>
            )}
          />
        </FieldGroup>
        {forgotPasswordHref && (
          <Link
            href={authHref(forgotPasswordHref)}
            className="mt-4 inline-block text-sm text-muted-foreground underline-offset-4 hover:underline"
          >
            Forgot Password?
          </Link>
        )}
        <LoadingButton
          type="submit"
          pending={login.isPending}
          loadingText="Logging in…"
          className={cn("mt-8 h-12 w-full", compact && "mt-4 lg:mt-8")}
        >
          Login
        </LoadingButton>
      </form>
      {onGoogleSignIn && (
        <GoogleSignIn
          onSignIn={onGoogleSignIn}
          pending={login.isPending}
          compact={compact}
        />
      )}
      {signUpHref && (
        <p
          className={cn("mt-8 text-center text-sm", compact && "mt-5 lg:mt-8")}
        >
          Don&apos;t have an account?{" "}
          <Link
            href={authHref(signUpHref)}
            className="font-medium text-primary hover:underline"
          >
            Sign up
          </Link>
        </p>
      )}
    </div>
  )
}
