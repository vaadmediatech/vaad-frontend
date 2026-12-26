"use client"

import { useSession } from "@vaad/auth/client"
import { ChangePasswordForm } from "@vaad/auth/components/change-password-form"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import { Loading } from "@vaad/ui/components/loading"

import { PersonalInformationForm } from "./personal-information-form"

function getNameParts(name: string | null | undefined) {
  const [firstName = "", ...lastNameParts] = name?.trim().split(/\s+/) ?? []
  return { firstName, lastName: lastNameParts.join(" ") }
}

export function ProfileSettingsPage() {
  const { data: session, status } = useSession()

  if (status === "loading") return <Loading label="Loading profile settings…" />
  if (!session?.user) return null

  const { firstName, lastName } = getNameParts(session.user.name)

  return (
    <div className="space-y-4">
      <DashboardPageHeader title="Settings" />
      <PersonalInformationForm
        profile={{
          firstName,
          lastName,
          email: session.user.email ?? "",
          phoneNumber: "",
        }}
      />
      <ChangePasswordForm />
    </div>
  )
}
