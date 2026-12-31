"use client"

import { Button } from "@vaad/ui/components/button"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import Link from "next/link"

import { usePartnerNavigation } from "@/features/dashboard/hooks/use-partner-navigation"

export default function Page() {
  const { registrationHref } = usePartnerNavigation()
  return (
    <>
      <DashboardPageHeader title="Settings" />
      <div>
        <Button
          nativeButton={false}
          variant="outline"
          render={<Link href={registrationHref} />}
        >
          Account Registration
        </Button>
      </div>
    </>
  )
}
