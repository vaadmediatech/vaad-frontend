import { DashboardPageHeader } from "@vaad/ui/components/dashboard"

import { WatchBoardMetrics } from "./watch-board-metrics"
import { WatchBoardsTable } from "./watch-boards-table"

export function WatchBoardsPage() {
  return (
    <>
      <DashboardPageHeader title="Watch Billboards" />
      <WatchBoardMetrics />
      <WatchBoardsTable />
    </>
  )
}
