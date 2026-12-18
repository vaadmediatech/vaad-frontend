"use client"

import { useQuery } from "@tanstack/react-query"
import { formatCurrency } from "@vaad/lib"
import { Button } from "@vaad/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@vaad/ui/components/dialog"
import { SectionError } from "@vaad/ui/components/section-error"
import { Skeleton } from "@vaad/ui/components/skeleton"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { EyeIcon } from "lucide-react"
import { useState } from "react"

import { boardsKeys } from "../../constants/queries"
import { getBoard } from "../../services/api"
import type { Board } from "../../types"

export function BoardDetails({ board }: { board: Board }) {
  const [open, setOpen] = useState(false)
  const query = useQuery({
    queryKey: boardsKeys.detail(board._id),
    queryFn: () => getBoard(board._id),
    enabled: open,
  })
  const data = query.data
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`View ${board.productType}`}
          />
        }
      >
        <EyeIcon />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{board.productType}</DialogTitle>
          <DialogDescription>Board details</DialogDescription>
        </DialogHeader>
        {query.isPending ? (
          <Skeleton className="h-24 w-full" />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          data && (
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <dt>Media type</dt>
              <dd>{data.mediaType}</dd>
              <dt>Location</dt>
              <dd>{data.locationAddress}</dd>
              <dt>Partner ID</dt>
              <dd>{data.partnerId}</dd>
              <dt>Price</dt>
              <dd>{formatCurrency(data.price)}</dd>
              <dt>Status</dt>
              <dd>
                <StatusBadge size="sm" status={data.status.toLowerCase()} />
              </dd>
            </dl>
          )
        )}
      </DialogContent>
    </Dialog>
  )
}
