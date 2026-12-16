"use client"

import { Button, buttonVariants } from "@vaad/ui/components/button"
import { Loading } from "@vaad/ui/components/loading"
import { Logo } from "@vaad/ui/components/logo"
import { CheckIcon } from "lucide-react"
import type { Route } from "next"
import Link from "next/link"

import type { SignUpConfig } from "../api/sign-up"
import { useAuthDestination } from "../hooks/use-auth-destination"
import { useEmailVerification } from "../hooks/use-email-verification"
import { useVerificationRedirect } from "../hooks/use-verification-redirect"
import { SignInFailure } from "../lib/sign-in-error"
import { ResendVerificationForm } from "./resend-verification-form"

export type EmailVerificationProps = {
  config: SignUpConfig
  redirectTo: Route
  loginHref: Route
}

export function EmailVerification({
  config,
  redirectTo,
  loginHref,
}: EmailVerificationProps) {
  const { destination, authHref } = useAuthDestination(redirectTo)
  const verification = useEmailVerification(destination)
  const opening = useVerificationRedirect(verification.isSuccess, destination)
  const rejected =
    verification.invalidToken ||
    (verification.error instanceof SignInFailure &&
      verification.error.code === "invalid_link")
  const unavailable =
    verification.error instanceof SignInFailure &&
    verification.error.code === "account_unavailable"
  return (
    <div className="w-full max-w-md text-center">
      <Logo className="mx-auto mb-12" />
      <div
        className="flex min-h-40 flex-col items-center justify-center gap-4"
        role="status"
        aria-live="polite"
      >
        {verification.isSuccess ? (
          <>
            <CheckIcon
              className="size-10 text-primary motion-safe:animate-in motion-safe:duration-200 motion-safe:zoom-in-95 motion-safe:fade-in"
              aria-hidden="true"
            />
            {opening ? (
              <Loading variant="shimmer" label="Opening your dashboard…" />
            ) : (
              <h1 className="text-heading-3 font-semibold">Email verified</h1>
            )}
          </>
        ) : rejected ? (
          <>
            <h1 className="text-heading-3 font-semibold">
              Request a new verification link
            </h1>
            <p className="text-sm text-muted-foreground">
              This link is missing, invalid, already used or expired.
            </p>
          </>
        ) : verification.isError ? (
          <>
            <h1 className="text-heading-3 font-semibold">
              {unavailable
                ? "Account unavailable"
                : "We couldn’t finish verification"}
            </h1>
            <p className="text-sm text-muted-foreground">
              {unavailable
                ? "Contact VAAD support for help accessing this account."
                : "There was a problem completing the request. You can try again."}
            </p>
            {!unavailable && (
              <Button onClick={() => void verification.refetch()}>
                Try again
              </Button>
            )}
          </>
        ) : (
          <Loading variant="shimmer" label="Verifying your email…" />
        )}
      </div>
      {rejected && <ResendVerificationForm config={config} />}
      {(rejected || verification.isError) && (
        <Link
          className={buttonVariants({ variant: "link", className: "mt-6" })}
          href={authHref(loginHref)}
        >
          Back to login
        </Link>
      )}
    </div>
  )
}
