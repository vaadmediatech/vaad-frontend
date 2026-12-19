"use client"

import { Badge } from "@vaad/ui/components/badge"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { EmptyState } from "@vaad/ui/components/empty-state"
import { ItemGroup } from "@vaad/ui/components/item"
import { SectionError } from "@vaad/ui/components/section-error"

import { useOverviewAttention } from "../hooks/queries/use-overview-attention"
import { AttentionItem } from "./attention-item"
import { AttentionSkeleton } from "./overview-skeletons"

export function NeedsAttention() {
  const query = useOverviewAttention()
  return (
    <DashboardSection>
      <DashboardSectionHeader
        title="Needs your attention"
        action={
          query.data && (
            <Badge variant="destructive">
              {query.data.totalItems}{" "}
              {query.data.totalItems === 1 ? "item" : "items"}
            </Badge>
          )
        }
      />
      <DashboardSectionContent>
        {query.isPending ? (
          <AttentionSkeleton />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : !query.data?.items?.length ? (
          <EmptyState
            title="You’re all caught up!"
            description="There are no pending actions requiring your attention right now."
          />
        ) : (
          <ItemGroup>
            {query.data.items
              .filter((item) => item && item.type)
              .map((item) => (
                <AttentionItem key={item.type} item={item} />
              ))}
          </ItemGroup>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
