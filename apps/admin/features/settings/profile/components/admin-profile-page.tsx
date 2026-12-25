"use client"

import { Button } from "@vaad/ui/components/button"
import {
  DashboardPageHeader,
  DashboardSection,
  DashboardSectionContent,
} from "@vaad/ui/components/dashboard"

import { adminRoutes } from "@/constants/navigation"

import { useAdminProfile } from "../hooks/queries/use-admin-profile"
import { ChangePasswordForm } from "./change-password-form"
import { ChangePasswordSkeleton } from "./change-password-skeleton"
import { PersonalInformationForm } from "./personal-information-form"
import { PersonalInformationSkeleton } from "./personal-information-skeleton"

export function AdminProfilePage() {
  const profile = useAdminProfile()

  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title="Admin Profile"
        backHref={adminRoutes.settings}
      />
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
        <DashboardSection variant="outlined">
          <DashboardSectionContent>
            <div className="flex flex-col items-start gap-3">
              <p className="text-sm text-destructive">
                We couldn’t load your profile. Please try again.
              </p>
              <Button variant="outline" onClick={() => void profile.refetch()}>
                Retry
              </Button>
            </div>
          </DashboardSectionContent>
        </DashboardSection>
      ) : (
        <div className="space-y-4">
          <PersonalInformationForm profile={profile.data} />
          <ChangePasswordForm />
        </div>
      )}
    </div>
  )
}
