import { SessionGate } from "@vaad/auth/client"
import { redirect } from "next/navigation"

import { env } from "@/env"
import { Registration } from "@/features/registration/components/registration"
import { submittedPreview } from "@/features/registration/components/registration-preview"
import { RegistrationSubmitted } from "@/features/registration/components/registration-submitted"

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string | string[] }>
}) {
  const preview = env.NODE_ENV === "development" && (await searchParams).preview
  if (preview === "dashboard")
    redirect("/account-registration?preview=registration")
  return (
    <SessionGate
      audience="media-partners"
      loginHref="/auth/login"
      renewHref="/auth/renew"
    >
      {preview === "submitted" ? (
        <RegistrationSubmitted preview registration={submittedPreview} />
      ) : (
        <Registration
          preview={preview === "registration"}
          variant="onboarding"
        />
      )}
    </SessionGate>
  )
}
