"use client"

import { images } from "@vaad/assets/images"
import { Button } from "@vaad/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import Image from "next/image"

export type PermissionDeniedDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  action?: string
}

export function PermissionDeniedDialog({
  open,
  onOpenChange,
  action = "perform this action",
}: PermissionDeniedDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader className="items-center text-center">
          <Image
            src={images.accessRestricted}
            alt=""
            className="mb-1 h-24 w-36 object-contain"
          />
          <DialogTitle>You don’t have permission</DialogTitle>
          <DialogDescription>
            You don’t have access to {action}. Contact an administrator if you
            need this permission.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="sm:justify-center">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Got it
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
