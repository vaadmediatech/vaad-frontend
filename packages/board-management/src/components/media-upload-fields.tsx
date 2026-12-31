"use client"

import { useMultipleFileUpload } from "@vaad/hooks"
import { Button } from "@vaad/ui/components/button"
import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import { FormField } from "@vaad/ui/components/form-field"
import { MultiFileUpload } from "@vaad/ui/components/multi-file-upload"
import { PhotoUrlInput } from "@vaad/ui/components/photo-url-input"
import { Textarea } from "@vaad/ui/components/textarea"
import { useEffect, useState } from "react"
import { Controller, useFormContext, useWatch } from "react-hook-form"

import type { MediaFormValues } from "../schemas/media"

export type MediaUploadFieldsProps = {
  onBlockedChange: (blocked: boolean) => void
  preserveAssetsOnSwitch?: boolean
  imagesOnly?: boolean
}

export function MediaUploadFields({
  onBlockedChange,
  preserveAssetsOnSwitch = false,
  imagesOnly = false,
}: MediaUploadFieldsProps) {
  const {
    control,
    setValue,
    getValues,
    formState: { errors },
  } = useFormContext<MediaFormValues>()
  const [mode, photos] = useWatch({ control, name: ["mediaMode", "photos"] })
  const upload = useMultipleFileUpload({
    initialUrls: getValues("photos"),
  })
  const [switchTo, setSwitchTo] = useState<"files" | "urls" | null>(null)

  useEffect(() => {
    onBlockedChange(mode === "files" && upload.hasUnresolvedFiles)
  }, [mode, upload.hasUnresolvedFiles, onBlockedChange])

  useEffect(() => {
    if (mode !== "files") return
    const urls = upload.files.flatMap((file) =>
      file.status === "complete" && file.url ? [file.url] : []
    )
    const current = getValues("photos")
    if (
      urls.length !== current.length ||
      urls.some((url, i) => url !== current[i])
    )
      setValue("photos", urls, { shouldDirty: true })
  }, [mode, upload.files, getValues, setValue])

  useEffect(() => () => onBlockedChange(false), [onBlockedChange])

  function changeMode(next: "files" | "urls") {
    if (next === mode) return
    if (preserveAssetsOnSwitch && !upload.hasUnresolvedFiles) {
      upload.replaceUrls(photos)
      setValue("mediaMode", next)
      return
    }
    if (photos.some(Boolean) || upload.files.length) setSwitchTo(next)
    else {
      upload.clear()
      setValue("mediaMode", next)
    }
  }

  function confirmSwitch() {
    if (!switchTo) return
    if (preserveAssetsOnSwitch) upload.replaceUrls(photos)
    else {
      upload.clear()
      setValue("photos", [])
    }
    setValue("mediaMode", switchTo)
    setSwitchTo(null)
  }

  return (
    <div className="min-w-0 space-y-5">
      <div className="space-y-3">
        <h3 className="text-sm font-medium">Upload media</h3>
        <div className="flex flex-wrap gap-2">
          {(["files", "urls"] as const).map((item) => (
            <Button
              key={item}
              type="button"
              size={"sm"}
              variant={mode === item ? "default" : "outline"}
              onClick={() => changeMode(item)}
            >
              {item === "files" ? "Upload files" : "Import URLs"}
            </Button>
          ))}
        </div>
      </div>
      {mode === "files" ? (
        <MultiFileUpload
          files={upload.files}
          onFilesAdded={upload.addFiles}
          options={{
            accept: {
              "image/jpeg": [".jpg", ".jpeg"],
              "image/png": [".png"],
              ...(!imagesOnly ? { "application/pdf": [".pdf"] } : {}),
            },
            maxSize: 5 * 1024 * 1024,
          }}
          onRetry={upload.retry}
          onCancel={upload.cancel}
          onRemove={upload.remove}
          actionStyle="icon"
          uploadDescription={
            imagesOnly
              ? "JPG, JPEG, PNG up to 5 MB"
              : "JPG, JPEG, PNG, PDF up to 5 MB"
          }
        />
      ) : (
        <PhotoUrlInput
          value={photos}
          onChange={(urls) => setValue("photos", urls, { shouldDirty: true })}
          error={
            errors.photos
              ? "Enter valid image URLs or remove empty entries."
              : undefined
          }
        />
      )}
      <Controller
        control={control}
        name="description"
        render={({ field }) => (
          <FormField label="Additional information">
            {(id) => (
              <Textarea
                id={id}
                {...field}
                value={field.value ?? ""}
                placeholder="Leave a message…"
              />
            )}
          </FormField>
        )}
      />
      <ConfirmDialog
        open={switchTo !== null}
        onOpenChange={(open) => !open && setSwitchTo(null)}
        title="Switch media method?"
        description={
          preserveAssetsOnSwitch
            ? "Unfinished uploads will be removed."
            : "Your current media selection will be removed."
        }
        confirmLabel="Switch method"
        onConfirm={confirmSwitch}
      />
    </div>
  )
}
