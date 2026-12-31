"use client"
import { BoardDetails } from "@vaad/board-management/components/board-details"
import type { Board } from "@vaad/board-management/types"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"

import { partnerRoutes } from "@/constants/navigation"
import { locationSearchProvider } from "@/features/location/provider"

import { useBoardDetails } from "../hooks/queries/use-boards"
import { BoardManage } from "./board-manage"

export function BoardDetailsPage({ id }: { id: string }) {
  const query = useBoardDetails(id)
  return (
    <BoardDetails
      query={query}
      boardsHref={partnerRoutes.boards}
      locationProvider={locationSearchProvider}
      showPartnerId={false}
      manage={(board) => <BoardManage board={board} />}
      review={(board) => <BoardReview board={board} />}
    />
  )
}
function BoardReview({ board }: { board: Board }) {
  if (
    board.approvalStatus !== "Changes Requested" &&
    board.approvalStatus !== "Declined"
  )
    return null
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title={board.approvalStatus} />
      <DashboardSectionContent>
        {board.reviewNote && <p>{board.reviewNote}</p>}
        {board.reviewedAt && (
          <time dateTime={board.reviewedAt}>
            {new Date(board.reviewedAt).toLocaleString("en-NG")}
          </time>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
