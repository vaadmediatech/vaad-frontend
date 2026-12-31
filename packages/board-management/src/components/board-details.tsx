"use client"

import type { UseQueryResult } from "@tanstack/react-query"
import { isNotFoundError } from "@vaad/api-client"
import type { LocationSearchProvider } from "@vaad/location/schemas"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import { Loading } from "@vaad/ui/components/loading"
import { SectionError } from "@vaad/ui/components/section-error"
import type { Route } from "next"
import type { ReactNode } from "react"

import type { Board } from "../types"
import { BoardDetailsAssets } from "./board-details-assets"
import { BoardDetailsInformation } from "./board-details-information"
import { BoardDetailsLocation } from "./board-details-location"
export type BoardDetailsProps = {
  query: UseQueryResult<Board>
  boardsHref: Route
  locationProvider: LocationSearchProvider
  manage: (board: Board) => ReactNode
  review?: (board: Board) => ReactNode
  showPartnerId?: boolean
}
export function BoardDetails({
  query,
  boardsHref,
  locationProvider,
  manage,
  review,
  showPartnerId,
}: BoardDetailsProps) {
  const board = query.data

  return (
    <>
      <DashboardPageHeader title="Details" backHref={boardsHref} />
      {query.isPending ? (
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading board details…"
        />
      ) : query.isError && !board ? (
        <SectionError
          isNotFound={isNotFoundError(query.error)}
          entityName="Board"
          backHref={boardsHref}
          backLabel="Back to boards"
          onRetry={() => void query.refetch()}
        />
      ) : board ? (
        <div className="grid min-w-0 items-stretch gap-4 lg:grid-cols-[minmax(11rem,0.8fr)_minmax(0,3.2fr)]">
          {manage(board)}
          <div className="flex min-w-0 flex-col gap-4">
            {review?.(board)}
            <BoardDetailsInformation
              board={board}
              showPartnerId={showPartnerId}
            />
            <BoardDetailsAssets
              photos={board.photos ?? []}
              name={board.productType}
            />
            <BoardDetailsLocation
              locationSearchProvider={locationProvider}
              address={board.locationAddress}
            />
          </div>
        </div>
      ) : null}
    </>
  )
}
