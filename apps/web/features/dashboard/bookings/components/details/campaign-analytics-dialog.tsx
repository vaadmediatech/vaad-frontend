"use client"

import { formatDate } from "@vaad/lib"
import { Button } from "@vaad/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@vaad/ui/components/dialog"

export function CampaignAnalyticsDialog({
  open,
  onOpenChange,
  startDate,
  endDate,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  startDate: string
  endDate: string
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="medium">
        <div className="border-b pb-4">
          <DialogTitle className={"mt-3"}>Campaign analytics</DialogTitle>
          <DialogDescription className="sr-only">
            Estimated campaign audience metrics for the campaign period.
          </DialogDescription>
        </div>
        <div className="mt-3 rounded-lg bg-primary/5 p-4">
          <p className="text-sm text-muted-foreground">Estimated total views</p>
          <p className="mt-1 text-3xl font-semibold text-primary">—</p>
          <p className="mt-2 text-xs text-muted-foreground">
            {formatDate(startDate)} – {formatDate(endDate)}
          </p>
        </div>
        <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            ["—", "Views per day"],
            ["—", "Views per month"],
            ["—", "People per day"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-lg border p-3">
              <p className="font-semibold">{value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Analytics estimates will appear when campaign metrics are available.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button disabled title="Full report downloads are not available yet">
            Download Full Report
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
