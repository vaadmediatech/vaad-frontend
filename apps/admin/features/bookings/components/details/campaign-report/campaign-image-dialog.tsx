"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@vaad/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { useState } from "react"
import { FormProvider, useForm } from "react-hook-form"
import { z } from "zod"

import { MediaUploadFields } from "@/components/media-upload-fields"
import { mediaSchema } from "@/schemas/media"

const imageFormSchema = mediaSchema.extend({
  photos: mediaSchema.shape.photos.min(
    1,
    "Upload an image or enter an image URL."
  ),
})

export type CampaignImageDraft = { urls: string[]; description: string }

function CampaignImageForm({
  onAdd,
  onCancel,
}: {
  onAdd: (image: CampaignImageDraft) => void
  onCancel: () => void
}) {
  const [blocked, setBlocked] = useState(false)
  const form = useForm<z.infer<typeof imageFormSchema>>({
    resolver: zodResolver(imageFormSchema),
    defaultValues: { mediaMode: "files", photos: [], description: "" },
  })
  const submit = form.handleSubmit(({ photos, description }) => {
    onAdd({ urls: photos, description: description ?? "" })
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
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={blocked}>
            Done
          </Button>
        </DialogFooter>
      </form>
    </FormProvider>
  )
}

export function CampaignImageDialog({
  open,
  onOpenChange,
  onAdd,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAdd: (image: CampaignImageDraft) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent variant="form">
        <DialogHeader>
          <DialogTitle>Upload image</DialogTitle>
        </DialogHeader>
        {open && (
          <CampaignImageForm
            onCancel={() => onOpenChange(false)}
            onAdd={(image) => {
              onAdd(image)
              onOpenChange(false)
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}
