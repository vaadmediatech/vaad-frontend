"use client"
import { BoardsTable as Table } from "@vaad/board-management/components/boards-table"
import { useBoardListParams } from "@vaad/board-management/hooks/use-board-list-params"
import { Button } from "@vaad/ui/components/button"
import { PlusIcon } from "lucide-react"
import Link from "next/link"

import { adminRoutes } from "@/constants/navigation"

import { boardColumns } from "../../columns/board-columns"
import { useBoards } from "../../hooks/queries/use-boards"
export function BoardsTable() {
  const params = useBoardListParams()
  const query = useBoards(params)
  return (
    <Table
      columns={boardColumns}
      query={query}
      actions={
        <Button
          render={<Link href={adminRoutes.createBoard} />}
          nativeButton={false}
        >
          <PlusIcon />
          Add board
        </Button>
      }
    />
  )
}
