"use client"

import { DownloadIcon } from "lucide-react"
import type { FormEventHandler, ReactNode } from "react"

import { Button } from "./button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog"
import { LoadingButton } from "./loading-button"

export type ExportDialogProps = {
  title: string
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: FormEventHandler<HTMLFormElement>
  pending?: boolean
  children: ReactNode
  triggerLabel?: string
}

/** Provides an export trigger and dialog with fields supplied by the feature. */
export function ExportDialog({
  title,
  open,
  onOpenChange,
  onSubmit,
  pending = false,
  children,
  triggerLabel = "Export CSV",
}: ExportDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(next) => !pending && onOpenChange(next)}>
      <DialogTrigger
        render={
          <Button type="button">
            <DownloadIcon />
            {triggerLabel}
          </Button>
        }
      />
      <DialogContent variant="form" showCloseButton={!pending}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="grid gap-5">
          {children}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={pending}
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <LoadingButton type="submit" pending={pending}>
              Download
            </LoadingButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
