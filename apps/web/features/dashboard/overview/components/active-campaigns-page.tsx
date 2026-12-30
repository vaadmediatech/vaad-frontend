"use client"

import { useSession } from "@vaad/auth/client"
import {
  DashboardPageHeader,
  DashboardSection,
  DashboardSectionContent,
} from "@vaad/ui/components/dashboard"
import { PaginationControls } from "@vaad/ui/components/pagination-controls"
import { parseAsInteger, useQueryStates } from "nuqs"

import { useActiveCampaigns } from "../hooks/queries/use-customer-overview"
import { ActiveCampaignList } from "./active-campaign-list"

const defaultPageSize = 10

export function ActiveCampaignsPage() {
  const { data: session } = useSession()
  const [values, setValues] = useQueryStates(
    {
      activeCampaignPage: parseAsInteger.withDefault(1),
      activeCampaignLimit: parseAsInteger.withDefault(defaultPageSize),
    },
    { history: "replace", shallow: true }
  )
  const userId = session?.user?.id ?? ""
  const page = Math.max(1, values.activeCampaignPage)
  const pageSize = Math.min(
    50,
    Math.max(defaultPageSize, values.activeCampaignLimit)
  )
  const query = useActiveCampaigns(Boolean(userId), page, pageSize)

  return (
    <div className="space-y-6">
      <DashboardPageHeader title="All Active Campaigns" backHref="/dashboard" />
      <DashboardSection variant="outlined">
        <DashboardSectionContent>
          <ActiveCampaignList userId={userId} page={page} limit={pageSize} />
          {!!query.data?.count && (
            <PaginationControls
              className="mt-4"
              page={page}
              pageSize={pageSize}
              total={query.data.count}
              onPageChange={(activeCampaignPage) =>
                void setValues({ activeCampaignPage })
              }
              onPageSizeChange={(activeCampaignLimit) =>
                void setValues({ activeCampaignLimit, activeCampaignPage: 1 })
              }
            />
          )}
        </DashboardSectionContent>
      </DashboardSection>
    </div>
  )
}
