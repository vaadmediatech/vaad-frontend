"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@vaad/ui/components/dialog"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { ViewButton } from "@vaad/ui/components/view-button"

import type { Activity } from "../types"
import { activityDateLabel, activityStatus } from "../utils/activity-display"

export type ActivityDetailsProps = { activity: Activity }

export function ActivityDetails({ activity }: ActivityDetailsProps) {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <ViewButton
            aria-label={
              activity.title?.trim()
                ? `View ${activity.title}`
                : "View activity"
            }
          />
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{activity.title || "Activity details"}</DialogTitle>
          <DialogDescription>
            {activity.description || "No description available."}
          </DialogDescription>
        </DialogHeader>
        {activity.subDescription && (
          <p className="text-sm text-muted-foreground">
            {activity.subDescription}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <time
            className="text-sm text-muted-foreground"
            dateTime={activity.createdAt ?? undefined}
          >
            {activityDateLabel(activity.createdAt, true)}
          </time>
          <StatusBadge status={activityStatus(activity.status)} />
        </div>
      </DialogContent>
    </Dialog>
  )
}
