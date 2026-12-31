"use client"
import { Loading } from "@vaad/ui/components/loading"
import { SectionError } from "@vaad/ui/components/section-error"

import { useRegistration } from "../hooks/queries/use-registration"
import { previewRegistration } from "./registration-preview"
import { RegistrationSubmitted } from "./registration-submitted"
import { RegistrationWizard } from "./registration-wizard"

export type RegistrationProps = {
  variant: "onboarding" | "dashboard"
  preview: boolean
}

export function Registration({ variant, preview }: RegistrationProps) {
  if (preview)
    return (
      <RegistrationWizard
        registration={previewRegistration}
        variant={variant}
        preview
      />
    )
  return <LiveRegistration variant={variant} />
}

function LiveRegistration({ variant }: Pick<RegistrationProps, "variant">) {
  const registration = useRegistration()

  if (registration.isPending && !registration.data)
    return (
      <Loading
        variant="shimmer"
        label="Loading registration…"
        className="min-h-screen"
      />
    )
  if (!registration.data && registration.isError)
    return (
      <div className="mx-auto max-w-4xl px-4 py-12">
        <SectionError onRetry={() => void registration.refetch()} />
      </div>
    )
  if (!registration.data)
    return <Loading label="Loading registration…" className="min-h-screen" />
  if (
    !registration.data.canEdit ||
    registration.data.verificationStatus === "PENDING" ||
    registration.data.verificationStatus === "APPROVED"
  )
    return <RegistrationSubmitted registration={registration.data} />

  return (
    <RegistrationWizard
      key={registration.data.partnerId}
      registration={registration.data}
      variant={variant}
      preview={false}
    />
  )
}
