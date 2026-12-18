import { DashboardPageHeader } from "@vaad/ui/components/dashboard-page-header"
import { IconButton } from "@vaad/ui/components/icon-button"
import { PlusIcon } from "lucide-react"
import Link from "next/link"

import { adminRoutes } from "@/constants/navigation"

import { BoardMetrics } from "./board-metrics"
import { BoardsTable } from "./boards-table"

export function BoardsPage() {
  return (
    <>
      <DashboardPageHeader
        title="Boards"
        actions={
          <IconButton
            icon={<PlusIcon />}
            nativeButton={false}
            render={<Link href={adminRoutes.createBoard} />}
          >
            Add board
          </IconButton>
        }
      />
      <BoardMetrics />
      <BoardsTable />
    </>
  )
}
