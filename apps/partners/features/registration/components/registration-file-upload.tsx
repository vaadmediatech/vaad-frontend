"use client"

import { useMultipleFileUpload } from "@vaad/hooks/use-multiple-file-upload"
import { AttachmentPreviewList } from "@vaad/ui/components/attachment-preview-list"
import { Button } from "@vaad/ui/components/button"
import { FormField } from "@vaad/ui/components/form-field"
import type { MultiFileUploadProps } from "@vaad/ui/components/multi-file-upload"
import { MultiFileUpload } from "@vaad/ui/components/multi-file-upload"
import { Trash2Icon } from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { useRegistrationUpload } from "../hooks/use-registration-upload"
import { toRegistrationFileValue } from "../schemas/registration"
import type { PartnerRegistrationFile, PartnerUploadKind } from "../types"

type FileAccept = NonNullable<MultiFileUploadProps["options"]>["accept"]

export type RegistrationFileUploadProps = {
  label: string
  kind: PartnerUploadKind
  value: PartnerRegistrationFile | null
  onChange: (file: PartnerRegistrationFile | null) => void
  accept: FileAccept
  maxSize: number
  description: string
  caption?: string
  variant?: "default" | "compact"
  preview?: boolean
  disabled?: boolean
  reviewMessage?: string | null
  onUploadingChange?: (pending: boolean) => void
}

/** Generic one-file upload field for partner registration assets. */
export function RegistrationFileUpload({
  label,
  kind,
  value,
  onChange,
  accept,
  maxSize,
  description,
  caption,
  variant = "default",
  preview,
  disabled = false,
  reviewMessage,
  onUploadingChange,
}: RegistrationFileUploadProps) {
  const uploadFile = useRegistrationUpload(kind)
  const upload = useMultipleFileUpload({
    upload: preview ? localPreview : uploadFile,
  })
  const lastPending = useRef<boolean | null>(null)
  const [isReplacing, setIsReplacing] = useState(false)

  useEffect(() => {
    const completed = upload.files.find(
      (file) =>
        file.status === "complete" && file.url && file.source instanceof File
    )
    if (completed && completed.source instanceof File && completed.url)
      onChange(
        toRegistrationFileValue(
          completed.source,
          completed.url,
          completed.previewUrl
        )
      )
  }, [onChange, upload.files])

  useEffect(() => {
    if (lastPending.current === upload.hasUnresolvedFiles) return
    lastPending.current = upload.hasUnresolvedFiles
    onUploadingChange?.(upload.hasUnresolvedFiles)
  }, [onUploadingChange, upload.hasUnresolvedFiles])

  function addFiles(files: File[]) {
    upload.clear()
    upload.addFiles(files.slice(0, 1))
  }

  function removeFile() {
    upload.clear()
    setIsReplacing(false)
    onChange(null)
  }

  return (
    <FormField label={label}>
      {() => (
        <div className="space-y-2">
          {caption && <p className="text-xs text-grey-400">{caption}</p>}
          {value &&
          (!isReplacing ||
            value.fileUrl ===
              upload.files.find(
                (file) =>
                  file.status === "complete" &&
                  file.source instanceof File &&
                  file.url
              )?.url) ? (
            <div className="space-y-2">
              <AttachmentPreviewList
                files={[
                  {
                    url: value.url,
                    name: value.name,
                    contentType: value.contentType,
                    size: value.size,
                    description: reviewMessage,
                  },
                ]}
              />
              {!disabled && (
                <div className="flex gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      upload.clear()
                      setIsReplacing(true)
                    }}
                  >
                    Replace file
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={removeFile}
                  >
                    <Trash2Icon aria-hidden="true" />
                    Remove file
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <MultiFileUpload
              files={upload.files}
              onFilesAdded={addFiles}
              onRetry={upload.retry}
              onCancel={upload.cancel}
              onRemove={(id) => {
                upload.remove(id)
                setIsReplacing(false)
                if (!value) onChange(null)
              }}
              options={{ accept, maxSize, maxFiles: 1, disabled }}
              uploadDescription={description}
              variant={variant}
            />
          )}
        </div>
      )}
    </FormField>
  )
}

function localPreview(file: File) {
  return new Promise<{ url: string }>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve({ url: String(reader.result) })
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}
