"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { MediaUploadFields } from "@vaad/board-management/components/media-upload-fields"
import { Button } from "@vaad/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { useState } from "react"
import { FormProvider, useForm } from "react-hook-form"

import { campaignImageSchema } from "@/features/bookings/schemas/campaign-image"
import type {
  CampaignImageDraft,
  CampaignImageFormValues,
} from "@/features/bookings/types"

function CampaignImageForm({
  onAdd,
  onCancel,
  pending,
}: {
  onAdd: (image: CampaignImageDraft) => Promise<void>
  onCancel: () => void
  pending: boolean
}) {
  const [blocked, setBlocked] = useState(false)
  const form = useForm<CampaignImageFormValues>({
    resolver: zodResolver(campaignImageSchema),
    defaultValues: { mediaMode: "files", photos: [], description: "" },
  })
  const submit = form.handleSubmit(async ({ photos, description }) => {
    try {
      await onAdd({
        urls: photos,
        description: description ?? "",
      })
    } catch {
      // The API client reports request errors.
    }
  })

  return (
    <FormProvider {...form}>
      <form className="space-y-5" onSubmit={submit}>
        <MediaUploadFields onBlockedChange={setBlocked} imagesOnly />
        {form.formState.errors.photos && (
          <p role="alert" className="text-sm text-destructive">
            {form.formState.errors.photos.message || "Enter valid image URLs."}
          </p>
        )}
        {form.formState.errors.description && (
          <p role="alert" className="text-sm text-destructive">
            {form.formState.errors.description.message}
          </p>
        )}
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={pending}
          >
            Cancel
          </Button>
          <LoadingButton type="submit" disabled={blocked} pending={pending}>
            Done
          </LoadingButton>
        </DialogFooter>
      </form>
    </FormProvider>
  )
}

export function CampaignImageDialog({
  open,
  onOpenChange,
  onAdd,
  pending,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAdd: (image: CampaignImageDraft) => Promise<void>
  pending: boolean
}) {
  return (
    <Dialog open={open} onOpenChange={(next) => !pending && onOpenChange(next)}>
      <DialogContent variant="form">
        <DialogHeader>
          <DialogTitle></DialogTitle>
        </DialogHeader>
        {open && (
          <CampaignImageForm
            pending={pending}
            onCancel={() => onOpenChange(false)}
            onAdd={async (image) => {
              await onAdd(image)
              onOpenChange(false)
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}
