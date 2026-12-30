"use client"

import { Button } from "@vaad/ui/components/button"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import Link from "next/link"

import { dashboardRoutes } from "@/constants/dashboard-navigation"

import { RecentActivityList } from "./recent-activity-list"

export function RecentActivitiesSection({ userId }: { userId: string }) {
  return (
    <DashboardSection>
      <DashboardSectionHeader
        title="Recent Activity"
        action={
          <Button
            variant="link"
            nativeButton={false}
            render={<Link href={dashboardRoutes.activities} />}
          >
            View all
          </Button>
        }
      />
      <DashboardSectionContent>
        <RecentActivityList userId={userId} />
      </DashboardSectionContent>
    </DashboardSection>
  )
}
