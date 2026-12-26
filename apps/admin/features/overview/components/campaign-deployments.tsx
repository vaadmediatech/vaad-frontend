"use client"

import { buttonVariants } from "@vaad/ui/components/button"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { EmptyState } from "@vaad/ui/components/empty-state"
import { SectionError } from "@vaad/ui/components/section-error"
import Link from "next/link"

import { adminRoutes } from "@/constants/navigation"

import { useCampaignDeployments } from "../hooks/queries/use-campaign-deployments"
import { CampaignDeploymentItem } from "./campaign-deployment-item"
import { DeploymentsSkeleton } from "./overview-skeletons"

export function CampaignDeployments() {
  const query = useCampaignDeployments()
  const items = (query.data?.foundItems ?? []).filter(Boolean)

  return (
    <DashboardSection className="h-full">
      <DashboardSectionHeader
        title="Campaign deployment"
        action={
          items.length > 0 && (
            <Link
              href={adminRoutes.boards}
              className={buttonVariants({
                variant: "link",
                className: "h-auto p-0",
              })}
            >
              View all
            </Link>
          )
        }
      />
      <DashboardSectionContent className="h-full">
        {query.isPending ? (
          <DeploymentsSkeleton />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : !items.length ? (
          <EmptyState
            title="No active campaigns"
            description="Campaign deployment updates will appear here once campaigns are ready for deployment."
          />
        ) : (
          <ul className="space-y-5">
            {items?.slice(0, 5)?.map((item) => (
              <CampaignDeploymentItem key={item.bookingId} item={item} />
            ))}
          </ul>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
