"use client"

import { Button } from "@vaad/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { Loading } from "@vaad/ui/components/loading"
import { SectionError } from "@vaad/ui/components/section-error"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@vaad/ui/components/select"
import { useState } from "react"

import { ViewBoardDialog } from "@/features/boards/components/board/details/view-board-dialog"

import { useWatchedBoards } from "../../hooks/queries/use-watch-boards"

/** Select a watched board before opening the shared board details dialog. */
export function WatchBoardViewDialog({
  customerId,
  open,
  onOpenChange,
}: {
  customerId: string
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const query = useWatchedBoards(open ? customerId : "", 1, 100)
  const [selectedId, setSelectedId] = useState("")
  const [boardId, setBoardId] = useState("")
  const boards = query.data?.foundItems.filter((board) => board.name) ?? []
  const selected =
    boards.find((board) => board.billboardId === selectedId) ?? boards[0]

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>View board</DialogTitle>
            <DialogDescription>
              Select a watched board to view its details.
            </DialogDescription>
          </DialogHeader>
          {query.isPending ? (
            <Loading variant="spinner" label="Loading watched boards…" />
          ) : query.isError ? (
            <SectionError onRetry={() => void query.refetch()} />
          ) : selected ? (
            <>
              <Select
                value={selected.billboardId}
                onValueChange={(value) => setSelectedId(value ?? "")}
              >
                <SelectTrigger
                  className="w-full min-w-0"
                  aria-label="Select watched board"
                >
                  <SelectValue>{selected.name}</SelectValue>
                </SelectTrigger>
                <SelectContent
                  align="start"
                  alignItemWithTrigger={false}
                  className="min-w-0"
                >
                  {boards.map((board) => (
                    <SelectItem
                      key={board.billboardId}
                      value={board.billboardId}
                    >
                      {board.name} · {board.location || "—"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                onClick={() => {
                  setBoardId(selected.billboardId)
                  onOpenChange(false)
                }}
              >
                View board
              </Button>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              No boards available to view.
            </p>
          )}
        </DialogContent>
      </Dialog>
      <ViewBoardDialog
        id={boardId}
        open={!!boardId}
        onOpenChange={(next) => {
          if (!next) setBoardId("")
        }}
      />
    </>
  )
}
