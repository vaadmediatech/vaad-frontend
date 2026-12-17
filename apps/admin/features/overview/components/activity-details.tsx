"use client"

import { Button } from "@vaad/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@vaad/ui/components/dialog"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { EyeIcon } from "lucide-react"

import type { Activity } from "../types"

export type ActivityDetailsProps = { activity: Activity }

export function ActivityDetails({ activity }: ActivityDetailsProps) {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`View ${activity.title.toLowerCase()}`}
          />
        }
      >
        <EyeIcon aria-hidden="true" />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{activity.title}</DialogTitle>
          <DialogDescription>{activity.description}</DialogDescription>
        </DialogHeader>
        {activity.subDescription && (
          <p className="text-sm text-muted-foreground">
            {activity.subDescription}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <time
            className="text-sm text-muted-foreground"
            dateTime={activity.createdAt}
          >
            {new Date(activity.createdAt).toLocaleString("en-GB")}
          </time>
          <StatusBadge status={activity.status.toLowerCase()} />
        </div>
      </DialogContent>
    </Dialog>
  )
}
