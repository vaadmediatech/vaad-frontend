"use client"
import { BoardsTable } from "@vaad/board-management/components/boards-table"
import { useBoardListParams } from "@vaad/board-management/hooks/use-board-list-params"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import { IconButton } from "@vaad/ui/components/icon-button"
import { PlusIcon } from "lucide-react"
import Link from "next/link"

import { useBoards } from "../hooks/queries/use-boards"
import { BoardMetrics } from "./board-metrics"
import { boardColumns } from "./columns/board-columns"

export function BoardsPage() {
  const params = useBoardListParams()
  const boards = useBoards(params)
  const add = (
    <IconButton
      icon={<PlusIcon />}
      nativeButton={false}
      render={<Link href="/board/create" />}
    >
      Add board
    </IconButton>
  )
  return (
    <>
      <DashboardPageHeader title="Boards" actions={add} />
      <BoardMetrics />
      <BoardsTable
        columns={boardColumns}
        query={boards}
        actions={add}
        emptyDescription="Uploaded boards will appear here. Add board to start."
      />
    </>
  )
}
