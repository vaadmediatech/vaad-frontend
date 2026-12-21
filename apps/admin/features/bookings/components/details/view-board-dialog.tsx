"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { Loading } from "@vaad/ui/components/loading"
import { ScrollIndicator } from "@vaad/ui/components/scroll-indicator"
import { SectionError } from "@vaad/ui/components/section-error"

import { BoardDetailsAssets } from "@/features/boards/components/board/details/board-details-assets"
import { BoardDetailsInformation } from "@/features/boards/components/board/details/board-details-information"
import { BoardDetailsLocation } from "@/features/boards/components/board/details/board-details-location"
import { useBoardDetails } from "@/features/boards/hooks/queries/use-boards"

export function ViewBoardDialog({
  id,
  open,
  onOpenChange,
}: {
  id?: string
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const query = useBoardDetails(open ? (id ?? "") : "")
  const board = query.data
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent variant="form" size="large">
        <DialogHeader>
          <DialogTitle>View Board</DialogTitle>
          <DialogDescription className="sr-only">
            Read-only board information, uploaded assets and location.
          </DialogDescription>
        </DialogHeader>
        <ScrollIndicator label="Board details" className="max-h-[75dvh]">
          {query.isPending ? (
            <Loading
              variant="spinner"
              label="Loading board…"
              className="min-h-64"
            />
          ) : query.isError ? (
            <SectionError onRetry={() => void query.refetch()} />
          ) : (
            board && (
              <div className="space-y-4">
                <BoardDetailsInformation board={board} />
                <BoardDetailsAssets
                  photos={board.photos ?? []}
                  name={board.productType}
                />
                <BoardDetailsLocation address={board.locationAddress} />
              </div>
            )
          )}
        </ScrollIndicator>
      </DialogContent>
    </Dialog>
  )
}
