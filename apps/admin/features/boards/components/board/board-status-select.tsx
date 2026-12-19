"use client"

import { useAutoReset } from "@vaad/hooks/use-auto-reset"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { StatusSelect } from "@vaad/ui/components/status-select"
import { useState } from "react"

import { useUpdateBoardStatus } from "@/features/boards/hooks/mutations/use-update-board-status"
import type { Board, BoardStatus } from "@/features/boards/types"

import { BoardUnavailableDialog } from "./board-unavailable-dialog"

const statuses: { value: BoardStatus; label: string }[] = [
  { value: "available", label: "Available" },
  { value: "reserved", label: "Reserved" },
  { value: "live", label: "Live" },
  { value: "unavailable", label: "Unavailable" },
]

export function BoardStatusSelect({ board }: { board: Board }) {
  const [dateDialogOpen, setDateDialogOpen] = useState(false)
  const { mutate, isPending, isSuccess, reset } = useUpdateBoardStatus(
    board._id
  )
  useAutoReset({ active: isSuccess, onReset: reset })

  if (board.approvalStatus === "Pending")
    return <StatusBadge size="sm" status="pending" />
  const current = board.status?.toLowerCase() ?? "unknown"
  return (
    <>
      <StatusSelect
        value={current}
        options={statuses}
        label={`Change board status, current status ${current}`}
        pending={isPending}
        success={isSuccess}
        onChange={(value) => {
          if (value === "unavailable") setDateDialogOpen(true)
          else if (value !== current)
            mutate(
              value === "available"
                ? { availability: "NOW" }
                : { status: value }
            )
        }}
      />
      {dateDialogOpen && (
        <BoardUnavailableDialog
          open
          pending={isPending}
          initialDate={
            board.availableDate &&
            !Number.isNaN(Date.parse(board.availableDate)) &&
            new Date(board.availableDate) > new Date()
              ? new Date(board.availableDate)
              : undefined
          }
          onOpenChange={setDateDialogOpen}
          onSave={(date) =>
            mutate(
              { availability: "LATER", availableDate: date.toISOString() },
              { onSuccess: () => setDateDialogOpen(false) }
            )
          }
        />
      )}
    </>
  )
}
