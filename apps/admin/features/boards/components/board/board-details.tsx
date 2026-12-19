"use client"

import { formatCurrency } from "@vaad/lib"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { SectionError } from "@vaad/ui/components/section-error"
import { Skeleton } from "@vaad/ui/components/skeleton"
import { StatusBadge } from "@vaad/ui/components/status-badge"

import { adminRoutes } from "@/constants/navigation"

import { useBoardDetails } from "../../hooks/queries/use-boards"

export function BoardDetailsPage({ id }: { id: string }) {
  const query = useBoardDetails(id)
  const board = query.data

  return (
    <>
      <DashboardPageHeader
        title="Board details"
        backHref={adminRoutes.boards}
      />
      <DashboardSection variant="outlined">
        <DashboardSectionHeader
          title={board?.productType ?? "Board information"}
        />
        <DashboardSectionContent>
          {query.isPending ? (
            <Skeleton className="h-24 w-full" />
          ) : query.isError ? (
            <SectionError onRetry={() => void query.refetch()} />
          ) : board ? (
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <dt>Media type</dt>
              <dd>{board.mediaType}</dd>
              <dt>Location</dt>
              <dd>{board.locationAddress}</dd>
              <dt>City</dt>
              <dd>{board.city}</dd>
              <dt>State</dt>
              <dd>{board.state}</dd>
              <dt>Landmark</dt>
              <dd>{board.landmark}</dd>
              <dt>Media partner ID</dt>
              <dd>{board.partnerId}</dd>
              <dt>Price</dt>
              <dd>{formatCurrency(board.price)}</dd>
              <dt>Status</dt>
              <dd>
                <StatusBadge size="sm" status={board.status.toLowerCase()} />
              </dd>
            </dl>
          ) : null}
        </DashboardSectionContent>
      </DashboardSection>
    </>
  )
}
