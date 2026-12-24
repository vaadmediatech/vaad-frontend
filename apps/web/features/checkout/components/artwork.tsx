"use client"

import { useMultipleFileUpload } from "@vaad/hooks/use-multiple-file-upload"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentMedia,
  AttachmentTitle,
} from "@vaad/ui/components/attachment"
import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import { MultiFileUpload } from "@vaad/ui/components/multi-file-upload"
import { PhotoUrlInput } from "@vaad/ui/components/photo-url-input"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@vaad/ui/components/tabs"
import { FileIcon, XIcon } from "lucide-react"
import { useEffect, useState } from "react"

import { artworkUrlSchema } from "../schemas/checkout"

export function CheckoutArtwork({
  urls,
  onChange,
  onBlockedChange,
}: {
  urls: string[]
  onChange: (urls: string[]) => void
  onBlockedChange: (blocked: boolean) => void
}) {
  return (
    <ArtworkFields
      urls={urls}
      onChange={onChange}
      onBlockedChange={onBlockedChange}
    />
  )
}

function ArtworkFields({
  urls,
  onChange,
  onBlockedChange,
}: {
  urls: string[]
  onChange: (urls: string[]) => void
  onBlockedChange: (blocked: boolean) => void
}) {
  const [mode, setMode] = useState("files")
  // Saved file URLs may be private. Show their names without requesting them as images.
  const [existingUrls, setExistingUrls] = useState(() =>
    urls.filter((url) => artworkUrlSchema.safeParse(url).success)
  )
  const upload = useMultipleFileUpload()
  const [switchPending, setSwitchPending] = useState(false)

  useEffect(() => {
    if (mode === "files") {
      onChange([
        ...existingUrls,
        ...upload.files.flatMap((file) =>
          file.status === "complete" && file.url ? [file.url] : []
        ),
      ])
    }
  }, [mode, existingUrls, upload.files, onChange])

  useEffect(() => {
    onBlockedChange(mode === "files" && upload.hasUnresolvedFiles)
    return () => onBlockedChange(false)
  }, [mode, upload.hasUnresolvedFiles, onBlockedChange])

  function switchMode(next: string) {
    if (next === mode) return
    if (mode === "files" && upload.hasUnresolvedFiles) {
      setSwitchPending(true)
      return
    }
    applyMode(next)
  }

  function applyMode(next: string) {
    setExistingUrls(
      urls.filter((url) => artworkUrlSchema.safeParse(url).success)
    )
    upload.clear()
    setMode(next)
    setSwitchPending(false)
  }

  return (
    <section className="space-y-3">
      <h2 className="font-semibold">
        Upload artwork{" "}
        <span className="text-sm font-normal text-muted-foreground">
          (optional)
        </span>
      </h2>
      <ConfirmDialog
        open={switchPending}
        onOpenChange={setSwitchPending}
        title="Switch upload method?"
        description="Unfinished uploads will be cancelled. Completed files will be kept."
        confirmLabel="Switch"
        destructive={false}
        onConfirm={() => applyMode("urls")}
      />
      <Tabs value={mode} onValueChange={switchMode}>
        <TabsList>
          <TabsTrigger value="files">Upload files</TabsTrigger>
          <TabsTrigger value="urls">Import URLs</TabsTrigger>
        </TabsList>
        <TabsContent value="files">
          <MultiFileUpload
            files={upload.files}
            onFilesAdded={upload.addFiles}
            onRetry={upload.retry}
            onCancel={upload.cancel}
            onRemove={upload.remove}
            options={{
              accept: {
                "image/jpeg": [".jpg", ".jpeg"],
                "image/png": [".png"],
                "application/pdf": [".pdf"],
              },
              maxSize: 5 * 1024 * 1024,
            }}
            uploadDescription="JPG, PNG or PDF up to 5 MB"
          />
          {existingUrls.map((url, index) => {
            let name = "Artwork"
            try {
              name = decodeURIComponent(
                new URL(url).pathname.split("/").pop() || name
              )
            } catch {
              /* Use the fallback name. */
            }
            return (
              <Attachment
                key={`${url}-${index}`}
                className="mb-2 w-full flex-nowrap"
              >
                <AttachmentMedia variant="icon">
                  <FileIcon />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>{name}</AttachmentTitle>
                </AttachmentContent>
                <AttachmentActions>
                  <AttachmentAction
                    aria-label={`Remove ${name}`}
                    onClick={() =>
                      setExistingUrls((current) =>
                        current.filter((_, i) => i !== index)
                      )
                    }
                  >
                    <XIcon />
                  </AttachmentAction>
                </AttachmentActions>
              </Attachment>
            )
          })}
        </TabsContent>
        <TabsContent value="urls">
          <PhotoUrlInput value={urls} onChange={onChange} />
        </TabsContent>
      </Tabs>
    </section>
  )
}
