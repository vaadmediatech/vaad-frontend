import { buttonVariants } from "@vaad/ui/components/button"
import { Logo } from "@vaad/ui/components/logo"
import type { Route } from "next"
import Image from "next/image"
import Link from "next/link"

import { authIcons } from "../assets/icons"

export function ResetLinkExpired({
  requestLinkHref,
  loginHref,
  missingToken = false,
}: {
  requestLinkHref: Route
  loginHref: Route
  missingToken?: boolean
}) {
  return (
    <div className="w-full max-w-md text-center">
      <Logo className="mx-auto mb-8" />
      <Image
        src={authIcons.errorLink}
        alt=""
        width={96}
        height={96}
        className="mx-auto mb-6"
      />
      <h1 className="text-body-lg font-semibold">
        {missingToken
          ? "This reset link is invalid"
          : "This reset link is no longer valid"}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Password reset links only work once for a limited time, and this one is
        no longer valid. Request a new link and we’ll send it straight to your
        inbox.
      </p>
      <Link
        href={requestLinkHref}
        className={buttonVariants({ className: "mt-8 h-12 w-full" })}
      >
        Send me a new link
      </Link>
      <Link
        href={loginHref}
        className="mt-4 inline-block text-sm text-primary hover:underline"
      >
        Back to Login
      </Link>
    </div>
  )
}
