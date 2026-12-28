"use client"

import { useSession } from "@vaad/auth/client"
import { ChangePasswordSkeleton } from "@vaad/ui/components/change-password-skeleton"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import { SectionError } from "@vaad/ui/components/section-error"

import { useCustomerProfile } from "../hooks/queries/use-customer-profile"
import { ChangePasswordForm } from "./change-password-form"
import { PersonalInformationForm } from "./personal-information-form"
import { PersonalInformationSkeleton } from "./personal-information-skeleton"

export function ProfileSettingsPage() {
  const { data: session } = useSession()
  const profile = useCustomerProfile(session?.user?.id ?? "")

  return (
    <div className="space-y-5">
      <DashboardPageHeader title="Settings" />
      {profile.isPending ? (
        <div
          className="space-y-4"
          aria-label="Loading profile"
          aria-busy="true"
        >
          <PersonalInformationSkeleton />
          <ChangePasswordSkeleton />
        </div>
      ) : profile.isError || !profile.data ? (
        <SectionError onRetry={() => void profile.refetch()} />
      ) : (
        <div className="space-y-4">
          <PersonalInformationForm profile={profile.data} />
          <ChangePasswordForm />
        </div>
      )}
    </div>
  )
}
