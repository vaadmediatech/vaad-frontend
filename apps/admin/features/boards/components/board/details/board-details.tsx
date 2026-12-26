"use client"

import { isNotFoundError } from "@vaad/api-client"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import { Loading } from "@vaad/ui/components/loading"
import { SectionError } from "@vaad/ui/components/section-error"

import { adminRoutes } from "@/constants/navigation"
import { useBoardDetails } from "@/features/boards/hooks/queries/use-boards"

import { BoardDetailsAssets } from "./board-details-assets"
import { BoardDetailsInformation } from "./board-details-information"
import { BoardDetailsLocation } from "./board-details-location"
import { BoardDetailsManage } from "./board-details-manage"

export function BoardDetailsPage({ id }: { id: string }) {
  const query = useBoardDetails(id)
  const board = query.data

  return (
    <>
      <DashboardPageHeader title="Details" backHref={adminRoutes.boards} />
      {query.isPending ? (
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading board details…"
        />
      ) : query.isError ? (
        <SectionError
          isNotFound={isNotFoundError(query.error)}
          entityName="Board"
          backHref={adminRoutes.boards}
          backLabel="Back to boards"
          onRetry={() => void query.refetch()}
        />
      ) : board ? (
        <div className="grid min-w-0 items-stretch gap-4 lg:grid-cols-[minmax(11rem,0.8fr)_minmax(0,3.2fr)]">
          <BoardDetailsManage board={board} />
          <div className="flex min-w-0 flex-col gap-4">
            <BoardDetailsInformation board={board} />
            <BoardDetailsAssets
              photos={board.photos ?? []}
              name={board.productType}
            />
            <BoardDetailsLocation address={board.locationAddress} />
          </div>
        </div>
      ) : null}
    </>
  )
}
