"use client"

import { useFileDownload } from "@vaad/hooks"
import { formatFileSize, getFileKind } from "@vaad/lib"
import { DownloadIcon, Loader2Icon } from "lucide-react"
import { lazy, type ReactNode, Suspense, useState } from "react"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "./attachment"
import { Dialog, DialogContent, DialogTitle } from "./dialog"
import { FileTypeIcon } from "./file-type-icon"
import {
  ImageGallery,
  ImageGalleryViewer,
  useImageGallery,
} from "./image-gallery"
import { Loading } from "./loading"
import { toast } from "./notify"
import { ViewButton } from "./view-button"

const FullscreenPdfViewer = lazy(() =>
  import("./pdf-viewers/fullscreen-viewer").then((module) => ({
    default: module.FullscreenViewer,
  }))
)

export type AttachmentPreviewFile = {
  url: string
  name: string
  contentType?: string | null
  description?: ReactNode
  size?: number | null
}

export type AttachmentPreviewListProps = {
  files: AttachmentPreviewFile[]
  emptyMessage?: string
  download?: boolean
}

/** Renders attachment rows with in-app image and document previews. */
export function AttachmentPreviewList({
  files,
  emptyMessage = "No attachments available",
  download = false,
}: AttachmentPreviewListProps) {
  const [previewFile, setPreviewFile] = useState<AttachmentPreviewFile | null>(
    null
  )
  const images = files.filter(
    (file) => getFileKind(file.name, file.contentType) === "image"
  )

  if (!files.length)
    return <p className="text-sm text-muted-foreground">{emptyMessage}</p>

  return (
    <>
      <ImageGallery
        images={images.map((file) => ({ src: file.url, alt: file.name }))}
      >
        <AttachmentGroup className="flex-col overflow-visible">
          {files.map((file) => {
            const imageIndex = images.findIndex(
              (image) => image.url === file.url && image.name === file.name
            )

            return (
              <Attachment key={`${file.url}-${file.name}`} className="w-full">
                <AttachmentMedia variant="icon">
                  <FileTypeIcon
                    name={file.name}
                    contentType={file.contentType}
                  />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>{file.name}</AttachmentTitle>
                  {file.description || file.size != null ? (
                    <AttachmentDescription>
                      {file.description ?? formatFileSize(file.size ?? 0)}
                    </AttachmentDescription>
                  ) : null}
                </AttachmentContent>
                <AttachmentActions>
                  <AttachmentPreviewAction
                    file={file}
                    imageIndex={imageIndex}
                    onPreview={() => setPreviewFile(file)}
                  />
                  {download && <AttachmentDownloadAction file={file} />}
                </AttachmentActions>
              </Attachment>
            )
          })}
        </AttachmentGroup>
        <ImageGalleryViewer />
      </ImageGallery>
      <Dialog
        open={!!previewFile}
        onOpenChange={(open) => !open && setPreviewFile(null)}
      >
        {previewFile && (
          <DialogContent className="h-[min(850px,90dvh)] max-w-none p-0 sm:max-w-none">
            <DialogTitle className="sr-only">
              Preview {previewFile.name}
            </DialogTitle>
            {getFileKind(previewFile.name, previewFile.contentType) ===
            "pdf" ? (
              <Suspense fallback={<Loading label="Loading PDF preview…" />}>
                <FullscreenPdfViewer
                  key={previewFile.url}
                  url={previewFile.url}
                  onClose={() => setPreviewFile(null)}
                />
              </Suspense>
            ) : (
              <iframe
                title={`Preview ${previewFile.name}`}
                src={previewFile.url}
                className="size-full min-h-0 rounded-lg border-0"
              />
            )}
          </DialogContent>
        )}
      </Dialog>
    </>
  )
}

function AttachmentDownloadAction({ file }: { file: AttachmentPreviewFile }) {
  const { download, isDownloading } = useFileDownload()

  return (
    <AttachmentAction
      size="icon-sm"
      disabled={isDownloading}
      aria-label={`Download ${file.name}`}
      title={`Download ${file.name}`}
      onClick={() =>
        void download(file.url, file.name).catch(() =>
          toast.error(`Could not download ${file.name}. Please try again.`)
        )
      }
    >
      {isDownloading ? (
        <Loader2Icon className="animate-spin" />
      ) : (
        <DownloadIcon />
      )}
    </AttachmentAction>
  )
}

function AttachmentPreviewAction({
  file,
  imageIndex,
  onPreview,
}: {
  file: AttachmentPreviewFile
  imageIndex: number
  onPreview: () => void
}) {
  const { openImage } = useImageGallery()

  return (
    <ViewButton
      data-slot="attachment-action"
      aria-label={`Preview ${file.name}`}
      onClick={() => (imageIndex >= 0 ? openImage(imageIndex) : onPreview())}
    />
  )
}
