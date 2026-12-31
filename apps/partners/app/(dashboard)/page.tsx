import { DashboardPageHeader } from "@vaad/ui/components/dashboard"

import { env } from "@/env"
import { OverviewLists } from "@/features/overview/components/overview-lists"
import { OverviewMetrics } from "@/features/overview/components/overview-metrics"
import { RegistrationProgressNotice } from "@/features/registration/components/registration-progress-notice"

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string | string[] }>
}) {
  const mode = env.NODE_ENV === "development" && (await searchParams).preview
  const preview =
    mode === "dashboard" || mode === "submitted" ? mode : undefined
  return (
    <>
      <DashboardPageHeader title="Dashboard" />
      <OverviewMetrics preview={preview} />
      <RegistrationProgressNotice preview={preview} />
      <OverviewLists />
    </>
  )
}
