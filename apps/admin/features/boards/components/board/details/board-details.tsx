"use client"
import { BoardDetails } from "@vaad/board-management/components/board-details"

import { adminRoutes } from "@/constants/navigation"
import { locationSearchProvider } from "@/features/location/provider"

import { useBoardDetails } from "../../../hooks/queries/use-boards"
import { BoardDetailsManage } from "./board-details-manage"
export function BoardDetailsPage({ id }: { id: string }) {
  const query = useBoardDetails(id)
  return (
    <BoardDetails
      query={query}
      boardsHref={adminRoutes.boards}
      locationProvider={locationSearchProvider}
      manage={(board) => <BoardDetailsManage board={board} />}
    />
  )
}
