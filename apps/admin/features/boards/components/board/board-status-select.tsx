"use client"

import { useAutoReset } from "@vaad/hooks/use-auto-reset"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@vaad/ui/components/dropdown-menu"
import { Spinner } from "@vaad/ui/components/spinner"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { CheckIcon, ChevronDownIcon } from "lucide-react"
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

  const current = board.status.toLowerCase()

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          disabled={isPending}
          aria-label={`Change board status, current status ${current}`}
        >
          <span className="inline-flex items-center gap-1">
            <StatusBadge size="sm" status={current} />
            {isPending ? (
              <Spinner />
            ) : isSuccess ? (
              <CheckIcon
                className="size-3.5 text-success"
                aria-label="Status updated"
              />
            ) : (
              <ChevronDownIcon className="size-3.5 text-muted-foreground" />
            )}
          </span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-36">
          {statuses.map(({ value, label }) => (
            <DropdownMenuItem
              key={value}
              onClick={() => {
                if (value === "unavailable") {
                  setDateDialogOpen(true)
                } else if (value !== current) {
                  mutate(
                    value === "available"
                      ? { availability: "NOW" }
                      : { status: value }
                  )
                }
              }}
            >
              {label}
              {value === current && <CheckIcon className="ml-auto" />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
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
