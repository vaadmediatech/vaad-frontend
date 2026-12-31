"use client"

import { useFilePreviewUrls } from "@vaad/hooks/use-file-preview-urls"
import type { UploadFile } from "@vaad/hooks/use-multiple-file-upload"
import {
  BanIcon,
  FileIcon,
  FilesIcon,
  RotateCcwIcon,
  UploadIcon,
  XIcon,
} from "lucide-react"
import { lazy, type ReactNode, Suspense, useCallback, useState } from "react"
import { type DropzoneOptions, useDropzone } from "react-dropzone"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "./attachment"
import { Dialog, DialogContent, DialogTitle } from "./dialog"
import { FieldError } from "./field"
import {
  ImageGallery,
  ImageGalleryViewer,
  useImageGallery,
} from "./image-gallery"
import { Progress } from "./progress"
import { ViewButton } from "./view-button"

const FullscreenPdfViewer = lazy(() =>
  import("./pdf-viewers/fullscreen-viewer").then((module) => ({
    default: module.FullscreenViewer,
  }))
)

export type MultiFileUploadProps = {
  files: UploadFile[]
  onFilesAdded: (files: File[]) => void
  onRetry: (id: string) => void
  onCancel: (id: string) => void
  onRemove: (id: string) => void
  options?: Omit<DropzoneOptions, "onDrop">
  renderActions?: (file: UploadFile) => ReactNode
  actionStyle?: "text" | "icon"
  uploadDescription?: string
  completedFileLabel?: string
  variant?: "default" | "compact"
}

export function MultiFileUpload({
  files,
  onFilesAdded,
  onRetry,
  onCancel,
  onRemove,
  options,
  renderActions,
  actionStyle = "icon",
  uploadDescription,
  completedFileLabel = "Uploaded",
  variant = "default",
}: MultiFileUploadProps) {
  const { getRootProps, getInputProps, open, isDragActive, fileRejections } =
    useDropzone({
      ...options,
      noClick: true,
      noKeyboard: true,
      onDropAccepted: onFilesAdded,
    })
  const Icon = variant === "compact" ? UploadIcon : FilesIcon
  const localUrls = useFilePreviewUrls(files)
  const [previewPdfId, setPreviewPdfId] = useState<string | null>(null)
  const images = files.flatMap((file) => {
    const src =
      file.previewUrl ||
      file.url ||
      localUrls[file.id] ||
      (typeof file.source === "string" ? file.source : undefined)
    return src && isImageUpload(file)
      ? [{ id: file.id, src, alt: getFileName(file) }]
      : []
  })
  const pdf = files.find((file) => file.id === previewPdfId)
  const pdfUrl =
    pdf?.previewUrl ||
    pdf?.url ||
    (pdf && localUrls[pdf.id]) ||
    (typeof pdf?.source === "string" ? pdf.source : undefined)

  return (
    <div className={variant === "compact" ? "space-y-2" : "space-y-4"}>
      <div
        {...getRootProps()}
        className={`flex ${variant === "compact" ? "min-h-13 flex-row rounded-full px-4 py-2" : "min-h-44 flex-col rounded-2xl p-4"} items-center justify-center gap-2 border-2 border-dashed ${isDragActive ? "border-primary bg-muted" : "border-border bg-muted/40"}`}
      >
        <input {...getInputProps()} />
        <Icon
          className={`${variant === "compact" ? "size-5" : "mb-2 size-7"} text-muted-foreground`}
          aria-hidden="true"
        />
        <div
          className={`${variant === "compact" ? "text-sm font-medium" : "text-center text-base font-semibold"} text-muted-foreground`}
        >
          <button
            type="button"
            className="hover:underline focus-visible:outline-ring data-[compact=false]:text-primary"
            data-compact={variant === "compact"}
            disabled={options?.disabled}
            onClick={open}
          >
            {variant === "compact" ? "Upload document" : "Click to upload"}
          </button>{" "}
          {variant === "default" && "or drag and drop"}
        </div>
        {uploadDescription && variant === "default" && (
          <span className="text-xs text-muted-foreground">
            {uploadDescription}
          </span>
        )}
      </div>
      {uploadDescription && variant === "compact" && (
        <p className="text-xs text-grey-400">{uploadDescription}</p>
      )}
      {fileRejections.map(({ file, errors }, index) => (
        <FieldError key={`${file.name}-${index}`}>
          {file.name}: {errors[0]?.message}
        </FieldError>
      ))}
      {!!files.length && (
        <ImageGallery images={images}>
          <div className="flex min-w-0 flex-col gap-2">
            {files.map((file) => (
              <Attachment
                key={file.id}
                state={
                  file.status === "complete"
                    ? "done"
                    : file.status === "cancelled"
                      ? "idle"
                      : file.status
                }
                className="w-full flex-nowrap"
              >
                <AttachmentMedia variant="image">
                  <FileUploadPreview file={file} />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>{getFileName(file)}</AttachmentTitle>
                  <AttachmentDescription>
                    {file.status === "uploading"
                      ? `Uploading · ${Math.round(file.progress)}%`
                      : file.status === "complete"
                        ? completedFileLabel
                        : file.status === "cancelled"
                          ? "Upload cancelled"
                          : file.error || "Upload failed. Try again."}
                  </AttachmentDescription>
                  {file.status === "uploading" && (
                    <FileUploadProgress file={file} />
                  )}
                </AttachmentContent>
                <AttachmentActions>
                  {renderActions ? (
                    renderActions(file)
                  ) : (
                    <>
                      {(images.some((image) => image.id === file.id) ||
                        (isPdfUpload(file) &&
                          !!(
                            file.url ||
                            localUrls[file.id] ||
                            typeof file.source === "string"
                          ))) && (
                        <FilePreviewAction
                          imageIndex={images.findIndex(
                            (image) => image.id === file.id
                          )}
                          onPdf={() => setPreviewPdfId(file.id)}
                        />
                      )}
                      {(file.status === "error" ||
                        file.status === "cancelled") && (
                        <FileUploadRetry
                          appearance={actionStyle}
                          onClick={() => onRetry(file.id)}
                        />
                      )}
                      {file.status === "uploading" && (
                        <FileUploadCancel
                          appearance={actionStyle}
                          onClick={() => onCancel(file.id)}
                        />
                      )}
                      <FileUploadRemove
                        appearance={actionStyle}
                        onClick={() => onRemove(file.id)}
                      />
                    </>
                  )}
                </AttachmentActions>
              </Attachment>
            ))}
          </div>
          <ImageGalleryViewer />
        </ImageGallery>
      )}
      <Dialog
        open={!!pdfUrl}
        onOpenChange={(isOpen) => !isOpen && setPreviewPdfId(null)}
      >
        {pdfUrl && (
          <DialogContent className="max-w-none p-0 sm:max-w-none">
            <DialogTitle className="sr-only">PDF preview</DialogTitle>
            <Suspense
              fallback={
                <div className="fixed inset-0 z-50 grid place-items-center bg-background">
                  Loading PDF…
                </div>
              }
            >
              <FullscreenPdfViewer
                key={pdfUrl}
                url={pdfUrl}
                onClose={() => setPreviewPdfId(null)}
              />
            </Suspense>
          </DialogContent>
        )}
      </Dialog>
    </div>
  )
}

function isPdfUpload(file: UploadFile) {
  return typeof file.source === "string"
    ? /\.pdf(?:[?#]|$)/i.test(file.source)
    : file.source.type === "application/pdf" || /\.pdf$/i.test(file.source.name)
}

function isImageUpload(file: UploadFile) {
  return (
    !isPdfUpload(file) &&
    (typeof file.source === "string" || file.source.type.startsWith("image/"))
  )
}

function FilePreviewAction({
  imageIndex,
  onPdf,
}: {
  imageIndex: number
  onPdf: () => void
}) {
  const { openImage } = useImageGallery()
  return (
    <ViewButton
      data-slot="attachment-action"
      type="button"
      aria-label="Preview file"
      onClick={() => (imageIndex >= 0 ? openImage(imageIndex) : onPdf())}
    />
  )
}

function getFileName(file: UploadFile) {
  if (typeof file.source !== "string") return file.source.name
  try {
    const url = new URL(file.source)
    return decodeURIComponent(url.pathname.split("/").pop() || url.hostname)
  } catch {
    return file.source
  }
}

export function FileUploadPreview({ file }: { file: UploadFile }) {
  const source = file.source
  const [failed, setFailed] = useState(false)
  const previewRef = useCallback(
    (node: HTMLImageElement | null) => {
      if (!node || typeof source === "string") return
      const url = URL.createObjectURL(source)
      node.src = url
      return () => URL.revokeObjectURL(url)
    },
    [source]
  )

  const isImage = isImageUpload(file)

  if (!isImage || failed)
    return <FileIcon className="text-muted-foreground" aria-hidden="true" />

  return (
    <img
      ref={previewRef}
      src={typeof source === "string" ? source : undefined}
      alt=""
      onError={() => setFailed(true)}
    />
  )
}

export function FileUploadProgress({ file }: { file: UploadFile }) {
  if (file.status === "uploading")
    return (
      <Progress
        className="mt-1"
        value={file.progress}
        aria-label="Upload progress"
      />
    )
  return (
    <span className="text-xs text-muted-foreground">
      {file.status === "complete"
        ? "Uploaded"
        : file.status === "cancelled"
          ? "Cancelled"
          : "Upload failed"}
    </span>
  )
}

type UploadActionProps = { onClick: () => void; appearance?: "text" | "icon" }

export function FileUploadRetry({
  onClick,
  appearance = "text",
}: UploadActionProps) {
  return (
    <AttachmentAction
      type="button"
      variant="ghost"
      size={appearance === "icon" ? "icon-sm" : "sm"}
      aria-label="Retry upload"
      onClick={onClick}
    >
      <RotateCcwIcon />
      {appearance === "text" && "Retry"}
    </AttachmentAction>
  )
}

export function FileUploadCancel({
  onClick,
  appearance = "text",
}: UploadActionProps) {
  return (
    <AttachmentAction
      type="button"
      variant="ghost"
      size={appearance === "icon" ? "icon-sm" : "sm"}
      aria-label="Cancel upload"
      onClick={onClick}
    >
      <BanIcon />
      {appearance === "text" && "Cancel"}
    </AttachmentAction>
  )
}

export function FileUploadRemove({
  onClick,
  appearance = "text",
}: UploadActionProps) {
  return (
    <AttachmentAction
      type="button"
      variant="ghost"
      size={appearance === "icon" ? "icon-sm" : "sm"}
      aria-label="Remove file"
      onClick={onClick}
    >
      <XIcon />
      {appearance === "text" && "Remove"}
    </AttachmentAction>
  )
}
