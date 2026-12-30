"use client"

import { Button } from "@vaad/ui/components/button"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import Link from "next/link"

import { dashboardRoutes } from "@/constants/dashboard-navigation"

import { ActiveCampaignList } from "./active-campaign-list"

export function ActiveCampaignsSection({ userId }: { userId: string }) {
  return (
    <DashboardSection>
      <DashboardSectionHeader
        title="Active Campaigns"
        action={
          <Button
            variant="link"
            nativeButton={false}
            render={<Link href={dashboardRoutes.activeCampaigns} />}
          >
            View all
          </Button>
        }
      />
      <DashboardSectionContent>
        <ActiveCampaignList userId={userId} />
      </DashboardSectionContent>
    </DashboardSection>
  )
}
