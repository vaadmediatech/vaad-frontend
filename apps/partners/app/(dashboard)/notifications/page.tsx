"use client"

import { DashboardPageHeader } from "@vaad/ui/components/dashboard"

import { usePartnerNavigation } from "@/features/dashboard/hooks/use-partner-navigation"
import { RegistrationNotification } from "@/features/registration/components/registration-notification"

export default function Page() {
  const { registrationHref, preview } = usePartnerNavigation()
  return (
    <>
      <DashboardPageHeader title="Notifications" />
      <div>
        <RegistrationNotification href={registrationHref} preview={preview} />
      </div>
    </>
  )
}
