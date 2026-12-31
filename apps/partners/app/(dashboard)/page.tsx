import { DashboardPageHeader } from "@vaad/ui/components/dashboard"

import { env } from "@/env"
import { RegistrationProgressNotice } from "@/features/registration/components/registration-progress-notice"

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string | string[] }>
}) {
  const preview = env.NODE_ENV === "development" && (await searchParams).preview
  return (
    <>
      <DashboardPageHeader title="Dashboard" />
      <RegistrationProgressNotice
        preview={
          preview === "dashboard" || preview === "submitted"
            ? preview
            : undefined
        }
      />
    </>
  )
}
