"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@vaad/ui/components/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@vaad/ui/components/field"
import { Input } from "@vaad/ui/components/input"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { PasswordInput } from "@vaad/ui/components/password-input"
import { ArrowRightIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useId } from "react"
import { Controller, useForm } from "react-hook-form"

import { authIcons } from "../assets/icons"
import { useLogin } from "../hooks/use-login"
import { type LoginCredentials, loginSchema } from "../schemas/login"
import type { LoginFormProps } from "../types/login"

export function LoginForm({
  redirectTo,
  forgotPasswordHref,
  signUpHref,
  onGoogleSignIn,
}: LoginFormProps) {
  const id = useId()
  const login = useLogin(redirectTo)
  const form = useForm<LoginCredentials>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  })

  return (
    <div className="w-full max-w-md">
      <header className="mb-10 text-center">
        <h1 className="text-heading-3 font-semibold tracking-tight">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Helping brands reach audiences in powerful locations.
        </p>
      </header>
      <form
        noValidate
        onSubmit={form.handleSubmit((values) => login.mutate(values))}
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
            href={forgotPasswordHref}
            className="mt-4 inline-block text-sm text-muted-foreground underline-offset-4 hover:underline"
          >
            Forgot Password?
          </Link>
        )}
        <LoadingButton
          type="submit"
          pending={login.isPending}
          loadingText="Logging in…"
          className="mt-8 h-12 w-full"
        >
          Login
        </LoadingButton>
      </form>
      {onGoogleSignIn && (
        <div className="mt-10">
          <div className="mb-10 flex items-center gap-4 text-sm text-muted-foreground before:h-px before:flex-1 before:bg-border/40 after:h-px after:flex-1 after:bg-border/40">
            Or
          </div>
          <Button
            type="button"
            variant="outline"
            className="h-12 w-full justify-start"
            disabled={login.isPending}
            onClick={() => void onGoogleSignIn()}
          >
            <Image src={authIcons.google} alt="" width={20} height={20} />
            Continue with Google
            <ArrowRightIcon className="ml-auto" aria-hidden="true" />
          </Button>
        </div>
      )}
      {signUpHref && (
        <p className="mt-8 text-center text-sm">
          Don&apos;t have an account?{" "}
          <Link
            href={signUpHref}
            className="font-medium text-primary hover:underline"
          >
            Sign up
          </Link>
        </p>
      )}
    </div>
  )
}
